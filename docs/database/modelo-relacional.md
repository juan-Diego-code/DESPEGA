# Modelo relacional histórico — Supabase/PostgreSQL

**Reemplazado para decisiones futuras por Firebase Authentication + Cloud Firestore.** Se conserva íntegro como antecedente técnico de una propuesta PostgreSQL/Supabase; no es el modelo actual, no autoriza SQL remoto y no debe usarse para crear colecciones Firebase. El diseño Firestore, sus reglas y sus pruebas siguen pendientes. Este contenido es conceptual, no SQL ni autorización para migrar. Nombres de tablas/campos en inglés. UUID para entidades mutables/versionadas. Todas las marcas de tiempo operativas en `timestamptz` UTC. Retención, eliminación de cuentas y tratamiento de menores siguen bloqueados por decisión jurídica. Ver [auditoría](auditoria-diseno.md) y [decisiones por resolver](decisiones-pendientes.md).

## Alcance por etapa

Estado de implementación actual: frontend local, sin persistencia. Las tablas señaladas como MVP son propuestas futuras, no existen todavía.

| Alcance | Conjunto propuesto | Condición |
|---|---|---|
| **MVP educativo, sujeto a aprobación** | Catálogo/versiones; taxonomía y alineaciones revisadas; lecciones/versiones; preguntas/versiones/opciones/soluciones privadas; actividades de clase; perfil mínimo, progreso de clase, intentos/respuestas/resultados de actividad; plantillas y snapshots/intentos/resultados brutos de simulacros; meta personal si existe cuenta. | Persistencia de personas requiere decisión de Auth, privacidad/menores, retención, backup y operación. Los intentos funcionales de simulacro dependen de aprobar blueprint y scoring bruto. |
| **Futuro / opcional** | Diagnósticos autenticados persistentes, reportes de contenido, administración/roles editoriales y auditoría ampliada, analítica agregada. | Solo construir cuando producto confirme necesidad y minimización. El diagnóstico invitado sigue en dispositivo/sesión; sin PII. Los roles internos se habilitan al aprobar proceso editorial/admin. |
| **Deshabilitado hasta decisión jurídica o metodológica** | `legal_documents`, `legal_document_versions`, `consent_events`; almacenamiento remoto de actividad invitada; estimaciones DESPEGA; valores de referencia nacional; cualquier acceso editorial a datos individuales. | No crear/poblar/publicar tablas legales mientras los textos y responsables sigan sin aprobación jurídica; tampoco habilitar persistencia invitada, estimaciones o referencias sin finalidades, metodología, fuente/licencia, comparabilidad y permisos. |
| **Fuera del primer MVP** | Logros, rachas, retos, planes de estudio/calendario, recomendaciones adaptativas, multimedia de usuario, planes de monetización. | No crear tablas anticipadamente. |

## Convenciones

- Toda entidad privada propiedad del estudiante incluye `user_id uuid NOT NULL REFERENCES auth.users(id)`; identidad es `auth.users.id`, nunca correo como FK.
- Claves externas a entidades DESPEGA usan `uuid NOT NULL` salvo que se marque NULL; FK a Auth siempre UUID. `name`, `slug`, códigos, títulos y estados son `text`; descripciones y explicaciones son `text`; orden y número de versión son `integer` con CHECK positivo. Fechas de eventos usan `timestamptz`; `reference_year` es `smallint`; conteos/cantidades son `integer`; puntuaciones formativas son `numeric` y escalas acotadas `smallint`/`numeric` según precisión aprobada. Indicadores son `boolean`; prompts, bloques estructurados, racionales y metadata son `jsonb` con shape validado. Estas son tipificaciones iniciales para revisión, no SQL final.
- `status`, `mode`, `scope`, `decision`, `purpose`, `feedback_policy` y `review_status` se guardan como `text` restringido por CHECK o catálogos; no usar enum PostgreSQL prematuramente si los estados requieren evolución editorial.
- Contenido curricular identifica la edición/fuente. Mantener nombres/orden exactos de `docs/temario-icfes.md` (5 áreas, 18 módulos, 135 temas). La relación entre el catálogo y competencias/evidencias oficiales es explícita y puede ser muchos-a-muchos.
- El contenido publicado se versiona; intentos apuntan a versiones, no a registros editoriales mutables.
- Esquema `private` sugerido para claves, roles internos y operaciones privilegiadas. No es un mecanismo suficiente por sí solo: verificar grants, exposición API y funciones.

