-- Staging only; run in a transaction with 020 SQL loaded, then rollback.

do $test$
declare
 old_id uuid := gen_random_uuid(); active_id uuid := gen_random_uuid(); unknown_id uuid := gen_random_uuid(); edited_id uuid := gen_random_uuid(); fresh_id uuid := gen_random_uuid(); blog_id uuid := gen_random_uuid(); draft_id uuid := gen_random_uuid();
 n int; today date := (now() at time zone 'Asia/Kolkata')::date;
begin
 insert into public.blogs (id,title,slug,description,category,featured_image_url,status,created_at)
 select id,'Retention fixture','retention-fixture-'||id,'fixture',cat,'https://hssc.gov.in/test/'||id,st,created
 from (values (old_id,'Exam Alert','publish',now()-interval '45 days'),(active_id,'Exam Alert','publish',now()-interval '45 days'),(unknown_id,'Exam Alert','publish',now()-interval '45 days'),(edited_id,'Exam Alert','publish',now()-interval '45 days'),(fresh_id,'Exam Alert','publish',now()-interval '3 days'),(blog_id,'General','publish',now()-interval '45 days'),(draft_id,'Exam Alert','draft',now()-interval '45 days')) as f(id,cat,st,created);
 insert into public.exam_alert_retention_review(alert_id,reviewed_snapshot,official_date,retain_through,evidence)
 select id,to_jsonb(b),today-45,case when id=active_id then today+3 else today-1 end,'Synthetic official verification fixture'
 from public.blogs b where id in (old_id,active_id,edited_id,fresh_id,blog_id,draft_id);
 update public.blogs set title='Edited after verification' where id=edited_id;
 select count(*) into n from public.cleanup_expired_exam_alerts(true);
 if n<>1 or not exists(select 1 from public.blogs where id=old_id) then raise exception 'dry run failed: %',n; end if;
 select count(*) into n from public.cleanup_expired_exam_alerts(false);
 if n<>1 or exists(select 1 from public.blogs where id=old_id) or not exists(select 1 from public.exam_alert_archive where alert_id=old_id and snapshot->>'id'=old_id::text) then raise exception 'archive failed'; end if;
 if (select count(*) from public.blogs where id in(active_id,unknown_id,edited_id,fresh_id,blog_id,draft_id))<>6 then raise exception 'protected rows lost'; end if;
 if (select count(*) from public.cleanup_expired_exam_alerts(false))<>0 then raise exception 'not idempotent'; end if;
 if has_table_privilege('anon','public.exam_alert_archive','SELECT') or has_function_privilege('authenticated','public.cleanup_expired_exam_alerts(boolean)','EXECUTE') then raise exception 'private privileges leaked'; end if;
 insert into public.blogs select (jsonb_populate_record(null::public.blogs,snapshot)).* from public.exam_alert_archive where alert_id=old_id;
 if not exists(select 1 from public.blogs where id=old_id) then raise exception 'restore failed'; end if;
end $test$;
