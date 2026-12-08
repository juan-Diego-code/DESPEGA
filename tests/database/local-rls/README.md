# Pruebas locales RLS de DESPEGA

Suite desechable para revisar el aislamiento de `public.profiles` y `public.lesson_progress` en PostgreSQL local. Estos scripts no conectan con Supabase remoto y no autorizan ni realizan cambios allí.

## Requisitos y alcance

- Postgres.app instalado, con PostgreSQL 17 activo en `127.0.0.1:5432`.
- Los scripts usan `psql` de Postgres.app 17 en `/Applications/Postgres.app/Contents/Versions/17/bin/psql`; el bootstrap requiere además `pg_isready` en esa instalación.
- Se requiere una conexión administrativa local no interactiva como `postgres`. Los scripts usan `psql -w` y no piden la contraseña en una terminal.
- La suite crea únicamente las tablas `public.profiles` y `public.lesson_progress`, además del esquema local `auth` y su función simulada `auth.uid()`.
- `auth.uid()` lee el valor de sesión `request.jwt.claim.sub`. No crea `auth.users` ni integra Supabase Auth.
- Los estudiantes A y B y los demás valores de los fixtures son sintéticos.
- Para mantener esta prueba acotada no se implementan claves foráneas a `auth.users` ni a `lesson_versions`; esa integridad queda pendiente de validación al integrar el esquema real.

## Identificador y recursos

Los tres scripts requieren **el mismo ID obligatorio**, con uno de estos formatos:

- `despega_rls_audit_<sufijo>`
- `despega_rls_run_<sufijo>`

El sufijo debe contener entre 1 y 24 caracteres en minúsculas, dígitos o guion bajo. Los scripts rechazan IDs inválidos y nombres reservados. El ID se usa sin cambios como nombre de base y se deriva para los otros recursos:

| Recurso | Nombre |
| --- | --- |
| Base de datos | `${ID}` |
| Rol anónimo | `${ID}_anon` |
| Rol autenticado | `${ID}_authenticated` |
| Rol de ejecución | `${ID}_runner` |
| Probe temporal | `${ID}_probe_no_rls` |

La base y los tres roles reciben el mismo comentario de procedencia: `DESPEGA local RLS test id=<ID>`. El probe usa el comentario `DESPEGA local RLS probe id=<ID>`.

La base existente `despega_rls_test` y sus roles fijos están reservados. No se deben utilizar, modificar ni eliminar. La suite parametrizada aborta ante colisiones de nombres derivados.

## Secuencia de uso

Ejecuta desde la raíz del repositorio y usa exactamente el mismo ID en los tres comandos. Ejemplo:

```sh
bash tests/database/local-rls/bootstrap-local.sh despega_rls_run_local20261207
bash tests/database/local-rls/run-tests.sh despega_rls_run_local20261207
bash tests/database/local-rls/cleanup-local.sh despega_rls_run_local20261207
```

El flujo es: **bootstrap → pruebas → cleanup**. El bootstrap comprueba endpoint, puerto, versión y colisiones antes de crear roles y base. Si falla, informa los recursos que alcanzó a registrar y no realiza limpieza automática. La lista puede no reflejar una creación parcial dentro de un archivo SQL; inspecciona manualmente el clúster local antes de tomar medidas.

`run-tests.sh` verifica la identidad y los marcadores de la base y los roles antes de operar. Si la suite termina o falla tras crear el probe, intenta retirarlo y revocar los permisos temporales, pero aborta la retirada si su validación de identidad no coincide.

Ejecuta `cleanup-local.sh` solo con el ID exacto de la ejecución que quieras retirar. El script no tiene valores por defecto y no debe apuntarse a un clúster remoto.

## Archivos de la suite