## Identidad y preferencias

La propuesta histórica asumía que la identidad nacía en Supabase Auth y que el UUID estable de `auth.users.id` relacionaría los datos propios; el correo no sería clave primaria ni se duplicaría en el perfil sin finalidad aprobada. Supabase Auth ya no es el proveedor seleccionado: Firebase Authentication + Cloud Firestore son los destinos aprobados, todavía sin configurar ni integrar. Este modelo solo describe el diseño conceptual anterior; no hay tablas implementadas y el modelo Firestore sigue pendiente. La creación de cuentas y la persistencia continúan bloqueadas por privacidad y autorización jurídica para menores, definición técnica del acceso/recuperación y retención.

| Tabla | Campos principales y restricciones | Relaciones |
|---|---|---|
| `profiles` | `user_id uuid PK/FK auth.users`, `display_name text NULL`, `locale text NOT NULL DEFAULT 'es-CO'`, `created_at`, `updated_at` | Una fila opcional por cuenta. No duplicar correo/password, ni pedir fecha de nacimiento exacta por defecto. |
| `score_goals` | `id uuid PK`, `user_id FK`, `target_score smallint CHECK 0..500`, `created_at`, `updated_at`, `active boolean` | Historial de metas; índice parcial único por usuario con `active=true`, si producto aprueba mantener una meta activa. |
| `role_memberships` (privada; futuro) | `user_id FK`, `role text CHECK` contra roles aprobados, `granted_by FK NULL`, `created_at`; PK (`user_id`,`role`) | No necesaria para persistencia educativa inicial. Solo operación confiable puede conceder; nunca tomar rol desde `user_metadata`. |

Correo se obtiene de Auth cuando se necesite en el flujo; copiarlo a `profiles` solo con finalidad aprobada. Una meta es objetivo, no estimación.

## Catálogo y competencias

| Tabla | Campos principales y restricciones | Relaciones |
|---|---|---|
| `curriculum_versions` | `id uuid PK`, `source_title`, `source_url`, `edition`, `published_at NULL`, `effective_from`, `effective_to NULL` | Versiona la guía oficial o estructura usada. |
| `curriculum_areas` | `id uuid PK`, `curriculum_version_id FK`, `slug`, `name`, `display_order`, `active`; unique versión+slug y versión+orden | 1:N módulos. Preserva nombre de fuente y nombre de visualización solo tras aprobar el mapeo. |
| `curriculum_modules` | `id uuid PK`, `area_id FK`, `slug`, `name`, `display_order`; unique área+slug/orden | 1:N temas. |
| `curriculum_topics` | `id uuid PK`, `module_id FK`, `slug`, `name`, `display_order`, `content_status` (`pending`,`available`), `source_label NULL` | 1:N clases. Etiqueta «Próximamente» se registra como estado, no tema. |
| `exam_areas` | `id uuid PK`, `code unique`, `official_name`, `display_order`, `active` | Taxonomía de evaluación: cinco áreas Saber 11. Puede mapearse a uno o más nodos curriculares. |
| `curriculum_area_exam_area_mappings` | `curriculum_area_id uuid FK`, `exam_area_id uuid FK`, `source_version_id uuid FK`, `review_status text`, `reviewer_id uuid NULL`, `reviewed_at timestamptz NULL`; PK área curricular+área examen+versión fuente | Relación explícita y revisada entre etiquetas del temario y áreas de examen. No se asume equivalencia por nombre; dejar pendiente/no aprobada hasta validación académica. |
| `competencies` | `id uuid PK`, `exam_area_id uuid FK`, `code text`, `name text`, `description text NULL`, `source_version_id uuid FK`, `active boolean`; unique área+versión+código y `UNIQUE(id,exam_area_id)` | 1:N afirmaciones donde aplique. |
| `claims` / `evidences` | `claims`: `id uuid PK`, `competency_id uuid FK`, `code/description text`, fuente/versión; `UNIQUE(id,competency_id)`. `evidences`: `id uuid PK`, `claim_id uuid FK`, `code/description text`, fuente/versión/estado; `UNIQUE(id,claim_id)` | FKs compuestas conservan pertenencia al padre al alinearse. Taxonomía solo donde exista en la guía. |
| `curriculum_alignments` | `id uuid PK`, `topic_id uuid FK`, `exam_area_id uuid FK`, `competency_id uuid NULL`, `claim_id uuid NULL`, `evidence_id uuid NULL`, `source_version_id uuid FK`, `review_status text`; FKs compuestas `(competency_id,exam_area_id)`, `(claim_id,competency_id)`, `(evidence_id,claim_id)`; CHECK exige jerarquía sin saltos | Vincula tema a taxonomía. Al aceptar/publicar, operación editorial debe confirmar que la cadena tema→módulo→área curricular tiene mapping revisado hacia el área de examen y que la competencia pertenece a esa área. No inferir equivalencia. |

