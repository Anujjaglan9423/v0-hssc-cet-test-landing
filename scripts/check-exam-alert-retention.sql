-- Staging only: run with 020 in a transaction and roll back.
do $test$
declare
 old_id uuid := gen_random_uuid(); active_id uuid := gen_random_uuid(); draft_id uuid := gen_random_uuid(); no_source_id uuid := gen_random_uuid(); fresh_id uuid := gen_random_uuid(); boundary_id uuid := gen_random_uuid(); blog_id uuid := gen_random_uuid();
 n int;
begin
 insert into public.blogs(id,title,slug,description,category,featured_image_url,status,created_at)
 select id,'Retention fixture','strict-fixture-'||id,description,cat,source,st,created
 from (values
 (old_id,'Exam Alert','publish',now()-interval '721 hours','https://hssc.gov.in/test/'||old_id,'closed'),
 (active_id,'Exam Alert','publish',now()-interval '45 days','https://hssc.gov.in/test/'||active_id,'Active deadline 2099-01-01'),
 (draft_id,'Exam Alert','draft',now()-interval '31 days','https://hssc.gov.in/test/'||draft_id,'draft'),
 (no_source_id,'Exam Alert','publish',now()-interval '31 days',null,'no source'),
 (fresh_id,'Exam Alert','publish',now()-interval '719 hours','https://hssc.gov.in/test/'||fresh_id,'recent'),
 (boundary_id,'Exam Alert','publish',now()-interval '720 hours','https://hssc.gov.in/test/'||boundary_id,'exact 30 days'),
 (blog_id,'General','publish',now()-interval '45 days','https://hssc.gov.in/test/'||blog_id,'unrelated')
 ) as f(id,cat,st,created,source,description);
 select count(*) into n from public.cleanup_expired_exam_alerts(true) where alert_id in(old_id,active_id,draft_id,no_source_id);
 if n<>4 or (select count(*) from public.blogs where id in(old_id,active_id,draft_id,no_source_id))<>4 then raise exception 'dry run failed: %',n; end if;
 select count(*) into n from public.cleanup_expired_exam_alerts(false) where alert_id in(old_id,active_id,draft_id,no_source_id);
 if n<>4 or exists(select 1 from public.blogs where id in(old_id,active_id,draft_id,no_source_id)) then raise exception 'strict deletion failed: %',n; end if;
 if (select count(*) from public.exam_alert_tombstones where alert_id in(old_id,active_id,draft_id,no_source_id))<>4 then raise exception 'tombstones failed'; end if;
 if (select count(*) from public.blogs where id in(fresh_id,boundary_id,blog_id))<>3 then raise exception 'recent/boundary/non-alert lost'; end if;
 if (select count(*) from public.cleanup_expired_exam_alerts(false) where alert_id in(old_id,active_id,draft_id,no_source_id))<>0 then raise exception 'not idempotent'; end if;
 if has_table_privilege('anon','public.exam_alert_tombstones','SELECT') or has_function_privilege('authenticated','public.cleanup_expired_exam_alerts(boolean)','EXECUTE') then raise exception 'private privileges leaked'; end if;
end $test$;
