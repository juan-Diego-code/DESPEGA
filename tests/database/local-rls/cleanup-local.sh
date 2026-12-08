#!/usr/bin/env bash
set -euo pipefail

abort() { echo "Limpieza abortada: $* No se eliminó ningún recurso." >&2; exit 1; }

if [[ $# -ne 1 ]]; then
  echo "Uso: $0 despega_rls_audit_<id> o despega_rls_run_<id>" >&2
  exit 2
fi
ID="$1"
if [[ ! "$ID" =~ ^despega_rls_(audit|run)_[a-z0-9_]{1,24}$ ]] ||
  [[ "$ID" == "despega_rls_test" || "$ID" == "postgres" || "$ID" == "template0" || "$ID" == "template1" ]]; then
  echo "ID vacío, inválido o reservado; limpieza abortada." >&2
  exit 2
fi

PSQL="/Applications/Postgres.app/Contents/Versions/17/bin/psql"
HOST="127.0.0.1"
PORT="5432"
ADMIN="postgres"
DB="$ID"
ROLE_ANON="${ID}_anon"
ROLE_AUTHENTICATED="${ID}_authenticated"
ROLE_RUNNER="${ID}_runner"
PROBE="${ID}_probe_no_rls"
RESOURCE_MARKER="DESPEGA local RLS test id=$ID"
PROBE_MARKER="DESPEGA local RLS probe id=$ID"

# El directorio canónico no depende de TMPDIR: el mismo ID siempre comparte inode.
LOCKER="/usr/bin/perl"
LOCK_DIR="/private/tmp/despega-local-rls-locks-$(id -u)"
LOCK_FILE="$LOCK_DIR/despega-local-rls-${ID}.lock"
lock_abort() { echo "Operación abortada antes de PostgreSQL: $*" >&2; exit 1; }
[[ -x "$LOCKER" && -d /private/tmp && ! -L /private/tmp ]] || lock_abort "Perl o el directorio local canónico no están disponibles."
if [[ ! -e "$LOCK_DIR" && ! -L "$LOCK_DIR" ]]; then
  (umask 077; mkdir "$LOCK_DIR") 2>/dev/null || [[ -d "$LOCK_DIR" ]] || lock_abort "No se pudo crear el directorio privado de locks."
fi
[[ -d "$LOCK_DIR" && ! -L "$LOCK_DIR" ]] || lock_abort "El directorio canónico de locks no es un directorio real."
CURRENT_UID=$(id -u)
LOCK_DIR_META=$(stat -f '%u %Lp' "$LOCK_DIR") || lock_abort "No se pudo validar el directorio de locks."
read -r LOCK_DIR_OWNER LOCK_DIR_MODE <<< "$LOCK_DIR_META"
[[ "$LOCK_DIR_OWNER" == "$CURRENT_UID" && "$LOCK_DIR_MODE" =~ ^[0-7]+$ ]] &&
  (( (8#$LOCK_DIR_MODE & 077) == 0 )) || lock_abort "El directorio de locks debe ser privado y pertenecer al usuario."
if [[ -e "$LOCK_FILE" || -L "$LOCK_FILE" ]]; then
  [[ -f "$LOCK_FILE" && ! -L "$LOCK_FILE" ]] || lock_abort "El archivo de lock no es regular."
  LOCK_FILE_META=$(stat -f '%u %Lp' "$LOCK_FILE") || lock_abort "No se pudo validar el archivo de lock."
  read -r LOCK_FILE_OWNER LOCK_FILE_MODE <<< "$LOCK_FILE_META"
  [[ "$LOCK_FILE_OWNER" == "$CURRENT_UID" && "$LOCK_FILE_MODE" =~ ^[0-7]+$ ]] &&
    (( (8#$LOCK_FILE_MODE & 077) == 0 )) || lock_abort "El archivo de lock tiene propietario o permisos inesperados."
fi

# Un descriptor del entorno solo se acepta tras comprobar inode, propietario, modo y flock.
if [[ -n "${DESPEGA_RLS_LOCK_FD:-}" ]]; then
  [[ "$DESPEGA_RLS_LOCK_FD" =~ ^[3-9][0-9]*$ ]] || lock_abort "Descriptor de lock interno inválido."
  "$LOCKER" -e '
    use strict; use warnings; use Fcntl qw(:mode :flock);
    my ($fd, $path, $uid) = @ARGV;
    open(my $lock, "<&$fd") or die "Descriptor de lock no heredado: $!\n";
    my @fd_stat = stat($lock); my @path_stat = stat($path); my @path_lstat = lstat($path);
    die "El descriptor no corresponde al lock canónico.\n"
      unless @fd_stat && @path_stat && @path_lstat && S_ISREG($fd_stat[2])
        && S_ISREG($path_lstat[2]) && $fd_stat[0] == $path_stat[0]
        && $fd_stat[1] == $path_stat[1] && $fd_stat[4] == $uid
        && ($fd_stat[2] & 0077) == 0;
    flock($lock, LOCK_EX | LOCK_NB) or die "No se pudo confirmar el lock exclusivo: $!\n";
  ' "$DESPEGA_RLS_LOCK_FD" "$LOCK_FILE" "$CURRENT_UID" || lock_abort "No se pudo demostrar que el lock exclusivo sigue abierto."
else
  umask 077
  exec "$LOCKER" -e '
    use strict; use warnings; use Fcntl qw(:DEFAULT :mode :flock O_NOFOLLOW); use Errno qw(EINTR);
    $^F = 1024;
    my $path = shift @ARGV;
    sysopen(my $lock, $path, O_CREAT | O_RDWR | O_NOFOLLOW, 0600) or die "No se pudo abrir el lock local: $!\n";
    my @fd_stat = stat($lock); my @path_stat = stat($path); my @path_lstat = lstat($path);
    die "El archivo de lock cambió o no es seguro.\n"
      unless @fd_stat && @path_stat && @path_lstat && S_ISREG($fd_stat[2])
        && S_ISREG($path_lstat[2]) && $fd_stat[0] == $path_stat[0]
        && $fd_stat[1] == $path_stat[1] && $fd_stat[4] == $<
        && ($fd_stat[2] & 0077) == 0;
    flock($lock, LOCK_EX) or die "No se pudo adquirir el lock local: $!\n";
    $ENV{DESPEGA_RLS_LOCK_FD} = fileno($lock);
    my $child_pid; my $pending_signal;
    for my $signal (qw(INT TERM HUP)) {
      my $caught_signal = $signal;
      $SIG{$signal} = sub { if ($child_pid) { kill $caught_signal, $child_pid; } else { $pending_signal = $caught_signal; } };
    }
    $child_pid = fork(); die "No se pudo iniciar el proceso protegido: $!\n" unless defined $child_pid;
    if ($child_pid == 0) { exec { $ARGV[0] } @ARGV; die "No se pudo ejecutar el proceso protegido: $!\n"; }
    kill $pending_signal, $child_pid if $pending_signal;
    while (waitpid($child_pid, 0) == -1) { next if $! == EINTR; die "No se pudo esperar el proceso protegido: $!\n"; }
    my $status = $?; exit(($status & 127) ? 128 + ($status & 127) : $status >> 8);
  ' "$LOCK_FILE" /usr/bin/env /bin/bash "$0" "$ID"
fi

[[ -x "$PSQL" ]] || abort "No se encontró psql de Postgres.app 17."

psql_admin() {
  "$PSQL" -X -w -v ON_ERROR_STOP=1 -h "$HOST" -p "$PORT" -U "$ADMIN" "$@"
}

# Preflight 1: confirmar TCP loopback, puerto y versión mayor 17.
SERVER_FACTS=$(psql_admin -d postgres -Atqc "
SELECT COALESCE(host(inet_server_addr()), '') || '|' ||
       inet_server_port() || '|' ||
       current_setting('server_version_num')::integer / 10000 || '|' ||
       current_database()
") || abort "No fue posible verificar el servidor local."
[[ "$SERVER_FACTS" == "127.0.0.1|5432|17|postgres" ]] ||
  abort "Servidor, puerto, versión o base de inspección inesperados ($SERVER_FACTS)."

# Preflight 2: la base debe existir, pertenecer a postgres y tener el marcador exacto.
DB_FACTS=$(psql_admin -v database_name="$DB" -At -f - <<'SQL'
SELECT datname || '|' || pg_get_userbyid(datdba) || '|' ||
       COALESCE(shobj_description(oid, 'pg_database'), '')
FROM pg_database
WHERE datname = :'database_name';
SQL
) || abort "No fue posible inspeccionar la base objetivo."
[[ "$DB_FACTS" == "$DB|$ADMIN|$RESOURCE_MARKER" ]] ||
  abort "La base no tiene el propietario y marcador esperados ($DB_FACTS)."

# Preflight 3: los tres roles deben conservar atributos, comentarios y membresías exactas.
ROLE_FACTS=$(psql_admin \
  -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" \
  -v role_runner="$ROLE_RUNNER" -At -f - <<'SQL'
SELECT COALESCE(string_agg(
  rolname || '|' || (CASE WHEN rolsuper THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN rolcreatedb THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN rolcreaterole THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN rolreplication THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN rolbypassrls THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN rolcanlogin THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN rolinherit THEN 'true' ELSE 'false' END) ||
  '|' || COALESCE(shobj_description(oid, 'pg_authid'), ''),
  E'\n' ORDER BY rolname
), '')
FROM pg_roles
WHERE rolname IN (:'role_anon', :'role_authenticated', :'role_runner');
SQL
) || abort "No fue posible inspeccionar los roles."
EXPECTED_ROLE_FACTS=$(printf '%s\n' \
  "$ROLE_ANON|false|false|false|false|false|false|false|$RESOURCE_MARKER" \
  "$ROLE_AUTHENTICATED|false|false|false|false|false|false|false|$RESOURCE_MARKER" \
  "$ROLE_RUNNER|false|false|false|false|false|true|false|$RESOURCE_MARKER")
[[ "$ROLE_FACTS" == "$EXPECTED_ROLE_FACTS" ]] ||
  abort "Los roles no coinciden con el nombre, atributos o marcador esperados."

ROLE_MEMBERSHIPS=$(psql_admin \
  -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" \
  -v role_runner="$ROLE_RUNNER" -At -f - <<'SQL'
SELECT COALESCE(string_agg(parent.rolname || '|' || member.rolname || '|' ||
                           (CASE WHEN m.admin_option THEN 'true' ELSE 'false' END) || '|' ||
                           (CASE WHEN m.inherit_option THEN 'true' ELSE 'false' END) || '|' ||
                           (CASE WHEN m.set_option THEN 'true' ELSE 'false' END), E'\n'
                           ORDER BY parent.rolname, member.rolname), '')
FROM pg_auth_members AS m
JOIN pg_roles AS parent ON parent.oid = m.roleid
JOIN pg_roles AS member ON member.oid = m.member
WHERE parent.rolname IN (:'role_anon', :'role_authenticated', :'role_runner')
   OR member.rolname IN (:'role_anon', :'role_authenticated', :'role_runner')
SQL
) || abort "No fue posible inspeccionar las membresías de roles."
EXPECTED_MEMBERSHIPS=$(printf '%s\n' \
  "$ROLE_ANON|$ROLE_RUNNER|false|false|true" \
  "$ROLE_AUTHENTICATED|$ROLE_RUNNER|false|false|true")
[[ "$ROLE_MEMBERSHIPS" == "$EXPECTED_MEMBERSHIPS" ]] ||
  abort "Las membresías de los roles no coinciden con las creadas por la suite."

# Preflight 4: ningún rol de la suite puede depender de objetos o ajustes externos a esta base.
EXTERNAL_DEPENDENCIES=$(psql_admin \
  -v database_name="$DB" -v role_anon="$ROLE_ANON" \
  -v role_authenticated="$ROLE_AUTHENTICATED" -v role_runner="$ROLE_RUNNER" \
  -d postgres -At -f - <<'SQL'
SELECT
  (SELECT count(*) FROM pg_shdepend
   WHERE refclassid = 'pg_authid'::regclass
     AND refobjid IN (SELECT oid FROM pg_roles
                      WHERE rolname IN (:'role_anon', :'role_authenticated', :'role_runner'))
     AND dbid <> (SELECT oid FROM pg_database WHERE datname = :'database_name'))
  +
  (SELECT count(*) FROM pg_db_role_setting
   WHERE setrole IN (SELECT oid FROM pg_roles
                     WHERE rolname IN (:'role_anon', :'role_authenticated', :'role_runner'))
     AND setdatabase <> (SELECT oid FROM pg_database WHERE datname = :'database_name'))
SQL
) || abort "No fue posible comprobar dependencias globales de los roles."
[[ "$EXTERNAL_DEPENDENCIES" == "0" ]] ||
  abort "Los roles tienen dependencias o configuración fuera de la base objetivo."

# Preflight 5: solo captura presencia y OID. La aceptación de identidad y estructura
# ocurre después, bajo ACCESS EXCLUSIVE, en la misma transacción que el DROP.
PROBE_OID=$(psql_admin -v probe="$PROBE" -d "$DB" -At -f - <<'SQL'
SELECT c.oid::text
FROM pg_namespace AS n
JOIN pg_class AS c ON c.relnamespace = n.oid
WHERE n.nspname = 'public' AND c.relname = :'probe';
SQL
) || abort "No fue posible consultar el OID del probe temporal."
[[ "$PROBE_OID" != *$'\n'* && ( -z "$PROBE_OID" || "$PROBE_OID" =~ ^[0-9]+$ ) ]] ||
  abort "El nombre del probe no identifica exactamente cero o una relación; se requiere inspección manual."
PROBE_INCLUDED=0
[[ -n "$PROBE_OID" ]] && PROBE_INCLUDED=1

# Preflight 6: validar inventario, columnas, constraints, índices, políticas y función auth.uid().
STRUCTURE_STATE=$(psql_admin \
  -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" \
  -v role_runner="$ROLE_RUNNER" -v admin_name="$ADMIN" \
  -v probe="$PROBE" -v probe_included="$PROBE_INCLUDED" \
  -d "$DB" -At -f - <<'SQL'
WITH expected_columns(relname, attname, type_name, not_null) AS (
  VALUES
    ('profiles', 'user_id', 'uuid', true),
    ('profiles', 'display_name', 'text', false),
    ('profiles', 'locale', 'text', true),
    ('profiles', 'created_at', 'timestamp with time zone', true),
    ('profiles', 'updated_at', 'timestamp with time zone', true),
    ('lesson_progress', 'user_id', 'uuid', true),
    ('lesson_progress', 'lesson_version_id', 'uuid', true),
    ('lesson_progress', 'status', 'text', true),
    ('lesson_progress', 'last_section_order', 'integer', false),
    ('lesson_progress', 'started_at', 'timestamp with time zone', true),
    ('lesson_progress', 'completed_at', 'timestamp with time zone', false),
    ('lesson_progress', 'updated_at', 'timestamp with time zone', true)
),
actual_columns AS (
  SELECT c.relname, a.attname, format_type(a.atttypid, a.atttypmod) AS type_name, a.attnotnull AS not_null
  FROM pg_class AS c
  JOIN pg_namespace AS n ON n.oid = c.relnamespace
  JOIN pg_attribute AS a ON a.attrelid = c.oid
  WHERE n.nspname = 'public' AND c.relname IN ('profiles', 'lesson_progress')
    AND a.attnum > 0 AND NOT a.attisdropped
),
expected_policies(name, relname, command, needs_using, needs_check) AS (
  VALUES
    ('profiles_select_own', 'profiles', 'r', true, false),
    ('profiles_insert_own', 'profiles', 'a', false, true),
    ('profiles_update_own', 'profiles', 'w', true, true),
    ('lesson_progress_select_own', 'lesson_progress', 'r', true, false),
    ('lesson_progress_insert_own', 'lesson_progress', 'a', false, true),
    ('lesson_progress_update_own', 'lesson_progress', 'w', true, true)
)
SELECT CASE WHEN
  (SELECT count(*) FROM pg_namespace
   WHERE nspname NOT IN ('pg_catalog', 'information_schema') AND nspname !~ '^pg_') = 2
  AND EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'public')
  AND EXISTS (SELECT 1 FROM pg_namespace
              WHERE nspname = 'auth' AND pg_get_userbyid(nspowner) = :'admin_name')
  AND (SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public') = 5 + :'probe_included'::integer
  AND NOT EXISTS (
    SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public'
      AND NOT (
        (c.relname = 'profiles' AND c.relkind = 'r') OR
        (c.relname = 'lesson_progress' AND c.relkind = 'r') OR
        (c.relname = 'profiles_pkey' AND c.relkind = 'i') OR
        (c.relname = 'lesson_progress_pkey' AND c.relkind = 'i') OR
        (c.relname = 'lesson_progress_user_updated_idx' AND c.relkind = 'i') OR
        (c.relname = :'probe' AND c.relkind = 'r' AND :'probe_included' = '1')
      )
  )
  AND (SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'auth') = 0
  AND (SELECT count(*) FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
       WHERE n.nspname = 'public') = 0
  AND (SELECT count(*) FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
       WHERE n.nspname = 'auth' AND p.proname = 'uid' AND p.pronargs = 0
         AND p.prorettype = 'uuid'::regtype AND p.provolatile = 's'
         AND NOT p.prosecdef
         AND EXISTS (SELECT 1 FROM pg_language l WHERE l.oid = p.prolang AND l.lanname = 'sql')
         AND array_to_string(p.proconfig, ',') LIKE '%search_path=%') = 1
  AND (SELECT count(*) FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
       WHERE n.nspname = 'auth') = 1
  AND (SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname IN ('profiles', 'lesson_progress')
         AND c.relkind = 'r' AND c.relpersistence = 'p'
         AND c.relrowsecurity AND NOT c.relforcerowsecurity
         AND pg_get_userbyid(c.relowner) = :'admin_name') = 2
  AND (SELECT count(*) FROM actual_columns) = 12
  AND NOT EXISTS (
    SELECT 1 FROM expected_columns e
    LEFT JOIN actual_columns a USING (relname, attname)
    WHERE a.attname IS NULL OR a.type_name <> e.type_name OR a.not_null <> e.not_null
  )
  AND (SELECT count(*) FROM pg_constraint con
       JOIN pg_class c ON c.oid = con.conrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname IN ('profiles', 'lesson_progress')) = 5
  AND (SELECT count(*) FROM pg_constraint con
       JOIN pg_class c ON c.oid = con.conrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname = 'profiles' AND con.contype = 'p'
         AND pg_get_constraintdef(con.oid) = 'PRIMARY KEY (user_id)') = 1
  AND (SELECT count(*) FROM pg_constraint con
       JOIN pg_class c ON c.oid = con.conrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname = 'lesson_progress' AND con.contype = 'p'
         AND pg_get_constraintdef(con.oid) = 'PRIMARY KEY (user_id, lesson_version_id)') = 1
  AND (SELECT count(*) FROM pg_constraint con
       JOIN pg_class c ON c.oid = con.conrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname = 'lesson_progress' AND con.contype = 'c'
         AND con.convalidated) = 3
  AND (SELECT count(*) FROM pg_constraint con
       JOIN pg_class c ON c.oid = con.conrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname = 'lesson_progress' AND con.contype = 'c'
         AND con.convalidated
         AND pg_get_constraintdef(con.oid) ILIKE '%status%'
         AND pg_get_constraintdef(con.oid) ILIKE '%not_started%'
         AND pg_get_constraintdef(con.oid) ILIKE '%in_progress%'
         AND pg_get_constraintdef(con.oid) ILIKE '%completed%') = 1
  AND (SELECT count(*) FROM pg_constraint con
       JOIN pg_class c ON c.oid = con.conrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname = 'lesson_progress' AND con.contype = 'c'
         AND con.convalidated
         AND pg_get_constraintdef(con.oid) ILIKE '%last_section_order%'
         AND pg_get_constraintdef(con.oid) ILIKE '%> 0%') = 1
  AND (SELECT count(*) FROM pg_constraint con
       JOIN pg_class c ON c.oid = con.conrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
       WHERE n.nspname = 'public' AND c.relname = 'lesson_progress' AND con.contype = 'c'
         AND con.convalidated
         AND pg_get_constraintdef(con.oid) ILIKE '%completed_at%'
         AND pg_get_constraintdef(con.oid) ILIKE '%started_at%'
         AND pg_get_constraintdef(con.oid) ILIKE '% >= %') = 1
  AND (SELECT count(*) FROM pg_index i JOIN pg_class ix ON ix.oid = i.indexrelid
       JOIN pg_namespace n ON n.oid = ix.relnamespace
       WHERE n.nspname = 'public' AND i.indisvalid AND i.indisready) = 3
  AND (SELECT count(*) FROM pg_index i
       JOIN pg_class ix ON ix.oid = i.indexrelid
       JOIN pg_class t ON t.oid = i.indrelid
       JOIN pg_namespace n ON n.oid = ix.relnamespace
       WHERE n.nspname = 'public' AND i.indisvalid AND i.indisready AND (
         (ix.relname = 'profiles_pkey' AND t.relname = 'profiles' AND i.indisprimary AND i.indisunique) OR
         (ix.relname = 'lesson_progress_pkey' AND t.relname = 'lesson_progress' AND i.indisprimary AND i.indisunique) OR
         (ix.relname = 'lesson_progress_user_updated_idx' AND t.relname = 'lesson_progress'
          AND NOT i.indisprimary AND pg_get_indexdef(ix.oid) ILIKE '%(user_id, updated_at DESC)%')
       )) = 3
  AND (SELECT count(*) FROM pg_policy p JOIN pg_class t ON t.oid = p.polrelid
       JOIN pg_namespace n ON n.oid = t.relnamespace WHERE n.nspname = 'public') = 6
  AND NOT EXISTS (
    SELECT 1 FROM expected_policies e
    JOIN pg_class t ON t.relname = e.relname AND t.relnamespace = 'public'::regnamespace
    LEFT JOIN pg_policy p ON p.polrelid = t.oid AND p.polname = e.name
    WHERE p.oid IS NULL OR p.polcmd::text <> e.command OR NOT p.polpermissive
       OR cardinality(p.polroles) <> 1
       OR p.polroles[1] <> (SELECT oid FROM pg_roles WHERE rolname = :'role_authenticated')
       OR (e.needs_using AND (pg_get_expr(p.polqual, p.polrelid) NOT ILIKE '%auth.uid%'
                              OR pg_get_expr(p.polqual, p.polrelid) NOT ILIKE '%user_id%'))
       OR (NOT e.needs_using AND p.polqual IS NOT NULL)
       OR (e.needs_check AND (pg_get_expr(p.polwithcheck, p.polrelid) NOT ILIKE '%auth.uid%'
                              OR pg_get_expr(p.polwithcheck, p.polrelid) NOT ILIKE '%user_id%'))
       OR (NOT e.needs_check AND p.polwithcheck IS NOT NULL)
  )
  AND has_schema_privilege(:'role_anon', 'public', 'USAGE')
  AND has_schema_privilege(:'role_authenticated', 'public', 'USAGE')
  AND NOT has_schema_privilege(:'role_anon', 'public', 'CREATE')
  AND NOT has_schema_privilege(:'role_authenticated', 'public', 'CREATE')
  AND has_table_privilege(:'role_authenticated', 'public.profiles', 'SELECT')
  AND has_table_privilege(:'role_authenticated', 'public.lesson_progress', 'SELECT')
  AND has_column_privilege(:'role_authenticated', 'public.profiles', 'user_id', 'INSERT')
  AND has_column_privilege(:'role_authenticated', 'public.profiles', 'display_name', 'INSERT')
  AND has_column_privilege(:'role_authenticated', 'public.profiles', 'locale', 'INSERT')
  AND has_column_privilege(:'role_authenticated', 'public.profiles', 'display_name', 'UPDATE')
  AND has_column_privilege(:'role_authenticated', 'public.profiles', 'locale', 'UPDATE')
  AND has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'user_id', 'INSERT')
  AND has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'lesson_version_id', 'INSERT')
  AND has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'status', 'INSERT')
  AND has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'last_section_order', 'INSERT')
  AND has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'status', 'UPDATE')
  AND has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'last_section_order', 'UPDATE')
  AND NOT has_column_privilege(:'role_authenticated', 'public.profiles', 'user_id', 'UPDATE')
  AND NOT has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'user_id', 'UPDATE')
  AND NOT has_table_privilege(:'role_authenticated', 'public.profiles', 'DELETE')
  AND NOT has_table_privilege(:'role_authenticated', 'public.lesson_progress', 'DELETE')
  AND NOT has_table_privilege(:'role_anon', 'public.profiles', 'SELECT')
  AND NOT has_table_privilege(:'role_anon', 'public.lesson_progress', 'SELECT')
  AND NOT has_table_privilege(:'role_anon', 'public.profiles', 'INSERT')
  AND NOT has_table_privilege(:'role_anon', 'public.profiles', 'UPDATE')
  AND NOT has_table_privilege(:'role_anon', 'public.profiles', 'DELETE')
  AND NOT has_table_privilege(:'role_anon', 'public.lesson_progress', 'INSERT')
  AND NOT has_table_privilege(:'role_anon', 'public.lesson_progress', 'UPDATE')
  AND NOT has_table_privilege(:'role_anon', 'public.lesson_progress', 'DELETE')
  AND has_function_privilege(:'role_authenticated', 'auth.uid()', 'EXECUTE')
  AND NOT has_function_privilege(:'role_anon', 'auth.uid()', 'EXECUTE')
  AND (SELECT count(*) FROM pg_type WHERE typnamespace = 'auth'::regnamespace) = 0
THEN 'ok' ELSE 'mismatch' END
FROM (SELECT 1) AS singleton;
SQL
) || abort "No fue posible comprobar la estructura o las políticas RLS."
[[ "$STRUCTURE_STATE" == "ok" ]] ||
  abort "El inventario, esquema, permisos o las políticas RLS no coinciden con la suite esperada."

# Preflight 7: no conexiones deben impedir el DROP ni debe haber objetos externos inesperados.
ACTIVE_CONNECTIONS=$(psql_admin -v database_name="$DB" -d postgres -At -f - <<'SQL'
SELECT count(*) FROM pg_stat_activity
WHERE datname = :'database_name' AND pid <> pg_backend_pid();
SQL
) || abort "No fue posible comprobar conexiones activas."
[[ "$ACTIVE_CONNECTIONS" == "0" ]] ||
  abort "La base tiene conexiones activas; no se ejecutó ninguna operación destructiva."
ROLE_CONNECTIONS=$(psql_admin \
  -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" \
  -v role_runner="$ROLE_RUNNER" -d postgres -At -f - <<'SQL'
SELECT count(*) FROM pg_stat_activity
WHERE usename IN (:'role_anon', :'role_authenticated', :'role_runner')
  AND pid <> pg_backend_pid();
SQL
) || abort "No fue posible comprobar sesiones activas de los roles."
[[ "$ROLE_CONNECTIONS" == "0" ]] ||
  abort "Hay sesiones abiertas con roles de la suite; no se ejecutó ninguna operación destructiva."

# Ningún comando destructivo aparece antes de este punto: todas las validaciones concluyeron.
# Si hay un probe, bloquea el objeto resuelto por nombre y revalida toda su identidad
# y estructura dentro de esa transacción. El OID debe seguir siendo el capturado.
if [[ -n "$PROBE_OID" ]]; then
  if ! psql_admin -v probe="$PROBE" -v probe_oid="$PROBE_OID" \
    -v probe_marker="$PROBE_MARKER" -d "$DB" <<'PSQL_PROBE_CLEANUP'
BEGIN;
LOCK TABLE public.:"probe" IN ACCESS EXCLUSIVE MODE;
SELECT EXISTS (
  SELECT 1
  FROM pg_namespace AS n
  JOIN pg_class AS c ON c.relnamespace = n.oid
  WHERE n.nspname = 'public' AND c.relname = :'probe'
    AND c.oid::text = :'probe_oid'
    AND c.relkind = 'r'
    AND pg_get_userbyid(c.relowner) = current_user
    AND obj_description(c.oid, 'pg_class') = :'probe_marker'
    AND c.relpersistence = 'p'
    AND (SELECT count(*) FROM pg_attribute
         WHERE attrelid = c.oid AND attnum > 0 AND NOT attisdropped) = 1
    AND EXISTS (SELECT 1 FROM pg_attribute
                WHERE attrelid = c.oid AND attname = 'id'
                  AND atttypid = 'integer'::regtype AND attnum > 0 AND NOT attisdropped
                  AND NOT attnotnull AND attidentity = '' AND attgenerated = '')
    AND NOT c.relrowsecurity AND NOT c.relforcerowsecurity
    AND c.relacl IS NULL AND c.reloptions IS NULL AND NOT c.relispartition
    AND NOT EXISTS (SELECT 1 FROM pg_attrdef WHERE adrelid = c.oid)
    AND NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = c.oid)
    AND NOT EXISTS (SELECT 1 FROM pg_index WHERE indrelid = c.oid)
    AND NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgrelid = c.oid)
    AND NOT EXISTS (SELECT 1 FROM pg_policy WHERE polrelid = c.oid)
    AND NOT EXISTS (SELECT 1 FROM pg_rewrite WHERE ev_class = c.oid)
    AND NOT EXISTS (SELECT 1 FROM pg_inherits WHERE inhrelid = c.oid OR inhparent = c.oid)
) AS probe_owned \gset
\if :probe_owned
DROP TABLE public.:"probe";
COMMIT;
\else
ROLLBACK;
\echo 'Probe distinto o alterado: requiere inspección manual; no se eliminó.'
\quit 3
\endif
PSQL_PROBE_CLEANUP
  then
    abort "No se retiró public.$PROBE: no se pudo revalidar y eliminar el mismo objeto en una transacción; base y roles se conservaron. Requiere inspección manual."
  fi
fi

psql_admin -v database_name="$DB" -d postgres -f - <<'SQL' ||
DROP DATABASE :"database_name";
SQL
  abort "PostgreSQL no pudo eliminar la base; no se intentó eliminar roles."
psql_admin -v role_runner="$ROLE_RUNNER" -v role_authenticated="$ROLE_AUTHENTICATED" \
  -v role_anon="$ROLE_ANON" -d postgres -f - <<'SQL' ||
DROP ROLE :"role_runner";
DROP ROLE :"role_authenticated";
DROP ROLE :"role_anon";
SQL
  abort "La base se eliminó, pero PostgreSQL impidió eliminar los roles; requiere revisión manual."

echo "Base y roles locales de la ejecución $ID eliminados tras validar su identidad."
