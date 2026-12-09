# Diccionario de datos resumido


**Archivo histórico de la propuesta Supabase/PostgreSQL.** Firebase Authentication + Cloud Firestore son ahora los destinos aprobados, aún sin configurar. Este documento se conserva como antecedente y no autoriza ni describe implementación vigente; no seguir sus pasos de migración en Supabase.

Complementaba el [modelo relacional histórico de Supabase/PostgreSQL](modelo-relacional.md). Sus tipos y constraints son antecedentes de aquella propuesta, no una guía de implementación vigente. El modelo de Firestore está pendiente; estimaciones, referencias nacionales y consentimientos siguen fuera del esquema hasta resolver sus decisiones.

## Convenciones comunes

- `id`: UUID salvo catálogos estáticos o claves compuestas.
- `user_id`: referencia a `auth.users.id`; PII mínima. No duplicar credenciales.
- `created_at`, `updated_at`: timestamps de servidor UTC; no aceptar del cliente como autoridad.
- `status`: estado editorial o de intento con conjunto cerrado; solo transición válida en servidor.
- `version_no` / `method_version`: identificadores inmutables para reproducibilidad, no sustituyen la fuente/edición.

## Identidad y currículo

| Entidad | Significado y campos relevantes |
|---|---|
| `profiles` | Preferencias mínimas de cuenta: `user_id`, `display_name` opcional, idioma y timestamps. No guardar edad exacta por defecto. |
| `score_goals` | Objetivo personal de 0–500, activación e historial. No es resultado ni predicción. |
| `curriculum_versions` | Fuente, edición y vigencia del temario/taxonomía. |
| `curriculum_areas/modules/topics` | Catálogo navegable con `name`, `display_order`, `slug`, estado disponible/pendiente; conserva 5/18/135 y jerarquía fuente. |
| `exam_areas` | Áreas de evaluación reconocidas para resultados Saber 11. Separadas del label curricular hasta resolver equivalencias nominales. |
| `curriculum_area_exam_area_mappings` | Relación explícita revisada entre área de navegación del temario y área Saber 11; no poblar “Ciencias Sociales” → “Sociales y Ciudadanas” como hecho hasta aprobación académica. |
| `competencies`, `claims`, `evidences` | Taxonomía académica, código y descripción con referencia/edición. No inventar componentes para completar cobertura. |
| `curriculum_alignments` | Alineación revisada entre tema de navegación y área/competencia/afirmación/evidencia evaluable. Una relación versionada y trazable. |

## Contenido evaluativo

| Entidad | Significado y campos relevantes |
|---|---|
| `lessons`, `lesson_versions` | Identidad y versiones del contenido por tema, bloques ordenados, estado editorial, autor/revisor y referencia de licencia. |
| `items`, `item_versions`, `item_options` | Pregunta original, versión inmutable, prompt estructurado y opciones. `item_options` tiene `UNIQUE(id,item_version_id)` para validar FKs compuestas. |
| `private.item_solutions` | Opción correcta y explicaciones/racionales. FK compuesta `(correct_option_id,item_version_id)` asegura que la clave pertenezca a esa versión. Privada; nunca lectura directa desde cliente. |
| `item_alignments` | Clasificación de pregunta a tema/competencia/afirmación/evidencia con peso opcional. |
| `lesson_activities`, `lesson_activity_items` | Actividad individual por versión de clase, cantidad propia, política de feedback final, preguntas y orden. |

## Progreso e intentos

| Entidad | Significado y campos relevantes |
|---|---|
| `lesson_progress` | Estado de lectura de versión exacta de clase por cuenta, sección más reciente, inicio y completitud. Invitados locales no se sincronizan por defecto. |
| `lesson_activity_attempts`, `lesson_activity_attempt_items`, `lesson_activity_responses` | El intento referencia actividad y versión exacta; snapshot congela ítems y orden; respuesta tiene FK compuesta al ítem del snapshot y opción de su misma versión. Cada reintento crea un registro nuevo; no se sobrescriben resultados enviados. |
| `diagnostic_attempts/diagnostic_area_results` | Diagnóstico orientativo por área si el estudiante autenticado decide guardarlo. Invitado sigue en navegador durante sesión. No convertir su porcentaje en 0–500. |
| `simulation_templates`, `simulation_template_areas`, `simulation_template_item_pool`, `simulation_blueprint_items` | Versión de configuración/modalidad, áreas permitidas, pool dinámico o blueprint fijo. La plantilla no es el conjunto efectivo de preguntas contestado. |
| `simulation_attempts`, `simulation_attempt_areas`, `simulation_attempt_items`, `simulation_responses` | Intento opcional separado con áreas, preguntas/versiones y orden seleccionados congelados. FKs compuestas restringen respuestas al snapshot y a opciones de esa versión. |
| `simulation_results/simulation_area_results` | Conteos correctos/total, precisión y duración global y solo por áreas evaluadas. Denominadores explícitos. |
| `simulation_score_estimates` y `simulation_area_score_estimates` | Futuras y deshabilitadas: estimación DESPEGA con método versionado; no son resultado oficial ni se crean antes de aprobar metodología. |
| `national_reference_sets/values` | Futuras y deshabilitadas: fuente, año, población, escala, licencia y estadístico oficial; no crear/poblar sin comparabilidad verificable. |
| `consent_events` | Jurídicamente condicionada: registro por finalidad y versión legal aprobada. No crear ni poblar mientras documentos/proceso sean borradores. |

## Campos derivados y confidenciales

Correctas, totales, porcentaje, duración y agregados son calculados por operación confiable desde respuestas/versiones congeladas. No son campos que el estudiante pueda editar. `auth.users.email` permanece como atributo de Auth; no duplicar sin finalidad. Claves, roles, auditoría y consentimientos tienen acceso restringido fuera del schema público.
