-- Proposed retention schedule for @cet__test only. Apply after explicit approval.
-- UTC 18:45 = 00:15 IST. No Auth or student-account changes.
-- Existing foreign-key cascades remove CRM replies and attribution records.
SELECT cron.schedule(
  'cettest-instagram-crm-retention',
  '45 18 * * *',
  $retention$
    DELETE FROM public.instagram_conversion_links AS l
      USING public.instagram_leads AS lead
      WHERE l.lead_id = lead.id
        AND lead.account_id = '17841479842116420'
        AND l.expires_at <= now();
    DELETE FROM public.instagram_events
      WHERE account_id = '17841479842116420'
        AND occurred_at < now() - interval '90 days';
    DELETE FROM public.instagram_leads AS lead
      WHERE lead.account_id = '17841479842116420'
        AND lead.last_seen_at < now() - interval '90 days'
        AND NOT EXISTS (
          SELECT 1 FROM public.instagram_conversions AS c
            WHERE c.lead_id = lead.id
              AND c.converted_at >= now() - interval '90 days'
        );
  $retention$
);
