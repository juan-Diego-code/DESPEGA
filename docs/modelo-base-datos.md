# Modelo inicial de base de datos

Modelo relacional conceptual para PostgreSQL. No es una migración; los tipos/constraints se deben validar con el skill de buenas prácticas de Postgres antes de escribir SQL. Todas las fechas se almacenan con zona horaria y se presentan en `America/Bogota`.

## Entidades y relaciones

```mermaid
erDiagram
  AUTH_USER ||--o| PROFILE : owns
  SUBJECT ||--o{ COMPETENCY : contains
  COMPETENCY ||--o{ CLAIM : contains
  CLAIM ||--o{ EVIDENCE : contains
  SUBJECT ||--o{ ITEM : classifies
  EVIDENCE ||--o{ ITEM : assesses
  ITEM ||--|{ ITEM_VERSION : versions
  ITEM_VERSION ||--|{ ITEM_OPTION : offers
  ITEM_VERSION ||--o| ITEM_KEY : protects
  LESSON ||--o{ LESSON_EVIDENCE : addresses
  EVIDENCE ||--o{ LESSON_EVIDENCE : links
  SIMULATION_TEMPLATE ||--o{ ATTEMPT : starts
  AUTH_USER ||--o{ ATTEMPT : takes
  ATTEMPT ||--o{ ATTEMPT_ITEM : snapshots
  ITEM_VERSION ||--o{ ATTEMPT_ITEM : selected
  ATTEMPT_ITEM ||--o| RESPONSE : answered
  ATTEMPT ||--o| RESULT : scores
  AUTH_USER ||--o{ STUDY_PLAN : owns
  STUDY_PLAN ||--o{ PLAN_TASK : schedules
  AUTH_USER ||--o{ CONTENT_REPORT : submits
```

## Tablas

