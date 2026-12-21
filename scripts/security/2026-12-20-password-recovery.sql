-- UNAPPLIED local candidate. Apply after auth/storage and rate-limit candidates,
-- before deploying code using version-checked session issuance.
BEGIN;
SET LOCAL lock_timeout = '3s';
ALTER TABLE public.users ADD COLUMN auth_version bigint NOT NULL DEFAULT 0 CHECK (auth_version >= 0);
-- Recovery identities must be reviewed for ownership after the exposure incident.
-- Intentionally NO automatic import of users.email or marketing confirmations.
CREATE TABLE public.cet_recovery_identities (
  user_id uuid PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE CHECK (email = lower(email) AND length(email) <= 254),
  approved_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.cet_password_reset_codes (
  user_id uuid PRIMARY KEY REFERENCES public.cet_recovery_identities(user_id) ON DELETE CASCADE,
  token_digest text NOT NULL UNIQUE CHECK (token_digest ~ '^sha256:[0-9a-f]{64}$'),
  expires_at timestamptz NOT NULL
);
CREATE INDEX cet_password_reset_expiry_idx ON public.cet_password_reset_codes(expires_at);
ALTER TABLE public.cet_recovery_identities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cet_password_reset_codes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.cet_recovery_identities, public.cet_password_reset_codes FROM PUBLIC, anon, authenticated, service_role;
-- Service role reads reviewed identities, but cannot approve them through Data API.
GRANT SELECT ON public.cet_recovery_identities TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cet_password_reset_codes TO service_role;

CREATE FUNCTION public.cet_request_password_reset(p_email text, p_token_digest text)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE v_id uuid;
BEGIN
  IF p_email IS NULL OR p_email <> pg_catalog.lower(p_email) OR p_token_digest IS NULL
     OR p_token_digest !~ '^sha256:[0-9a-f]{64}$' THEN RETURN false; END IF;
  -- Lock user first in all session/recovery operations. Check role and
  -- independently approved email in the same transaction.
  SELECT u.id INTO v_id FROM public.users u
    WHERE u.email = p_email AND u.role = 'student' FOR UPDATE;
  IF v_id IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.cet_recovery_identities i WHERE i.user_id=v_id AND i.email=p_email
  ) THEN RETURN false; END IF;
  INSERT INTO public.cet_password_reset_codes AS c(user_id,token_digest,expires_at)
    VALUES(v_id,p_token_digest,pg_catalog.clock_timestamp()+interval '15 minutes')
    ON CONFLICT(user_id) DO UPDATE SET token_digest=EXCLUDED.token_digest, expires_at=EXCLUDED.expires_at;
  RETURN true;
END;
$$;

CREATE FUNCTION public.cet_complete_password_reset(p_email text, p_token_digest text, p_password_hash text)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE v_id uuid; v_consumed uuid;
BEGIN
  IF p_email IS NULL OR p_token_digest IS NULL OR p_password_hash IS NULL
     OR p_token_digest !~ '^sha256:[0-9a-f]{64}$'
     OR p_password_hash !~ '^scrypt-v1\$[0-9a-f]{32}\$[0-9a-f]{128}$' THEN RETURN false; END IF;
  SELECT u.id INTO v_id FROM public.users u
    WHERE u.email=p_email AND u.role='student' FOR UPDATE;
  IF v_id IS NULL OR NOT EXISTS (SELECT 1 FROM public.cet_recovery_identities i WHERE i.user_id=v_id AND i.email=p_email)
    THEN RETURN false; END IF;
  -- One atomic transaction: consume exact valid code, update password/version,
  -- revoke previous sessions. Invalid or used code has no side effects.
  DELETE FROM public.cet_password_reset_codes c
    WHERE c.user_id=v_id AND c.token_digest=p_token_digest AND c.expires_at>pg_catalog.clock_timestamp()
    RETURNING c.user_id INTO v_consumed;
  IF v_consumed IS NULL THEN RETURN false; END IF;
  UPDATE public.users SET password_hash=p_password_hash, auth_version=auth_version+1, updated_at=pg_catalog.clock_timestamp()
    WHERE id=v_id AND role='student';
  IF NOT FOUND THEN RAISE EXCEPTION 'Recovery identity changed'; END IF;
  DELETE FROM public.sessions WHERE user_id=v_id;
  RETURN true;
END;
$$;

-- Compare the auth version observed when password was verified while holding
-- the same user-row lock as reset. A racing stale login can't mint a valid session.
CREATE FUNCTION public.cet_issue_session(p_user_id uuid,p_expected_version bigint,p_token_digest text,p_expires_at timestamptz)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE v_version bigint;
BEGIN
  IF p_user_id IS NULL OR p_expected_version IS NULL OR p_token_digest IS NULL
     OR p_token_digest !~ '^sha256:[0-9a-f]{64}$' OR p_expires_at IS NULL
     OR p_expires_at<=pg_catalog.clock_timestamp() OR p_expires_at>pg_catalog.clock_timestamp()+interval '8 days'
     THEN RETURN false; END IF;
  SELECT u.auth_version INTO v_version FROM public.users u WHERE u.id=p_user_id FOR UPDATE;
  IF v_version IS NULL OR v_version<>p_expected_version THEN RETURN false; END IF;
  INSERT INTO public.sessions(user_id,token,expires_at) VALUES(p_user_id,p_token_digest,p_expires_at);
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.cet_request_password_reset(text,text),public.cet_complete_password_reset(text,text,text),public.cet_issue_session(uuid,bigint,text,timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cet_request_password_reset(text,text),public.cet_complete_password_reset(text,text,text),public.cet_issue_session(uuid,bigint,text,timestamptz) TO service_role;
DO $$
DECLARE r text;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon','authenticated'] LOOP
    IF has_table_privilege(r,'public.cet_recovery_identities','SELECT,INSERT,UPDATE,DELETE')
      OR has_table_privilege(r,'public.cet_password_reset_codes','SELECT,INSERT,UPDATE,DELETE')
      OR has_function_privilege(r,'public.cet_request_password_reset(text,text)','EXECUTE')
      OR has_function_privilege(r,'public.cet_complete_password_reset(text,text,text)','EXECUTE')
      OR has_function_privilege(r,'public.cet_issue_session(uuid,bigint,text,timestamptz)','EXECUTE') THEN
      RAISE EXCEPTION 'Public recovery permission exists';
    END IF;
  END LOOP;
  IF has_table_privilege('service_role','public.cet_recovery_identities','INSERT,UPDATE,DELETE,TRUNCATE') THEN
    RAISE EXCEPTION 'Service role may not approve recovery identities';
  END IF;
END $$;
COMMIT;
