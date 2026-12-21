-- MANUAL, UNAPPLIED migration. Test in a disposable Supabase instance first.
-- After compatible code and rotated admin credentials are verified, schedule
-- a maintenance cutover. Do not apply this to the legacy production app.
BEGIN;
SET LOCAL lock_timeout = '3s';
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role' AND rolbypassrls) THEN
    RAISE EXCEPTION 'Expected server-only service role is missing';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_attribute
    WHERE attrelid IN ('public.users'::regclass, 'public.sessions'::regclass, 'public.hssc_results'::regclass)
      AND attacl IS NOT NULL
  ) THEN
    RAISE EXCEPTION 'Unexpected column grants; inspect before proceeding';
  END IF;
END $$;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON public.users, public.sessions FROM PUBLIC, anon, authenticated;
-- Existing role-specific server access is preserved. Do not add client policies
-- based on auth.uid(): this app uses its own verified server session.
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- The result table contains candidate identifiers and category/disability fields.
-- No current data or public route uses this table. Preserve server access.
ALTER TABLE public.hssc_results ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON public.hssc_results FROM PUBLIC, anon, authenticated;
DROP POLICY IF EXISTS "Allow public read access" ON public.hssc_results;

-- Public reading of published assets remains possible; never allow browser
-- roles to write or delete shared assets. Uploads must use guarded server APIs.
DROP POLICY IF EXISTS "Authenticated delete" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated update" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated uploads" ON storage.objects;
DROP POLICY IF EXISTS "Admins can upload study materials" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete study materials from storage" ON storage.objects;

-- Explicit verification before commit; failure rolls the entire transaction back.
DO $$
DECLARE t regclass; r text; p text;
BEGIN
  FOREACH t IN ARRAY ARRAY['public.users'::regclass, 'public.sessions'::regclass, 'public.hssc_results'::regclass] LOOP
    IF NOT (SELECT relrowsecurity FROM pg_class WHERE oid=t) THEN
      RAISE EXCEPTION 'Missing RLS on %', t;
    END IF;
    FOREACH p IN ARRAY ARRAY['SELECT','INSERT','UPDATE','DELETE'] LOOP
      IF NOT has_table_privilege('service_role',t,p) THEN
        RAISE EXCEPTION 'Missing server privilege % on %', p,t;
      END IF;
    END LOOP;
    FOREACH r IN ARRAY ARRAY['anon','authenticated'] LOOP
      FOREACH p IN ARRAY ARRAY['SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'] LOOP
        IF has_table_privilege(r,t,p) THEN
          RAISE EXCEPTION 'Unexpected % % on %', r,p,t;
        END IF;
      END LOOP;
      IF has_any_column_privilege(r,t,'SELECT,INSERT,UPDATE,REFERENCES') THEN
        RAISE EXCEPTION 'Unexpected column grants for % on %', r,t;
      END IF;
    END LOOP;
  END LOOP;
  IF has_function_privilege('anon','public.handle_new_user()','EXECUTE')
    OR has_function_privilege('authenticated','public.handle_new_user()','EXECUTE') THEN
    RAISE EXCEPTION 'Unexpected public trigger execute privilege';
  END IF;
  -- Fail if any other browser-role write policy exists. Investigate instead of
  -- silently deleting policies that might belong to another application.
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects'
    AND cmd IN ('ALL','INSERT','UPDATE','DELETE') AND roles && ARRAY['public','anon','authenticated']::name[]) THEN
    RAISE EXCEPTION 'Unexpected browser-role storage write policy';
  END IF;
END $$;
COMMIT;
