# Decisiones pendientes históricas — Supabase/PostgreSQL

Este archivo conserva pendientes de la arquitectura anterior. Supabase/PostgreSQL ya no es el destino seleccionado; no ejecutar estas acciones en el proyecto remoto. Firebase Authentication + Cloud Firestore están aprobados como objetivo, pero su diseño, seguridad y operación tienen pendientes propios que deben documentarse en las fuentes generales del proyecto. Las propuestas que siguen son de archivo y no autorizan cambios remotos.

## Técnicas y de operación

| Tema | Recomendación | Bloqueo |
|---|---|---|
| Estado existente de Supabase | Auditoría inicial de solo lectura registrada en [`auditoria-supabase.md`](auditoria-supabase.md): confirmó proyecto, región, versión PostgreSQL y revisó `public.rls_auto_enable()`/`ensure_rls`; no encontró tablas propias en `public` ni `private`. Completar branch, schemas expuestos, Data API, grants, Auth, backups y demás objetos antes de migrar. | La revisión inicial fue acotada; no se ha reconciliado el inventario completo con el modelo ni deben asumirse vacíos otros schemas. |
| Estrategia RLS y automatización `public.rls_auto_enable()` / `ensure_rls` | Recomendación técnica: alternativa C, RLS explícito y políticas/grants por tabla en cada migración, más una comprobación automática que falle si falta RLS en tablas de schemas expuestos. Validar localmente en una base desechable; retirar automatización remota solo después de esa validación. La función actual es `SECURITY DEFINER`, fija `search_path=pg_catalog`, tiene `EXECUTE` efectivo para `PUBLIC`, `anon`, `authenticated` y `service_role`, y registra el error sin abortar el DDL. | **Pendiente de aprobación.** No se autoriza cambiar el proyecto remoto ni crear tablas. Probar también que la comprobación detecte una tabla de prueba sin RLS y revisar todos los grants/policies. Una tabla podría quedar sin RLS si falla la función actual. |
| Esquema API/RLS | Validar grants reales además de RLS; mantener soluciones y administración fuera de schemas expuestos. Probar policies y funciones en entorno aislado. | No ejecutar migraciones antes de conocer la exposición actual y sus permisos. |
| Roles y operación editorial | Definir cuentas/roles técnicos mínimos y el canal seguro para editar/publicar, separado de acceso a datos de estudiantes. | No conceder permisos de editor/revisor desde el cliente ni a través de metadatos editables. |
| Vercel y costo | Desarrollo local; Vercel destino final. Revalidar condiciones del plan y cuotas antes de publicación. Hobby es personal/no comercial según su [documentación oficial](https://vercel.com/docs/plans/hobby). | El plan gratis puede no ser elegible para operación comercial. No activar plan/cargo sin aprobación; presupuesto $0 puede aplazar el lanzamiento. |
| Continuidad y backup | Definir responsable, frecuencia/cifrado, ubicación independiente y prueba de restauración. | No guardar historial real hasta que recuperación/costo/riesgo sean aceptables. |
| Datos invitados | Mantener diagnóstico sin cuenta local durante la sesión; no escribir remoto. Si se plantea remoto, diseñar capability, TTL, eliminación y abuso por separado. | Sin decisión legal y técnica no debe existir `user_id` nulo ni session token remoto para datos de estudiante. |

## Producto y académico

| Tema | Recomendación | Bloqueo |
|---|---|---|
| Fuente curricular/áreas | Mantener intacto el temario de 5 áreas/18 módulos/135 temas y usar tabla explícita de alineación revisada. Aprobar mapeo entre “Ciencias Sociales” del temario y “Sociales y Ciudadanas” del examen/interfaz. | Filtros, desgloses e indicadores pueden asignarse a un área equivocada. |
| Versiones de clase | Recomendación: progreso ligado a `lesson_version_id`; nueva versión mantiene el historial previo y requiere completar la versión publicada vigente para su actividad; sin migración automática de completitud. | Aprobar cuándo se crea nueva versión editorial y efecto en desbloqueo. |
| Reintentos y resultados | Recomendación: cada reintento crea intento separado e inmutable; no hay límite ni nota mínima codificados; el envío repetido es idempotente. Conservar submitted; definir retención de abandonados/expirados. | Afecta UX, consultas, borrado/retención y agregación del progreso. |
| Simulacros | Confirmar blueprint vigente, número, distribución, tiempos y permisos de uso; seleccionar pool por áreas/competencias, snapshots por intento. | No poblar plantillas de simulacro completo ni declarar cifras oficiales sin verificar edición/fuente. |
| Scoring y progreso | MVP puede guardar conteos correctas/total por intento y área evaluada. No promediar modos, convertir precisión a 0–500 o producir estimación hasta aprobar método, versión, pesos y muestra mínima. | Bloquea estimación DESPEGA, promedio del estudiante y evolución sobre escala común. |
| Referencias nacionales | Posponer tablas de valores; aprobar fuente, año, población, escala, estadístico, licencia y comparabilidad total/por área. | Hasta entonces la interfaz muestra dato no disponible. |
| Contenido MVP | Priorizar catálogo y recorrido de clases/actividades y simulacros tras validar reglas. No crear esquema para gamificación, planes/calendario o multimedia de usuario en el MVP. | Evita anticipar entidades sin requisito aprobado. |

## Jurídicas y privacidad

| Tema | Recomendación | Bloqueo |
|---|---|---|
| Responsable y menores | Definir responsable del tratamiento, representante y proceso apropiado con asesoría jurídica colombiana; minimizar datos y documentar finalidades. | Documentos legales actuales son borradores; no habilitar cuentas ni persistencia identificable. |
| Auth y recuperación (pendiente histórico) | Esta fila refleja el diseño Supabase anterior y fue reemplazada. La decisión vigente de producto es Firebase Authentication, username/password mediante custom auth y código de recuperación posterior al alta. | No usar esta fila como autorización o guía de implementación. Consultar `docs/arquitectura-propuesta.md` y `docs/decisiones-pendientes.md`; las cuentas y persistencia siguen bloqueadas por pendientes técnicos, jurídicos y de privacidad. |
| Consentimientos | Crear registros solo con documentos aprobados, finalidades separadas y mecanismo válido para representante cuando corresponda; no guardar aceptación de borradores. | `consent_events` permanece deshabilitada/no MVP. |
| Retención, acceso y borrado | Definir plazos, derechos de acceso/corrección/exportación/eliminación, retención de respuestas y logs, y procedimiento de incidentes. | No fijar cascadas o almacenamiento indefinido sin esa política. |

## Orden de resolución

1. Conservar este modelo relacional como archivo histórico; diseñar y aprobar por separado el modelo Firestore y las reglas de seguridad.
2. Acordar las decisiones de producto sobre versionado, intentos, simulacros y datos que se requieren para el MVP.
3. Resolver responsable, menores, finalidades, consentimiento y ciclo de vida de datos con revisión jurídica.
4. Confirmar operación $0, hosting Vercel permitido, Auth/recuperación y backups.
5. No modificar Supabase remoto; conservar su auditoría parcial como antecedente. Solo realizar nuevas lecturas remotas si se solicitan expresamente.
6. No aplicar la estrategia RLS histórica a Firebase: diseñar pruebas con Firebase Emulator Suite para Security Rules y el backend seleccionado.
7. No crear ni modificar recursos remotos de Supabase. La elección de Firebase tampoco autoriza configurar servicios, habilitar altas ni tratar datos reales.
