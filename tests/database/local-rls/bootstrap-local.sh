#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PSQL="/Applications/Postgres.app/Contents/Versions/17/bin/psql"
PG_ISREADY="/Applications/Postgres.app/Contents/Versions/17/bin/pg_isready"
HOST=127.0.0.1 PORT=5432 ADMIN=postgres
if [[ $# -ne 1 ]]; then
  echo "Uso: $0 despega_rls_audit_<id> o despega_rls_run_<id>" >&2
  exit 2
fi
ID="$1"
if [[ ! "$ID" =~ ^despega_rls_(audit|run)_[a-z0-9_]{1,24}$ ]] ||
  [[ "$ID" == "despega_rls_test" || "$ID" == "postgres" || "$ID" == "template0" || "$ID" == "template1" ]]; then
  echo "Uso: $0 despega_rls_audit_<id> o despega_rls_run_<id>; ID vacío, inválido o reservado." >&2
  exit 2
fi
ROLE_ANON="${ID}_anon" ROLE_AUTHENTICATED="${ID}_authenticated" ROLE_RUNNER="${ID}_runner"
PROBE="${ID}_probe_no_rls"
RESOURCE_MARKER="DESPEGA local RLS test id=$ID"
DB_MARKER="$RESOURCE_MARKER" ROLE_MARKER="$RESOURCE_MARKER"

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

[[ -x "$PSQL" && -x "$PG_ISREADY" ]] || { echo "Falta Postgres.app 17." >&2; exit 1; }
"$PG_ISREADY" -h "$HOST" -p "$PORT" -q
FACTS=$("$PSQL" -X -w -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -Atqc "SELECT host(inet_server_addr())||':'||inet_server_port()||'|'||current_setting('server_version_num')::int/10000")
[[ "$FACTS" == "127.0.0.1:5432|17" ]] || { echo "Destino o versión inesperados." >&2; exit 1; }
DB_COLLISION=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -v candidate="$ID" -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -At -f - <<'SQL'
SELECT count(*) FROM pg_database WHERE datname = :'candidate';
SQL
) || { echo "No fue posible comprobar colisiones de bases; no se creó ningún recurso." >&2; exit 1; }
[[ "$DB_COLLISION" == 0 ]] || { echo "Colisión de base $ID." >&2; exit 1; }
for role in "$ROLE_ANON" "$ROLE_AUTHENTICATED" "$ROLE_RUNNER"; do
  ROLE_COLLISION=$("$PSQL" -X -w -v ON_ERROR_STOP=1 -v candidate="$role" -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -At -f - <<'SQL'
SELECT count(*) FROM pg_roles WHERE rolname = :'candidate';
SQL
) || { echo "No fue posible comprobar colisión del rol $role; no se creó ningún recurso." >&2; exit 1; }
  [[ "$ROLE_COLLISION" == 0 ]] || { echo "Colisión de rol $role." >&2; exit 1; }
done
resources_to_inspect=()
trap 'status=$?; if ((status)); then echo "Bootstrap falló. Recursos que requieren inspección manual porque su creación pudo ser parcial: ${resources_to_inspect[*]:-ninguno}. No se ejecutó limpieza automática; inspecciona pg_database/pg_roles antes de actuar." >&2; fi' EXIT
resources_to_inspect+=("roles: $ROLE_ANON, $ROLE_AUTHENTICATED, $ROLE_RUNNER (posible creación parcial)")
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" -v role_runner="$ROLE_RUNNER" -v role_marker="$ROLE_MARKER" -f "$ROOT_DIR/00-roles.sql" -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres
resources_to_inspect+=("base: $ID (la creación se intentará; inspeccionar si bootstrap falla)")
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v id="$ID" -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -f - <<'SQL'
CREATE DATABASE :"id";
SQL
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v id="$ID" -v db_marker="$DB_MARKER" -h "$HOST" -p "$PORT" -U "$ADMIN" -d postgres -f - <<'SQL'
COMMENT ON DATABASE :"id" IS :'db_marker';
SQL
"$PSQL" -X -w -v ON_ERROR_STOP=1 -v role_anon="$ROLE_ANON" -v role_authenticated="$ROLE_AUTHENTICATED" -v role_runner="$ROLE_RUNNER" -f "$ROOT_DIR/01-schema.sql" -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$ID"
"$PSQL" -X -w -v ON_ERROR_STOP=1 -f "$ROOT_DIR/02-fixtures.sql" -h "$HOST" -p "$PORT" -U "$ADMIN" -d "$ID"
trap - EXIT
echo "Preparado: $ID"
