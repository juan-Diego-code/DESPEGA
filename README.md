# DESPEGA — preparación para Saber 11

**Tu próximo logro comienza aquí.** Plataforma de preparación Saber 11. Documentación de decisiones y propuesta, actualizada el **5 de diciembre de 2026**. Esta fase no crea ni configura la aplicación.

## Lectura recomendada

1. [Resumen de investigación Skora](research/investigacion-skora.md)
2. [Análisis funcional](research/analisis-funcional.md) y [análisis técnico](research/analisis-tecnico.md)
3. [Fuentes y alineación ICFES](research/fuentes-icfes.md)
4. [Alternativas tecnológicas](docs/alternativas-tecnologicas.md)
5. [Arquitectura](docs/arquitectura-propuesta.md) y [modelo de datos](docs/modelo-base-datos.md)
6. [Diseño UI/UX](docs/diseno-ui-ux.md), [roadmap](docs/roadmap-desarrollo.md) y [decisiones pendientes](docs/decisiones-pendientes.md)
7. [Referencias visuales](references/referencias-visuales.md) y [enlaces útiles](references/enlaces-utiles.md)

## Identidad y alcance

La identidad oficial usa el nombre **DESPEGA**, el eslogan **“Tu próximo logro comienza aquí.”**, el descriptor **“Plataforma de preparación Saber 11”** y la paleta espacial **Órbita**: Azul Medianoche `#0B132B`, Azul Cobalto `#1C2541`, Cian Eléctrico `#00F5D4`, Naranja Propulsión `#FF5400` y Blanco Hielo `#F8FAFC`. La guía de contraste y modos claro/oscuro está en [diseño UI/UX](docs/diseno-ui-ux.md).

El MVP ofrece diagnóstico inicial anónimo en las cinco áreas, prácticas originales por área/competencia con explicaciones, simulacros cronometrados según blueprint versionado, seguimiento, meta personal 0–500, comparación nacional solo con referencias verificables y comparables e historial. El diagnóstico no requiere cuenta; el registro sí se requiere para guardar metas e historial. Distinguir puntajes formativos, estimaciones propias y resultados oficiales ICFES. La meta es un objetivo, no una predicción.

## Recomendación tecnológica bajo coste cero

Se conserva **React + TypeScript + Vite + Supabase + Cloudflare Pages** como propuesta de costo monetario cero: usar solo cuotas gratuitas, sin tarjeta/facturación, plan pago, dominio propio, correo de pago, API de IA ni almacenamiento de archivos de estudiante; publicar en `*.pages.dev`. Supabase Free tiene pausa por inactividad, no tiene backup automático y su SMTP solo sirve para pruebas. Por ello no garantiza continuidad pública: persistencia de historial requiere exportación manual cifrada, restauración probada y aceptación de pausa. Si no basta, aplazar historial público; no sustituir silenciosamente por un servicio pago. Límites y cuotas están en [alternativas tecnológicas](docs/alternativas-tecnologicas.md).

No se dependerá de SMTP ni de recuperación por correo en el MVP. El método de cuenta debe resolverse antes de implementar persistencia: aún falta verificar una opción de acceso gratuita, recuperable y adecuada. Las comparaciones nacionales solo aparecerán con fuente, edición, periodo, población y escala; sin referencia válida, se indicará que no está disponible. El esquema y las protecciones están en [arquitectura](docs/arquitectura-propuesta.md) y [modelo de datos](docs/modelo-base-datos.md).

## Método y límites

- Se revisaron páginas públicas de Skora sin crear cuenta ni acceder a un panel privado. El diagnóstico público y las páginas metodológicas sí fueron navegables.
- Se inspeccionaron recursos públicos del sitio para observar señales tecnológicas. Esas señales no demuestran cómo está construido el backend ni su arquitectura interna.
- Se consultó documentación oficial de ICFES, proveedores tecnológicos y normativa colombiana disponible en línea. Las cuotas y precios pueden cambiar; cada documento enlaza las fuentes y registra fecha de consulta.
- Los documentos separan observación, afirmación del propio proveedor e inferencia. No se copiaron preguntas o piezas visuales de Skora ni material oficial del ICFES.
- Este material no es asesoría jurídica ni sustituye una revisión de licencias, privacidad y protección de menores antes del lanzamiento.

## Skills y herramientas consultadas

Se aplicaron las skills `using-superpowers`, `brainstorming`, `senior-architect`, `playwright`, `supabase`, `supabase-postgres-best-practices`, `security-compliance` y `verification-before-completion` en organización, navegación pública, diseño técnico y revisión documental. `writing-plans` se consultó, pero no se generó un plan ejecutable de implementación porque esta entrega es un roadmap de producto y no se autorizó construir. SkillUI y Vercel Agent Skills no aparecen instaladas en las rutas disponibles; la skill `web-design-guidelines` se reservó para una revisión futura con UI implementada. Strix no se ejecutó porque no hay aplicación propia y la inspección activa se limitó a páginas públicas autorizadas. No se instaló ninguna dependencia o skill.

## Estado

Investigación y decisiones de producto/identidad actualizadas. **No comenzar implementación** hasta aprobar las decisiones pendientes y autorizar una fase posterior.
