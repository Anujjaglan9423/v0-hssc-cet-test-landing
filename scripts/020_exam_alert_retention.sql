-- Apply only after approval. Does not schedule or delete anything.
-- Public tables are service-only, RLS enabled; not readable by browser clients.
create table if not exists public.exam_alert_retention_review (
  alert_id uuid primary key references public.blogs(id) on delete cascade,
  reviewed_snapshot jsonb not null,
  official_date date not null,
  retain_through date not null,
  evidence text not null check (length(trim(evidence)) >= 20),
  reviewed_at timestamptz not null default now(),
  check (retain_through >= official_date)
);
create table if not exists public.exam_alert_archive (
  alert_id uuid primary key,
  slug text not null,
  source_url text not null,
  snapshot jsonb not null,
  evidence text not null,
  archived_at timestamptz not null default now()
);
create index if not exists exam_alert_archive_source_slug_idx on public.exam_alert_archive(source_url, slug);
alter table public.exam_alert_retention_review enable row level security;
alter table public.exam_alert_archive enable row level security;
revoke all on public.exam_alert_retention_review, public.exam_alert_archive from public, anon, authenticated;
grant select, insert, update, delete on public.exam_alert_retention_review to service_role;
grant select, insert on public.exam_alert_archive to service_role;

-- An editor records an exact row snapshot only after checking ALL dates,
-- any subsequent corrigenda, and that no open-ended stage needs retention.
-- Missing/changed/uncertain reviews never qualify. Use India calendar days.
create or replace function public.cleanup_expired_exam_alerts(dry_run boolean default true)
returns table(alert_id uuid, slug text, action text)
language plpgsql security invoker set search_path = ''
as $$
declare
  candidate record;
  today_ist date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if dry_run is null then raise exception 'dry_run must be explicit'; end if;
  for candidate in
    select b.id, b.slug as candidate_slug, b.featured_image_url, to_jsonb(b) as snapshot, r.evidence
    from public.blogs b join public.exam_alert_retention_review r on r.alert_id=b.id
    where b.category='Exam Alert' and b.status='publish'
      and b.created_at is not null and b.featured_image_url is not null
      and b.created_at < now() - interval '30 days'
      and r.official_date < today_ist - 30
      and r.retain_through < today_ist
      and r.reviewed_at <= now()
      and r.reviewed_snapshot = to_jsonb(b)
      and not exists (select 1 from public.exam_alert_archive a where a.alert_id=b.id)
    order by b.created_at, b.id limit 100
    for update of b, r skip locked
  loop
    if not dry_run then
      insert into public.exam_alert_archive(alert_id,slug,source_url,snapshot,evidence)
        values(candidate.id,candidate.candidate_slug,candidate.featured_image_url,candidate.snapshot,candidate.evidence);
      delete from public.blogs b where b.id=candidate.id and b.category='Exam Alert' and to_jsonb(b)=candidate.snapshot;
      if not found then raise exception 'Alert changed; archive/delete rolled back'; end if;
    end if;
    alert_id := candidate.id; slug := candidate.candidate_slug;
    action := case when dry_run then 'eligible' else 'archived_and_deleted' end;
    return next;
  end loop;
end;
$$;
revoke all on function public.cleanup_expired_exam_alerts(boolean) from public, anon, authenticated;
grant execute on function public.cleanup_expired_exam_alerts(boolean) to service_role;