## Lecciones, actividades y banco de ítems

| Tabla | Campos principales y restricciones | Relaciones |
|---|---|---|
| `lessons` | `id uuid PK`, `topic_id FK`, `slug`, `display_order`, `active`; unique tema+slug/orden | Un tema tiene cero o varias clases. |
| `lesson_versions` | `id uuid PK`, `lesson_id FK`, `version_no integer`, `title text`, `sections jsonb`, `status text`, `reading_minutes integer NULL`, `created_by uuid`, `reviewer_id uuid NULL`, `published_at timestamptz NULL`, `license_note text`; `UNIQUE(lesson_id,version_no)`, `UNIQUE(id,lesson_id)` | Bloques ordenados de introducción, conceptos, reconocimiento, método, ejemplo, errores y resumen. Contenido original; no HTML arbitrario. Nueva versión no sobrescribe la previa. |
| `items` | `id uuid PK`, `status`, `created_at`, `created_by`; `context_group_id uuid NULL` | Identidad de pregunta. El grupo representa lectura/gráfico/experimento compartido. |
| `item_versions` | `id uuid PK`, `item_id FK`, `version_no integer`, `prompt jsonb`, `difficulty_estimate smallint NULL`, `review_status text`, `content_license text`, `author_id uuid`, `reviewer_id uuid NULL`, `published_at timestamptz NULL`; `UNIQUE(item_id,version_no)`, `UNIQUE(id,item_id)` | Inmutable tras publicación; contenido estructurado sin HTML arbitrario. |
| `item_options` | `id uuid PK`, `item_version_id FK`, `option_code text`, `body jsonb`, `display_order integer`; `UNIQUE(item_version_id,option_code)`, `UNIQUE(item_version_id,display_order)`, `UNIQUE(id,item_version_id)` | Opción pertenece a una única versión de pregunta. `UNIQUE(id,item_version_id)` habilita FK compuesta desde clave y respuesta. |
| `private.item_solutions` | `item_version_id uuid PK/FK`, `correct_option_id uuid NOT NULL`, `explanation text`, `option_rationales jsonb NULL`, `reviewed_at timestamptz`; FK compuesta `(correct_option_id,item_version_id) → item_options(id,item_version_id)` | La opción correcta debe pertenecer a la misma versión; una solución máxima por versión. Privada, sin lectura directa del cliente. |
| `item_alignments` | `id uuid PK`, `item_version_id uuid FK`, `topic_id uuid NULL`, `exam_area_id uuid FK`, `competency_id uuid NULL`, `claim_id uuid NULL`, `evidence_id uuid NULL`, `weight numeric NULL`; FKs compuestas iguales a `curriculum_alignments`; CHECK exige jerarquía sin saltos y al menos topic o clasificación | La FK asegura que competencia→afirmación→evidencia comparten parent. Publicación valida el mapping revisado del topic y que la clasificación concuerde con área evaluativa. |
| `lesson_activities` | `id uuid PK`, `lesson_version_id FK`, `version_no integer`, `status text`, `question_count integer CHECK >0`, `feedback_policy text CHECK='on_submit'`, `scoring_version text`, `published_at timestamptz NULL`; `UNIQUE(lesson_version_id,version_no)`, `UNIQUE(id,lesson_version_id)` | Evaluación propia de una versión de clase. Publicación valida cantidad y referencias a ítems. |
| `lesson_activity_items` | `activity_id uuid FK`, `item_version_id uuid FK`, `position integer CHECK >0`, `points numeric CHECK >0`; PK `(activity_id,position)`, unique `(activity_id,item_version_id)` | Conjunto editorial elegible para esa actividad. No es el snapshot de un intento. |
| `lesson_progress` | `user_id uuid FK`, `lesson_version_id uuid FK`, `status text`, `last_section_order integer NULL`, `started_at timestamptz`, `completed_at timestamptz NULL`, `updated_at timestamptz`; PK `(user_id,lesson_version_id)` | Progreso separado por versión exacta. Al publicar versión nueva, conserva historial anterior y exige completar la activa para desbloquear su actividad (recomendación pendiente de aprobación). Invitados siguen localmente. |
| `lesson_activity_attempts` | `id uuid PK`, `user_id uuid FK`, `activity_id uuid`, `lesson_version_id uuid`, `status text`, `started_at timestamptz`, `submitted_at timestamptz NULL`, `correct_count integer NULL`, `total_count integer NULL`, `duration_seconds integer NULL`, `scoring_version text`; FK `(activity_id,lesson_version_id) → lesson_activities(id,lesson_version_id)`, unique `(id,activity_id)`, CHECK conteos | Un intento pertenece a una actividad y su versión exacta de clase. Servidor verifica que esa versión está completada. Historial no se sobrescribe. |
| `lesson_activity_attempt_items` | `attempt_id uuid`, `activity_id uuid`, `item_version_id uuid`, `position integer CHECK >0`; PK `(attempt_id,position)`, unique `(attempt_id,item_version_id)`, FK `(attempt_id,activity_id) → lesson_activity_attempts(id,activity_id)`, FK `(activity_id,item_version_id) → lesson_activity_items(activity_id,item_version_id)` | Snapshot inmutable del subconjunto y orden que recibió el estudiante; impide incluir pregunta ajena a la actividad. |
| `lesson_activity_responses` | `attempt_id uuid`, `item_version_id uuid`, `selected_option_id uuid NULL`, `answered_at timestamptz NULL`; PK `(attempt_id,item_version_id)`, FK `(attempt_id,item_version_id) → lesson_activity_attempt_items`, FK `(selected_option_id,item_version_id) → item_options(id,item_version_id)` | La respuesta solo referencia un ítem del snapshot y una opción de esa misma versión. `NULL` representa sin responder. |