| Tabla | Campos principales | Relación/uso |
|---|---|---|
| `profiles` | `user_id uuid PK/FK auth.users`, `display_name text nullable`, `grade smallint nullable`, `locale text`, `created_at`, `updated_at`, `deleted_at nullable` | Información mínima; nunca guardar fecha de nacimiento exacta si basta con grupo/consentimiento. No duplicar credenciales. |
| `role_memberships` | `user_id`, `role` enum/text restringido, `granted_by`, `created_at`, PK compuesta | Roles internos; escritura solo por operador autorizado. No confiar en metadatos editables del perfil. |
| `subjects` | `id smallint PK`, `slug unique`, `name`, `display_order`, `active` | Cinco áreas. |
| `competencies` | `id uuid PK`, `subject_id FK`, `code`, `name`, `description`, `source_guide`, `active` | Competencias por área. Unique `(subject_id, code, source_guide)`. |
| `claims` | `id uuid PK`, `competency_id FK`, `code`, `description`, `source_guide` | Afirmaciones, cuando aplica. |
| `evidences` | `id uuid PK`, `claim_id FK`, `code`, `description`, `source_guide`, `active` | Evidencias observables. Versionar si se modifica el currículo. |
| `items` | `id uuid PK`, `subject_id FK`, `group_id uuid nullable`, `status`, `created_by`, `created_at` | Identidad editorial estable y grupo contextual de pasaje/experimento. |
| `item_versions` | `id uuid PK`, `item_id FK`, `version_no int`, `prompt jsonb/text`, `difficulty_estimate smallint nullable`, `source_guide`, `content_license text`, `review_status`, `published_at`, `author_id`, `reviewer_id` | Texto/media y clasificación/versión inmutable publicada. `prompt` estructurado con texto, fórmulas y referencias a assets, no HTML arbitrario. Unique `(item_id, version_no)`. |
| `item_version_tags` | `item_version_id FK`, `tag`, PK compuesta | Etiquetas de tema para filtro; no usar como sustituto de competencias oficiales. |
| `item_options` | `id uuid PK`, `item_version_id FK`, `option_code char(1)`, `body jsonb/text`, `display_order` | Opciones A–D; unique `(item_version_id, option_code)`. |
| `item_keys` | `item_version_id PK/FK`, `correct_option_id FK item_options`, `explanation text`, `option_rationales jsonb`, `reviewed_at` | Clave/explicaciones en schema privado o con acceso solo de función. No entregar al cliente antes de contestar. |
| `item_classifications` | `item_version_id FK`, `evidence_id FK`, `weight numeric`, PK compuesta | Asociación con evidencia; pesos suman 1 si varias evidencias son válidas. Permite análisis por evidencia. |
| `lessons` | `id uuid PK`, `slug unique`, `title`, `body jsonb`, `status`, `version int`, `reading_minutes smallint`, `created_by`, `published_at` | Lección breve y accesible; contenido autoral. |
| `lesson_evidences` | `lesson_id FK`, `evidence_id FK`, PK compuesta | Objetivos de aprendizaje y enlace desde resultados. |
| `simulation_templates` | `id uuid PK`, `slug`, `name`, `kind`, `duration_seconds int`, `question_count int nullable`, `area_distribution jsonb`, `active` | Formatos corto, por área o basado en sesión; marcar `unofficial=true` si se añade ese campo. |
| `attempts` | `id uuid PK`, `user_id uuid nullable`, `template_id FK nullable`, `mode`, `status`, `started_at`, `expires_at nullable`, `submitted_at nullable`, `created_at`, `metadata jsonb` | Simulacro o práctica. Invitados solo pueden ser anónimos y no tener PII; definir retención de intentos anónimos. |
| `attempt_items` | `id uuid PK`, `attempt_id FK`, `item_version_id FK`, `position int`, `group_id uuid nullable`, `points numeric default 1`, `served_at`, unique `(attempt_id, position)` | Snapshot del orden y versión usado en intento; no cambiar tras iniciar. |
| `responses` | `attempt_item_id PK/FK`, `selected_option_id uuid nullable`, `answered_at`, `is_flagged bool default false` | Respuesta por pregunta; `selected_option_id` debe pertenecer a la versión asociada. |
| `results` | `attempt_id PK/FK`, `raw_correct int`, `raw_total int`, `accuracy numeric`, `duration_seconds int`, `calculated_at`, `calculation_version` | Snapshot de resultado; valores derivados por backend. No guardar predicción de puntaje ICFES. |
| `result_breakdowns` | `attempt_id FK`, `subject_id FK`, `competency_id FK nullable`, `evidence_id FK nullable`, `correct_count int`, `total_count int`, PK compuesta | Conteos por área/competencia/evidencia para explicación; incluir denominadores pequeños sin etiquetar dominio. |
| `study_plans` | `id uuid PK`, `user_id FK`, `title`, `start_date`, `end_date nullable`, `goal_text nullable`, `status`, `created_at` | Plan editable por estudiante. |
| `plan_tasks` | `id uuid PK`, `plan_id FK`, `lesson_id FK nullable`, `evidence_id FK nullable`, `scheduled_date`, `status`, `completed_at` | Actividades recomendadas/editables. |
| `daily_activity` | `user_id FK`, `activity_date date`, `minutes int`, `questions_answered int`, `created_at`, PK `(user_id, activity_date)` | Resumen mínimo para progreso y racha si se decide. No se deriva una obligación diaria ni penalidad. |
| `achievements` | `id uuid PK`, `slug unique`, `name`, `description`, `criteria jsonb`, `active` | Catálogo de logros; posponer hasta evaluar utilidad. |
| `user_achievements` | `user_id FK`, `achievement_id FK`, `earned_at`, PK compuesta | Logros de usuario. |
| `content_reports` | `id uuid PK`, `user_id uuid nullable`, `item_version_id FK`, `reason`, `message text nullable`, `status`, `assigned_to nullable`, `created_at`, `resolved_at nullable` | Reporte contextual del contenido, minimizando PII y evitando que comentarios se muestren públicamente. |
| `audit_log` | `id bigint PK`, `actor_id nullable`, `action`, `entity_type`, `entity_id`, `occurred_at`, `metadata jsonb` | Cambios editoriales y acciones administrativas; no guardar secretos ni respuestas personales innecesarias. Acceso restringido. |
| `consent_records` | `id uuid PK`, `user_id FK nullable`, `notice_version`, `purpose`, `decision`, `recorded_at`, `method`, `guardian_flow_ref nullable` | Evidencia de autorización y finalidades. El flujo exacto queda pendiente de revisión jurídica y producto. |

