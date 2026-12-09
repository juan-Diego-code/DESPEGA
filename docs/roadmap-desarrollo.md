# Roadmap de desarrollo

Hoja de ruta recomendada; no contiene fechas comprometidas. Las decisiones abiertas de [decisiones pendientes](decisiones-pendientes.md) condicionan las funciones que dependen de ellas (sobre todo persistencia, cuentas y publicación), pero no invalidan las fases de frontend ya autorizadas.

## Estado comprobado al 6 de diciembre de 2026

- **Etapa 1 — Investigación:** documentada. Revalidar estructura oficial del examen, licencias y cuotas de proveedores antes de implementar simulacros o contratar servicios.
- **Etapas 2–3 — Requisitos y arquitectura:** especificaciones documentadas, aún sin aprobación integral de privacidad, flujo operativo de autenticación, calificación, comparabilidad, backup y operación. Firebase Authentication y Cloud Firestore son los destinos aprobados, aún sin integrar/configurar. El acceso de producto es username/password mediante custom auth; backend y recuperación siguen pendientes. No se habilitan email ni métodos sociales. El acceso invitado se mantiene. Ver [`arquitectura-propuesta.md`](arquitectura-propuesta.md). No hay autenticación, altas públicas ni persistencia real. El proyecto remoto Supabase tuvo una inspección inicial, parcial y de solo lectura, registrada en [`database/auditoria-supabase.md`](database/auditoria-supabase.md); no es un inventario completo y el repositorio no está conectado ni configurado. La arquitectura de Firebase es objetivo, no implementación; no hay backend, Firestore ni integración activa.
- **Etapa 4 — Diseño:** guía UI/UX documentada. Shell, temas, dashboard y responsive están parcialmente implementados; no todas las pantallas especificadas existen.
- **Etapa 5 — MVP:** en curso, no terminada. El frontend tiene dashboard ficticio, catálogo de 5/18/135, piloto de Matemáticas con dos clases y actividades, y Mi progreso con datos de aprendizaje en memoria/estados vacíos de simulacros. Landing, acceso demostrativo, legal y créditos también están presentes. Simulacros reales, diagnóstico funcional, resto del contenido y persistencia siguen pendientes.
- **Etapas 6–10:** no iniciadas como funcionalidades de producto. No hay módulos V2, validación completa, auditoría de seguridad, despliegue ni promoción.

El estado operativo y los comandos de verificación están resumidos en el [README](../README.md). El directorio [`database/README.md`](database/README.md) contiene diseños históricos de Supabase; la inspección remota documentada fue parcial y de solo lectura, no un inventario completo. El modelo Firestore está pendiente. Revisa `git status` y conserva los cambios locales antes de retomar.

