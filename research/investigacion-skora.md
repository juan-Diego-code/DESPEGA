# Investigación pública de Skora Academy

**Consulta:** 5 de diciembre de 2026. **Alcance:** páginas públicas y diagnóstico sin cuenta. No se creó una cuenta, no se inició sesión, no se usaron credenciales ni se intentó acceder a rutas privadas o datos de usuarios.

## Síntesis

Skora se presenta como una plataforma web de preparación Saber 11 para grados 10.º y 11.º. La propuesta combina microlecciones, prácticas tipo examen, simulacros y diagnóstico, organizada en cinco áreas. Su modelo visible ofrece herramientas básicas gratis con límites de uso y suscripciones para ampliar práctica y analítica. La página principal también comunica seguimiento del progreso y rutas de aprendizaje.

La investigación confirmó interacciones públicas y la información que Skora publica sobre su metodología. No permite comprobar las funciones del panel autenticado, la implementación del banco, la calidad psicométrica de sus análisis ni la operación real de cada promesa comercial.

## Inventario observado

| Área/página | Hallazgo | Estado |
|---|---|---|
| [Inicio](https://www.skora.academy/) | CTA de registro e inicio de sesión; acceso al diagnóstico sin cuenta; explicación en tres pasos; muestra de microlección y práctica con explicación; cinco áreas; tabla de planes; preguntas frecuentes; enlaces legales y de metodología. | Verificado públicamente |
| [Diagnóstico](https://www.skora.academy/diagnostico) | Presenta 15 preguntas de las cinco áreas, estimado de 15–20 minutos, sin registro. Dice que al final presenta áreas fuertes y por reforzar; advierte que es una foto orientativa, no una predicción del puntaje. Señala que las preguntas son originales de Skora, no preguntas oficiales. | Verificado en la pantalla previa; resultado final no recorrido en esta investigación |
| Inicio de sesión / registro | Login visible: acceso con Google o correo/contraseña, “recordar mi sesión” y recuperación de contraseña. Registro visible: CTA con Google o correo y casilla que declara ser mayor de edad o contar con autorización de representante legal y aceptar términos/privacidad. No se enviaron formularios ni se completó registro. | Verificado en pantallas previas; validación y envío no investigados |
| Panel, asignaturas, lecciones y progreso | La página de inicio describe rutas, lecciones, quizzes diarios, metas y analítica. El sitio público no revela el flujo autenticado. | Declaración del proveedor, no verificada en panel |
| [Metodología](https://www.skora.academy/metodologia) | Declara alineación con guía vigente, organización competencia–afirmación–evidencia, contenido original, revisiones automatizadas y manuales, y reportes desde lecciones/quizzes/simulacros. | Verificada como contenido publicado; controles internos no auditados |
| [Metodología de simulacros](https://www.skora.academy/metodologia-simulacros) | Declara bancos separados de práctica y simulacro, sorteo en servidor, grupos de preguntas asociados, preguntas por área según guía vigente, mapas de resultados y explicación de distractores. | Verificada como descripción; algoritmo y resultados no observados |
| [Términos](https://www.skora.academy/terms) | Declara plan gratuito y suscripciones de duración fija; uso por menores bajo autorización/supervisión del representante legal; propiedad intelectual de contenidos propios; pagos por Bold y funciones de motivación. | Verificado como términos publicados |
| [Privacidad](https://www.skora.academy/privacy) | Describe categorías de datos, tratamiento, cookies/medición opcional, canales de derechos, retención y eliminación. | Verificado como política publicada; cumplimiento operativo no auditado |
| Otras páginas | Enlaces públicos a novedades, programa de creadores y soporte. No se evaluó el programa de punta a punta. | Parcialmente verificado |

## Planes y diferencias comunicadas

La tabla visible al consultar el sitio mostraba:

- **Gratis:** toda la teoría, práctica con 5 vidas que se recargan y un simulacro semanal (la FAQ del propio sitio); registro gratuito.
- **Mensual:** COP $29.900/mes; vidas ilimitadas, sin anuncios y prácticas personalizadas.
- **Semestral:** COP $119.900 total; añade simulacros ilimitados y estadísticas avanzadas.
- **Skora Súper anual:** COP $199.900 pago único; incluye prestaciones del semestral y 12 meses.

Los valores son una captura temporal de la oferta pública, no una cotización ni garantía de precio actual. Los términos indican que precios y promociones se muestran al momento de compra, que la duración es fija y que no hay renovación automática. No se presionaron botones de compra.

## Experiencia visual pública

- Página de aterrizaje de una sola columna, secciones narrativas, CTA de registro y bloques de beneficios.
- Marca con mascota ilustrada (zorro), iconografía de interfaz y ejemplos de tarjetas para lección/práctica.
- Barra superior con acceso a cuenta; pie con navegación de producto, privacidad y canales de contacto.
- Las pantallas de acceso muestran mensaje de bienvenida/beneficio junto al formulario; el registro anuncia opción Google o correo y publica el requisito de mayoría de edad/autorización del representante.
- Aviso de consentimiento separa almacenamiento necesario de medición opcional y ofrece dos acciones explícitas.
- La demostración de práctica muestra área, progreso de pregunta, opciones A–D, explicación y botón para continuar.
- El diagnóstico destaca duración, alcance y límites de interpretación antes de empezar.

Estas notas describen patrones funcionales, no una guía para replicar composición, ilustraciones, textos o identidad gráfica.

## Señales tecnológicas observables

La carga pública incluía JavaScript propio (`/js/main.js` y `/js/config/runtime.js`), una SPA con navegación basada en fragmentos `#/...`, y recursos de `@supabase/supabase-js`, KaTeX, Google Analytics/Tag Manager y Cloudflare Insights. El beacon de Cloudflare es evidencia de uso de ese servicio de analítica/rendimiento, no prueba concluyente de que todo el hosting use Cloudflare. El SDK Supabase indica una integración aparente con Supabase, pero por sí solo no prueba el uso de Auth, Postgres o Storage, ni la configuración del backend.

No fue posible establecer de forma confiable el proveedor de base de datos, topología de backend, framework (la evidencia pública observada apunta a JavaScript sin indicios de React en los scripts enumerados), APIs internas, controles de seguridad, proveedor de correo ni pipeline de despliegue. No se inspeccionaron endpoints privados o datos de red de usuarios. La meta viewport observada restringe zoom manual; la propuesta propia debe permitir ampliación y no repetir esa decisión.

## Lo que no se verificó

- El contenido del dashboard después de autenticarse, perfil y opciones completas de personalización.
- Aplicación real de puntos, niveles, insignias y rachas más allá de las menciones públicas en términos/marketing.
- Guardado automático, reanudación, temporizador, navegación y calificación durante simulacros reales.
- Estadísticas reales del estudiante, algoritmos adaptativos y precisión de la analítica.
- Cuotas aplicadas en cuentas, variaciones por cohorte o restricciones después de iniciar sesión.
- Infraestructura interna, reglas RLS, políticas de base de datos, analítica de eventos y medidas técnicas de privacidad.

## Referencias

- [Inicio Skora](https://www.skora.academy/)
- [Diagnóstico](https://www.skora.academy/diagnostico)
- [Metodología del material](https://www.skora.academy/metodologia)
- [Metodología de simulacros](https://www.skora.academy/metodologia-simulacros)
- [Términos y condiciones](https://www.skora.academy/terms)
- [Política de privacidad](https://www.skora.academy/privacy)
