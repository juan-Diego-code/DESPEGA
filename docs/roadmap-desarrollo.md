# Roadmap de desarrollo

Hoja de ruta recomendada, dependiente de aprobación de las decisiones abiertas en [decisiones pendientes](decisiones-pendientes.md). Es deliberadamente por etapas; no son fechas comprometidas.

| Etapa | Trabajo y entregable de salida | Criterio para avanzar |
|---|---|---|
| 1. Investigación | Revisión de Skora pública, ICFES, licencias, tecnologías y alternativas; fuentes citadas. | Hecha en este paquete; revisar fuentes vigentes antes de cada decisión de construcción. |
| 2. Requisitos | Personas, casos de uso, gratuito esencial, límites de MVP, accesibilidad, privacidad/consentimiento, métrica de éxito y no objetivos. | Aprobación de alcance, edades/consentimiento y política de gratuidad. |
| 3. Arquitectura | Revisar arquitectura/modelo; validar RLS, método de calificación, retención, email, backup, costo y contingencia. | ADRs aceptados y presupuesto mínimo identificado. |
| 4. Diseño UI/UX | Marca, wireframes, prototipo de móvil, sistema de componentes, test con estudiantes/docentes y revisión WCAG. | Flujo de diagnóstico→práctica→explicación comprensible. |
| 5. MVP | Sitio informativo, diagnóstico anónimo, cinco áreas, contenido original inicial, filtros, explicación, práctica por área, cuenta/progreso básico si el flujo de menores está resuelto, panel editorial mínimo. | Estudiante puede practicar, comprender errores y continuar; contenido revisado y datos aislados. |
| 6. Módulos adicionales | Simulacro por área y luego de sesión; plan semanal y metas; más lecciones; recomendaciones transparentes; reportes de error; gamificación opcional. | Cada módulo muestra beneficio educativo medible y no retira recursos esenciales gratuitos. |
| 7. Pruebas | Unitarias de scoring/reglas; integración de RLS/DB; E2E de registro/práctica/guardado/resultado; dispositivos de bajo costo y conexiones lentas; prueba de teclado/lector. | Cero errores críticos conocidos, recuperación de intento probada y resultados reproducibles. |
| 8. Seguridad | Threat model; revisión de permisos, llaves, RLS, exposición de answer key, abuso, exportación/eliminación, logs y dependencias; pentest autorizado sobre entorno propio. | Hallazgos críticos/altos corregidos; revisar de nuevo tras correcciones. Strix puede evaluarse aquí con autorización expresa. |
| 9. Despliegue | Staging/producción, dominio, correo autenticado (SPF/DKIM/DMARC), backups probados, monitoreo de cuotas, alertas y rollback. | Checklist de operación, soporte y privacidad listo. |
| 10. Publicación/promoción | Piloto gradual, difusión con colegios/docentes/bibliotecas, guías gratuitas, canal de soporte, términos claros y comunicación sin prometer puntajes. | Evaluar retención, aprendizaje, errores de contenido, accesibilidad, cuotas y costo antes de ampliar. |

## Priorización funcional

### Indispensable para MVP

- Sitio público, propósito, fuente curricular y alcance no oficial.
- Cinco áreas y navegación por competencia/evidencia.
- Diagnóstico corto sin cuenta, breve y transparente sobre incertidumbre.
- Banco original inicial con dificultad orientativa y explicación de cada alternativa.
- Práctica temática, filtros básicos y guardar respuesta.
- Resultado con conteos y denominador; historial/progreso básico para cuentas cuando el flujo de privacidad esté aprobado.
- Lecciones breves vinculadas a errores/competencias.
- Administración de contenido con borrador, revisión, publicación y versión.
- Diseño responsive, teclado/lector, manejo de errores, reporte de contenido y privacidad/derechos básicos.

### Importante para V2

- Simulacro por área, temporizador, navegación, guardado/reanudación y resultados por competencia.
- Simulacro completo con distribución revisada contra guía vigente y banco suficiente.
- Historial visual, metas y plan semanal editable.
- Recomendaciones adaptativas deterministas con cautela estadística.
- Rachas y logros personales opcionales, sin pérdida de acceso a educación.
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
- Operación: cuota/egreso, envíos email, errores de guardado, recuperación de backup y costo por usuario activo.

No usar un aumento del puntaje como única métrica ni afirmar que la plataforma causa una mejora sin diseño de evaluación adecuado.
