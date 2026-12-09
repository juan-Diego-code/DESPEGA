# Propuesta histórica de seguridad Supabase/PostgreSQL y RLS

**No es la estrategia vigente para la persistencia seleccionada:** Cloud Firestore requiere diseñar y probar Firebase Security Rules por separado. Se conserva este material como historial; no modificar Supabase ni crear tablas/policies a partir de él.

No ejecutar estas reglas todavía. La inspección inicial de solo lectura del proyecto y de `public.rls_auto_enable()`/`ensure_rls` se documenta en [`auditoria-supabase.md`](auditoria-supabase.md); completar la revisión de schemas expuestos, Data API, grants, Auth y proveedores antes de migrar. La alternativa C (RLS explícito por migración más verificación automática) es una recomendación pendiente de aprobación. RLS solo rige filas; también se requieren privilegios SQL mínimos.

## Principios

1. Habilitar RLS en cada tabla accesible desde API y otorgar únicamente operaciones necesarias. Preferir no exponer tablas internas y publicar vistas/funciones estrechas.
2. Aislamiento privado: `user_id = (select auth.uid())`, dirigido a `authenticated`. Revisar `USING` y `WITH CHECK` en updates; limitar columnas editables por grants u operaciones confiables.
3. No usar `user_metadata` editable para roles o permisos. Roles editor/admin solo se conceden fuera del cliente y se verifican en cada operación privilegiada.
4. Contenido no equivale a clave de respuestas. `private.item_solutions`, memberships, auditoría y eventos de consentimiento no tienen lectura directa para cliente.
5. Usar operación confiable (RPC estrecha o función backend) para iniciar intento, validar desbloqueo, guardar/enviar/calificar y revelar feedback. Nunca enviar `service_role` al frontend.
6. Evitar `SECURITY DEFINER` por defecto. Si fuera necesario: función mínima, `search_path` vacío/fijado, nombres cualificados, validación explícita de `auth.uid()`, revocar ejecución a `PUBLIC` y conceder solo rol exacto.
7. Revisar vistas: en Postgres 15+ preferir `security_invoker` cuando corresponda; confirmar permisos subyacentes. No asumir que una vista hereda RLS como se espera.
8. Las políticas deben acompañarse de `GRANT/REVOKE`, constraints, validaciones de estado y pruebas positivas y negativas con al menos dos usuarios/roles.

## Matriz por tabla

La matriz es objetivo de permisos, no policy SQL. Draft/editorial y datos privados nunca se publican en una tabla que el cliente pueda consultar directamente: mantenerlos en esquema no expuesto o permitir solo una operación editorial/servidor acotada. Clientes leen una vista o endpoint con columnas de contenido publicado. No usar un único rol `authenticated` como permiso editorial.

| Tabla/grupo | Anónimo | `authenticated` estudiante | Editor/revisor/admin |
|---|---|---|---|
| Catálogo y contenido MVP: `curriculum_*`, taxonomía `exam_areas/competencies/claims/evidences`, lecciones/ítems/opciones/actividades publicadas y blueprints aprobados | SELECT solo publicación explícita a través de vista/endpoint con columnas permitidas | Igual | Borradores/modificaciones por editor autenticado y publicación por revisor mediante flujo separado; auditar cambios |
| `profiles`, `score_goals`, `lesson_progress`, diagnósticos asociados a cuenta | Sin acceso | SELECT/INSERT/UPDATE solo propio; columnas controladas, sin transferir owner ni poner score autoritativo | Sin acceso adicional por defecto; soporte requiere procedimiento específico y auditado |
| `lesson_activity_attempts`, snapshots/responses y resultado formativo | Sin acceso directo | Leer intentos y respuestas propios; crear/responder por operación validada; no actualizar estado final ni conteos/score. Resultado/explicaciones solo disponibles tras `submitted` | Sin acceso a datos personales por defecto |
| `simulation_attempts`, snapshots, responses, `simulation_results`, desglose/estimaciones | Sin acceso directo | Solo datos propios; iniciar/responder/enviar por operación; leer resultados/feedback solo tras `submitted`. Nada de escritura de score/estado terminal | Sin acceso a historial individual por defecto |
| `private.item_solutions` | Sin acceso | Sin acceso directo antes ni después; operación de submit devuelve solo feedback autorizado de las versiones del intento | Revisor autorizado puede mantener claves mediante flujo restringido; registrar cambios |
| `private.role_memberships`, `private.audit_events` | Sin acceso | Sin lectura/escritura directa | Rol admin/operación mínimo. La gestión de usuarios no da por defecto acceso a respuestas personales |
| `private.consent_events` (deshabilitada) | Sin acceso | Sin lectura/escritura directa; no se habilita para documentos borrador | Acceso jurídico/operativo mínimo solo tras aprobación legal, finalidades y retención |
| `legal_document_versions` | Solo versiones aprobadas destinadas a publicación | Igual | Gestión editorial/jurídica fuera del cliente estudiantil; no publicar borradores por defecto |
| Reportes de contenido (si se aprueban) | Sin lectura; ingreso limitado por endpoint | Crear y consultar solo el propio si producto lo requiere | Cola moderada por rol limitado, minimizando PII |

No se propone guardar diagnóstico invitado en servidor ni habilitar escritura anónima con RLS. Si el producto luego necesita intentos invitados remotos, diseñar mecanismo acotado de capability/expiración, abuso, base legal y borrado como decisión separada.

Perfiles, progreso, metas, intentos y respuestas son **MVP condicionado** a aprobaciones de privacidad, Auth y retención. Estimaciones y referencias nacionales quedan **fuera/deshabilitadas** hasta aprobar método y comparabilidad. Consentimientos requieren validación jurídica. No crear tablas de planes, logros o analítica anticipadamente.

## Reglas de propiedad y operación

- Policies de SELECT/DELETE usan propiedad; INSERT exige `WITH CHECK ((select auth.uid()) = user_id)`; UPDATE exige la misma identidad tanto en `USING` como en `WITH CHECK`.
- Las columnas `user_id`, `created_at`, `submitted_at`, `status`, resultados y rol no deben quedar libremente actualizables por el cliente aunque la policy permita actualizar la fila.
- `lesson_progress` no autoriza una actividad por sí sola: la función verifica progreso completado contra versión exacta y actividad publicada.
- Submit calcula desde `private.item_solutions` y snapshot. Repetir submit retorna resultado existente (idempotencia); no deja cambiar respuesta después de calificar salvo política de reabrir explícita.
- Datos de referencia nacional solo SELECT publicado. No permitir inserción de usuario.
- Consents solo se registran con documento aprobado y finalidad independiente; los textos presentes son borradores, por lo que no habilitar `consent_events` todavía.

## Pruebas requeridas antes de datos reales

Probar acceso permitido y denegado para anon, estudiante A, estudiante B y rol editorial; acceso cruzado por UUID; INSERT con `user_id` ajeno; UPDATE de propietario, rol, estado, fechas y resultado; lectura directa de clave; submit incompleto; clase no completada; versión de opción no perteneciente; submit repetido; vista con RLS; contenido no publicado; políticas y grants conjuntamente. Usar pgTAP o test de integración apropiado en entorno de prueba, con datos sintéticos. No ejecutar pruebas activas contra el proyecto de producción sin autorización.

La guía oficial de [RLS Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security) y [gestión de datos de usuario](https://supabase.com/docs/guides/auth/managing-user-data) deben revisarse otra vez al implementar: configuración y APIs cambian.
