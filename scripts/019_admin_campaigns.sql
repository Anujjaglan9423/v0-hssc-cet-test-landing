BEGIN;

CREATE TABLE public.student_campaigns (
  id uuid PRIMARY KEY,
  created_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  email_subject text,
  email_body text,
  whatsapp_template text,
  whatsapp_language text,
  CHECK ((email_subject IS NULL) = (email_body IS NULL)),
  CHECK ((whatsapp_template IS NULL) = (whatsapp_language IS NULL)),
  CHECK (email_subject IS NOT NULL OR whatsapp_template IS NOT NULL)
);

CREATE TABLE public.student_campaign_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES public.student_campaigns(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.users(id) ON DELETE SET NULL,
  channel text NOT NULL CHECK (channel IN ('email', 'whatsapp')),
  destination_hash bytea NOT NULL,
  status text NOT NULL DEFAULT 'queued'
    CHECK (status IN ('queued', 'sending', 'accepted', 'failed', 'skipped', 'unverified')),
  claimed_at timestamptz,
  UNIQUE (campaign_id, channel, destination_hash)
);

CREATE INDEX student_campaign_delivery_status
  ON public.student_campaign_deliveries (campaign_id, status, id);

ALTER TABLE public.student_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_campaign_deliveries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.student_campaigns, public.student_campaign_deliveries FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.student_campaigns, public.student_campaign_deliveries TO service_role;

-- Match the phone formats accepted by Student Settings so a changed number is never used.
CREATE FUNCTION public.student_campaign_phone(p_phone text)
RETURNS text LANGUAGE sql IMMUTABLE STRICT SET search_path = '' AS $$
  WITH phone AS (
    SELECT regexp_replace(p_phone, '^[[:space:]]+|[[:space:]]+$', '', 'g') AS raw,
           regexp_replace(p_phone, '[^0-9]', '', 'g') AS digits
  ), numbers AS (
    SELECT raw,
           regexp_replace(digits, '^(0091|91|0)(?=[6-9][0-9]{9}$)', '') AS local_number,
           CASE WHEN raw LIKE '+%' THEN digits WHEN raw LIKE '00%' THEN substr(digits, 3) END AS international
    FROM phone
  )
  SELECT CASE
    WHEN raw !~ '^([+]|00)?[0-9[:space:]().-]+$' THEN NULL
    WHEN local_number ~ '^[6-9][0-9]{9}$' THEN '+91' || local_number
    WHEN international ~ '^[1-9][0-9]{7,14}$' THEN '+' || international
  END
  FROM numbers;
$$;

CREATE VIEW public.student_campaign_audience WITH (security_invoker = true) AS
SELECT user_id, 'email'::text AS channel, email AS destination
FROM public.student_email_campaign_recipients
UNION ALL
SELECT student.id, 'whatsapp'::text, preference.destination
FROM public.student_communication_preferences AS preference
JOIN public.users AS student ON student.id = preference.user_id
WHERE preference.channel = 'whatsapp'
  AND preference.consent_version = 'student-updates-v1'
  AND preference.opted_in_at IS NOT NULL
  AND preference.opted_out_at IS NULL
  AND student.role = 'student'
  AND public.student_campaign_phone(student.phone) = preference.destination;

CREATE VIEW public.student_campaign_audience_counts WITH (security_invoker = true) AS
SELECT channel, count(DISTINCT destination)::integer AS recipients
FROM public.student_campaign_audience
GROUP BY channel;

CREATE VIEW public.student_campaign_progress WITH (security_invoker = true) AS
SELECT campaign_id, channel, status, count(*)::integer AS recipients
FROM public.student_campaign_deliveries
GROUP BY campaign_id, channel, status;

REVOKE ALL ON public.student_campaign_audience, public.student_campaign_audience_counts,
  public.student_campaign_progress FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.student_campaign_audience, public.student_campaign_audience_counts,
  public.student_campaign_progress TO service_role;