Para respuestas a intentos, el servidor recalcula conteos; no aceptar `score`, `correct_count` ni `submitted_at` enviados como autoridad desde el cliente. La retroalimentación se entrega al finalizar la actividad.

## Diagnóstico, simulacros y resultados

| Tabla | Campos principales y restricciones | Relaciones |
|---|---|---|
| `diagnostic_attempts` | `id uuid PK`, `user_id FK`, `status`, `started_at`, `submitted_at NULL`, `diagnostic_version` | Solo diagnóstico asociado a cuenta, si se aprueba. Diagnóstico sin cuenta permanece memoria/local en navegador durante la sesión. |
| `diagnostic_area_results` | `attempt_id FK`, `exam_area_id FK`, `correct_count`, `total_count`, `completed_at`; PK intento+área; CHECK 0≤correct≤total | Orientativo/formativo, no puntaje Saber 11. Si más adelante se guardan respuestas individuales, definir necesidad y privacidad antes. |
| `simulation_templates` | `id uuid PK`, `template_key text`, `mode text CHECK IN ('area','multiple','complete')`, `version_no integer`, `status text`, `blueprint_source text NULL`, `question_count integer NULL`, `suggested_duration_seconds integer NULL`, `created_at timestamptz`; unique `(template_key,version_no)`, unique `(id,mode)` | Una fila es una versión congelada de configuración; no representa el conjunto dinámico de preguntas de un intento. |
| `simulation_template_areas` | `template_id uuid`, `mode text`, `exam_area_id uuid`, `position integer`; PK `(template_id,exam_area_id)`, unique `(template_id,position)`, FK `(template_id,mode) → simulation_templates(id,mode)` | Áreas habilitadas/configuradas por versión. Validar conteo según modalidad al publicar. |
| `simulation_template_item_pool` | `template_id uuid FK`, `item_version_id uuid FK`, `exam_area_id uuid FK`, `competency_id uuid NULL`, `active boolean`; PK `(template_id,item_version_id)`, `UNIQUE(template_id,item_version_id,exam_area_id)`, FK `(template_id,exam_area_id) → simulation_template_areas` | Pool elegible para selección dinámica en área/múltiple. No fija preguntas ni orden del intento. Validar que la versión publicada tenga alineación compatible con el área. |
| `simulation_blueprint_items` | `template_id uuid FK`, `item_version_id uuid FK`, `exam_area_id uuid FK`, `position integer CHECK >0`; PK `(template_id,position)`, `UNIQUE(template_id,item_version_id,exam_area_id)`, FK `(template_id,exam_area_id) → simulation_template_areas` | Preguntas/posiciones fijas del blueprint completo solo cuando la fuente oficial lo determine. |
| `simulation_attempts` | `id uuid PK`, `user_id uuid FK`, `template_id uuid FK`, `mode text`, `status text`, `started_at timestamptz`, `submitted_at timestamptz NULL`, `expires_at timestamptz NULL`, `scoring_version text`, `question_count integer`, `duration_seconds integer NULL`; FK `(template_id,mode) → simulation_templates(id,mode)`; `UNIQUE(id,template_id)` | Intento autónomo, historial append-only. La configuración seleccionada por el estudiante para simulacros múltiples debe quedar en snapshot, no se confía en template genérico. Invitados no se persisten hasta decisión. |
| `simulation_attempt_areas` | `attempt_id uuid`, `template_id uuid`, `exam_area_id uuid`, `position integer`; PK `(attempt_id,exam_area_id)`, unique `(attempt_id,position)`, FK `(attempt_id,template_id) → simulation_attempts(id,template_id)`, FK `(template_id,exam_area_id) → simulation_template_areas(template_id,exam_area_id)` | Snapshot de áreas elegidas que además pertenecen al conjunto permitido por esa versión de plantilla. `simulation_attempts` requiere `UNIQUE(id,template_id)`. |
| `simulation_attempt_items` | `attempt_id uuid`, `template_id uuid`, `item_version_id uuid`, `exam_area_id uuid`, `source_kind text CHECK IN ('pool','blueprint')`, `position integer CHECK >0`, `pool_template_id uuid NULL`, `blueprint_template_id uuid NULL`; PK `(attempt_id,position)`, unique `(attempt_id,item_version_id)`, FK `(attempt_id,template_id) → simulation_attempts(id,template_id)`, FK `(attempt_id,exam_area_id) → simulation_attempt_areas`; FKs `(pool_template_id,item_version_id,exam_area_id) → simulation_template_item_pool(template_id,item_version_id,exam_area_id)` y equivalente a blueprint; CHECK exige source_kind=pool y `pool_template_id=template_id` con otro NULL, o source_kind=blueprint con condición inversa | Snapshot inmutable de versión/área/orden. La FK compuesta impide que incluya un ítem ajeno al pool o blueprint de su propia plantilla. En blueprint, operación también verifica posición exacta. |
| `simulation_responses` | `attempt_id uuid`, `item_version_id uuid`, `selected_option_id uuid NULL`, `answered_at timestamptz NULL`; PK `(attempt_id,item_version_id)`, FK `(attempt_id,item_version_id) → simulation_attempt_items`, FK `(selected_option_id,item_version_id) → item_options(id,item_version_id)` | Respuesta solo a pregunta versionada incluida en el intento y opción de esa misma versión. |
| `simulation_results` | `attempt_id uuid PK/FK`, `correct_count`, `total_count`, `accuracy numeric`, `duration_seconds`, `submitted_at`, `scoring_version` | Resultado formativo bruto de simulacro. Accuracy conserva denominador, no es escala ICFES. |
| `simulation_area_results` | `attempt_id FK`, `exam_area_id FK`, `correct_count`, `total_count`, `accuracy`, PK intento+área | Solo áreas presentes y respondidas. Resultados comparables requieren misma cobertura/método. |
| `simulation_score_estimates` | `attempt_id uuid PK/FK`, `method_version`, `score numeric CHECK 0..500`, `scale_name`, `calculated_at`, `sample_eligibility` | Tabla **no MVP / deshabilitada** hasta aprobar método y muestra; evitar crearla anticipadamente. |
| `simulation_area_score_estimates` | `attempt_id FK`, `exam_area_id FK`, `method_version`, `score`, `scale_name`, `calculated_at`; PK intento+área+método | **No MVP / deshabilitada** hasta aprobar método/escala y reglas de comparabilidad. |
| `national_reference_sets/values` | `id uuid PK`, fuente, URL, edición, año `smallint`, población, escala, nota de licencia, recuperación, estado; values: `reference_set_id`, `scope`, `exam_area_id NULL`, estadístico, `numeric value`, `sample_size integer NULL` | **No MVP / deshabilitada** hasta validar fuente oficial, licencia y comparabilidad. Usar índices únicos parciales por ámbito total y área. |

