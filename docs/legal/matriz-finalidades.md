# Matriz de datos y finalidades

**Estado: BORRADOR INTERNO. Las finalidades son propuestas de diseño, no tratamientos actualmente activos ni autorizaciones obtenidas.**

| Dato previsto | Finalidad concreta propuesta | Necesidad inicial | Límite/condición |
|---|---|---|---|
| `name` | Personalizar la experiencia. | Requisito de producto; finalidad/base jurídica no aprobadas. | No exigir nombre legal ni recolectar antes de revisión jurídica. |
| `username` | Identificar cuenta e iniciar sesión. | Requisito de producto; finalidad/base jurídica no aprobadas. | Backend debe asegurar unicidad, evitar enumeración y proteger índice privado. |
| `password` (solo hash) | Autenticar mediante custom auth. | Requisito de producto; diseño técnico y base jurídica pendientes. | Nunca guardar texto plano, exponer al cliente ni registrar en logs. |
| Código de recuperación | Recuperar acceso sin campos adicionales. | Requisito de producto; flujo pendiente. | Secreto generado al alta; definir protección, uso único, pérdida y abuso antes de implementar. |
| Avance de clases | Guardar y mostrar al titular las clases iniciadas/completadas para facilitar la continuidad de su aprendizaje. | Necesario solo para continuidad entre sesiones; en una versión sin cuenta puede ser temporal/local. | No usar como puntaje Saber 11, resultado oficial, clasificación pública ni evaluación de terceros. |
| Respuestas/resultados de actividades de clase | Mostrar al titular la retroalimentación de la actividad y, si se aprueba, permitir repaso posterior. | Necesario para entregar retroalimentación al terminar; persistencia es opcional y debe justificarse por separado. | No mezclar actividades “Demuestra lo aprendido” con simulacros ni derivar puntajes Saber 11 de porcentajes de actividad. |
| Resultados e intentos de simulacros | Mostrar al titular resultados, áreas evaluadas, fechas e historial de sus propios intentos. | Necesario para progreso/historial únicamente cuando el estudiante realiza un simulacro y la cuenta requiere persistencia. | No crear comparaciones nacionales ni un promedio combinado sin método, fuente y comparabilidad aprobados. No usar para publicidad o decisiones de acceso. |

## Exclusiones por ahora

No hay finalidad para recolectar fotos, documento de identidad, domicilio, teléfono, fecha exacta de nacimiento, datos sensibles, publicidad personalizada ni seguimiento entre sitios. No recolectarlos sin nueva justificación, decisión y revisión jurídica.

## Principios de diseño que deben confirmarse en implementación futura

1. Vincular cada dato a una finalidad específica antes de activarlo y comunicarla al titular.
2. Limitar la recolección a lo pertinente y adecuado; no pedir un dato “por si acaso”.
3. Separar tratamiento necesario para la cuenta de funciones opcionales.
4. Definir plazos, controles de acceso, proveedores y supresión antes de persistir datos.
5. No reutilizar datos para una finalidad nueva sin analizar información previa y, cuando corresponda, obtener nueva autorización.
6. Aplicar salvaguardas adicionales si los titulares son menores de edad.

La política y el formulario de autorización deben revisarse conjuntamente con esta matriz. La matriz no reemplaza información individual ni el análisis jurídico de cada operación.