CREATE FUNCTION public.start_student_campaign(
  p_id uuid, p_admin uuid, p_email_subject text, p_email_body text,
  p_whatsapp_template text, p_whatsapp_language text
)
RETURNS text LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  -- Serialize starts across admin tabs and keep a repeated request idempotent.
  PERFORM pg_advisory_xact_lock(hashtext('start_student_campaign'));
  IF EXISTS (SELECT 1 FROM public.student_campaigns WHERE id = p_id) THEN
    RETURN 'started';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.student_campaign_deliveries WHERE status IN ('queued', 'sending')
  ) THEN
    RETURN 'active';
  END IF;

  INSERT INTO public.student_campaigns (id, created_by, email_subject, email_body, whatsapp_template, whatsapp_language)
  VALUES (p_id, p_admin, p_email_subject, p_email_body, p_whatsapp_template, p_whatsapp_language);

  INSERT INTO public.student_campaign_deliveries (campaign_id, user_id, channel, destination_hash)
  SELECT DISTINCT ON (channel, destination) p_id, user_id, channel, sha256(convert_to(destination, 'UTF8'))
  FROM public.student_campaign_audience
  WHERE (channel = 'email' AND p_email_subject IS NOT NULL)
     OR (channel = 'whatsapp' AND p_whatsapp_template IS NOT NULL)
  ORDER BY channel, destination, user_id;

  IF NOT FOUND THEN
    DELETE FROM public.student_campaigns WHERE id = p_id;
    RETURN 'empty';
  END IF;

  RETURN 'started';
END;
$$;

CREATE FUNCTION public.claim_student_campaign_batch(p_campaign_id uuid)
RETURNS TABLE (id uuid, channel text, destination text)
LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  PERFORM 1 FROM public.student_campaigns WHERE student_campaigns.id = p_campaign_id FOR UPDATE;
  IF NOT FOUND THEN RETURN; END IF;

  -- An interrupted provider request can have been accepted. Never claim those messages again.
  UPDATE public.student_campaign_deliveries AS delivery
  SET status = 'unverified'
  WHERE delivery.campaign_id = p_campaign_id
    AND delivery.status = 'sending'
    AND delivery.claimed_at < clock_timestamp() - interval '2 minutes';

  IF EXISTS (
    SELECT 1 FROM public.student_campaign_deliveries AS delivery
    WHERE delivery.campaign_id = p_campaign_id AND delivery.status = 'sending'
  ) THEN
    RETURN;
  END IF;

  RETURN QUERY
  WITH batch AS (
    SELECT delivery.id
    FROM public.student_campaign_deliveries AS delivery
    WHERE delivery.campaign_id = p_campaign_id AND delivery.status = 'queued'
    ORDER BY delivery.id
    LIMIT 5
  ), claimed AS (
    UPDATE public.student_campaign_deliveries AS delivery
    SET status = 'sending', claimed_at = clock_timestamp()
    FROM batch
    WHERE delivery.id = batch.id
    RETURNING delivery.id, delivery.channel, delivery.user_id, delivery.destination_hash
  )
  SELECT claimed.id, claimed.channel, audience.destination
  FROM claimed
  LEFT JOIN public.student_campaign_audience AS audience
    ON audience.user_id = claimed.user_id AND audience.channel = claimed.channel
    AND sha256(convert_to(audience.destination, 'UTF8')) = claimed.destination_hash;
END;
$$;

CREATE FUNCTION public.finish_student_campaign_batch(p_campaign_id uuid, p_results jsonb)
RETURNS void LANGUAGE sql SET search_path = '' AS $$
  UPDATE public.student_campaign_deliveries AS delivery
  SET status = result.status
  FROM jsonb_to_recordset(p_results) AS result(id uuid, status text)
  WHERE delivery.campaign_id = p_campaign_id AND delivery.id = result.id
    AND delivery.status = 'sending'
    AND result.status IN ('accepted', 'failed', 'skipped', 'unverified');
$$;

REVOKE ALL ON FUNCTION public.student_campaign_phone(text),
  public.start_student_campaign(uuid, uuid, text, text, text, text),
  public.claim_student_campaign_batch(uuid), public.finish_student_campaign_batch(uuid, jsonb)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.student_campaign_phone(text),
  public.start_student_campaign(uuid, uuid, text, text, text, text),
  public.claim_student_campaign_batch(uuid), public.finish_student_campaign_batch(uuid, jsonb) TO service_role;
-- The start function removes a draft row if the audience changed to zero.
GRANT DELETE ON public.student_campaigns TO service_role;

COMMIT;