La consulta de escala y Mi progreso solo agrega resultados con metodología, versión y cobertura compatibles. Las tres modalidades permanecen identificables. No existe método aprobado que autorice combinar sus escalas.

## Autorizaciones y administración editorial

| Tabla | Campos principales y restricciones | Relaciones |
|---|---|---|
| `legal_documents` (deshabilitada) | `id uuid PK`, `document_type text`, `status text`, `created_at timestamptz` | No es necesaria para el sitio actual: los documentos pueden seguir siendo archivos estáticos hasta que se apruebe su gestión en DB. |
| `legal_document_versions` (deshabilitada) | `id uuid PK`, `document_id uuid FK`, `version integer`, `body/reference`, `status text`, `effective_at timestamptz NULL`, `approved_by uuid NULL`; unique documento+versión | Solo considerar tras revisión jurídica y flujo aprobado de publicación. No exponer drafts. |
| `consent_events` (privada; deshabilitada) | `id uuid PK`, `user_id uuid FK`, `document_version_id uuid FK`, `purpose text`, `decision text`, `recorded_at timestamptz`, `capture_method text`, `guardian_authority_ref NULL` | Finalidades separadas; proceso con representante legal requiere diseño/revisión jurídica. Los borradores actuales no generan consentimiento. El esquema aún no resuelve autorización previa a la creación de `auth.users` ni cuentas pendientes; definirlo antes de implementar y no almacenar documentos/PII del representante por defecto. |
| `audit_events` (privada) | `id uuid PK`, `actor_id FK NULL`, `action`, `entity_type`, `entity_id`, `occurred_at`, `metadata jsonb` limitada | Trazabilidad de operaciones editoriales/administrativas. Nunca guardar secretos ni texto de respuesta innecesario. |

