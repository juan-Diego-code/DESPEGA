# Comparación tecnológica y combinación recomendada

**Fecha de cuotas/precios ya investigados:** 5-dic-2026. Esta actualización reutiliza esa investigación y no la repite. Los niveles gratuitos son cuotas y condiciones vigentes a esa fecha, no promesas permanentes. DESPEGA no debe habilitar facturación, excedentes de pago ni add-ons. Si una cuota se agota, se detiene o degrada la función de forma segura; nunca debe convertirse en cargo automático.

## Frontend

| Opción | Qué ofrece / ventajas | Límites y desventajas | Uso recomendado |
|---|---|---|---|
| HTML, CSS y JS | Estándares web sin framework o costo de licencia; carga mínima y apropiado para una página estática o una prueba muy pequeña. | En producto con navegación, estado de intento, formularios, reportes y muchas vistas, el equipo debe crear convenciones y reutilización; riesgo de lógica dispersa. | Landing simple o prototipo de concepto, no plataforma completa. |
| React | Biblioteca de UI con ecosistema grande y componentes reutilizables; gratis/código abierto. | No resuelve por sí sola routing, SSR, acceso a datos ni arquitectura. React recomienda considerar un framework para apps nuevas completas. | UI rica, si se combina con herramienta/framework decidido y el equipo lo conoce. |
| React + Vite | Toolchain rápida para SPA, TypeScript, desarrollo modular y build estático; fácil de servir desde CDN y conectar con backend administrado. | SEO/HTML inicial menos fuerte que SSR; React Router/data fetching son decisiones adicionales; hay que verificar versionado y compatibilidad antes de iniciar. | **Recomendado para el MVP:** aplicación educativa principalmente interactiva; landing puede ser estática/separada dentro del mismo sitio. Autenticación futura sujeta a las decisiones y bloqueos documentados. |
| Next.js | Framework React con routing, renderizado servidor/estático y funciones server-side; útil para contenido indexable y app mixta. | Más piezas, runtime y despliegue; límites/planes de hosting y compatibilidad Cloudflare pueden añadir trabajo. Vercel Hobby está limitado a uso personal/no comercial según documentación; no usar como base de producto comercial sin validar plan. | Elegir si SEO/SSR y contenido público son prioritarios y el equipo acepta la operación/costo adicional. No es la opción mínima para este MVP. |

