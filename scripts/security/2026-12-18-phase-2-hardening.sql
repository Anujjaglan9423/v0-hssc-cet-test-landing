-- Apply ONLY after the phase 2 server code is live and authenticated workflows tested.
BEGIN;
SET LOCAL lock_timeout = '3s';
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
COMMIT;
