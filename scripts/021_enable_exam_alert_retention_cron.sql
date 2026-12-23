-- Run after staging and latest application build pass and user authorizes production.
-- Midnight India time = 18:30 UTC. Stop rather than guess if timezone differs.
create extension if not exists pg_cron;
do $$ begin
  if current_setting('cron.timezone',true) not in ('GMT','UTC','Etc/UTC') then
    raise exception 'Unexpected cron.timezone; do not schedule';
  end if;
end $$;
select cron.schedule('cettest-expired-alert-cleanup','30 18 * * *',$$select * from public.cleanup_expired_exam_alerts(false);$$);