React, Vite y Next.js son gratis como software; infraestructura, dominio, servicios y mantenimiento no necesariamente lo son. Fuentes: [React: instalación y elección de proyecto](https://react.dev/learn/installation), [Vite](https://vite.dev/guide/why) y [Next.js](https://nextjs.org/docs/pages/getting-started/installation).

## Backend, identidad y base de datos

**Decisión de producto:** Firebase Authentication es el proveedor de identidad futuro y Cloud Firestore almacenará perfiles/progreso para acceso multidispositivo. Ambos están seleccionados, pero no hay proyecto, configuración ni integración activos. No hay esquema de colecciones, reglas ni autorización para altas o persistencia real. Supabase/PostgreSQL se conserva solo como historial técnico (ver [índice histórico](database/README.md)).

Firestore no es relacional: modelar los documentos y las consultas desde las pantallas/proyecciones necesarias, evitar lecturas amplias y probar autorización con Security Rules. Cuota gratuita documentada: una base Firestore por proyecto, 1 GiB, 50.000 lecturas/día, 20.000 escrituras/día, 20.000 borrados/día y 10 GiB de salida al mes; cuotas y precios pueden cambiar. Backups administrados, PITR y TTL pueden requerir facturación según función. No activar billing ni asumir que excedentes se detendrán sin costo: verificar el comportamiento vigente, alarmas y límites antes de cualquier alta. Fuente oficial: [precios de Firestore](https://firebase.google.com/docs/firestore/pricing).

### Backend confiable para username/password

Firebase Auth no recibe `username` + `password` como método estándar. El flujo de custom authentication requiere un backend confiable que busque el username, verifique una contraseña almacenada con hash adaptativo y emita un custom token con Firebase Admin SDK; el cliente intercambia el token con Firebase Auth. No se deben usar pseudo-emails, hashes calculados por el frontend ni contraseñas en texto plano. Firebase documenta este patrón en [Custom Tokens](https://firebase.google.com/docs/auth/admin/create-custom-tokens) y [Firebase Admin](https://firebase.google.com/docs/auth/admin). Las credenciales administrativas deben permanecer en un entorno servidor con identidad de servicio de mínimo privilegio. El registro entre username único, hash y creación de identidad necesita diseño idempotente. No está aprobado que la credencial se almacene en Firestore; definir una ubicación privada, reglas de acceso y ciclo de borrado sin añadir proveedor automáticamente.

| Opción | Ventajas | Restricciones, costos y riesgos | Evaluación para DESPEGA |
|---|---|---|---|
| Firebase Cloud Functions | Cercanía con Firebase Auth/Firestore; Admin SDK e identidad de Google Cloud; reduce operación de infraestructura propia. | El despliegue requiere plan Blaze y cuenta de facturación. Hay cuotas mensuales incluidas, pero sobreconsumos, artefactos u otros recursos pueden facturarse. No cumple hoy el principio de cero cargos sin aprobación explícita. Dependencia Firebase/Google. | **Mejor ajuste técnico condicional**, no decisión aprobada para implementación. Primero aprobar backend y riesgo de billing; fijar presupuesto, alertas y comportamiento al agotarse cuotas. |
| Vercel Functions | Backend y frontend pueden compartir plataforma; facilita despliegue del endpoint junto al SPA. | Vercel Hobby es para uso personal/no comercial; el plan comercial puede implicar costo. Credenciales Admin SDK fuera de Google Cloud requieren evaluar un mecanismo seguro de identidad/secretos; una clave de cuenta de servicio aumenta el riesgo operativo. Límites de ejecución y cuotas cambian por plan. Dependencia Vercel + Firebase. | Alternativa si se aprueba el plan Vercel elegible y se resuelve autenticación del servidor hacia Firebase sin exponer secretos. No asumir $0 ni elegibilidad comercial. |
| Cloud Run | Google Cloud ADC/Admin SDK y control sobre runtime; puede alojar una API pequeña o agrupar endpoints. | Requiere operación de contenedor, despliegue, IAM, monitoreo y cuenta de facturación; cuotas y costos dependen de región/uso. Más mantenimiento que una función simple. | Considerar si el flujo exige runtime/controles que Functions no cubre; no es la primera opción de simplicidad. |
| API propia en servidor administrado | Control de código, datos y credenciales; reduce acoplamiento al runtime de funciones. | Hay que operar disponibilidad, parches, escalado, secretos, observabilidad y backups; costo de infraestructura y carga operativa. | No recomendada para el equipo/MVP sin responsable operativo y presupuesto aprobados. |

**Recomendación técnica pendiente de aprobación:** preferir Cloud Functions por integración y manejo de identidad administrada, sujeto a aceptar Blaze/billing y demostrar una estrategia para impedir cargos no autorizados. Si la regla de costo cero prohíbe vincular facturación, no hay hoy una alternativa confirmada que cumpla simultáneamente custom auth seguro, username/password y operación pública sostenible; dejar altas deshabilitadas mientras se evalúa una opción de backend elegible. Comparar otra vez precios/cuotas al decidir; no presentar ningún nivel gratuito como ilimitado.

Para contraseñas, aplicar una función adaptativa con sal y parámetros actualizables; OWASP recomienda Argon2id y contempla scrypt como alternativa cuando no sea posible. La selección exacta, biblioteca, parámetros, rotación y almacenamiento privado requieren diseño y revisión. Fuente: [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).

Firebase Auth/Firestore cuentan con cuotas gratuitas documentadas, pero Functions implica Blaze y el uso real puede generar cargos; los límites deben medirse y revalidarse. Fuentes: [planes Firebase](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans), [Custom Tokens](https://firebase.google.com/docs/auth/admin/create-custom-tokens), [Functions FAQ](https://firebase.google.com/docs/functions/faq-and-troubleshooting?hl=en).

## Hosting frontend

| Servicio | Oferta consultada | Restricciones/costos futuros | Ajuste |
|---|---|---|---|
| Cloudflare Pages | Plan Free con cuotas/límites descritos en su documentación oficial; SSL/CDN y subdominio `*.pages.dev`. | Pages Functions consumen cuota Workers; no habilitar plan pago sin aprobación. | Alternativa evaluada, pero ya no es el destino elegido para publicación final. |
| Firebase Hosting | 10 GB almacenados y 10 GB/mes de transferencia sin costo; CDN/SSL. Si se supera en Spark, el sitio puede desactivarse hasta el siguiente ciclo o upgrade. | Vincular proyecto con billing Blaze cambia de pay-as-you-go; vigilar presupuesto. Storage de usuarios usa otro servicio y requiere Blaze. | Buena alternativa si toda la solución usa Firebase. |
| Vercel Hobby | Gratis para uso personal/no comercial; límites por cuota descritos en su documentación. | La condición de no comercial lo hace inelegible para operación comercial; no asumir uso gratuito para DESPEGA. Si requiere plan Pro, actualmente muestra precio desde USD 20/mes, sujeto a cambio. | **Destino aprobado para publicar el frontend**, aún sin desplegar; plan/costo/elegibilidad pendientes antes de producción. Desarrollo continúa localmente. |
| GitHub Pages | Alojamiento estático; límite blando de 100 GB de ancho de banda al mes, 1 GB por sitio según documentación. | No ejecuta backend/auth; los límites y condiciones de uso pueden afectar servicio. | Alternativa de landing/demo, pero Cloudflare Pages ya cubre el hosting y evita duplicar proveedores. |

Fuentes: [Cloudflare Pages límites](https://developers.cloudflare.com/pages/platform/limits/), [Firebase Hosting cuotas](https://firebase.google.com/docs/hosting/usage-quotas-pricing), [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Vercel precios](https://vercel.com/pricing), [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Se consultó la restricción Hobby el 6 de diciembre de 2026; revalidar antes de publicar.

## Autenticación

- **Firebase Authentication (seleccionado como proveedor futuro):** no está configurado. El acceso de producto aprobado es username/password; requiere backend de custom authentication y emisión segura de Firebase custom token. Email/password, recuperación por correo, Google OAuth y otros métodos sociales no forman parte del alcance aprobado. Ver [custom tokens](https://firebase.google.com/docs/auth/admin/create-custom-tokens).
- **Código de recuperación:** requisito aprobado para generarse después del registro, sin campos adicionales. Se recomienda secreto de alta entropía generado con CSPRNG, presentado una sola vez y validado mediante verificador protegido, rate limit y uso único. Es propuesta técnica, no flujo decidido/implementado; pérdida del código puede dejar cuenta inaccesible. Definir vencimiento, regeneración, soporte, bloqueo y respuesta al abuso antes de aprobarlo.
- **Alternativas:** Firebase Auth con username/password no es estándar; no implementar autenticación propia completa en cliente ni simular usuarios con correos ficticios. Un backend confiable debe controlar unicidad, verificación del hash, creación del UID, rate limiting y la emisión del token. Opciones de backend se comparan en la sección anterior.
- **Credenciales administrativas:** Firebase Admin SDK solo en servidor. Nunca empaquetar claves de service account, Admin credentials o secretos en frontend ni en variables `VITE_*`. El Admin SDK omite Firestore Security Rules; backend debe validar usuario/UID, autorización y datos en cada operación.

No habilitar registro público hasta aprobar backend, costo, modelo de username/hash, recuperación, sesiones, reglas, privacidad y proceso para menores. El acceso público e invitado al material educativo permanece disponible sin cuenta.

## Almacenamiento de archivos

- **No se eligió almacenamiento de archivos de usuario.** Cloud Firestore se limita en el objetivo aprobado a perfiles y progreso académico; no es un bucket de archivos. Recursos educativos pequeños pueden versionarse como assets públicos, revisando licencias.
- Firebase Storage y Cloudflare R2 no forman parte del MVP; añadirlos implicaría otro servicio, condiciones de cobro y análisis de privacidad.

En el MVP no habilitar un bucket. Preguntas y explicaciones son registros; activos públicos pequeños se versionan junto al frontend. Esto elimina una cuota y superficie de acceso adicionales.

La política de no introducir archivos de usuarios puede revisarse solo con requisito y presupuesto aprobados.

## Correo transaccional

**No incluir correo transaccional en el acceso aprobado.** DESPEGA no solicitará email y la recuperación se plantea mediante código, aún pendiente de diseño. No configurar SMTP ni añadir email como campo de cuenta sin nueva decisión explícita. Si la revisión técnica/jurídica concluye que un canal de recuperación adicional es necesario, reabrir esta decisión, analizar proveedores, costos y datos antes de cambiar el formulario.

## Inteligencia artificial

| Alternativa | Costo y límites | Privacidad/estabilidad | Recomendación |
|---|---|---|---|
| Sin IA en producto | Costo por token cero; requiere equipo editorial para preguntas, explicaciones y reglas de recomendación. | Decisiones reproducibles, revisión humana y sin envío de datos de estudiante a un modelo. | **MVP.** La tutoría explicativa debe estar escrita y validada. |
| Modelo local (por ejemplo, Ollama) | Licencia y API local disponibles sin costo por solicitud; requiere equipo con memoria/CPU/GPU suficientes, electricidad y operación. | Los datos pueden permanecer localmente si el despliegue está aislado; mantener modelos y evaluar calidad/seguridad. El alojamiento local multiusuario sí cuesta infraestructura. | Herramienta opcional interna para borradores, nunca autoridad pedagógica o calificador. |
| Gemini Developer API, cuota gratuita | Cuotas por proyecto/modelo limitadas y cambiantes; el nivel gratuito consultado podía usar solicitudes para mejorar productos. | Privacidad y disponibilidad no garantizadas; sin enviar datos de menores. | **Excluir del producto y del pipeline del MVP.** |
| APIs de pago/créditos | Requieren pago o créditos que pueden terminar. | Cargos, dependencia y tratamiento de datos. | **Prohibidas como dependencia del MVP.** Contenido y explicaciones se escriben y revisan por personas. |

Fuentes: [Ollama API local](https://github.com/ollama/ollama/blob/main/docs/api/introduction.mdx), [precios Gemini API](https://ai.google.dev/gemini-api/docs/pricing/). Codex es herramienta de desarrollo y no debe tratarse como API gratuita para estudiantes.

## Herramientas de desarrollo, control y QA

- **GitHub:** control de versiones, Issues y revisión colaborativa; servicio gratis disponible con restricciones por plan. Actions es gratis para repositorios públicos en runners estándar; repos privados tienen cuota incluida y excedentes cobrables según plan. No guardar datos reales de estudiantes o secretos en repositorio.
- **Codex:** asistencia durante desarrollo; disponibilidad, cuotas y permisos dependen de cuenta/plan. No sustituye revisión docente, pruebas o decisiones del equipo.
- **Playwright:** automatización de navegador de código abierto útil para flujos responsive y de usuario; ejecución consume máquina/CI y requiere mantener navegadores/tests. En esta investigación se usó CLI para explorar páginas públicas; no se creó suite.
- **Strix:** considerar una evaluación autorizada de aplicación propia y entorno controlado antes del lanzamiento; no escanear Skora ni sistemas de terceros. No se usó ahora porque aún no hay producto propio.
- **Firebase Emulator Suite:** evaluar para validar Auth, Firestore y Security Rules en entorno local antes de usar datos reales. La suite RLS local de PostgreSQL solo valida el diseño histórico de Supabase; no demuestra seguridad Firebase.

Fuentes: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [Playwright](https://playwright.dev/docs/intro), [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite).

## Composición objetivo y pendientes de aprobación

1. **UI:** React + TypeScript + Vite; sin librerías/servicios pagados.
2. **Publicación:** Vercel está aprobado para frontend público; no está configurado ni desplegado. SEO, sitemap e indexación vienen después. Vercel no es proveedor de Auth ni base de datos. Verificar plan y elegibilidad comercial: Hobby se limita a uso personal/no comercial.
3. **Identidad y datos:** Firebase Authentication + Cloud Firestore son destinos elegidos para Auth y perfiles/progreso. No están configurados. La base documental, Security Rules, tests, índices, backend custom auth y verificación de username/password siguen pendientes; Supabase/PostgreSQL y su RLS quedan como historial. No habilitar cuentas ni persistencia real.
4. **Archivos:** sin Storage ni uploads; assets estáticos mínimos.
5. **Email/IA/analítica de terceros:** fuera del MVP; no credenciales de pago, tokens, billing ni gastos por uso.
6. **Repositorio/QA:** GitHub Free con cuotas y límites de Actions; establecer gasto permitido en cero y preferir verificación local si el límite se agota. Playwright como herramienta local opcional; no es requisito para que el servicio funcione.

Las decisiones de proveedor no equivalen a una ruta operativa de costo cero. Vercel Hobby tiene condición no comercial y las Functions de Firebase requieren Blaze/facturación; ninguna cuota incluida garantiza que no haya cargos. Antes de producción, definir plan comercial elegible, límites/alertas y backups/restauración de Firestore; no activar billing, aceptar cargos ni prometer $0 sin aprobación. Si no existe una opción aprobada que cumpla costos y seguridad, mantener el estudio público sin cuentas ni persistencia.
