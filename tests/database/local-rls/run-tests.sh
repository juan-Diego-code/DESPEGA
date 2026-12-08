#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Uso: $0 despega_rls_audit_<id> o despega_rls_run_<id>" >&2
  exit 2
fi
ID="$1"
if [[ ! "$ID" =~ ^despega_rls_(audit|run)_[a-z0-9_]{1,24}$ ]] ||
  [[ "$ID" == "despega_rls_test" || "$ID" == "postgres" || "$ID" == "template0" || "$ID" == "template1" ]]; then
  echo "ID vacío, inválido o reservado; pruebas abortadas." >&2
  exit 2
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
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

[[ -x "$PSQL" ]] || { echo "No se encontró psql de Postgres.app 17." >&2; exit 1; }

FACTS=$("$PSQL" -X -w -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -Atqc "SELECT host(inet_server_addr())||':'||inet_server_port()||'|'||current_setting('server_version_num')::int/10000")
[[ "$FACTS" == "127.0.0.1:5432|17" ]] || { echo "Destino o versión de PostgreSQL inesperados; pruebas abortadas." >&2; exit 1; }

IDENTITY=$("$PSQL" -X -w -v ON_ERROR_STOP=1 \
  -v database_name="$DB" -v role_anon="$ROLE_ANON" \
  -v role_authenticated="$ROLE_AUTHENTICATED" -v role_runner="$ROLE_RUNNER" \
  -v marker="$RESOURCE_MARKER" -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -At -f - <<'SQL'
SELECT CASE WHEN
  EXISTS (
    SELECT 1 FROM pg_database
    WHERE datname = :'database_name'
      AND shobj_description(oid, 'pg_database') = :'marker'
  )
  AND (
    SELECT count(*) FROM pg_roles
    WHERE rolname IN (:'role_anon', :'role_authenticated', :'role_runner')
      AND shobj_description(oid, 'pg_authid') = :'marker'
      AND NOT rolsuper AND NOT rolcreatedb AND NOT rolcreaterole
      AND NOT rolreplication AND NOT rolbypassrls AND NOT rolinherit
      AND rolcanlogin = (rolname = :'role_runner')
  ) = 3
  AND (
    SELECT count(*) FROM pg_auth_members
    WHERE member = (SELECT oid FROM pg_roles WHERE rolname = :'role_runner')
      AND roleid IN (
        (SELECT oid FROM pg_roles WHERE rolname = :'role_anon'),
        (SELECT oid FROM pg_roles WHERE rolname = :'role_authenticated')
      )
  ) = 2
THEN 'ok' ELSE 'mismatch' END
SQL
)
[[ "$IDENTITY" == "ok" ]] || { echo "La base o los roles no existen con los marcadores y atributos esperados para $ID." >&2; exit 1; }

# Contrato exacto de membresías declarado en 00-roles.sql: solo anon/authenticated
# concedidos a runner, sin ADMIN ni INHERIT y con SET habilitado.
ROLE_MEMBERSHIPS=$("$PSQL" -X -w -v ON_ERROR_STOP=1 \
  -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" \
  -v role_runner="$ROLE_RUNNER" -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -At -f - <<'SQL'
SELECT COALESCE(string_agg(
  parent.rolname || '|' || member.rolname || '|' ||
  (CASE WHEN m.admin_option THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN m.inherit_option THEN 'true' ELSE 'false' END) || '|' ||
  (CASE WHEN m.set_option THEN 'true' ELSE 'false' END), E'\n'
  ORDER BY parent.rolname, member.rolname
), '')
FROM pg_auth_members AS m
JOIN pg_roles AS parent ON parent.oid = m.roleid
JOIN pg_roles AS member ON member.oid = m.member
WHERE parent.rolname IN (:'role_anon', :'role_authenticated', :'role_runner')
   OR member.rolname IN (:'role_anon', :'role_authenticated', :'role_runner')
SQL
) || { echo "No fue posible inspeccionar las membresías de los roles." >&2; exit 1; }
EXPECTED_MEMBERSHIPS=$(printf '%s\n' \
  "$ROLE_ANON|$ROLE_RUNNER|false|false|true" \
  "$ROLE_AUTHENTICATED|$ROLE_RUNNER|false|false|true")