| Etapa | Trabajo y entregable de salida | Criterio para avanzar |
|---|---|---|
| 1. Investigación | Revisión de Skora pública, ICFES, licencias, tecnologías y alternativas; fuentes citadas. | Hecha en este paquete; revisar fuentes vigentes antes de cada decisión de construcción. |
| 2. Requisitos | Personas, casos de uso, gratuito esencial, límites de MVP, accesibilidad, privacidad/consentimiento, métrica de éxito y no objetivos. | Aprobación de alcance, edades/consentimiento y política de gratuidad. |
| 3. Arquitectura | Revisar arquitectura/modelo; diseñar Firestore, Security Rules y backend de custom auth; validar calificación/estimaciones, retención, backups, cuotas y contingencia. | ADRs aceptados; elegir backend custom auth y flujo de recuperación, confirmar elegibilidad/costo de Vercel y Firebase Functions u otra alternativa, y cerrar los bloqueos jurídicos antes de cuentas/persistencia. |
| 4. Diseño UI/UX | Aplicar marca Órbita; wireframes para Aprender (clase con Aprende/Demuestra), Simulacros y una sola pantalla Mi progreso; prototipo móvil y revisión WCAG. | Desbloqueo, estados vacíos y diferencias entre resultado formativo, estimación y promedio nacional son claros y accesibles. |
| 5. MVP | Menú Inicio, Clases, Simulacros, Mi progreso y Mi perfil. Diagnóstico anónimo desde Inicio; clases originales por área/módulo/tema, cada una con Aprende y evaluación propia desbloqueada al completar la clase; simulacros opcionales por área, múltiples (2–5 áreas) y completos; una pantalla Mi progreso con meta, referencias, áreas, evolución e historial; panel editorial mínimo. | Contenido revisado; regla de completar clase aprobada; blueprint vigente verificado; método de estimación y referencias válidas o mostradas como no disponibles; privacidad, persistencia, gratuidad y backups aprobados. |
| 6. Módulos adicionales | Plan semanal/calendario; recursos multimedia adicionales; recomendaciones adaptativas; logros, rachas y retos opcionales; herramientas institucionales. | Cada módulo muestra utilidad y no retira herramientas educativas esenciales gratuitas. |
| 7. Pruebas | Unitarias de scoring y agregación por modo/área; pruebas de Firestore Security Rules en Emulator Suite/desbloqueo; E2E de clase→actividad con feedback solo al final y de cada modalidad de simulacro; dispositivos de bajo costo, teclado/lector y conexiones lentas. | Cero errores críticos conocidos; reintento/guardado probados; resultados reproducibles sin mezclar muestras no comparables. |
| 8. Seguridad | Threat model; revisión de permisos, llaves, Firestore Rules, verificación de tokens y exposición de answer key, abuso, exportación/eliminación, logs y dependencias; pentest autorizado sobre entorno propio. | Hallazgos críticos/altos corregidos; revisar de nuevo tras correcciones. Strix puede evaluarse aquí con autorización expresa. |
| 9. Despliegue | Desarrollo local; Vercel aprobado para publicar el frontend, aún no desplegado. SEO, sitemap e indexación se preparan después. Validar plan/uso permitido, costo, dominio, backups y cuotas; monitoreo y procedimiento de pausa. | No publicar ni activar persistencia real hasta aprobar elegibilidad/costo de Vercel, privacidad de menores y restauración. Hobby excluye uso comercial; si una ruta elegible no cabe en el presupuesto, aplazar el despliegue. |
| 10. Publicación/promoción | Piloto gradual, difusión con colegios/docentes/bibliotecas, guías gratuitas, canal de soporte, términos claros y comunicación sin prometer puntajes. | Evaluar retención, aprendizaje, errores de contenido, accesibilidad, cuotas y costo antes de ampliar. |

## Priorización funcional

### Indispensable para MVP

- Sitio público, propósito, fuente curricular y alcance no oficial.
- Cinco áreas y navegación por competencia/evidencia.
- Apartado Clases con jerarquía área→módulo→tema→clases; taxonomía de competencias/evidencias relacionada aparte. Cada clase contiene Aprende y Demuestra lo aprendido, esta última desbloqueada al completar el contenido.
- Diagnóstico inicial sin cuenta en las cinco áreas, con fortalezas/dificultades orientativas.
- Preguntas originales tipo ICFES por área y competencia, filtros y explicaciones pedagógicas.
- Simulacros opcionales por área, múltiples y completos; actividades de clase y simulacros entregan retroalimentación al final. Cualquier estudiante puede completar la sesión y ver su resultado, mientras solo una cuenta guarda historial remoto.
- Un solo apartado Mi progreso reúne meta, promedios, niveles por área, evolución e historial; conservar denominadores y evitar promediar resultados incompatibles.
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

- Activación: proporción que inicia y termina una clase/actividad o el diagnóstico.
- Aprendizaje: cambio en preguntas comparables y retención espaciada; no confundir correlación con impacto causal.
- Calidad: preguntas reportadas, ambigüedad detectada y resolución editorial.
- Accesibilidad: tareas completadas con teclado/móvil y barreras identificadas.
- Equidad de acceso: desempeño y abandono medidos de forma agregada con cautela, sin recopilar categorías sensibles innecesarias.
- Operación: cuotas/egreso, errores de guardado, recuperación de backup y costo por usuario activo (objetivo $0; detener función al agotarse cuota, nunca activar upgrade automático).

No usar un aumento del puntaje como única métrica ni afirmar que la plataforma causa una mejora sin diseño de evaluación adecuado.
