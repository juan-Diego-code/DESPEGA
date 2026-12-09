# Auditoría y refinamiento del diseño de datos


**Archivo histórico de la propuesta Supabase/PostgreSQL.** Firebase Authentication + Cloud Firestore son ahora los destinos aprobados, aún sin configurar. Este documento se conserva como antecedente y no autoriza ni describe implementación vigente; no seguir sus pasos de migración en Supabase.

**Fecha:** 6 de diciembre de 2026. **Alcance original:** revisión documental del modelo, su relación con currículo/producto y controles de seguridad. En esa auditoría de diseño no se accedió al proyecto remoto, no se ejecutó SQL y no se modificó el frontend. La inspección remota posterior fue solo de lectura y está registrada en [`auditoria-supabase.md`](auditoria-supabase.md).

## Problemas detectados y correcciones

| Hallazgo | Refinamiento aplicado |
|---|---|
| No estaba formalizado que esta carpeta debía prevalecer sobre el modelo anterior. | [`modelo-relacional.md`](modelo-relacional.md) queda declarado fuente única del diseño vigente; `docs/modelo-base-datos.md` se conserva marcado como histórico reemplazado. |
| Clave correcta y respuestas mencionaban pertenencia a versiones, pero no definían cómo impedir asociaciones cruzadas. | Añadidas claves únicas y FKs compuestas: la solución apunta a una opción de la misma `item_version`; la respuesta apunta a un ítem incluido en snapshot y a una opción de esa versión. |
| El intento de actividad no explicitaba la relación íntegra con actividad y versión de clase, ni distinguía conjunto configurado de selección/orden mostrado. | Actividad ligada a versión exacta; tabla de ítems configurados distinta de snapshot inmutable por intento; la respuesta compuesta limita al snapshot. La operación confiable valida desbloqueo. |
| Plantilla, pool elegible y preguntas efectivamente contestadas estaban mezclados bajo `simulation_template_items`. | Separación entre plantilla versionada, áreas permitidas, pool dinámico, posiciones fijas del blueprint completo y snapshot independiente de cada intento. |
| Alineaciones con referencias independientes podían apuntar a competencia/afirmación/evidencia sin mantener la jerarquía entre padres. | Se detallan FKs compuestas de competencia→área, afirmación→competencia, evidencia→afirmación, checks de jerarquía y revisión de coherencia del área tema/área evaluativa. La verificación entre árboles requiere flujo editorial, no solo FK. |
| No se definía qué pasa al publicar una nueva versión de clase ni cómo se conserva/reintenta. | Propuesta: progreso y completitud ligados a versión; intentos enviados inmutables y reintentos como filas nuevas. Se recomienda exigir completar la versión vigente, sin migrar automáticamente el avance. Requiere aprobación de producto. |
| Roles editoriales y contenido privado de estudiantes se trataban de forma general. | RLS diferencia contenido público publicado, operaciones editoriales restringidas y filas privadas por `auth.uid()`. Claves, roles, auditoría y consentimientos quedan en esquema no expuesto o función acotada; editor no obtiene por defecto acceso al historial estudiantil. |
| Metas, scoring, referencias, consentimientos y entidades futuras aparecían al mismo nivel que el primer MVP. | Añadidos grupos: persistencia educativa MVP condicionada; tablas futuras opcionales; tablas jurídicas/metodológicas deshabilitadas; planes/logros y otras funciones expresamente fuera del MVP. |
| Las referencias documentales afirmaban Cloudflare Pages como hosting propuesto. | Se actualizó la decisión: desarrollo local y destino final Vercel. Se registró que Hobby limita uso a personal/no comercial y puede no servir a la operación comercial prevista; plan/costo requiere confirmación antes del lanzamiento. |

## Pendientes de aprobación

- Registro histórico: la auditoría recomendó aprobar el modelo relacional de Supabase/PostgreSQL como base de una futura migración. Esa recomendación quedó reemplazada por la selección de Firebase Authentication + Cloud Firestore y no es una instrucción vigente; el modelo Firestore debe diseñarse por separado.
- Validar el mapping entre áreas curriculares y áreas Saber 11; la relación ahora es explícita y admite estado no verificado.
- Decidir progresión al publicarse nueva versión de clase, reintentos, retención de intentos incompletos y eliminación/anónimo.
- Confirmar el mapeo entre “Ciencias Sociales” en el temario y “Sociales y Ciudadanas” en taxonomía/interfaz.
- Definir roles, proceso editorial y acceso de soporte sin exponer datos privados.
- Aprobar Auth, privacidad de menores, responsable y documentos legales; antes de eso no persistir perfiles, historial o consentimientos reales.
- Resolver scoring/estimaciones y fuente/uso de referencias nacionales; hasta entonces no crear esas tablas ni presentar indicadores numéricos.
- Validar blueprint y configuración de simulacros antes de poblar plantillas.
- Confirmar cómo puede usar DESPEGA Vercel dentro del presupuesto: el plan gratuito está restringido a uso personal/no comercial; no introducir un plan pago sin autorización.
- Completar la inspección de solo lectura del proyecto Supabase: la auditoría inicial está registrada en [`auditoria-supabase.md`](auditoria-supabase.md), pero falta revisar y reconciliar el inventario restante con el modelo.

## Recomendación para implementación posterior

La inspección inicial de solo lectura se completó y se documentó, pero el diseño aún no está listo para migraciones ni para cargar datos personales. Completar la reconciliación del inventario, aprobar el modelo y las decisiones de seguridad, y validar la alternativa C en un entorno local desechable. Solo después de superar esas puertas y obtener autorización expresa se podrá preparar cualquier cambio remoto.

## Verificación documental

- El temario fuente se conserva intacto y documenta 5 áreas, 18 módulos y 135 temas.
- Se revisaron los enlaces internos relativos de los documentos de `docs/database/`; las verificaciones finales y estado de Git se reportan en la entrega de esta etapa.
- Fuente de hosting: [Vercel Hobby](https://vercel.com/docs/plans/hobby) y [Vercel Fair Use](https://vercel.com/docs/limits/fair-use-guidelines), consultadas para no tratar el tier gratis como opción comercial ilimitada.