[[ "$ROLE_MEMBERSHIPS" == "$EXPECTED_MEMBERSHIPS" ]] || {
  echo "Las membresías u opciones ADMIN/INHERIT/SET no coinciden exactamente con 00-roles.sql; pruebas abortadas." >&2
  echo "Esperado: $EXPECTED_MEMBERSHIPS" >&2
  echo "Encontrado: ${ROLE_MEMBERSHIPS:-ninguna}" >&2
  exit 1
}

TEMP_GRANTS=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -At -f - <<'SQL'
SELECT CASE WHEN
  NOT has_column_privilege(:'role_authenticated', 'public.profiles', 'user_id', 'UPDATE')
  AND NOT has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'user_id', 'UPDATE')
THEN 'clear' ELSE 'present' END
SQL
)
[[ "$TEMP_GRANTS" == "clear" ]] || { echo "Ya existe un grant UPDATE(user_id); no se modificó ningún permiso." >&2; exit 1; }

PROBE_COLLISION=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -v probe="$PROBE" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -At -f - <<'SQL'
SELECT count(*) FROM pg_class AS c
JOIN pg_namespace AS n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relname = :'probe';
SQL
) || { echo "No fue posible comprobar la colisión del probe; no se modificó ningún recurso." >&2; exit 1; }
[[ "$PROBE_COLLISION" == "0" ]] || { echo "El probe $PROBE ya existe; no se modificó ningún recurso." >&2; exit 1; }

profile_grant_added=0
progress_grant_added=0
probe_creation_started=0
probe_created_by_run=0
probe_oid=""
finish() {
  local original_status=$?
  local cleanup_failed=0
  local current_db_marker
  local current_marker
  trap - EXIT INT TERM HUP
  set +e

  current_db_marker=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -v database_name="$DB" \
    -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -At -f - <<'SQL'
SELECT shobj_description(oid, 'pg_database') FROM pg_database WHERE datname = :'database_name';
SQL
)
  if [[ "$current_db_marker" != "$RESOURCE_MARKER" ]]; then
    echo "No se restauraron permisos ni se retiró el probe: el marcador de la base cambió durante las pruebas." >&2
    cleanup_failed=1
  else
    if (( profile_grant_added || progress_grant_added )); then
      current_marker=$("$PSQL" -X -w -v role_authenticated="$ROLE_AUTHENTICATED" \
        -v ON_ERROR_STOP=1 -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -At -f - <<'SQL'
SELECT shobj_description(oid, 'pg_authid') FROM pg_roles WHERE rolname = :'role_authenticated';
SQL
)
      if [[ "$current_marker" != "$RESOURCE_MARKER" ]]; then
        echo "No se revocaron grants: el marcador del rol cambió durante las pruebas." >&2
        cleanup_failed=1
      else
        if (( profile_grant_added )); then
          "$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
            -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -f - >/dev/null <<'SQL' || cleanup_failed=1
REVOKE UPDATE (user_id) ON public.profiles FROM :"role_authenticated";
SQL
        fi
        if (( progress_grant_added )); then
          "$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
            -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -f - >/dev/null <<'SQL' || cleanup_failed=1
REVOKE UPDATE (user_id) ON public.lesson_progress FROM :"role_authenticated";
SQL
        fi
      fi
    fi

  if (( probe_created_by_run )); then
    if ! "$PSQL" -X -w -v ON_ERROR_STOP=1 -v probe="$PROBE" \
      -v probe_marker="$PROBE_MARKER" -v probe_oid="$probe_oid" \
      -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" <<'PSQL_PROBE_CLEANUP'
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
\echo "Probe distinto o alterado: requiere inspección manual; no se eliminó."
\quit 3
\endif
PSQL_PROBE_CLEANUP
    then
      echo "No se retiró public.$PROBE: identidad, OID, propietario, marcador o estructura no pudo validarse y eliminarse en la misma transacción; requiere inspección manual." >&2
      cleanup_failed=1
    fi
  elif (( probe_creation_started )); then
    echo "No se retiró public.$PROBE: el resultado de CREATE no quedó confirmado; inspección manual requerida para evitar borrar un recurso ajeno." >&2
    cleanup_failed=1
  fi
  fi

  if (( original_status == 0 && cleanup_failed != 0 )); then
    original_status=1
  fi
  exit "$original_status"
}
trap finish EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
trap 'exit 129' HUP