No se propone persistir correo redundante, fecha de nacimiento, identificaciones, colegio, geolocalización, datos de tutor completos o diagnósticos sin necesidad y base legal aprobadas.

## Índices, integridad y borrado

- Índices para FK y consultas reales: curriculum (`area_id,display_order`, `module_id,display_order`, `topic_id,display_order`), lecciones por tema/orden, progreso por (`user_id, updated_at DESC`), intentos por (`user_id, submitted_at DESC`) y respuestas por ID de intento. Revisar `EXPLAIN` al tener consultas.
- Índices parciales únicos para una versión publicada/activa por clase o blueprint, solo si ese invariante es aprobado.
- CHECK para contadores, escalas, orden/posición positiva, modos/estados y exclusividad de áreas. Constraints compuestas garantizan que opción/ítem/versiones pertenecen al mismo intento.
- Currículo, contenido publicado y snapshots históricos usan `RESTRICT`/archivo editorial, no borrado en cascada casual. Datos de cuenta sujetos a proceso de eliminación/anonimización aún por decidir.
- No crear índices redundantes; medir. RLS debe filtrar por `user_id` y cualquier campo de política debe indexarse si el volumen lo exige.

## Invariantes a aplicar en servidor

1. No permitir crear intento de actividad de clase sin completar la versión de clase correspondiente.
2. Preguntas, opciones, orden, blueprint y versión quedan congelados por intento.
3. El cliente nunca calcula el resultado confiable ni recibe clave antes de enviar todas las respuestas.
4. `submitted` es transición idempotente; expiración y reintentos tienen política explícita.
5. Separar resultado formativo, estimación DESPEGA y dato oficial ICFES.
6. Usuario no edita propietario, rol, score, estado terminal ni timestamps autoritativos.
7. Cada intento conserva registros append-only de sus ítems y áreas seleccionados; nuevas versiones de plantilla no mutan intentos anteriores. Una FK compuesta vincula cada snapshot al pool o blueprint de origen de esa misma plantilla.
8. Las respuestas usan FK compuesta al ítem del snapshot y a la opción de su misma versión; la solución usa la misma integridad compuesta.

## Versiones y reintentos (recomendación pendiente)

- `lesson_progress` es por `(user_id, lesson_version_id)`. Al publicar una versión nueva, la completitud previa y sus intentos quedan históricos. Recomendación: exigir completar la versión publicada vigente para desbloquear su actividad; no trasladar automáticamente la completitud. Requiere aprobación de producto.
- Cada reintento crea una fila nueva; submit no actualiza ni reemplaza resultados previos. No imponer máximo/nota mínima ni resetear el desbloqueo desde el esquema sin decisión expresa.
- Recomendación inicial: conservar intentos enviados como inmutables; decidir cuánto tiempo conservar respuestas no enviadas/expiradas y si reanudar antes de configurar borrado/TTL.
- No hay unicidad que impida repetir una actividad o simulacro. El servidor aplica la regla finalmente aprobada de reintentos y genera un nuevo snapshot por intento.
