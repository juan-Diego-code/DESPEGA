\set ON_ERROR_STOP on

CREATE SCHEMA auth;
REVOKE ALL ON SCHEMA auth FROM PUBLIC;
GRANT USAGE ON SCHEMA auth TO :"role_authenticated";

CREATE FUNCTION auth.uid()
RETURNS uuid
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT NULLIF(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
REVOKE ALL ON FUNCTION auth.uid() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION auth.uid() TO :"role_authenticated";

CREATE TABLE public.profiles (
  user_id uuid PRIMARY KEY,
  display_name text,
  locale text NOT NULL DEFAULT 'es-CO',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.lesson_progress (
  user_id uuid NOT NULL,
  lesson_version_id uuid NOT NULL,
  status text NOT NULL CHECK (status IN ('not_started', 'in_progress', 'completed')),
  last_section_order integer CHECK (last_section_order IS NULL OR last_section_order > 0),
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_version_id),
  CHECK (completed_at IS NULL OR completed_at >= started_at)
);
CREATE INDEX lesson_progress_user_updated_idx
  ON public.lesson_progress (user_id, updated_at DESC);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT TO :"role_authenticated"
  USING (user_id = (SELECT auth.uid()));
CREATE POLICY profiles_insert_own ON public.profiles
  FOR INSERT TO :"role_authenticated"
  WITH CHECK (user_id = (SELECT auth.uid()));
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE TO :"role_authenticated"
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY lesson_progress_select_own ON public.lesson_progress
  FOR SELECT TO :"role_authenticated"
  USING (user_id = (SELECT auth.uid()));
CREATE POLICY lesson_progress_insert_own ON public.lesson_progress
  FOR INSERT TO :"role_authenticated"
  WITH CHECK (user_id = (SELECT auth.uid()));
CREATE POLICY lesson_progress_update_own ON public.lesson_progress
  FOR UPDATE TO :"role_authenticated"
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

REVOKE ALL ON public.profiles, public.lesson_progress FROM PUBLIC, :"role_anon";
GRANT USAGE ON SCHEMA public TO :"role_anon", :"role_authenticated";
GRANT SELECT ON public.profiles, public.lesson_progress TO :"role_authenticated";
GRANT INSERT (user_id, display_name, locale) ON public.profiles TO :"role_authenticated";
GRANT UPDATE (display_name, locale) ON public.profiles TO :"role_authenticated";
GRANT INSERT (user_id, lesson_version_id, status, last_section_order) ON public.lesson_progress TO :"role_authenticated";
GRANT UPDATE (status, last_section_order) ON public.lesson_progress TO :"role_authenticated";