profile_grant_added=1
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" \
  -f - <<'SQL'
GRANT UPDATE (user_id) ON public.profiles TO :"role_authenticated";
SQL
progress_grant_added=1
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" \
  -f - <<'SQL'
GRANT UPDATE (user_id) ON public.lesson_progress TO :"role_authenticated";
SQL
TEMP_GRANTS=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -At -f - <<'SQL'
SELECT CASE WHEN
  has_column_privilege(:'role_authenticated', 'public.profiles', 'user_id', 'UPDATE')
  AND has_column_privilege(:'role_authenticated', 'public.lesson_progress', 'user_id', 'UPDATE')
THEN 'granted' ELSE 'missing' END
SQL
)
[[ "$TEMP_GRANTS" == "granted" ]] || { echo "No se pudieron confirmar los grants temporales; se abortan las pruebas." >&2; exit 1; }

# La aserción de fixtures consulta ambas filas y debe ejecutarse con acceso privilegiado.
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v fixtures_only=1 \
  -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" -v role_runner="$ROLE_RUNNER" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -f "$ROOT_DIR/03-access-tests.sql"
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_anon="$ROLE_ANON" \
  -v role_authenticated="$ROLE_AUTHENTICATED" -v role_runner="$ROLE_RUNNER" \
  -h "$HOST" -p "$PORT" -U "$ROLE_RUNNER" -d "$DB" -f "$ROOT_DIR/03-access-tests.sql"
"$PSQL" -X -w -v ON_ERROR_STOP=1 -h "$HOST" -p "$PORT" -U "$ROLE_RUNNER" -d "$DB" -f "$ROOT_DIR/check-public-rls.sql"

# El marcador identifica este recurso temporal; no se marca como propio antes del CREATE exitoso.
probe_creation_started=1
probe_oid=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -v probe="$PROBE" -v probe_marker="$PROBE_MARKER" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -Atq -f - <<'SQL'
BEGIN;
CREATE TABLE public.:"probe" (id integer);
COMMENT ON TABLE public.:"probe" IS :'probe_marker';
SELECT c.oid FROM pg_class AS c JOIN pg_namespace AS n ON n.oid = c.relnamespace WHERE n.nspname = 'public' AND c.relname = :'probe';
COMMIT;
SQL
)
[[ "$probe_oid" =~ ^[0-9]+$ ]] || { echo "No se pudo identificar el OID del probe creado; inspección manual requerida." >&2; exit 1; }
probe_created_by_run=1

set +e
CHECK_OUTPUT=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -h "$HOST" -p "$PORT" -U "$ROLE_RUNNER" -d "$DB" -f "$ROOT_DIR/check-public-rls.sql" 2>&1)
CHECK_STATUS=$?
set -e
if [[ $CHECK_STATUS -eq 0 ]] || ! grep -Fq "$PROBE" <<<"$CHECK_OUTPUT"; then
  echo "La comprobación negativa no detectó la tabla pública sin RLS." >&2
  echo "$CHECK_OUTPUT" >&2
  exit 1
fi

"$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" \
  -f - <<'SQL'
REVOKE UPDATE (user_id) ON public.profiles FROM :"role_authenticated";
SQL
profile_grant_added=0
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_authenticated="$ROLE_AUTHENTICATED" \
  -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" \
  -f - <<'SQL'
REVOKE UPDATE (user_id) ON public.lesson_progress FROM :"role_authenticated";
SQL
progress_grant_added=0

for table in profiles lesson_progress; do
  HAS_TEMP_GRANT=$("$PSQL" -X -w -v ON_ERROR_STOP=1 \
    -v role_authenticated="$ROLE_AUTHENTICATED" -v table_name="$table" \
    -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$DB" -At -f - <<'SQL'
SELECT has_column_privilege(:'role_authenticated', format('public.%I', :'table_name'), 'user_id', 'UPDATE');
SQL
)
  [[ "$HAS_TEMP_GRANT" == "f" ]] || { echo "El permiso temporal UPDATE(user_id) sigue activo en $table." >&2; exit 1; }
done
echo "PASS: fixtures, aislamiento A/B, permisos mínimos, transferencia de propietario, RLS y detección negativa del probe."
echo "PASS: grants temporales UPDATE(user_id) revocados en ambas tablas."
