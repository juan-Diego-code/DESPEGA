# Auditoría de Supabase — DESPEGA


**Archivo histórico de la propuesta Supabase/PostgreSQL.** Firebase Authentication + Cloud Firestore son ahora los destinos aprobados, aún sin configurar. Este documento se conserva como antecedente y no autoriza ni describe implementación vigente; no seguir sus pasos de migración en Supabase.

**Alcance:** inspección técnica de solo lectura del proyecto remoto y de la automatización relacionada con RLS. Esta auditoría no modifica ni aprueba el esquema propuesto en [`modelo-relacional.md`](modelo-relacional.md). Los hallazgos reflejan la consulta realizada el 6 de diciembre de 2026 y pueden cambiar con el estado del proyecto.

## Proyecto y método

- Proyecto: `DESPEGA`, referencia `vhpceheuvcghffmcntfw`.
- URL: `https://vhpceheuvcghffmcntfw.supabase.co`.
- Estado reportado por la herramienta: `ACTIVE_HEALTHY`.
- Región: `sa-east-1`.
- PostgreSQL reportado: `17.12.0.002` (engine 17).
- Herramientas: complemento de Supabase de Codex Desktop; consulta de metadatos del proyecto y consultas `SELECT` a catálogos PostgreSQL. No se ejecutaron DDL, DML, migraciones ni cambios de configuración.

## Hallazgos verificados

### Función y trigger de evento

Existe `public.rls_auto_enable()` con estas propiedades observadas:

- Propietario: `postgres`; lenguaje: PL/pgSQL.
- Está declarada `SECURITY DEFINER`.
- Tiene `search_path` fijo en `pg_catalog`.
- `EXECUTE` aparece efectivo para `PUBLIC`, `anon`, `authenticated` y `service_role`.
- La función examina comandos DDL de creación de tablas (`CREATE TABLE`, `CREATE TABLE AS` y `SELECT INTO`) y actúa sobre tablas o tablas particionadas del esquema `public`.
- Para los objetos que procesa, intenta ejecutar `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`. No activa `FORCE ROW LEVEL SECURITY` ni crea políticas RLS.
- Si ocurre una excepción durante ese intento, la captura y registra un mensaje con `RAISE LOG`; no vuelve a propagar el error. Por tanto, el DDL que creó la tabla puede continuar aunque no se haya activado RLS: una tabla podría quedar sin RLS.

El control de identificadores del `ALTER TABLE` usa `format('%I', ...)`, por lo que los nombres de esquema y tabla se citan como identificadores. Esta observación no sustituye una revisión de seguridad completa de la función.

Existe el trigger de evento `ensure_rls`, asociado a esa función:

- Evento: `ddl_command_end`.
- Etiquetas: `CREATE TABLE`, `CREATE TABLE AS`, `SELECT INTO`.
- Estado observado: habilitado (`O`, modo origin).
- Propietario: `postgres`.

No se encontró un trigger ordinario de tabla asociado a la función. El mecanismo observado es un **event trigger** de PostgreSQL.

### Tablas en los esquemas consultados

La consulta de catálogo no devolvió tablas físicas de usuario en los esquemas `public` ni `private`. Esto describe solo esos esquemas y el momento de la consulta; no demuestra que no haya objetos en otros esquemas ni que el estado remoto permanezca igual.

## Riesgos y límites

1. El permiso `EXECUTE` amplio debe revisarse y justificarse. La función es un handler de trigger de evento; la auditoría no verificó rutas de invocación alternativas ni probó permisos en una instancia aislada.
2. La captura de errores evita que falle la creación de la tabla cuando falla la activación de RLS. Se debe decidir si este comportamiento es aceptable o si las migraciones deben fallar de forma segura.
3. Habilitar RLS no define políticas ni concede o restringe por sí solo todos los privilegios SQL. Cada tabla requiere revisión explícita de grants y políticas.
4. La inspección fue acotada a la función, al trigger asociado y a la presencia de tablas en `public` y `private`. No constituye inventario completo de schemas expuestos, grants por objeto, todas las políticas RLS, funciones, Auth, backups, datos o configuración del proyecto.
5. La herramienta de conexión dispone de capacidades más amplias que lectura. En esta auditoría solo se usaron consultas de lectura; los permisos del complemento no se modificaron.

## Aspectos no confirmados

- Si `ensure_rls` se creó intencionalmente como política operativa aprobada por el equipo o por una configuración inicial del proveedor.
- Si el trigger cubre todas las formas de creación de tablas que se usarán en las migraciones futuras.
- Si hay tablas, vistas u otros objetos relevantes en esquemas distintos de `public` y `private`.
- El estado completo de grants, políticas RLS, Auth, Data API, funciones `SECURITY DEFINER`, backups, retención y datos existentes.
- Si se pretende que el mecanismo sea una defensa adicional o el control principal. La documentación del modelo propone habilitar RLS y probar políticas explícitas por tabla; no documenta esta automatización como decisión aprobada.

## Recomendación

Antes de crear tablas, aprobar si la automatización se conserva, modifica o retira. Revisar su alcance, permisos, manejo de errores y pruebas; luego definir grants y políticas explícitas para cada tabla. No ejecutar migraciones hasta resolver las decisiones de seguridad indicadas en [`decisiones-pendientes.md`](decisiones-pendientes.md) y completar la puerta de aprobación del [`plan-implementacion.md`](plan-implementacion.md).
