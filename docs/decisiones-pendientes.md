# Decisiones pendientes de aprobación

Estas decisiones afectan alcance, diseño o costos; las recomendaciones siguientes son propuestas del análisis, no aprobaciones ya dadas.

| Decisión | Propuesta base | Qué cambia según respuesta |
|---|---|---|
| Marca visual | **Cerrada:** DESPEGA, “Tu próximo logro comienza aquí.”, descriptor “Plataforma de preparación Saber 11”, paleta Órbita. La combinación con contraste AA y modo claro/oscuro queda por validar en diseño. | Solo revisar disponibilidad legal del nombre antes de publicar; el dominio propio no es requisito y queda excluido del MVP por costo. |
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
| Calificación y estimación | Puntaje formativo y porcentajes siempre visibles con denominador. Estimación DESPEGA separada y versionada; resultado oficial ICFES solo si procede de su fuente y se etiqueta. | Definir modelo y validarlo antes de mostrar una estimación; hasta entonces la meta 0–500 es objetivo y no se calcula distancia numérica hacia ella. |
| Comparación nacional | Comparar total y áreas solo con fuente verificable, periodo, cohorte/población, escala y licencia compatibles. | Identificar fuente oficial/publicable y criterios; mientras no exista referencia válida mostrar “referencia no disponible”. |
| Simulacros | **Cerrada:** cronometrados en el MVP con blueprint oficial versionado. | Aprobar volumen/calidad de banco original para cubrir la distribución y revisar contra guía vigente antes de anunciar simulacro completo. |
| IA | Excluir del MVP; evaluar solo después con datos ficticios y sin información personal. | Privacidad, costos, revisión humana y soporte operacional. |
| Gamificación | Metas/rachas opcionales no punitivas; sin ranking público al inicio. | Moderación, privacidad y métricas de efecto en aprendizaje. |
| Administración | Un flujo editorial con revisión obligatoria; separar roles cuando crezca el equipo. | Permisos, asignación de editores y trazabilidad. |

## Aprobaciones requeridas antes de desarrollo

1. Aceptar explícitamente el alcance del MVP y la regla de que contenido y práctica esenciales permanecen gratis.
2. Resolver con asesoría adecuada el consentimiento y tratamiento de datos de menores, incluyendo uso invitado.
3. Aprobar límites operativos de costo $0: `pages.dev`, método de acceso todavía por resolver, backups manuales cifrados y posible pausa/indisponibilidad. No se asume dominio/email pagado.
4. Acordar que ningún contenido oficial protegido será copiado/adaptado sin autorización expresa y que el banco será original.
5. Aceptar el riesgo de disponibilidad/respaldo del nivel gratuito o aplazar cuentas, historial y metas persistentes hasta contar con una solución compatible con costo cero.
6. Definir con asesoría apropiada el tratamiento de datos personales de menores y las autorizaciones antes de cuentas persistentes.
7. Aprobar fuentes y metodología para estimaciones DESPEGA y comparación nacional; sin ellas, desactivar esas cifras.

La fase actual entrega una base para esas decisiones; no autoriza iniciar implementación por sí sola.
