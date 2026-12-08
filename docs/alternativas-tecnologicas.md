# Comparación tecnológica y combinación recomendada

**Fecha de cuotas/precios ya investigados:** 5-dic-2026. Esta actualización reutiliza esa investigación y no la repite. Los niveles gratuitos son cuotas y condiciones vigentes a esa fecha, no promesas permanentes. DESPEGA no debe habilitar facturación, excedentes de pago ni add-ons. Si una cuota se agota, se detiene o degrada la función de forma segura; nunca debe convertirse en cargo automático.

## Frontend

| Opción | Qué ofrece / ventajas | Límites y desventajas | Uso recomendado |
|---|---|---|---|
| HTML, CSS y JS | Estándares web sin framework o costo de licencia; carga mínima y apropiado para una página estática o una prueba muy pequeña. | En producto con navegación, estado de intento, formularios, reportes y muchas vistas, el equipo debe crear convenciones y reutilización; riesgo de lógica dispersa. | Landing simple o prototipo de concepto, no plataforma completa. |
| React | Biblioteca de UI con ecosistema grande y componentes reutilizables; gratis/código abierto. | No resuelve por sí sola routing, SSR, acceso a datos ni arquitectura. React recomienda considerar un framework para apps nuevas completas. | UI rica, si se combina con herramienta/framework decidido y el equipo lo conoce. |
| React + Vite | Toolchain rápida para SPA, TypeScript, desarrollo modular y build estático; fácil de servir desde CDN y conectar con backend administrado. | SEO/HTML inicial menos fuerte que SSR; React Router/data fetching son decisiones adicionales; hay que verificar versionado y compatibilidad antes de iniciar. | **Recomendado para el MVP autenticado:** aplicación educativa principalmente interactiva; landing puede ser estática/separada dentro del mismo sitio. |
| Next.js | Framework React con routing, renderizado servidor/estático y funciones server-side; útil para contenido indexable y app mixta. | Más piezas, runtime y despliegue; límites/planes de hosting y compatibilidad Cloudflare pueden añadir trabajo. Vercel Hobby está limitado a uso personal/no comercial según documentación; no usar como base de producto comercial sin validar plan. | Elegir si SEO/SSR y contenido público son prioritarios y el equipo acepta la operación/costo adicional. No es la opción mínima para este MVP. |

