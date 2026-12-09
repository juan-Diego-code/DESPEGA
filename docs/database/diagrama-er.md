# Diagrama entidad-relación propuesto


**Archivo histórico de la propuesta Supabase/PostgreSQL.** Firebase Authentication + Cloud Firestore son ahora los destinos aprobados, aún sin configurar. Este documento se conserva como antecedente y no autoriza ni describe implementación vigente; no seguir sus pasos de migración en Supabase.

Vista simplificada: muestra relaciones principales, no sustituye columnas, constraints y reglas del [modelo relacional](modelo-relacional.md). El esquema `private` y los permisos se explican en [RLS](politicas-rls.md).

```mermaid
erDiagram
  AUTH_USERS ||--o| PROFILES : owns
  AUTH_USERS ||--o{ SCORE_GOALS : sets
  CURRICULUM_VERSIONS ||--o{ CURRICULUM_AREAS : defines
  CURRICULUM_AREAS ||--o{ CURRICULUM_MODULES : groups
  CURRICULUM_MODULES ||--o{ CURRICULUM_TOPICS : groups
  CURRICULUM_TOPICS ||--o{ LESSONS : contains
  CURRICULUM_AREAS ||--o{ CURRICULUM_AREA_EXAM_AREA_MAPPINGS : maps
  EXAM_AREAS ||--o{ CURRICULUM_AREA_EXAM_AREA_MAPPINGS : maps_to
  LESSONS ||--|{ LESSON_VERSIONS : versions
  LESSON_VERSIONS ||--o{ LESSON_ACTIVITIES : evaluates
  LESSON_ACTIVITIES ||--o{ LESSON_ACTIVITY_ITEMS : contains
  LESSON_ACTIVITIES ||--o{ LESSON_ACTIVITY_ATTEMPTS : attempted
  LESSON_ACTIVITY_ITEMS ||--o{ LESSON_ACTIVITY_ATTEMPT_ITEMS : snapshots
  LESSON_ACTIVITY_ATTEMPTS ||--o{ LESSON_ACTIVITY_ATTEMPT_ITEMS : freezes
  LESSON_ACTIVITY_ATTEMPT_ITEMS ||--o{ LESSON_ACTIVITY_RESPONSES : answered
  ITEMS ||--|{ ITEM_VERSIONS : versions
  ITEM_VERSIONS ||--o{ ITEM_OPTIONS : offers
  ITEM_VERSIONS ||--o| ITEM_SOLUTIONS : key
  LESSON_ACTIVITY_ITEMS }o--|| ITEM_VERSIONS : uses
  AUTH_USERS ||--o{ LESSON_PROGRESS : records
  AUTH_USERS ||--o{ LESSON_ACTIVITY_ATTEMPTS : takes
  LESSON_ACTIVITY_ATTEMPTS ||--o{ LESSON_ACTIVITY_RESPONSES : answers
  EXAM_AREAS ||--o{ COMPETENCIES : assesses
  COMPETENCIES ||--o{ CLAIMS : defines
  CLAIMS ||--o{ EVIDENCES : defines
  CURRICULUM_TOPICS ||--o{ CURRICULUM_ALIGNMENTS : aligns
  EVIDENCES ||--o{ CURRICULUM_ALIGNMENTS : supports
  SIMULATION_TEMPLATES ||--o{ SIMULATION_TEMPLATE_AREAS : allows
  SIMULATION_TEMPLATES ||--o{ SIMULATION_TEMPLATE_ITEM_POOL : pools
  SIMULATION_TEMPLATES ||--o{ SIMULATION_BLUEPRINT_ITEMS : fixes
  AUTH_USERS ||--o{ SIMULATION_ATTEMPTS : takes
  SIMULATION_TEMPLATES ||--o{ SIMULATION_ATTEMPTS : configures
  SIMULATION_ATTEMPTS ||--|{ SIMULATION_ATTEMPT_AREAS : snapshots
  SIMULATION_ATTEMPTS ||--|{ SIMULATION_ATTEMPT_ITEMS : selects
  SIMULATION_TEMPLATE_ITEM_POOL ||--o{ SIMULATION_ATTEMPT_ITEMS : eligible_for
  SIMULATION_BLUEPRINT_ITEMS ||--o{ SIMULATION_ATTEMPT_ITEMS : specifies
  SIMULATION_ATTEMPTS ||--o| SIMULATION_RESULTS : yields
  SIMULATION_ATTEMPTS ||--o{ SIMULATION_AREA_RESULTS : breaks_down
  SIMULATION_ATTEMPTS ||--o| SIMULATION_SCORE_ESTIMATES : may_estimate
  SIMULATION_ATTEMPTS ||--o{ SIMULATION_AREA_SCORE_ESTIMATES : may_estimate
  SIMULATION_ATTEMPTS ||--o{ SIMULATION_RESPONSES : answers
  NATIONAL_REFERENCE_SETS ||--o{ NATIONAL_REFERENCE_VALUES : publishes
  LEGAL_DOCUMENTS ||--|{ LEGAL_DOCUMENT_VERSIONS : versions
  AUTH_USERS ||--o{ CONSENT_EVENTS : records
```

`ITEM_SOLUTIONS` representa `private.item_solutions`. Los intentos y snapshots de actividad y simulacro aparecen separados deliberadamente. Las relaciones pool/blueprint a snapshots representan elegibilidad/configuración validada por operación confiable; para área/múltiple, el snapshot guarda la selección real. El diagrama omite roles editoriales y auditoría para mantener legibilidad.
