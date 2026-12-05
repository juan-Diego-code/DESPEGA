# Comparación tecnológica y combinación recomendada

**Fecha de consulta de cuotas/precios:** 5-dic-2026. Los planes gratuitos son cuotas y condiciones vigentes al consultar, no promesas permanentes. Antes de contratar o abrir a público, volver a revisar páginas oficiales y presupuestar el escenario de excedencia. Precios indicados en la moneda publicada por el proveedor.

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
| Supabase Free (PostgreSQL administrado) | 2 proyectos libres; base 500 MB/proyecto; 50.000 MAU; 1 GB Storage; transferencia 5 GB + 5 GB cacheados; proyectos pueden pausarse tras 7 días inactivos; sin backups automáticos; soporte de comunidad. | PostgreSQL relacional, Auth, Storage y API integrados; SQL y RLS permiten reglas de acceso explícitas; reduce operación frente a instalar Postgres. | Free es para prototipos/pilotos: pausas, ausencia de backup automático, cuotas limitadas y correo integrado no productivo. Cuotas de Auth aparte no resuelven envío confiable de correo. | **Recomendado para MVP/piloto**, sujeto a backup independiente, monitorización y presupuesto/consentimiento antes de datos reales a escala. |
| Firebase (Auth + Firestore) | Spark sin tarjeta para productos con cuota. Firestore: 1 GiB, 50.000 lecturas/día, 20.000 escrituras/día, 20.000 borrados/día, transferencia 10 GiB/mes, solo una DB gratuita por proyecto. Hosting: 10 GB y 10 GB/mes; al llegar al límite puede desactivar hosting en Spark. | Auth simple; reglas de seguridad; SDKs maduros; base documental y hosting CDN integrados. | Modelo documental complica analítica relacional/reportes por competencias; costos por operación y lecturas de listeners requieren modelado; Storage exige plan Blaze/billing vinculado desde 3-feb-2026, aunque quede cuota sin costo en ese plan. | Alternativa si el equipo domina Firebase y prefiere documentos. No encaja mejor que PostgreSQL para respuestas, intentos y analítica educativa relacionada. |
| PostgreSQL autogestionado | Software libre; no existe cuota del motor, pero sí hardware, red, dominio, backups y tiempo operativo. | Control, portabilidad y SQL completo; sin dependencia de una API propietaria. | Hay que parchar, respaldar, monitorear, proteger credenciales, tener disponibilidad y recuperación; “software gratis” no es infraestructura gratis. | No recomendado para un equipo pequeño sin responsabilidad operativa dedicada. |
| Otras bases como Neon | Servicio PostgreSQL administrado con planes/quotas que deben revisarse al elegir. | Postgres sin acoplar Auth/Storage al mismo proveedor. | Requiere agregar auth, archivos, correo y probablemente una API/compute por separado; más integraciones que mantener. | Considerar si se decide separar backend por capacidad técnica, no para ahorrar durante el MVP. |

