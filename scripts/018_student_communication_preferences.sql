BEGIN;

CREATE TABLE IF NOT EXISTS public.student_communication_preferences (
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  channel text NOT NULL CHECK (channel IN ('email', 'sms', 'whatsapp')),
  destination text,
  consent_version text,
  opted_in_at timestamptz,
  opted_out_at timestamptz,
  confirmed_at timestamptz,
  confirmation_hash text,
  confirmation_expires_at timestamptz,
  confirmation_requested_at timestamptz,
  PRIMARY KEY (user_id, channel),
  CHECK (opted_in_at IS NULL OR (destination IS NOT NULL AND consent_version IS NOT NULL)),
  CHECK ((confirmation_hash IS NULL) = (confirmation_expires_at IS NULL)),
  CHECK (channel = 'email' OR (
    confirmed_at IS NULL AND confirmation_hash IS NULL AND confirmation_requested_at IS NULL
  )),
  CHECK ((confirmed_at IS NULL AND confirmation_hash IS NULL)
    OR (opted_in_at IS NOT NULL AND opted_out_at IS NULL)),
  CHECK (confirmed_at IS NULL OR confirmation_hash IS NULL)
);

ALTER TABLE public.student_communication_preferences ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.student_communication_preferences FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.student_communication_preferences TO service_role;

-- Keep repeat saves idempotent and never clear confirmation for an unchanged opt-in.
CREATE OR REPLACE FUNCTION public.set_student_communication_preference(
  p_user_id uuid,
  p_channel text,
  p_destination text,
  p_enabled boolean,
  p_consent_version text
)
RETURNS void
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $$
  INSERT INTO public.student_communication_preferences AS preference (
    user_id, channel, destination, consent_version, opted_in_at, opted_out_at
  ) VALUES (
    p_user_id,
    p_channel,
    CASE WHEN p_enabled THEN p_destination END,
    CASE WHEN p_enabled THEN p_consent_version END,
    CASE WHEN p_enabled THEN now() END,
    CASE WHEN NOT p_enabled THEN now() END
  )
  ON CONFLICT (user_id, channel) DO UPDATE
  SET destination = CASE WHEN p_enabled THEN EXCLUDED.destination ELSE preference.destination END,
      consent_version = CASE WHEN p_enabled THEN EXCLUDED.consent_version ELSE preference.consent_version END,
      opted_in_at = CASE WHEN p_enabled THEN now() ELSE preference.opted_in_at END,
      opted_out_at = EXCLUDED.opted_out_at,
      confirmed_at = NULL,
      confirmation_hash = NULL,
      confirmation_expires_at = NULL
  WHERE (NOT p_enabled AND preference.opted_out_at IS NULL)
     OR (p_enabled AND (
          preference.opted_in_at IS NULL
          OR preference.opted_out_at IS NOT NULL
          OR preference.destination IS DISTINCT FROM EXCLUDED.destination
          OR preference.consent_version IS DISTINCT FROM EXCLUDED.consent_version
        ));
$$;

REVOKE ALL ON FUNCTION public.set_student_communication_preference(uuid, text, text, boolean, text)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_student_communication_preference(uuid, text, text, boolean, text)
  TO service_role;

CREATE OR REPLACE FUNCTION public.enable_student_communication_channels(
  p_user_id uuid,
  p_email text,
  p_phone text,
  p_consent_version text
)
RETURNS void
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF p_email IS NOT NULL THEN
    PERFORM public.set_student_communication_preference(p_user_id, 'email', p_email, true, p_consent_version);
  END IF;

  IF p_phone IS NOT NULL THEN
    PERFORM public.set_student_communication_preference(p_user_id, 'sms', p_phone, true, p_consent_version);
    PERFORM public.set_student_communication_preference(p_user_id, 'whatsapp', p_phone, true, p_consent_version);
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.enable_student_communication_channels(uuid, text, text, text)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.enable_student_communication_channels(uuid, text, text, text)
  TO service_role;

CREATE OR REPLACE VIEW public.student_email_campaign_recipients
WITH (security_invoker = true)
AS
SELECT preference.user_id, preference.destination AS email, preference.confirmed_at
FROM public.student_communication_preferences AS preference
JOIN public.users AS student ON student.id = preference.user_id
WHERE preference.channel = 'email'
  AND preference.consent_version = 'student-updates-v1'
  AND preference.opted_in_at IS NOT NULL
  AND preference.confirmed_at IS NOT NULL
  AND preference.opted_out_at IS NULL
  AND student.role = 'student'
  AND lower(btrim(student.email)) = preference.destination;

REVOKE ALL ON public.student_email_campaign_recipients FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.student_email_campaign_recipients TO service_role;

COMMIT;
