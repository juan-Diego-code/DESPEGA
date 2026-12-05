# Roadmap de desarrollo

Hoja de ruta recomendada, dependiente de aprobación de las decisiones abiertas en [decisiones pendientes](decisiones-pendientes.md). Es deliberadamente por etapas; no son fechas comprometidas.

| Etapa | Trabajo y entregable de salida | Criterio para avanzar |
|---|---|---|
| 1. Investigación | Revisión de Skora pública, ICFES, licencias, tecnologías y alternativas; fuentes citadas. | Hecha en este paquete; revisar fuentes vigentes antes de cada decisión de construcción. |
| 2. Requisitos | Personas, casos de uso, gratuito esencial, límites de MVP, accesibilidad, privacidad/consentimiento, métrica de éxito y no objetivos. | Aprobación de alcance, edades/consentimiento y política de gratuidad. |
| 3. Arquitectura | Revisar arquitectura/modelo; validar RLS, calificación/estimaciones, retención, método de registro sin correo de pago, backups, cuotas y contingencia. | ADRs aceptados; confirmar si el nivel gratuito soporta el piloto sin facturación ni pérdida de datos inaceptable. |
| 4. Diseño UI/UX | Aplicar marca Órbita ya aprobada; wireframes, prototipo móvil, sistema visual, prueba con estudiantes/docentes y revisión WCAG. | Flujo diagnóstico→práctica→explicación claro, accesible y sin confundir resultados. |
| 5. MVP | Diagnóstico anónimo en cinco áreas; banco original por área/competencia con explicación; práctica; simulacros cronometrados con blueprint oficial versionado; seguimiento, fortalezas/dificultades, meta 0–500, comparación nacional con fuente verificable, e historial autenticado; panel editorial mínimo. | Contenido revisado y suficiente para cobertura anunciada; privacidad de menores aprobada; simulacro y claves protegidos; cuotas, backup/restauración y registro gratuito resueltos. |
| 6. Módulos adicionales | Plan semanal/calendario; lecciones ampliadas; recomendaciones adaptativas; logros, rachas y retos opcionales; herramientas institucionales. | Cada módulo muestra utilidad y no retira herramientas educativas esenciales gratuitas. |
| 7. Pruebas | Unitarias de scoring/reglas; integración de RLS/DB; E2E de registro/práctica/guardado/resultado; dispositivos de bajo costo y conexiones lentas; prueba de teclado/lector. | Cero errores críticos conocidos, recuperación de intento probada y resultados reproducibles. |
| 8. Seguridad | Threat model; revisión de permisos, llaves, RLS, exposición de answer key, abuso, exportación/eliminación, logs y dependencias; pentest autorizado sobre entorno propio. | Hallazgos críticos/altos corregidos; revisar de nuevo tras correcciones. Strix puede evaluarse aquí con autorización expresa. |
| 9. Despliegue | Publicación en subdominio gratuito `pages.dev`, sin dominio propio, correo transaccional ni servicios que exijan billing; backup manual cifrado, monitoreo de cuotas y procedimiento de pausa. | No guardar historial real hasta probar restauración, aprobar privacidad de menores y aceptar la disponibilidad limitada de planes gratuitos. Si la continuidad requerida no puede lograrse a $0, aplazar persistencia pública. |
| 10. Publicación/promoción | Piloto gradual, difusión con colegios/docentes/bibliotecas, guías gratuitas, canal de soporte, términos claros y comunicación sin prometer puntajes. | Evaluar retención, aprendizaje, errores de contenido, accesibilidad, cuotas y costo antes de ampliar. |

## Priorización funcional

### Indispensable para MVP

- Sitio público, propósito, fuente curricular y alcance no oficial.
- Cinco áreas y navegación por competencia/evidencia.
- Diagnóstico inicial sin cuenta en las cinco áreas, con fortalezas/dificultades orientativas.
- Preguntas originales tipo ICFES por área y competencia, filtros y explicaciones pedagógicas.
- Prácticas y simulacros cronometrados con estructura oficial versionada; cualquier estudiante puede completar la sesión y ver su resultado, mientras solo una cuenta guarda historial y metas.
- Seguimiento de evolución, porcentajes con denominador, fortalezas y aspectos por mejorar.
- Meta personal en escala 0–500 y progreso; es un objetivo, no un puntaje predicho. Mostrar progreso cuantitativo hacia ella solo si existe estimación DESPEGA validada.
- Comparación nacional solo con referencias verificables y comparables, indicando fuente, periodo y población.
- Historial de resultados con cuenta. Diferenciar puntajes formativos, estimaciones DESPEGA y resultados oficiales ICFES.
- Administración de contenido con borrador, revisión, publicación y versión.
- Diseño responsive, teclado/lector, manejo de errores, reporte de contenido y privacidad/derechos básicos.

### Importante para V2

- Plan de estudio/calendario y recomendaciones adaptativas más personalizadas.
- Lecciones y recursos multimedia adicionales, con licencias y accesibilidad revisadas.
- Rachas, niveles, logros y retos personales no punitivos, sin pérdida de acceso educativo.
- Analítica editorial y cohortes agregadas con controles de privacidad.
- Herramientas institucionales con datos agregados y control de consentimiento.

### Avanzado para futuras versiones

- Tutor conversacional con corpus y controles privados, o modelos locales propios.
- Más contenido en audio/descarga offline; revisar licencias y accesibilidad.
- Grupos de estudio/retos entre pares con moderación y protecciones para menores.
- Analítica psicométrica y calibración de dificultad tras reunir muestras éticas y suficientes.
- Integración institucional, reportes de cohorte y exportaciones consentidas.
- Monetización de servicios opcionales, patrocinios o convenios sin muro de pago sobre el banco y la explicación esencial.

## Métricas del piloto

- Activación: proporción que inicia y termina primera práctica/diagnóstico.
- Aprendizaje: cambio en preguntas comparables y retención espaciada; no confundir correlación con impacto causal.
- Calidad: preguntas reportadas, ambigüedad detectada y resolución editorial.
- Accesibilidad: tareas completadas con teclado/móvil y barreras identificadas.
- Equidad de acceso: desempeño y abandono medidos de forma agregada con cautela, sin recopilar categorías sensibles innecesarias.
- Operación: cuotas/egreso, errores de guardado, recuperación de backup y costo por usuario activo (objetivo $0; detener función al agotarse cuota, nunca activar upgrade automático).

No usar un aumento del puntaje como única métrica ni afirmar que la plataforma causa una mejora sin diseño de evaluación adecuado.
