# Decisiones pendientes de aprobación

Estas decisiones afectan alcance, diseño o costos; las recomendaciones siguientes son propuestas del análisis, no aprobaciones ya dadas.

| Decisión | Propuesta base | Qué cambia según respuesta |
|---|---|---|
| Nombre/identidad y dominio | Elegir marca original después de revisar disponibilidad legal/dominio; evitar parecido visual o denominativo con Skora/ICFES. | Marca, navegación, URL, correo y costos. |
| Público y edades | Diseñar para estudiantes 10.º–11.º, muchos menores; recopilar edad solo si es necesaria para flujo legal. | Registro, consentimiento, anuncios/analítica, retención y derechos. |
| Autorización/participación de representante legal | Diseñar flujo conforme a revisión jurídica de Ley 1581 y orientación SIC; escuchar la opinión del estudiante y minimizar datos. No asumir que un checkbox simple basta. | Se determina si hay cuenta persistente, quién autoriza y cómo registrar evidencia. |
| Diagnóstico sin cuenta | Permitirlo sin PII, con resultado temporal; guardar localmente solo si se explica y puede borrarse. | Privacidad, abuso, experiencia y capacidad de recomendar. |
| Free essentials | Mantener gratis banco, explicación, práctica, resultados básicos y lecciones esenciales. | Modelo de ingresos se concentra en donación, patrocinio, herramientas opcionales o convenios. |
| Framework | React + TS + Vite. | Next si SSR/SEO toma prioridad y se acepta más complejidad; HTML/JS solo para sitio simple. |
| Backend | Supabase PostgreSQL + Auth + Storage. | Firebase si el equipo domina NoSQL; autogestión solo con capacidad de operación. |
| Hosting | Cloudflare Pages estático, sujeto a cuotas. | Firebase Hosting tiene transferencia gratuita clara pero activa dependencia Firebase; Vercel Hobby no cuadra con uso comercial. |
| Email y dominio | Resend free como piloto, verificación de dominio y sin sobreconsumo; presupuestar dominio. | Registro persistente podría retrasarse o necesitar presupuesto mayor según volumen. |
| Entorno de lanzamiento | MVP cerrado/piloto con pocos estudiantes antes de servicio público. | Las cuotas Free no deben tratarse como producción garantizada. |
| Backups | Exportación periódica externa durante piloto; plan con backups automáticos antes de depender de datos reales. | Define costo recurrente y RPO/RTO aceptables. |
| Calificación | Aciertos/totales y desgloses formativos, nunca puntaje ICFES pronosticado. | Una escala propia exigiría metodología, validación y lenguaje cuidadoso. |
| Simulacro completo | Postergar hasta contar con suficiente banco revisado y distribución actual. | Fija volumen mínimo, carga editorial y pruebas de persistencia. |
| IA | Excluir del MVP; evaluar solo después con datos ficticios y sin información personal. | Privacidad, costos, revisión humana y soporte operacional. |
| Gamificación | Metas/rachas opcionales no punitivas; sin ranking público al inicio. | Moderación, privacidad y métricas de efecto en aprendizaje. |
| Administración | Un flujo editorial con revisión obligatoria; separar roles cuando crezca el equipo. | Permisos, asignación de editores y trazabilidad. |

## Aprobaciones requeridas antes de desarrollo

1. Aceptar explícitamente el alcance del MVP y la regla de que contenido y práctica esenciales permanecen gratis.
2. Resolver con asesoría adecuada el consentimiento y tratamiento de datos de menores, incluyendo uso invitado.
3. Aceptar el stack propuesto y el costo residual inevitable (dominio/email/backup/producción), o elegir un nivel de operación alternativo.
4. Acordar que ningún contenido oficial protegido será copiado/adaptado sin autorización expresa y que el banco será original.
5. Elegir tolerancia a pérdida/indisponibilidad para el piloto y mecanismo de backup antes de almacenar progreso real.

La fase actual entrega una base para esas decisiones; no autoriza iniciar implementación por sí sola.
