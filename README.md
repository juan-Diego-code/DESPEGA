# Plataforma independiente de preparación Saber 11

Documentación de investigación y propuesta, elaborada el **5 de diciembre de 2026**. Esta fase no crea ni configura una aplicación.

## Lectura recomendada

1. [Resumen de investigación Skora](research/investigacion-skora.md)
2. [Análisis funcional](research/analisis-funcional.md) y [análisis técnico](research/analisis-tecnico.md)
3. [Fuentes y alineación ICFES](research/fuentes-icfes.md)
4. [Alternativas tecnológicas](docs/alternativas-tecnologicas.md)
5. [Arquitectura](docs/arquitectura-propuesta.md) y [modelo de datos](docs/modelo-base-datos.md)
6. [Diseño UI/UX](docs/diseno-ui-ux.md), [roadmap](docs/roadmap-desarrollo.md) y [decisiones pendientes](docs/decisiones-pendientes.md)
7. [Referencias visuales](references/referencias-visuales.md) y [enlaces útiles](references/enlaces-utiles.md)

## Recomendación resumida

Para un MVP web, la propuesta es **React + TypeScript + Vite**, servido como sitio estático en **Cloudflare Pages**, con **Supabase (PostgreSQL, Auth y Storage)** como backend administrado. El nivel gratuito sirve para prototipo y piloto controlado, no garantiza operación productiva: no trae respaldos automáticos en Supabase, puede pausarse por inactividad, su correo integrado solo sirve para pruebas y las cuotas pueden interrumpir el servicio. Resend puede cubrir correo transaccional dentro de su cuota gratuita vigente, pero exige un dominio verificado, cuyo registro y renovación tienen costo.

La experiencia educativa esencial debería ser gratuita para estudiantes. Los costos inevitables de dominio, correo confiable, respaldo/operación y eventual escalamiento deben cubrirse por patrocinio, institución, donaciones o funciones comerciales que no bloqueen el aprendizaje fundamental.

## Método y límites

- Se revisaron páginas públicas de Skora sin crear cuenta ni acceder a un panel privado. El diagnóstico público y las páginas metodológicas sí fueron navegables.
- Se inspeccionaron recursos públicos del sitio para observar señales tecnológicas. Esas señales no demuestran cómo está construido el backend ni su arquitectura interna.
- Se consultó documentación oficial de ICFES, proveedores tecnológicos y normativa colombiana disponible en línea. Las cuotas y precios pueden cambiar; cada documento enlaza las fuentes y registra fecha de consulta.
- Los documentos separan observación, afirmación del propio proveedor e inferencia. No se copiaron preguntas o piezas visuales de Skora ni material oficial del ICFES.
- Este material no es asesoría jurídica ni sustituye una revisión de licencias, privacidad y protección de menores antes del lanzamiento.

## Estado

Investigación y diseño inicial completos. **No comenzar implementación** hasta que el equipo revise las decisiones pendientes y autorice una fase posterior.
