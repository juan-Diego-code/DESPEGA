\set ON_ERROR_STOP on

INSERT INTO public.profiles (user_id, display_name)
VALUES
  ('10000000-0000-4000-8000-000000000001', 'Estudiante ficticio A'),
  ('20000000-0000-4000-8000-000000000002', 'Estudiante ficticio B');

INSERT INTO public.lesson_progress (user_id, lesson_version_id, status, last_section_order)
VALUES
  ('10000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000001', 'in_progress', 1),
  ('20000000-0000-4000-8000-000000000002', 'b0000000-0000-4000-8000-000000000002', 'completed', 4);
