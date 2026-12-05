# Decisiones pendientes de aprobación

Estas decisiones afectan alcance, diseño o costos; las recomendaciones siguientes son propuestas del análisis, no aprobaciones ya dadas.

| Decisión | Propuesta base | Qué cambia según respuesta |
|---|---|---|
| Marca visual | **Cerrada:** DESPEGA, “Tu próximo logro comienza aquí.”, descriptor “Plataforma de preparación Saber 11”, paleta Órbita. La combinación con contraste AA y modo claro/oscuro queda por validar en diseño. | Solo revisar disponibilidad legal del nombre antes de publicar; el dominio propio no es requisito y queda excluido del MVP por costo. |
| Navegación lateral | **Cerrada:** apartados funcionales Aprender, Mi progreso y Simulacros; Inicio y Perfil auxiliares. Aprende/Demuestra son experiencias internas de cada clase; Meta, Estadísticas e Historial son bloques de Mi progreso; no hay opción Práctica libre. | El frontend debe alinear enlaces/rutas y el menú móvil con esta jerarquía; no se requiere decisión adicional de producto. |
| Público y edades | Diseñar para estudiantes 10.º–11.º, muchos menores; recopilar edad solo si es necesaria para flujo legal. | Registro, consentimiento, anuncios/analítica, retención y derechos. |
| Autorización/participación de representante legal | Diseñar flujo conforme a revisión jurídica de Ley 1581 y orientación SIC; escuchar la opinión del estudiante y minimizar datos. No asumir que un checkbox simple basta. | Se determina si hay cuenta persistente, quién autoriza y cómo registrar evidencia. |
| Diagnóstico sin cuenta | **Cerrada:** permitir el diagnóstico inicial en las cinco áreas sin crear cuenta y sin PII; guardar solo en memoria/local del navegador durante la sesión. | Acordar borrado/expiración exactos y controles antiabuso sin fingerprinting invasivo. |
| Free essentials | Mantener gratis banco, explicación, práctica, resultados básicos y lecciones esenciales. | Modelo de ingresos se concentra en donación, patrocinio, herramientas opcionales o convenios. |
| Framework | React + TS + Vite. | Next si SSR/SEO toma prioridad y se acepta más complejidad; HTML/JS solo para sitio simple. |
| Backend y hosting | **Propuesta:** PostgreSQL/Supabase Free + Cloudflare Pages Free (`*.pages.dev`), sin facturación activada. | Aceptar pausa por inactividad, ausencia de SLA/backups automáticos y topes de cuota; límites registrados en alternativas tecnológicas y deben revalidarse antes de publicar. |
| Auth y recuperación | **Pendiente bloqueante:** hallar método gratuito, recuperable y apropiado para estudiantes. Supabase SMTP Free no habilita correo público; no incluir Resend ni dominio de pago. | Si no se valida OAuth u otra opción $0 con condiciones claras, no implementar registro persistente y aplazar metas/historial en servidor. |
| Storage y correo | **Cerrada para MVP:** no almacenar archivos de usuarios, no usar SMTP/proveedor de correo. Recursos propios livianos como assets estáticos; explicación y preguntas en base de datos. | Reabrir solo si un recurso educativo esencial no puede servirse estáticamente sin costo. |
| Costos y operación | **Regla cerrada:** ningún cargo, API pagada, crédito pago ni upgrade automático. | Si cuotas free no bastan, pausar/degradar función o aplazar lanzamiento; nunca activar facturación sin aprobación expresa. |
| Backups y continuidad | Exportación manual cifrada y restauración probada antes de historial real. | Aceptar el riesgo de pausa y recuperación manual o aplazar persistencia; no hay garantía sostenible de continuidad pública a $0 con la propuesta actual. |
| Calificación y estimación | Puntaje formativo y porcentajes siempre visibles con denominador. Estimación DESPEGA separada y versionada; el promedio estimado del estudiante solo se muestra con metodología y muestra validadas. Resultado oficial ICFES solo si procede de fuente oficial y se etiqueta. | Definir escala, muestra mínima y qué intentos comparables aportan al promedio estimado; hasta validarlo, meta 0–500 sigue siendo solo objetivo y no hay progreso numérico hacia ella. |
| Comparación nacional | Comparar promedio general y por área solo con fuente oficial/publicable, año, población, escala y licencia compatibles. | Identificar fuente, estadístico comparable y condiciones de uso; mientras tanto los indicadores nacional y por área muestran “referencia no disponible”. El promedio nacional nunca es un resultado individual. |
| Simulacros | **Alcance cerrado:** opcionales, por área, múltiples (2–5) y completos; área/múltiple 10–100 preguntas elegidas y tiempo sugerido; completo con conteo fijo desde blueprint oficial versionado. | Confirmar edición vigente y distribución oficial (incluida cantidad >100 solo si corresponde); definir distribución de preguntas entre 2–5 áreas y competencias, mínimos por área, cobertura del banco y fórmula del tiempo sugerido. No publicar estructura sin validar la guía vigente. |
| Aprende y clases | **Estructura cerrada:** Aprender → área → competencia → múltiples clases; cada clase presenta Aprende y Demuestra lo aprendido, con actividad propia desbloqueada al completar esa clase. | Confirmar versión de competencias/evidencias, orden de clases y criterios editoriales de publicación/cobertura. No presentar contenido original como material oficial ICFES. |
| Desbloqueo de actividad | Propuesta: desbloquear al completar todos los bloques obligatorios y confirmar “Terminar clase”; sin exigir nota mínima. | Aprobar si este criterio representa adecuadamente “completar primero la clase”, y si habrá requisito adicional para avanzar entre clases. |
| Actividades por clase | Cada clase tiene actividad independiente; cantidad variable por versión; respuestas, explicaciones y resultado se revelan tras entregar toda la actividad. | Aprobar reintentos, política de conservar intentos previos y si se exige una nota mínima para marcar una clase como demostrada (la propuesta actual no bloquea por nota). |
| Persistencia de simulacros invitados | Guardar intento y resultado temporalmente con identificador aleatorio de sesión; historial de cuenta solo para autenticados y sin fusión automática. | Aprobar con revisión de privacidad el uso/retención de ese identificador, TTL, eliminación y cierre de sesión; definir fallback si no se autoriza almacenamiento remoto temporal. |
| Agregación de progreso | Centralizar todo en Mi progreso y separar resultados de actividades por clase, simulacro por área, múltiple y completo; comparar solo coincidencias de cobertura, pesos, escala y versión. | Aprobar reglas de promedio por modalidad y condiciones mínimas. No mezclar porcentajes ni rellenar áreas sin respuestas. |
| IA | Excluir del MVP; evaluar solo después con datos ficticios y sin información personal. | Privacidad, costos, revisión humana y soporte operacional. |
| Gamificación | Metas/rachas opcionales no punitivas; sin ranking público al inicio. | Moderación, privacidad y métricas de efecto en aprendizaje. |
| Administración | Un flujo editorial con revisión obligatoria; separar roles cuando crezca el equipo. | Permisos, asignación de editores y trazabilidad. |