React, Vite y Next.js son gratis como software; infraestructura, dominio, servicios y mantenimiento no necesariamente lo son. Fuentes: [React: instalación y elección de proyecto](https://react.dev/learn/installation), [Vite](https://vite.dev/guide/why) y [Next.js](https://nextjs.org/docs/pages/getting-started/installation).

## Backend y base de datos

| Opción | Cuota/condición gratuita observada | Pros | Contras/riesgo | Evaluación |
|---|---|---|---|---|
| Supabase Free (PostgreSQL administrado) | 2 proyectos libres; base 500 MB/proyecto; 50.000 MAU; 1 GB Storage; transferencia 5 GB + 5 GB cacheados; puede pausar proyectos tras 7 días inactivos; sin backups automáticos; soporte de comunidad. | PostgreSQL relacional, Auth y API integrados; SQL/RLS; evita administrar un servidor propio. | Sin SLA, pausa por inactividad, sin backups automáticos. SMTP integrado: solo miembros del equipo y 2 correos/hora. | **Propuesta para MVP**, con Auth sin flujos de correo, sin usar Storage y con backup manual local cifrado. No suficiente para continuidad garantizada; la pausa debe aceptarse o se posterga el lanzamiento público. |
| Firebase (Auth + Firestore) | Spark sin tarjeta para productos con cuota. Firestore: 1 GiB, 50.000 lecturas/día, 20.000 escrituras/día, 20.000 borrados/día, transferencia 10 GiB/mes, solo una DB gratuita por proyecto. Hosting: 10 GB y 10 GB/mes; al llegar al límite puede desactivar hosting en Spark. | Auth simple; reglas de seguridad; SDKs maduros; base documental y hosting CDN integrados. | Modelo documental complica analítica relacional/reportes por competencias; costos por operación y lecturas de listeners requieren modelado; Storage exige plan Blaze/billing vinculado desde 3-feb-2026, aunque quede cuota sin costo en ese plan. | Alternativa si el equipo domina Firebase y prefiere documentos. No encaja mejor que PostgreSQL para respuestas, intentos y analítica educativa relacionada. |
| PostgreSQL autogestionado | Software libre; no existe cuota del motor, pero sí hardware, red, dominio, backups y tiempo operativo. | Control, portabilidad y SQL completo; sin dependencia de una API propietaria. | Hay que parchar, respaldar, monitorear, proteger credenciales, tener disponibilidad y recuperación; “software gratis” no es infraestructura gratis. | No recomendado para un equipo pequeño sin responsabilidad operativa dedicada. |
| Otras bases como Neon | Servicio PostgreSQL administrado con planes/quotas que deben revisarse al elegir. | Postgres sin acoplar Auth/Storage al mismo proveedor. | Requiere agregar auth, archivos, correo y probablemente una API/compute por separado; más integraciones que mantener. | Considerar si se decide separar backend por capacidad técnica, no para ahorrar durante el MVP. |

Fuentes oficiales: [Supabase precios](https://supabase.com/pricing), [pausas y producción Supabase](https://supabase.com/docs/guides/deployment/going-into-prod), [backups Supabase](https://supabase.com/docs/guides/platform/backups), [Firebase precios](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans), [Firestore cuotas](https://firebase.google.com/docs/firestore/quotas), [Firebase Storage billing](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024).

## Hosting frontend

| Servicio | Oferta consultada | Restricciones/costos futuros | Ajuste |
|---|---|---|---|
| Cloudflare Pages | Plan Free con cuotas/límites descritos en su documentación oficial; SSL/CDN y subdominio `*.pages.dev`. | Pages Functions consumen cuota Workers; no habilitar plan pago sin aprobación. | Alternativa evaluada, pero ya no es el destino elegido para publicación final. |
| Firebase Hosting | 10 GB almacenados y 10 GB/mes de transferencia sin costo; CDN/SSL. Si se supera en Spark, el sitio puede desactivarse hasta el siguiente ciclo o upgrade. | Vincular proyecto con billing Blaze cambia de pay-as-you-go; vigilar presupuesto. Storage de usuarios usa otro servicio y requiere Blaze. | Buena alternativa si toda la solución usa Firebase. |
| Vercel Hobby | Gratis para uso personal/no comercial; límites por cuota descritos en su documentación. | La condición de no comercial lo hace inelegible para operación comercial; no asumir uso gratuito para DESPEGA. Si requiere plan Pro, actualmente muestra precio desde USD 20/mes, sujeto a cambio. | **Destino final indicado por el proyecto**, pero plan/costo/elegibilidad pendientes antes de producción. Desarrollo continúa localmente. |
| GitHub Pages | Alojamiento estático; límite blando de 100 GB de ancho de banda al mes, 1 GB por sitio según documentación. | No ejecuta backend/auth; los límites y condiciones de uso pueden afectar servicio. | Alternativa de landing/demo, pero Cloudflare Pages ya cubre el hosting y evita duplicar proveedores. |

Fuentes: [Cloudflare Pages límites](https://developers.cloudflare.com/pages/platform/limits/), [Firebase Hosting cuotas](https://firebase.google.com/docs/hosting/usage-quotas-pricing), [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Vercel precios](https://vercel.com/pricing), [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Se consultó la restricción Hobby el 6 de diciembre de 2026; revalidar antes de publicar.

## Autenticación

- **Supabase Auth:** recomendado junto con Postgres/RLS; cuota consultada de 50.000 MAU. No depender del SMTP Free: limita destinatarios a miembros del equipo y a 2 correos/hora. Para mantener coste cero, el MVP omite confirmación, restablecimiento y avisos por email. Definir antes del desarrollo un método de registro que no cobre (candidato: OAuth con proveedor externo, validando sus condiciones gratuitas; alternativa email/contraseña sin verificación deja el correo sin validar y no tiene recuperación). No poner `service_role`/secret key en navegador.
- **Firebase Authentication:** muchos métodos de acceso están incluidos sin costo en Spark, pero verificar límites actuales y las consecuencias de subir a Identity Platform. Si se combina con Supabase DB, son dos fuentes de usuarios/roles y hay que validar tokens en backend: integración adicional que no se recomienda sin necesidad clara.
- **Autenticación propia:** no construir contraseñas, recuperación y sesiones desde cero. El costo de implementación y el riesgo superan el ahorro.

Fuentes: [Supabase Auth SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [Supabase Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits), [Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans).

## Almacenamiento de archivos

- **Supabase Storage:** la cuota Free consultada es 1 GB, pero no se necesita para el MVP. Servir recursos de texto/SVG pequeños como archivos estáticos desde Pages. No subir archivos de estudiante ni material oficial con licencia incierta.
- **Firebase Storage:** el cambio vigente exige Blaze (cuenta de facturación) para crear/mantener buckets, incluso si se espera permanecer dentro de niveles sin costo. No satisface mejor la prioridad “no activar cobros” en fase inicial.
- **Cloudflare R2:** considerar más adelante para archivos voluminosos con egreso de CDN controlado; introduce otro servicio y bindings/costos que no hacen falta en MVP.

En el MVP no habilitar un bucket. Preguntas y explicaciones son registros; activos públicos pequeños se versionan junto al frontend. Esto elimina una cuota y superficie de acceso adicionales.

Fuente de cuotas: [Supabase Storage pricing](https://supabase.com/docs/guides/storage/pricing), [Firebase Storage billing requirement](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024).

## Correo transaccional

**No incluir correo transaccional en el MVP.** El SMTP integrado de Supabase no sirve a estudiantes. Aunque Resend Free tenía cuota para 3.000 correos/mes y 100/día al consultarlo, exige dominio verificado; dominio y entrega confiable no cumplen el costo absoluto cero. No usar Resend, dominio propio ni cargos por sobreconsumo. El flujo de cuenta elegido debe evitar depender del correo; si no se aprueba un proveedor OAuth gratuito, el registro persistente queda bloqueado hasta encontrar una opción sin costos y con recuperación aceptable.

Fuente: [Resend precios](https://resend.com/pricing), [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp).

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
- **Supabase CLI / SQL local:** útil en etapa de implementación; leer la documentación y probar políticas/respaldos antes de exponer tablas.

Fuentes: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [Playwright](https://playwright.dev/docs/intro), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Propuesta de componentes y condición de hosting (no aprobada para producción)

1. **UI:** React + TypeScript + Vite; sin librerías/servicios pagados.
2. **Hosting:** desarrollo local durante esta etapa; Vercel como destino final solicitado. Hobby solo cubre uso personal/no comercial; confirmar compatibilidad del proyecto y el presupuesto. No se ha configurado ni publicado.
3. **Backend/datos:** Supabase Free, PostgreSQL + Auth + RLS. Lógica de calificación en una función SQL segura; no exponer clave ni `service_role`. Auth y recuperación siguen siendo un bloqueo: no activar registro persistente hasta validar una opción $0 adecuada sin SMTP público.
4. **Archivos:** sin Storage ni uploads; assets estáticos mínimos.
5. **Email/IA/analítica de terceros:** fuera del MVP; no credenciales de pago, tokens, billing ni gastos por uso.
6. **Repositorio/QA:** GitHub Free con cuotas y límites de Actions; establecer gasto permitido en cero y preferir verificación local si el límite se agota. Playwright como herramienta local opcional; no es requisito para que el servicio funcione.

No hay aún una combinación de servicios de producción aprobada que garantice uso permitido y costo $0. El desarrollo local no necesita hosting. El despliegue final en Vercel **no puede prometerse a $0** hasta confirmar elegibilidad: Hobby restringe el servicio a uso personal/no comercial. Si DESPEGA se opera comercialmente, podría requerir plan de pago; no habilitarlo sin aprobación. Supabase puede pausar el proyecto y no incluye backup automático; un export local cifrado debe probarse antes de guardar historial. Revalidar términos y cuotas antes de publicar; si no se logra una ruta dentro del presupuesto, aplazar producción.
