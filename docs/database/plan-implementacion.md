# Plan propuesto de implementación


**Archivo histórico de la propuesta Supabase/PostgreSQL.** Firebase Authentication + Cloud Firestore son ahora los destinos aprobados, aún sin configurar. Este documento se conserva como antecedente y no autoriza ni describe implementación vigente; no seguir sus pasos de migración en Supabase.

Plan sujeto a revisión y aprobación. El proyecto Supabase remoto existente tuvo una inspección inicial de solo lectura, resumida en [`auditoria-supabase.md`](auditoria-supabase.md); todavía falta completar su inventario y reconciliarlo con el modelo. El desarrollo continúa localmente; Vercel es destino del despliegue final, no un servicio configurado. No configurar Auth ni desplegar persistencia hasta completar las aprobaciones indicadas.

## Fases y puertas de aprobación

1. **Aprobar diseño y resolver discrepancias.** Revisar este paquete y el modelo histórico [`docs/modelo-base-datos.md`](../modelo-base-datos.md), además de jerarquía del temario y etiquetas de áreas. El histórico no es fuente vigente. Confirmar roles, borrado, intentos, actividad invitada y datos a retener.
2. **Aprobar privacidad/operación.** Definir responsable legal, tratamiento de menores, documentos y consentimientos válidos, recuperación de cuenta, retención/exportación/eliminación, backups cifrados/restauración, operación gratuita y respuesta a incidentes. Hasta entonces no persistir PII o progreso real.
3. **Inspección de entorno existente (solo lectura, con autorización).** La inspección inicial quedó registrada en [`auditoria-supabase.md`](auditoria-supabase.md): confirmó proyecto, región y versión de PostgreSQL, y revisó `public.rls_auto_enable()` y `ensure_rls`. Completar el inventario pendiente de branch, Data API/schemas expuestos, grants, Auth providers, límites, backups, políticas y objetos en todos los schemas pertinentes. No exponer keys/tokens en logs/documentos. Hacer inventario antes de migrar para evitar colisiones.
4. **Aprobar la prueba local de seguridad.** La recomendación técnica es alternativa C: RLS explícito en cada migración, grants y políticas deliberados por tabla, y una comprobación automática de que todas las tablas de schemas expuestos tienen RLS. Esta estrategia sigue pendiente de aprobación; no autoriza cambios remotos.
5. **Validar alternativa C en entorno local desechable.** Solo tras aprobar esta prueba, usar una instancia local sin datos reales ni credenciales de producción. Preparar migraciones de prueba que creen tablas con RLS, grants mínimos y políticas acordes; comprobar accesos permitidos y denegados para `anon`, `authenticated` y operaciones privilegiadas. Añadir un chequeo automatizado que falle ante tablas expuestas sin RLS y demostrarlo con una tabla de prueba deliberadamente no protegida. Verificar que la migración falle de forma segura si falta un control requerido. No usar el trigger remoto como sustituto de la activación explícita durante la prueba.
6. **Revisar el resultado local y aprobar el cambio remoto por separado.** Registrar comandos, versión de herramientas, resultados y revisión de permisos. Si la estrategia pasa y existe autorización expresa posterior, planear retirar `ensure_rls`/`public.rls_auto_enable()` y aplicar migraciones revisables al proyecto remoto. Hasta entonces no ejecutar SQL remoto, retirar objetos ni crear tablas.
7. **Puerta de privacidad y operación antes de persistencia real.** Resolver responsable del tratamiento, menores, finalidades, consentimiento, Auth y recuperación, retención/eliminación y backups. La validación técnica local no sustituye estas aprobaciones ni autoriza guardar datos de estudiantes.
8. **Migración de catálogo y contenido.** Importar los 5/18/135 nodos desde fuente validada con pruebas automáticas exactas de nombre, jerarquía y orden. Sembrar solo clases/preguntas revisadas y originales. Resolver mapeo “Ciencias Sociales”/“Sociales y Ciudadanas” antes de métricas.
9. **RLS y operaciones seguras.** En cada migración, habilitar RLS explícitamente y definir grants/policies mínimos. Mantener claves en schema no expuesto y usar funciones estrechas para operaciones confiables. Añadir pruebas positivas/negativas entre cuentas, rol anon y editor; comprobar que no se filtre la solución antes del submit.
10. **Integración por verticales.** Primero perfil mínimo solo si Auth aprobada; luego progreso de clase y evaluación asociada; luego simulacros, resultados y estimaciones únicamente tras métodos aprobados. Mantener fallback local y estados vacíos hasta tener operación real.
11. **Verificación previa a datos reales.** Auditoría de RLS/grants/vistas, constraints, idempotencia, límites de cuota, retención, exportación/eliminación, recuperación/restauración, accesibilidad y observabilidad sin PII. Usar datos sintéticos.
12. **Preparación de despliegue final en Vercel.** Antes de publicar, validar términos de uso aplicables al carácter presente y futuro del proyecto, plan permitido, costos/cuotas, dominio y controles para evitar cargos. El plan Hobby es solo personal/no comercial según los [términos y guía oficial de Vercel](https://vercel.com/docs/plans/hobby); no asumir que sirve para operación comercial. Sin una ruta compatible con el presupuesto aprobado, no publicar.
13. **Piloto controlado y decisión de lanzamiento.** Aprobación legal/operativa, revisión de costos y capacidad; monitorear uso sin analítica invasiva. No activar billing automáticamente. Si la opción gratuita no sostiene la función, degradar o aplazarla.

## Orden técnico de tablas

1. Catálogos versionados y alineación curricular.
2. Contenido de lecciones y banco de ítems con separación privada de soluciones.
3. Perfil y metas, solo después de aprobar cuentas/privacidad.
4. Progreso de clase y actividad con submit confiable.
5. Plantillas, blueprints e intentos de simulacro como dominio separado.
6. Resultados, referencias oficiales y estimaciones versionadas después de aprobar metodología.
7. Consentimientos y roles operativos únicamente después de revisión jurídica/seguridad; no construir tabla para simular aceptación de borradores.

## Criterios de salida por entrega

- Migración reproducible y reversible dentro de límites PostgreSQL; esquema versionado y respaldado.
- RLS y grants probados en allow/deny. No claves expuestas, ni claves de respuesta en payload pre-submit.
- Ningún frontend decide propiedad, autoridad, score ni rol.
- Pruebas pgTAP/integración con usuarios sintéticos, además de `npm test`, typecheck/build para integración de app.
- Costos, cuotas, backups, Auth y continuidad confirmados en fuentes oficiales y proyecto real. Un plan gratuito puede pausar o imponer límites; no asumir ilimitado.
