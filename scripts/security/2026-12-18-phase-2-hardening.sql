-- Apply ONLY after the phase 2 server code is live and authenticated workflows tested.
BEGIN;
SET LOCAL lock_timeout = '3s';
-- Fail closed if production no longer matches the captured rollback baseline.
DO $$
DECLARE t text; r record;
BEGIN
  IF NOT (SELECT rolbypassrls FROM pg_roles WHERE rolname='service_role') THEN
    RAISE EXCEPTION 'Service role cannot bypass RLS';
  END IF;
  FOREACH t IN ARRAY ARRAY['blogs','exam_categories','exams','questions','study_materials','subjects','test_attempts','test_results','tests','topics','user_answers'] LOOP
    SELECT c.oid, c.relrowsecurity, c.relforcerowsecurity, c.relacl::text AS acl
      INTO STRICT r FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
      WHERE n.nspname='public' AND c.relname=t AND c.relkind='r';
    IF r.relrowsecurity OR r.relforcerowsecurity OR
       r.acl IS DISTINCT FROM '{postgres=arwdDxtm/postgres,anon=arwd/postgres,authenticated=arwd/postgres,service_role=arwdDxtm/postgres}'
       OR EXISTS (SELECT 1 FROM pg_policy WHERE polrelid=r.oid)
       OR EXISTS (SELECT 1 FROM pg_attribute WHERE attrelid=r.oid AND attacl IS NOT NULL) THEN
      RAISE EXCEPTION 'Unexpected ACL/RLS baseline for %; no changes applied',t;
    END IF;
  END LOOP;
END $$;

ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_answers ENABLE ROW LEVEL SECURITY;

-- Public browser catalog: read-only, active catalog content.
REVOKE INSERT, UPDATE, DELETE ON public.exam_categories, public.exams, public.tests FROM anon, authenticated;
CREATE POLICY cet_catalog_active_categories ON public.exam_categories FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY cet_catalog_exams ON public.exams FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.exam_categories c WHERE c.id = exams.category_id AND c.is_active = true));
CREATE POLICY cet_catalog_active_tests ON public.tests FOR SELECT TO anon, authenticated USING (is_active = true);

-- Private records and all question/answer access go through guarded server functions.
REVOKE ALL PRIVILEGES ON public.blogs, public.questions, public.study_materials, public.subjects, public.test_attempts, public.test_results, public.topics, public.user_answers FROM anon, authenticated;
-- Validate the effective permissions before the transaction commits.
DO $$
DECLARE t text; role_name text; catalog boolean; rel regclass;
BEGIN
  FOREACH t IN ARRAY ARRAY['blogs','exam_categories','exams','questions','study_materials','subjects','test_attempts','test_results','tests','topics','user_answers'] LOOP
    rel := format('public.%I',t)::regclass;
    catalog := t IN ('exam_categories','exams','tests');
    IF NOT (SELECT relrowsecurity FROM pg_class WHERE oid=rel) THEN
      RAISE EXCEPTION 'RLS not enabled: %',t;
    END IF;
    IF NOT (SELECT count(*) = 4 FROM unnest(ARRAY['SELECT','INSERT','UPDATE','DELETE']) AS p(priv)
            WHERE has_table_privilege('service_role',rel,p.priv)) THEN
      RAISE EXCEPTION 'Server access regression on %',t;
    END IF;
    FOREACH role_name IN ARRAY ARRAY['anon','authenticated'] LOOP
      IF has_table_privilege(role_name,rel,'SELECT') IS DISTINCT FROM catalog
        OR has_table_privilege(role_name,rel,'INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
        OR (NOT catalog AND has_any_column_privilege(role_name,rel,'SELECT')) THEN
        RAISE EXCEPTION 'Unexpected permissions for % on %',role_name,t;
      END IF;
    END LOOP;
  END LOOP;
END $$;

COMMIT;