Fuentes oficiales: [Supabase precios](https://supabase.com/pricing), [pausas y producción Supabase](https://supabase.com/docs/guides/deployment/going-into-prod), [backups Supabase](https://supabase.com/docs/guides/platform/backups), [Firebase precios](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans), [Firestore cuotas](https://firebase.google.com/docs/firestore/quotas), [Firebase Storage billing](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024).

## Hosting frontend

| Servicio | Oferta consultada | Restricciones/costos futuros | Ajuste |
|---|---|---|---|
| Cloudflare Pages | En plan Free: 500 builds/mes, un build concurrente, hasta 20.000 archivos por sitio y 25 MiB por archivo; HTTPS/CDN y dominios según límites del plan. Los assets estáticos y solicitudes a Pages Functions tienen cuotas distintas. | Funciones consumen cuotas de Workers; para backend dinámico conviene no mezclarlo innecesariamente con Supabase. Dominio personalizado debe registrarse/renovarse aparte. | **Primera opción** para build estático React/Vite; observar los límites y no asumir que Functions son ilimitadas. |
| Firebase Hosting | 10 GB almacenados y 10 GB/mes de transferencia sin costo; CDN/SSL. Si se supera en Spark, el sitio puede desactivarse hasta el siguiente ciclo o upgrade. | Vincular proyecto con billing Blaze cambia de pay-as-you-go; vigilar presupuesto. Storage de usuarios usa otro servicio y requiere Blaze. | Buena alternativa si toda la solución usa Firebase. |
| Vercel Hobby | Gratis para proyectos personales; documentos listan, entre otras, 100 GB Fast Data Transfer y límites mensuales de funciones. | Condición expresa de uso personal/no comercial; no tratar como hosting gratuito de un SaaS/empresa. | Útil para prototipo personal; descartado como recomendación comercial del proyecto. |
| GitHub Pages | Alojamiento estático; límite blando de 100 GB de ancho de banda al mes, 1 GB por sitio según documentación. | No ejecuta backend/auth; límites de uso pueden afectar servicio; restricciones de uso del servicio y del repositorio deben revisarse. | Documentación, demo o landing estática; no plataforma completa con cuentas. |

Fuentes: [Cloudflare Pages límites](https://developers.cloudflare.com/pages/platform/limits/), [Firebase Hosting cuotas](https://firebase.google.com/docs/hosting/usage-quotas-pricing), [Vercel Hobby](https://vercel.com/docs/plans/hobby), [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Autenticación

- **Supabase Auth:** recomendado al usar Supabase, porque integra sesiones/JWT y Postgres/RLS. La cuota Free indicada es 50.000 MAU, pero el SMTP integrado solo envía a miembros del equipo y actualmente tiene límite de 2 correos/hora; para correos de usuarios se requiere SMTP propio. No poner secret/service-role key en navegador; autorizaciones basadas en rol deben derivar de metadatos no editables por usuario o tablas de membresía protegidas.
- **Firebase Authentication:** muchos métodos de acceso están incluidos sin costo en Spark, pero verificar límites actuales y las consecuencias de subir a Identity Platform. Si se combina con Supabase DB, son dos fuentes de usuarios/roles y hay que validar tokens en backend: integración adicional que no se recomienda sin necesidad clara.
- **Autenticación propia:** no construir contraseñas, recuperación y sesiones desde cero. El costo de implementación y el riesgo superan el ahorro.

Fuentes: [Supabase Auth SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [Supabase Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits), [Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans).

## Almacenamiento de archivos

- **Supabase Storage:** integrado y protegido con políticas; cuota Free consultada: 1 GB. Adecuado para imágenes originales, PDFs de autoría propia o activos del producto; no cargar materiales oficiales con licencia incierta. No subir respuestas correctas en archivos públicos ni datos personales de estudiantes como objetos públicos.
- **Firebase Storage:** el cambio vigente exige Blaze (cuenta de facturación) para crear/mantener buckets, incluso si se espera permanecer dentro de niveles sin costo. No satisface mejor la prioridad “no activar cobros” en fase inicial.
- **Cloudflare R2:** considerar más adelante para archivos voluminosos con egreso de CDN controlado; introduce otro servicio y bindings/costos que no hacen falta en MVP.

En el MVP los ítems pueden ser registros de base de datos y solo recursos realmente necesarios se guardan en Storage. Evitar contenido audiovisual pesado.

Fuente de cuotas: [Supabase Storage pricing](https://supabase.com/docs/guides/storage/pricing), [Firebase Storage billing requirement](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024).

## Correo transaccional

Supabase requiere un SMTP de salida para confirmación y recuperación por email en producción; su servidor integrado es solo de prueba. **Resend Free**, al consultar, ofrece 3.000 correos/mes, 100/día, hasta 3 dominios verificados y 30 días de retención de eventos. El volumen es suficiente para un piloto pequeño, pero el registro/renovación del dominio es un costo real y la cuota puede cambiar. No activar sobreconsumo automático; configurar monitorización y mecanismo de degradación. Para recuperación de contraseña y consentimientos se necesita entrega confiable, no confiar en el SMTP de prueba.

Fuente: [Resend precios](https://resend.com/pricing), [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp).

## Inteligencia artificial

| Alternativa | Costo y límites | Privacidad/estabilidad | Recomendación |
|---|---|---|---|
| Sin IA en producto | Costo por token cero; requiere equipo editorial para preguntas, explicaciones y reglas de recomendación. | Decisiones reproducibles, revisión humana y sin envío de datos de estudiante a un modelo. | **MVP.** La tutoría explicativa debe estar escrita y validada. |
| Modelo local (por ejemplo, Ollama) | Licencia y API local disponibles sin costo por solicitud; requiere equipo con memoria/CPU/GPU suficientes, electricidad y operación. | Los datos pueden permanecer localmente si el despliegue está aislado; mantener modelos y evaluar calidad/seguridad. El alojamiento local multiusuario sí cuesta infraestructura. | Herramienta opcional interna para borradores, nunca autoridad pedagógica o calificador. |
| Gemini Developer API, cuota gratuita | Cuota gratuita y límites por proyecto/modelo sujetos a cambios; la página consultada señala que contenido del nivel gratuito puede usarse para mejorar productos. | No enviar edad, correo, respuestas, perfil ni datos personales; cuotas y modelos cambian. Debe confirmarse configuración/condiciones de tratamiento vigente. | Solo experimentación con datos ficticios y revisión humana; no dependencia educativa esencial. |
| APIs comerciales pagas | Pago por uso/modelo; puede haber tier sin costo temporal o limitado. | Riesgo de gasto inesperado y dependencia. Contrato y retención requieren revisión. | No incluir hasta contar con presupuesto y caso educativo claro. |

Fuentes: [Ollama API local](https://github.com/ollama/ollama/blob/main/docs/api/introduction.mdx), [precios Gemini API](https://ai.google.dev/gemini-api/docs/pricing/). Codex es herramienta de desarrollo y no debe tratarse como API gratuita para estudiantes.

## Herramientas de desarrollo, control y QA

- **GitHub:** control de versiones, Issues y revisión colaborativa; servicio gratis disponible con restricciones por plan. Actions es gratis para repositorios públicos en runners estándar; repos privados tienen cuota incluida y excedentes cobrables según plan. No guardar datos reales de estudiantes o secretos en repositorio.
- **Codex:** asistencia durante desarrollo; disponibilidad, cuotas y permisos dependen de cuenta/plan. No sustituye revisión docente, pruebas o decisiones del equipo.
- **Playwright:** automatización de navegador de código abierto útil para flujos responsive y de usuario; ejecución consume máquina/CI y requiere mantener navegadores/tests. En esta investigación se usó CLI para explorar páginas públicas; no se creó suite.
- **Strix:** considerar una evaluación autorizada de aplicación propia y entorno controlado antes del lanzamiento; no escanear Skora ni sistemas de terceros. No se usó ahora porque aún no hay producto propio.
- **Supabase CLI / SQL local:** útil en etapa de implementación; leer la documentación y probar políticas/respaldos antes de exponer tablas.

Fuentes: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [Playwright](https://playwright.dev/docs/intro), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Combinación recomendada

1. **UI:** React + TypeScript + Vite, con componentes accesibles y rutas claras.
2. **Frontend hosting:** Cloudflare Pages Free para piloto estático; no usar funciones de servidor si Supabase cubre la necesidad.
3. **Backend/datos/autenticación:** Supabase PostgreSQL + Auth + RLS. Respuestas correctas en capa no expuesta y calificación/creación de intentos en funciones de servidor/base de datos con permisos mínimos.
4. **Archivos:** Supabase Storage solo para activos originales y pocos recursos; posponer uploads del usuario.
5. **Email:** Resend Free como SMTP de piloto, con dominio propio, cuotas controladas y sin auto-upgrade; reservar presupuesto para cuando supere cuota.
6. **IA:** ninguna API en experiencia educativa MVP. Usar modelos locales o API con datos ficticios solo como apoyo interno opcional.
7. **Fuente y QA:** GitHub + CI limitada + Playwright en los flujos prioritarios; Codex como herramienta de construcción y Strix para auditoría autorizada posterior.

La arquitectura puede migrar a un plan con backup/garantías o a otra base sin reescribir el modelo relacional si el acceso a datos se mantiene modular. Antes de operar con datos identificables, aprobar un presupuesto mínimo de dominio, correos y respaldo/producción.
