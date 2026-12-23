-- Apply only after the user approves production deletion, fresh backup,
-- verified retention decisions, and confirms cron.timezone is GMT/UTC.
-- 18:30 UTC = 00:00 IST; do not run this file during migration/test.
create extension if not exists pg_cron;
select cron.schedule('cettest-expired-alert-cleanup','30 18 * * *',$$select * from public.cleanup_expired_exam_alerts(false);$$);
-- Disable via: select cron.unschedule('cettest-expired-alert-cleanup');