- `bootstrap-local.sh`: valida el ID, el servidor local y las colisiones; crea los roles y la base derivados, escribe los marcadores, aplica el esquema y carga los fixtures.
- `00-roles.sql`: crea los roles `anon`, `authenticated` y `runner` derivados del ID, configura sus atributos y membresías, y aplica el marcador común.
- `01-schema.sql`: crea el `auth.uid()` simulado, las dos tablas, el índice, RLS, políticas y grants mínimos.
- `02-fixtures.sql`: carga dos perfiles y dos filas de progreso para UUID sintéticos.
- `03-access-tests.sql`: comprueba los fixtures exactos en una pasada administrativa; en la pasada como runner prueba aislamiento, escrituras permitidas y denegadas, acceso anónimo y transferencia de propietario.
- `check-public-rls.sql`: falla si encuentra tablas ordinarias o particionadas del esquema `public` sin RLS.
- `run-tests.sh`: valida recursos, concede temporalmente `UPDATE(user_id)` para probar el rechazo de transferencia por RLS, ejecuta las comprobaciones positivas y negativas, revoca esos grants y verifica su revocación.
- `cleanup-local.sh`: valida la identidad e inventario completo antes de iniciar la eliminación de recursos de una ejecución.

## Cobertura y límites de las pruebas

La suite incluye:

- Comprobación de que los fixtures contienen exactamente los UUID y filas esperados.
- Aislamiento entre los estudiantes A y B en perfiles y progreso.
- Rechazo de lecturas e inserciones no autorizadas, incluido el rol `anon`.
- Comprobación de las actualizaciones permitidas del propio estudiante y de que una actualización ajena no cambia filas.
- Rechazo de inserciones con propietario ajeno y de transferencia de propietario en ambas tablas, incluso mientras se concede temporalmente `UPDATE(user_id)`.
- Comprobación de permisos temporales antes y después de su revocación.
- Comprobador RLS positivo y una prueba negativa con el probe sin RLS.

El probe es exactamente `${ID}_probe_no_rls`; se crea en `public` como una tabla de prueba creada temporalmente para esa ejecución, con una columna `id integer`, sin RLS y con un marcador propio. El comprobador debe fallar e identificarlo. `run-tests.sh` intenta retirarlo al finalizar; `cleanup-local.sh` solo lo retirará si confirma su marcador, propietario y estructura esperada. Si encuentra una discrepancia, aborta en lugar de borrarlo a ciegas.

El cleanup comprueba, antes del primer `DROP`, el servidor y la versión; propietario y marcador de la base; existencia, atributos, comentarios y membresías de los tres roles; dependencias externas y sesiones activas; probe; y la estructura prevista, incluidas tablas, columnas, constraints, índices, políticas, permisos y `auth.uid()`. Después, si corresponde, elimina el probe validado, la base y finalmente los roles, en orden inverso a sus membresías. No usa `CASCADE` ni `DROP ... FORCE`.

Los scripts serializan las ejecuciones cooperantes con el mismo ID mediante un bloqueo local `flock`. Ese bloqueo no impide que otros procesos con permisos suficientes accedan directamente a PostgreSQL sin usarlo. Para retirar el probe, cleanup mantiene un bloqueo `ACCESS EXCLUSIVE` mientras verifica su identidad y lo elimina en la misma transacción; si la validación falla, revierte la transacción. En cambio, la validación inicial de la base y los roles no mantiene un bloqueo PostgreSQL exclusivo hasta sus operaciones de eliminación. Por ello, los marcadores no son una prueba criptográfica de procedencia y no protegen frente a procesos externos que puedan modificar esos recursos entre la comprobación y el borrado.

`auth.uid()` es una simulación local del claim de identidad; no se ha validado su integración con Supabase Auth. Una revisión estática de los scripts tampoco demuestra su comportamiento real en PostgreSQL. El 7 de diciembre de 2026, `bootstrap-local.sh`, `run-tests.sh` y `cleanup-local.sh` se ejecutaron en PostgreSQL 17 local y cada uno terminó con código 0. El probe se retiró durante las pruebas y la limpieza posterior de la base y los roles se verificó con consultas de solo lectura. Estos resultados no validan el entorno remoto de Supabase.

Las pruebas locales no validan ni autorizan cambios en Supabase remoto. No se deben introducir URLs, claves, credenciales ni operaciones remotas en esta suite.
