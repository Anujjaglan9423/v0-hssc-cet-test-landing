-- MANUAL, UNAPPLIED candidate. Test in disposable PostgreSQL/Supabase first.
-- Apply before deploying the code that calls cet_take_auth_attempt.
BEGIN;
SET LOCAL lock_timeout = '3s';
CREATE TABLE public.cet_auth_rate_windows (
  scope text NOT NULL CHECK (scope IN ('login:global','login:client','login:account','signup:global','signup:client','signup:account','reset-request:global','reset-request:client','reset-request:account','reset-confirm:global','reset-confirm:client','reset-confirm:account')),
  bucket_key text NOT NULL CHECK (bucket_key ~ '^[0-9a-f]{64}$' OR (scope IN ('login:global','signup:global','reset-request:global','reset-confirm:global') AND bucket_key = 'global')),
  attempts integer NOT NULL CHECK (attempts BETWEEN 1 AND 300),
  expires_at timestamptz NOT NULL,
  PRIMARY KEY (scope, bucket_key)
);
CREATE INDEX cet_auth_rate_expiry_idx ON public.cet_auth_rate_windows (expires_at);
ALTER TABLE public.cet_auth_rate_windows ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.cet_auth_rate_windows FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cet_auth_rate_windows TO service_role;

-- Internal invoker helper. All parameters come from the restricted RPC below.
-- A unique row and conditional UPSERT make concurrent increments atomic.
CREATE FUNCTION public.cet_take_rate_window(p_scope text, p_key text, p_limit integer, p_seconds integer)
RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_attempts integer;
BEGIN
  IF p_scope IS NULL OR p_key IS NULL OR p_limit IS NULL OR p_limit NOT BETWEEN 1 AND 300
     OR p_seconds IS NULL OR p_seconds NOT BETWEEN 1 AND 900 THEN RETURN false; END IF;
  INSERT INTO public.cet_auth_rate_windows AS w (scope, bucket_key, attempts, expires_at)
  VALUES (p_scope, p_key, 1, v_now + pg_catalog.make_interval(secs => p_seconds))
  ON CONFLICT (scope, bucket_key) DO UPDATE SET
    attempts = CASE WHEN w.expires_at <= v_now THEN 1 ELSE w.attempts + 1 END,
    expires_at = CASE WHEN w.expires_at <= v_now THEN EXCLUDED.expires_at ELSE w.expires_at END
  WHERE w.expires_at <= v_now OR w.attempts < p_limit
  RETURNING attempts INTO v_attempts;
  -- Once per fresh global window, prune a bounded number of stale hashes for
  -- that action. Skip locked rows; never delay auth for cleanup. An idle
  -- installation still needs a separately scheduled retention job.
  IF v_attempts = 1 AND p_scope IN ('login:global','signup:global','reset-request:global','reset-confirm:global') THEN
    DELETE FROM public.cet_auth_rate_windows AS expired
      WHERE (expired.scope,expired.bucket_key) IN (
        SELECT w.scope,w.bucket_key FROM public.cet_auth_rate_windows AS w
        WHERE w.expires_at < v_now - interval '1 day'
          AND w.scope LIKE pg_catalog.split_part(p_scope,':',1) || ':%'
        ORDER BY w.expires_at LIMIT 1000 FOR UPDATE SKIP LOCKED
      );
  END IF;
  RETURN v_attempts IS NOT NULL;
END;
$$;

CREATE FUNCTION public.cet_take_auth_attempt(p_action text, p_client_key text, p_account_key text)
RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE
  v_global integer;
  v_client integer;
  v_account integer;
  v_client_seconds integer;
  v_account_seconds integer;
BEGIN
  IF p_action IS NULL OR p_action NOT IN ('login','signup','reset-request','reset-confirm')
     OR p_client_key IS NULL OR p_client_key !~ '^[0-9a-f]{64}$'
     OR p_account_key IS NULL OR p_account_key !~ '^[0-9a-f]{64}$' THEN
    RETURN false;
  END IF;
  IF p_action = 'login' THEN
    v_global := 300; v_client := 45; v_account := 10;
    v_client_seconds := 300; v_account_seconds := 900;
  ELSIF p_action = 'signup' THEN
    v_global := 60; v_client := 12; v_account := 3;
    v_client_seconds := 900; v_account_seconds := 900;
  ELSIF p_action = 'reset-request' THEN
    v_global := 30; v_client := 8; v_account := 3;
    v_client_seconds := 900; v_account_seconds := 900;
  ELSE
    v_global := 60; v_client := 15; v_account := 5;
    v_client_seconds := 900; v_account_seconds := 900;
  END IF;
  -- Global first bounds expensive work and prevents unlimited attacker-created
  -- account keys. Count attempts even when a subsequent narrower limit denies.
  IF NOT public.cet_take_rate_window(p_action || ':global', 'global', v_global, 60) THEN RETURN false; END IF;
  IF NOT public.cet_take_rate_window(p_action || ':client', p_client_key, v_client, v_client_seconds) THEN RETURN false; END IF;
  RETURN public.cet_take_rate_window(p_action || ':account', p_account_key, v_account, v_account_seconds);
END;
$$;

REVOKE ALL ON FUNCTION public.cet_take_rate_window(text,text,integer,integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cet_take_auth_attempt(text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cet_take_rate_window(text,text,integer,integer), public.cet_take_auth_attempt(text,text,text) TO service_role;

-- Retention job must run server-side (do not expose a public endpoint).
-- DELETE FROM public.cet_auth_rate_windows WHERE expires_at < now() - interval '1 day';
-- Pre-release gate: configure a scheduled cleanup, verify its execution, and tune
-- global/client budgets against synthetic concurrent login load.
DO $$
DECLARE role_name text;
BEGIN
  FOREACH role_name IN ARRAY ARRAY['anon','authenticated'] LOOP
    IF has_table_privilege(role_name,'public.cet_auth_rate_windows','SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
      OR has_function_privilege(role_name,'public.cet_take_rate_window(text,text,integer,integer)','EXECUTE')
      OR has_function_privilege(role_name,'public.cet_take_auth_attempt(text,text,text)','EXECUTE') THEN
      RAISE EXCEPTION 'Unexpected browser role rate limit privilege';
    END IF;
  END LOOP;
  IF NOT has_function_privilege('service_role','public.cet_take_auth_attempt(text,text,text)','EXECUTE')
    OR NOT has_table_privilege('service_role','public.cet_auth_rate_windows','SELECT')
    OR NOT has_table_privilege('service_role','public.cet_auth_rate_windows','INSERT')
    OR NOT has_table_privilege('service_role','public.cet_auth_rate_windows','UPDATE') THEN
    RAISE EXCEPTION 'Required server role permissions missing';
  END IF;
END;
$$;
COMMIT;