## Índices y restricciones relevantes

- `attempts(user_id, started_at desc)` para historial de estudiante; `attempts(status, expires_at)` para cierres/reanudación.
- `responses(attempt_item_id)` es PK; índice por `selected_option_id` solo si se consulta por opción. `attempt_items(attempt_id, position)` unique.
- `items(subject_id, status)` y `item_versions(review_status, published_at)` para seleccionar versiones publicadas.
- `item_classifications(evidence_id, item_version_id)` y `competencies(subject_id, code)` para filtros y desgloses.
- `lessons(status, published_at)`; `lesson_evidences(evidence_id, lesson_id)`.
- `content_reports(status, created_at)` para cola editorial; `daily_activity(user_id, activity_date desc)`.
- Indexar cada columna usada como filtro por RLS, especialmente `user_id`; confirmar planes con EXPLAIN cuando exista uso real.
- Integridad: únicos para slugs/códigos, checks `raw_correct <= raw_total`, estados permitidos y orden positivo; FK con eliminación restringida en currículo e ítems históricos.
- Selecciones de respuesta deben validar pertenencia a la versión en base de datos/función. Evitar que FK aislada permita respuesta de otra versión.

## Acceso y seguridad de datos

1. Habilitar RLS en todas las tablas expuestas del schema `public`; conceder solo operaciones necesarias.
2. Estudiantes consultan/actualizan solo su perfil, planes, respuestas, reportes privados y resultados propios. Un estudiante no cambia `user_id`, status final, score ni timestamps oficiales.
3. Visitantes solo leen datos públicos publicados a través de vista/endpoint que no incluya claves; evitar grant de lectura amplia a tablas internas.
4. `item_keys`, `audit_log`, roles y registros de consentimiento no se exponen directamente al cliente. Operaciones privilegiadas usan función/servicio con autorización estricta, no secreto en navegador.
5. Revisar que vistas no omitan RLS (Postgres 15 `security_invoker` cuando aplique); evitar funciones SECURITY DEFINER salvo diseño revisado y grants explícitos.
6. Políticas de UPDATE deben restringir tanto fila de origen como nuevo valor. Pruebas positivas y negativas entre usuarios/roles son requisito de implementación.
7. Reglas de borrado: preservar consistencia de resultados agregados solo si son anónimos y legalmente permitidos; solicitudes de eliminación deben definir la cascada/anonimización.

## Decisiones aplazadas

- Duración y soporte de intentos de diagnóstico sin cuenta; persistencia solo en navegador o clave temporal.
- Consentimiento de menores, representación y prueba de autorización; datos mínimos que se requieren para ese flujo.
- Retención, purga y exportación; retención de auditoría y respaldo.
- Si evidencias deben versionarse o quedar vinculadas a revisión de guía mediante tabla `curriculum_versions`.
- Si el MVP necesita contenido multimedia; evitar almacenamiento de archivos de usuario mientras no exista caso claro.

Base de la propuesta: entidades necesarias para navegación curricular y trazabilidad de calificación; no es un esquema exhaustivo ni listo para desplegar. Antes de modificar Postgres, cargar [skill Supabase Postgres Best Practices](https://supabase.com/docs/guides/database/postgres/row-level-security) y validar cada política con pruebas.