## Aprobaciones requeridas antes de desarrollo

1. Aceptar explícitamente el alcance del MVP y la regla de que contenido y práctica esenciales permanecen gratis.
2. Resolver con asesoría adecuada el consentimiento y tratamiento de datos de menores, incluyendo uso invitado y referencias temporales de sesión sin cuenta.
3. Aprobar límites operativos de costo $0: `pages.dev`, método de acceso todavía por resolver, backups manuales cifrados y posible pausa/indisponibilidad. No se asume dominio/email pagado.
4. Acordar que ningún contenido oficial protegido será copiado/adaptado sin autorización expresa y que clases, ejemplos, actividades y preguntas evaluativas serán originales.
5. Aceptar el riesgo de disponibilidad/respaldo del nivel gratuito o aplazar cuentas, historial y metas persistentes hasta contar con una solución compatible con costo cero.
6. Definir con asesoría apropiada el tratamiento de datos personales de menores y las autorizaciones antes de cuentas persistentes.
7. Aprobar fuentes y metodología para estimaciones DESPEGA y comparación nacional; sin ellas, desactivar esas cifras.
8. Aprobar criterio de completitud/desbloqueo de clase, efecto de nuevas versiones del contenido en el progreso y política de reintentos de actividades.
9. Validar blueprint vigente del simulacro completo, conteo/distribución y tiempo sugerido; confirmar tratamiento persistente/local de intentos invitados.
10. Aprobar reglas de agregación por área, modalidad y muestra para que las estadísticas no mezclen porcentajes ni escalas incompatibles.

La fase actual entrega una base para esas decisiones; no autoriza iniciar implementación por sí sola.
