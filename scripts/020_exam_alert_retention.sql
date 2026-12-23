-- Strict 30-day retention. No content snapshots or backups are created.
-- Tombstones store only identifiers needed to prevent rediscovery.
create table if not exists public.exam_alert_tombstones (
  alert_id uuid primary key,
  slug text,
  source_url text,
  deleted_at timestamptz not null default now()
);
create index if not exists exam_alert_tombstones_source_idx on public.exam_alert_tombstones(source_url);
alter table public.exam_alert_tombstones enable row level security;
revoke all on public.exam_alert_tombstones from public, anon, authenticated;
grant select, insert on public.exam_alert_tombstones to service_role;

create or replace function public.cleanup_expired_exam_alerts(dry_run boolean default true)
returns table(alert_id uuid, slug text, action text)
language plpgsql security invoker set search_path = ''
as $$
declare
  cutoff timestamptz := now() - interval '720 hours';
begin
  if dry_run is null then raise exception 'dry_run must be explicit'; end if;
  if dry_run then
    return query select b.id, b.slug, 'eligible'::text from public.blogs b
      where b.category='Exam Alert' and b.created_at < cutoff
      order by b.created_at,b.id;
    return;
  end if;
  -- Atomic delete plus identifier-only tombstone. No deadline or status exception.
  return query
    with removed as (
      delete from public.blogs b
      where b.category='Exam Alert' and b.created_at < cutoff
      returning b.id, b.slug, b.featured_image_url
    ), recorded as (
      insert into public.exam_alert_tombstones as t(alert_id,slug,source_url)
      select r.id,r.slug,r.featured_image_url from removed r
      on conflict on constraint exam_alert_tombstones_pkey do nothing
      returning t.alert_id
    )
    select r.id,r.slug,'deleted'::text from removed r;
end;
$$;
revoke all on function public.cleanup_expired_exam_alerts(boolean) from public, anon, authenticated;
grant execute on function public.cleanup_expired_exam_alerts(boolean) to service_role;
