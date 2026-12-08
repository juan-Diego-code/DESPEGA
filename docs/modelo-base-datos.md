# Modelo histórico reemplazado: modelo conceptual de base de datos

> **Histórico reemplazado; no usar como fuente de implementación ni como SQL aprobado.** Este bosquejo precede al catálogo actual e incluye decisiones superadas/no aprobadas, en particular `attempts` genérico, sesiones anónimas remotas y relación competencia→clase. La única fuente vigente del esquema propuesto es [`database/modelo-relacional.md`](database/modelo-relacional.md); contexto y diferencias están en [`database/auditoria-diseno.md`](database/auditoria-diseno.md). Se conserva el contenido histórico para trazabilidad.

Modelo relacional conceptual para PostgreSQL. No es una migración; los tipos/constraints se deben validar con el skill de buenas prácticas de Postgres antes de escribir SQL. Todas las fechas se almacenan con zona horaria y se presentan en `America/Bogota`.

## Entidades y relaciones

```mermaid
erDiagram
  AUTH_USER ||--o| PROFILE : owns
  SUBJECT ||--o{ COMPETENCY : contains
  SUBJECT ||--o{ NATIONAL_BENCHMARK : compares
  COMPETENCY ||--o{ CLAIM : contains
  CLAIM ||--o{ EVIDENCE : contains
  SUBJECT ||--o{ ITEM : classifies
  EVIDENCE ||--o{ ITEM : assesses
  ITEM ||--|{ ITEM_VERSION : versions
  ITEM_VERSION ||--|{ ITEM_OPTION : offers
  ITEM_VERSION ||--o| ITEM_KEY : protects
  COMPETENCY ||--o{ LESSON : teaches
  LESSON ||--|{ LESSON_VERSION : versions
  LESSON_VERSION ||--o{ LESSON_EVIDENCE : addresses
  EVIDENCE ||--o{ LESSON_EVIDENCE : links
  LESSON_VERSION ||--o{ LESSON_PROGRESS : completed_by
  LESSON_VERSION ||--o{ LESSON_ACTIVITY : assesses
  LESSON_ACTIVITY ||--o{ LESSON_ACTIVITY_ITEM : contains
  ITEM_VERSION ||--o{ LESSON_ACTIVITY_ITEM : selected
  SIMULATION_TEMPLATE ||--o{ ATTEMPT : starts
  AUTH_USER ||--o{ ATTEMPT : takes
  LESSON_ACTIVITY ||--o{ ATTEMPT : evaluated_by
  ATTEMPT ||--o{ ATTEMPT_ITEM : snapshots
  ITEM_VERSION ||--o{ ATTEMPT_ITEM : selected
  ATTEMPT_ITEM ||--o| RESPONSE : answered
  ATTEMPT ||--o| RESULT : scores
  ATTEMPT ||--o{ RESULT_BREAKDOWN : breaks_down
  SUBJECT ||--o{ RESULT_BREAKDOWN : measures
  AUTH_USER ||--o{ SCORE_GOAL : sets
  DIAGNOSTIC ||--o{ DIAGNOSTIC_RESULT : summarizes
  SUBJECT ||--o{ DIAGNOSTIC_RESULT : measures
  NATIONAL_BENCHMARK ||--o{ BENCHMARK_AREA : breaks_down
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
| `curriculum_versions` | `id uuid PK`, `source_title`, `edition`, `source_url`, `published_at`, `effective_from`, `effective_to nullable` | Identifica la guía oficial usada para competencias y blueprints; conserva histórico al cambiar estructura. |
| `competencies` | `id uuid PK`, `subject_id FK`, `code`, `name`, `description`, `source_guide`, `active` | Competencias por área. Unique `(subject_id, code, source_guide)`. |
| `claims` | `id uuid PK`, `competency_id FK`, `code`, `description`, `source_guide` | Afirmaciones, cuando aplica. |
| `evidences` | `id uuid PK`, `claim_id FK`, `code`, `description`, `source_guide`, `active` | Evidencias observables. Versionar si se modifica el currículo. |
| `items` | `id uuid PK`, `subject_id FK`, `group_id uuid nullable`, `status`, `created_by`, `created_at` | Identidad editorial estable y grupo contextual de pasaje/experimento. |
| `item_versions` | `id uuid PK`, `item_id FK`, `version_no int`, `prompt jsonb/text`, `difficulty_estimate smallint nullable`, `source_guide`, `content_license text`, `review_status`, `published_at`, `author_id`, `reviewer_id` | Texto/media y clasificación/versión inmutable publicada. `prompt` estructurado con texto, fórmulas y referencias a assets, no HTML arbitrario. Unique `(item_id, version_no)`. |
| `item_version_tags` | `item_version_id FK`, `tag`, PK compuesta | Etiquetas de tema para filtro; no usar como sustituto de competencias oficiales. |
| `item_options` | `id uuid PK`, `item_version_id FK`, `option_code char(1)`, `body jsonb/text`, `display_order` | Opciones A–D; unique `(item_version_id, option_code)`. |
| `item_keys` | `item_version_id PK/FK`, `correct_option_id FK item_options`, `explanation text`, `option_rationales jsonb`, `reviewed_at` | Clave/explicaciones en schema privado o con acceso solo de función. No entregar al cliente antes de contestar. |
| `item_classifications` | `item_version_id FK`, `evidence_id FK`, `weight numeric`, PK compuesta | Asociación con evidencia; pesos suman 1 si varias evidencias son válidas. Permite análisis por evidencia. |
| `lessons` | `id uuid PK`, `competency_id FK`, `slug unique`, `display_order`, `active` | Identidad estable de una clase dentro de una competencia; no contiene el texto editable de su versión. |
| `lesson_versions` | `id uuid PK`, `lesson_id FK`, `version_no`, `title`, `sections jsonb`, `reading_minutes nullable`, `status`, `created_by`, `reviewer_id`, `published_at`; unique `(lesson_id, version_no)` | Contenido inmutable publicado con bloques ordenados: introducción, conceptos, reconocimiento de preguntas, método, ejemplo, errores frecuentes y resumen. Material original; recursos visuales con licencia registrada; no HTML arbitrario. |
| `lesson_evidences` | `lesson_version_id FK`, `evidence_id FK`, PK compuesta | Evidencias abordadas por esa versión del contenido para trazabilidad educativa. |
| `lesson_progress` | `user_id FK nullable`, `anonymous_session_ref uuid nullable`, `lesson_version_id FK`, `status`, `last_section_order`, `started_at`, `completed_at nullable`, `updated_at`, `expires_at nullable` | Progreso que habilita la actividad de esa versión. Debe tener exactamente un propietario: cuenta o sesión anónima temporal. La sesión no contiene PII y caduca; aprobar su tratamiento/TTL y el efecto de nuevas versiones. |
| `lesson_activities` | `id uuid PK`, `lesson_version_id FK`, `version int`, `question_count`, `feedback_policy='on_submit'`, `scoring_version`, `status`, `active bool`, `published_at`; unique `(lesson_version_id, version)` | Evaluación propia de una versión concreta de una clase. La cantidad varía por actividad; una clase/version publicada debe tener exactamente una actividad activa publicada. Conservar versiones inmutables y revisión editorial. |
| `lesson_activity_items` | `activity_id FK`, `item_version_id FK`, `position`, `points numeric`, PK `(activity_id, position)` | Ítems y orden de esa actividad. No revelar clave ni explicación antes de la entrega completa. |
| `simulation_templates` | `id uuid PK`, `slug`, `name`, `kind` (`area`/`multiple`/`complete`), `curriculum_version_id FK`, `source_title`, `source_url`, `reference_edition`, `suggested_duration_seconds`, `question_count nullable`, `min_question_count nullable`, `max_question_count nullable`, `area_distribution jsonb`, `active` | Plantilla o blueprint versionado. `area`: una de las cinco áreas; `multiple`: 2–5 áreas; ambas permiten 10–100 preguntas elegidas. `complete`: conteo fijo y distribución de la edición oficial verificada; no fijar cifra hasta validarla. Mostrar tiempo sugerido antes de iniciar. |
| `diagnostics` | `id uuid PK`, `user_id uuid FK`, `status`, `started_at`, `completed_at nullable`, `scoring_version` | Diagnósticos guardados por estudiantes autenticados. El flujo invitado no crea esta fila y conserva el intento/resultados solo temporalmente en el navegador, sin PII. |
| `diagnostic_results` | `diagnostic_id FK`, `subject_id FK`, `correct_count`, `question_count`, `strength_summary nullable`, `needs_summary nullable`, PK `(diagnostic_id, subject_id)` | Resultado orientativo por cada una de las cinco áreas; siempre incluye denominador y versión de cálculo. |
| `attempts` | `id uuid PK`, `user_id uuid nullable FK`, `anonymous_session_ref uuid nullable`, `template_id FK nullable`, `lesson_activity_id FK nullable`, `mode` (`lesson_activity`/`simulation`), `selected_subjects jsonb nullable`, `question_count`, `time_limit_seconds nullable`, `status`, `started_at`, `expires_at nullable`, `submitted_at nullable`, `created_at`, `scoring_version` | Snapshot de una evaluación propia de clase o simulacro; no define práctica libre. La actividad referencia la versión de clase evaluada; simulación conserva modo, áreas, cantidad y tiempo asignado según blueprint. Checks exigen un único propietario (cuenta o sesión anónima temporal) y referencias coherentes con `mode`. Simulacros autenticados quedan en historial; intentos invitados temporales expiran y no se incorporan a una cuenta automáticamente. Aprobación legal/TTL pendiente. Diagnóstico se modela aparte en `diagnostics`; el vínculo con respuestas individuales requiere definición antes de escribir SQL. |
| `attempt_items` | `id uuid PK`, `attempt_id FK`, `item_version_id FK`, `position int`, `group_id uuid nullable`, `points numeric default 1`, `served_at`, unique `(attempt_id, position)` | Snapshot del orden y versión usado en intento; no cambiar tras iniciar. |
| `responses` | `attempt_item_id PK/FK`, `selected_option_id uuid nullable`, `answered_at`, `is_flagged bool default false` | Respuesta por pregunta; `selected_option_id` debe pertenecer a la versión asociada. |
| `results` | `attempt_id PK/FK`, `raw_correct int`, `raw_total int`, `accuracy numeric`, `duration_seconds int`, `despega_estimate numeric nullable`, `estimate_scale text nullable`, `estimate_version text nullable`, `calculated_at`, `calculation_version` | Puntaje formativo siempre; estimación propia opcional y solo tras validar metodología. Nunca etiquetar como resultado ICFES ni guardar estimación sin versión/escala. |
| `result_breakdowns` | `attempt_id FK`, `subject_id FK`, `competency_id FK nullable`, `evidence_id FK nullable`, `correct_count int`, `total_count int`, PK compuesta | Conteos por área/competencia/evidencia. Registrar solo dimensiones evaluadas y conservar denominadores; ningún breakdown ausente se rellena con cero. No equivale a nivel oficial por área. |
| `score_goals` | `id uuid PK`, `user_id FK`, `target_score smallint CHECK (0..500)`, `created_at`, `updated_at`, `active bool` | Meta personal en escala de 500, no es pronóstico. Progreso calculado únicamente a partir de estimación DESPEGA versionada; si no hay modelo validado, mostrar meta y evolución formativa sin porcentaje de “distancia al puntaje”. |
| `national_benchmarks` | `id uuid PK`, `source_name`, `source_url`, `source_edition`, `reference_year`, `population`, `scale_name`, `overall_value numeric nullable`, `sample_size int nullable`, `license_note`, `retrieved_at`, `status` | Referencia nacional verificable, contextualizada y versionada. No poblar con datos inventados ni comparar escalas/cohortes incompatibles. |
| `benchmark_areas` | `benchmark_id FK`, `subject_id FK`, `value numeric`, `scale_name`, `sample_size nullable`, PK `(benchmark_id, subject_id)` | Referencia por cada área cuando la fuente la publica con definición comparable. |
| `study_plans` / `plan_tasks` | Campos existentes | Reservadas para versión posterior; no son requisito del MVP. La meta de puntaje vive en `score_goals`. |
| `daily_activity` | `user_id FK`, `activity_date date`, `minutes int`, `questions_answered int`, `created_at`, PK `(user_id, activity_date)` | Resumen mínimo para progreso y racha si se decide. No se deriva una obligación diaria ni penalidad. |
| `achievements` | `id uuid PK`, `slug unique`, `name`, `description`, `criteria jsonb`, `active` | Catálogo de logros; posponer hasta evaluar utilidad. |
| `user_achievements` | `user_id FK`, `achievement_id FK`, `earned_at`, PK compuesta | Logros de usuario. |
| `content_reports` | `id uuid PK`, `user_id uuid nullable`, `item_version_id FK`, `reason`, `message text nullable`, `status`, `assigned_to nullable`, `created_at`, `resolved_at nullable` | Reporte contextual del contenido, minimizando PII y evitando que comentarios se muestren públicamente. |
| `audit_log` | `id bigint PK`, `actor_id nullable`, `action`, `entity_type`, `entity_id`, `occurred_at`, `metadata jsonb` | Cambios editoriales y acciones administrativas; no guardar secretos ni respuestas personales innecesarias. Acceso restringido. |
| `consent_records` | `id uuid PK`, `user_id FK nullable`, `notice_version`, `purpose`, `decision`, `recorded_at`, `method`, `guardian_flow_ref nullable` | Evidencia de autorización y finalidades. El flujo exacto queda pendiente de revisión jurídica y producto. |

## Índices y restricciones relevantes

- `attempts(user_id, started_at desc)` para historial de estudiante; `attempts(status, expires_at)` para cierres/reanudación.
- `diagnostics(user_id, completed_at desc)` para historial de diagnósticos autenticados; el diagnóstico invitado permanece en memoria/local storage de sesión y se elimina al salir/expirar.
- `score_goals(user_id, active)` para meta vigente; `national_benchmarks(status, reference_year desc)` y `benchmark_areas(benchmark_id, subject_id)` para comparación publicada y trazable.
- `responses(attempt_item_id)` es PK; índice por `selected_option_id` solo si se consulta por opción. `attempt_items(attempt_id, position)` unique.
- `items(subject_id, status)` y `item_versions(review_status, published_at)` para seleccionar versiones publicadas.
- `item_classifications(evidence_id, item_version_id)` y `competencies(subject_id, code)` para filtros y desgloses.
- `lessons(competency_id, active, display_order)`; `lesson_versions(lesson_id, status, version_no desc)`; `lesson_evidences(evidence_id, lesson_version_id)`.
- `lesson_progress(user_id, status, updated_at desc)` y `lesson_progress(anonymous_session_ref, status, updated_at desc)`; unique por propietario y `lesson_version_id`.
- `lesson_activities(lesson_version_id, status, version desc)` con único parcial de `(lesson_version_id) WHERE active AND status='published'`, y `lesson_activity_items(activity_id, position)`; comprobar al publicar que el conteo configurado coincide con ítems elegibles.
- `attempts(user_id, mode, submitted_at desc)` para historial de cuenta, `attempts(anonymous_session_ref, mode, expires_at)` para intentos temporales; `result_breakdowns(attempt_id, subject_id, competency_id)` para agregar solo áreas/competencias realmente presentes.
- `content_reports(status, created_at)` para cola editorial; `daily_activity(user_id, activity_date desc)`.
- Crear índices en las columnas referenciadoras de claves foráneas que se consultan o borran en cascada; PostgreSQL no crea automáticamente todos esos índices. En particular, indexar `subject_id`, `competency_id`, `claim_id`, `item_id`, `item_version_id`, `attempt_id`, `template_id`, `lesson_id`, `plan_id`, `achievement_id` y demás FK según consultas observadas.
- Indexar cada columna usada como filtro por RLS, especialmente `user_id`; confirmar planes con `EXPLAIN` cuando exista uso real. Las políticas deben evaluar identidad de forma eficiente (patrón Supabase habitual: envolver `auth.uid()` en subconsulta escalar) y evitar joins repetidos por fila.
- Integridad: únicos para slugs/códigos, checks `raw_correct <= raw_total`, estados permitidos y orden positivo; FK con eliminación restringida en currículo e ítems históricos.
- Restricciones de simulacro: `area` requiere exactamente un área y 10–100 preguntas; `multiple` requiere 2–5 áreas distintas y 10–100; `complete` requiere las cinco áreas, cantidad fija y distribución de la versión oficial seleccionada. Snapshot de configuración en cada intento aunque cambie la plantilla.
- Un intento `lesson_activity` debe apuntar a actividad publicada de una clase completada por esa cuenta o sesión anónima; validar el desbloqueo en la operación de backend, no solo ocultar el botón en frontend. Su `question_count` debe ser el de la versión asociada.
- Marcar una competencia como ruta completa solo cuando el control editorial confirme al menos dos clases publicadas y evaluaciones propias válidas; no requiere una restricción agregada costosa en cada lectura.
- Progreso/intento debe tener exactamente una cuenta o sesión anónima; la sesión se emite/verifica en backend y no la elige el cliente. Definir expiración y nunca fusionar ese historial con una cuenta por defecto.
- Selecciones de respuesta deben validar pertenencia a la versión en base de datos/función. Evitar que FK aislada permita respuesta de otra versión.

## Acceso y seguridad de datos

1. Habilitar RLS en todas las tablas expuestas del schema `public`; conceder solo operaciones necesarias.
2. Estudiantes consultan/actualizan solo su perfil, metas, progreso de clases, intentos autenticados, respuestas, reportes privados y resultados propios. Un estudiante no cambia `user_id`, estado final, score ni timestamps del servidor. Intentos sin cuenta usan sesión anónima temporal validada por operación segura; no son historial de usuario y caducan.
3. Visitantes solo leen datos públicos publicados a través de vista/endpoint que no incluya claves; evitar grant de lectura amplia a tablas internas.
4. `item_keys`, `audit_log`, roles y registros de consentimiento no se exponen directamente al cliente. Una función/RPC segura entrega prompt/opciones sin clave; actividades de clase y simulacros revelan corrección únicamente después de entregar el intento completo. No hay modalidad libre de feedback inmediato aprobada. `service_role` nunca aparece en frontend. Operaciones privilegiadas requieren autorización estricta.
5. Revisar que vistas no omitan RLS (Postgres 15 `security_invoker` cuando aplique); evitar funciones SECURITY DEFINER salvo diseño revisado y grants explícitos.
6. Políticas de UPDATE deben restringir tanto fila de origen como nuevo valor. Pruebas positivas y negativas entre usuarios/roles son requisito de implementación.
7. Reglas de borrado: preservar consistencia de resultados agregados solo si son anónimos y legalmente permitidos; solicitudes de eliminación deben definir la cascada/anonimización.
8. Conceder privilegios de tabla mínimos además de RLS; RLS no sustituye `GRANT/REVOKE`. No crear funciones privilegiadas `SECURITY DEFINER` como solución rápida. Si una función así fuera indispensable, aislarla de schema expuesto, fijar `search_path`, validar identidad explícitamente y restringir `EXECUTE`.

## Decisiones por cerrar antes de implementación

- Flujo gratuito de registro/acceso con recuperación aceptable; no depender de SMTP Supabase Free, dominio o servicio de correo de pago.
- Consentimiento de menores, representación y prueba de autorización; datos mínimos requeridos, con revisión jurídica local.
- Retención, purga y exportación, método de backup cifrado y prueba de restauración; Supabase Free no brinda respaldo automático.
- Método de estimación DESPEGA versionado/validado. Hasta entonces no calcular progreso cuantitativo hacia la meta; mostrarla como objetivo y reportar evolución de práctica.
- Fuentes de comparación nacional, permisos de reutilización, cohortes/años/escala y umbrales para mostrar comparaciones; sin fuente comparable, se omite el dato.
- Detalle del borrado/expiración de datos locales del diagnóstico invitado; no persistir datos anónimos en servidor por defecto.
- Si evidencias deben versionarse o quedar vinculadas a revisión de guía mediante tabla `curriculum_versions`.
- Si el MVP necesita contenido multimedia; evitar almacenamiento de archivos de usuario mientras no exista caso claro.

Base de la propuesta: entidades necesarias para navegación curricular, diagnóstico, intentos, metas y referencias; no es un esquema exhaustivo ni listo para desplegar. Puntajes de práctica, estimaciones DESPEGA y resultados oficiales son categorías distintas; el MVP no obtiene ni verifica resultados oficiales. Antes de modificar Postgres, cargar [skill Supabase Postgres Best Practices](https://supabase.com/docs/guides/database/postgres/row-level-security) y validar cada política con pruebas.
