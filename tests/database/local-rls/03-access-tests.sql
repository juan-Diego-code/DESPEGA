\set ON_ERROR_STOP on

\if :{?fixtures_only}
-- Validación de fixtures en una conexión privilegiada separada; no modifica grants ni policies.
DO $$
DECLARE
  profile_rows integer;
  progress_rows integer;
BEGIN
  SELECT count(*) INTO profile_rows FROM public.profiles;
  IF profile_rows <> 2 OR EXISTS (
    SELECT user_id FROM public.profiles
    EXCEPT SELECT expected.user_id FROM (VALUES
      ('10000000-0000-4000-8000-000000000001'::uuid),
      ('20000000-0000-4000-8000-000000000002'::uuid)
    ) AS expected(user_id)
  ) THEN RAISE EXCEPTION 'Profiles fixtures must be exactly the two expected students'; END IF;

  SELECT count(*) INTO progress_rows FROM public.lesson_progress;
  IF progress_rows <> 2 OR EXISTS (
    SELECT user_id, lesson_version_id FROM public.lesson_progress
    EXCEPT SELECT expected.user_id, expected.lesson_version_id FROM (VALUES
      ('10000000-0000-4000-8000-000000000001'::uuid, 'a0000000-0000-4000-8000-000000000001'::uuid),
      ('20000000-0000-4000-8000-000000000002'::uuid, 'b0000000-0000-4000-8000-000000000002'::uuid)
    ) AS expected(user_id, lesson_version_id)
  ) THEN RAISE EXCEPTION 'Lesson progress fixtures must be exactly the two expected students/rows'; END IF;
END
$$;
\else
BEGIN;
SELECT set_config('despega.expected_runner', :'role_runner', false);
DO $$
BEGIN
  IF COALESCE((SELECT rolsuper OR rolbypassrls FROM pg_roles WHERE rolname = current_user), true) THEN
    RAISE EXCEPTION 'Access tests must not run as superuser or BYPASSRLS role';
  END IF;
  IF current_user <> current_setting('despega.expected_runner') THEN
    RAISE EXCEPTION 'Unexpected test connection role: %', current_user;
  END IF;
END
$$;

SET ROLE :"role_authenticated";
SELECT set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', false);

DO $$
DECLARE
  row_count integer;
BEGIN
  SELECT count(*) INTO row_count FROM public.profiles;
  IF row_count <> 1 OR NOT EXISTS (SELECT 1 FROM public.profiles WHERE user_id = auth.uid()) THEN
    RAISE EXCEPTION 'Student A must see exactly their own profile';
  END IF;

  SELECT count(*) INTO row_count FROM public.lesson_progress;
  IF row_count <> 1 OR NOT EXISTS (SELECT 1 FROM public.lesson_progress WHERE user_id = auth.uid()) THEN
    RAISE EXCEPTION 'Student A must see exactly their own progress';
  END IF;

  UPDATE public.profiles SET display_name = 'Nombre ficticio actualizado' WHERE user_id = auth.uid();
  GET DIAGNOSTICS row_count = ROW_COUNT;
  IF row_count <> 1 THEN RAISE EXCEPTION 'Student A could not update own profile'; END IF;

  UPDATE public.profiles SET display_name = 'Intento ajeno' WHERE user_id = '20000000-0000-4000-8000-000000000002';
  GET DIAGNOSTICS row_count = ROW_COUNT;
  IF row_count <> 0 THEN RAISE EXCEPTION 'Student A updated another profile'; END IF;

  INSERT INTO public.lesson_progress (user_id, lesson_version_id, status)
  VALUES (auth.uid(), 'a0000000-0000-4000-8000-000000000003', 'in_progress');

  IF NOT has_column_privilege(current_user, 'public.profiles', 'user_id', 'INSERT')
     OR NOT has_column_privilege(current_user, 'public.profiles', 'display_name', 'INSERT') THEN
    RAISE EXCEPTION 'Required profiles INSERT grants are missing; the following denial cannot be attributed to RLS';
  END IF;

  BEGIN
    INSERT INTO public.profiles (user_id, display_name)
    VALUES ('20000000-0000-4000-8000-000000000003', 'Inserción ajena');
    RAISE EXCEPTION 'Student A inserted a profile for another owner';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    INSERT INTO public.lesson_progress (user_id, lesson_version_id, status)
    VALUES ('20000000-0000-4000-8000-000000000002', 'b0000000-0000-4000-8000-000000000003', 'in_progress');
    RAISE EXCEPTION 'Student A inserted progress for another owner';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    UPDATE public.profiles SET user_id = '30000000-0000-4000-8000-000000000003'
    WHERE user_id = auth.uid();
    RAISE EXCEPTION 'Student A changed profile ownership';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    UPDATE public.lesson_progress
    SET user_id = '20000000-0000-4000-8000-000000000002'
    WHERE user_id = auth.uid()
      AND lesson_version_id = 'a0000000-0000-4000-8000-000000000001';
    RAISE EXCEPTION 'Student A changed lesson progress ownership';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    DELETE FROM public.lesson_progress WHERE user_id = auth.uid();
    RAISE EXCEPTION 'Student A unexpectedly has DELETE access';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;

RESET ROLE;

SET ROLE :"role_anon";
SELECT set_config('request.jwt.claim.sub', '', false);
DO $$
DECLARE
  row_count integer;
BEGIN
  BEGIN
    SELECT count(*) INTO row_count FROM public.profiles;
    RAISE EXCEPTION 'anon unexpectedly read profiles';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.lesson_progress (user_id, lesson_version_id, status)
    VALUES ('10000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000004', 'in_progress');
    RAISE EXCEPTION 'anon unexpectedly inserted lesson progress';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END
$$;
RESET ROLE;

-- La RLS permite leer el propio perfil; repetir las comprobaciones como estudiante B
-- también prueba que el UUID del claim aísla los registros del estudiante A.
SET ROLE :"role_authenticated";
SELECT set_config('request.jwt.claim.sub', '20000000-0000-4000-8000-000000000002', false);
DO $$
DECLARE
  row_count integer;
BEGIN
  SELECT count(*) INTO row_count FROM public.profiles;
  IF row_count <> 1 OR NOT EXISTS (SELECT 1 FROM public.profiles WHERE user_id = auth.uid()) THEN
    RAISE EXCEPTION 'Student B must see exactly their own profile';
  END IF;
  SELECT count(*) INTO row_count FROM public.lesson_progress;
  IF row_count <> 1 OR NOT EXISTS (SELECT 1 FROM public.lesson_progress WHERE user_id = auth.uid()) THEN
    RAISE EXCEPTION 'Student B must see exactly their own progress';
  END IF;
END
$$;
RESET ROLE;
ROLLBACK;
\endif
