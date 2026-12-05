# Análisis técnico observable de Skora

**Método:** inspección de recursos cargados por la página pública y lectura de sus páginas públicas. Sin iniciar sesión ni invocar endpoints que no estuvieran destinados al público. Consulta: 5-dic-2026.

## Observaciones e hipótesis

| Capa | Evidencia pública | Conclusión prudente |
|---|---|---|
| Frontend | `main.js`, `runtime.js`; rutas con hash `#/login`, `#/register`; ningún bundle React se observó en la lista de scripts. | **Observado:** aplicación web con JavaScript del lado del cliente y navegación SPA. **Hipótesis fuerte:** frontend vanilla o framework ligero; no hay evidencia pública suficiente para identificar framework con certeza. |
| Lenguajes/formato | Scripts `.js`; HTML y CSS del sitio. KaTeX 0.16.11 desde jsDelivr. | JavaScript es observable. TypeScript no se puede confirmar. KaTeX parece servir para fórmulas matemáticas. |
| Backend y base de datos | Se cargó `@supabase/supabase-js` versión 2.120.0. | **Observado:** dependencia del SDK en páginas públicas. **Inferencia:** posible backend Supabase. No demuestra qué servicios usa ni su esquema/configuración. |
| Autenticación | La página tiene enlaces a login/registro; SDK Supabase visible. | Integración de autenticación es plausible, no verificada funcionalmente ni atribuible con certeza al SDK. |
| Hosting/CDN | `static.cloudflareinsights.com/beacon.min.js` y recursos del dominio propio. | Cloudflare Insights se usa o está habilitado. No demuestra que Pages/Workers sea el hosting ni dónde corre el backend. |
| Analítica | Google Tag Manager con ID `G-WKDD9VXEYZ`; Google Analytics cargado. Aviso público dice que medición anónima es opcional. | Integración GA/Tag Manager observada. Consentimiento y telemetría efectiva no se auditaron. |
| APIs/servicios | Recursos de Google Fonts, jsDelivr, Google Analytics, Cloudflare Insights, KaTeX y SDK Supabase. | Servicios externos observables. No se identificó lista completa de APIs ni proveedor de pagos hasta revisar términos: allí se declara Bold. |
| Diseño responsive | Meta viewport y mensajes de soporte celular/tableta/computador; UI responsive observada en estructura. | Declaración y señales de diseño móvil; no se ejecutó una matriz completa de tamaños/tecnologías asistivas. |
| Arquitectura | SPA pública con código JS servido desde el dominio; carga de SDK Supabase. | El frontend parece cliente pesado/estático con backend administrado probable. No se conocen límites de confianza, funciones server-side, CDN de datos, colas ni despliegue. |

## Lo no determinado

No se puede afirmar framework, versiones del backend, proveedor efectivo de PostgreSQL, uso de Supabase Auth/Storage/Edge Functions, políticas RLS, hosting del frontend, infraestructura de pagos, CDN de medios, proveedor de correo, pipeline de CI/CD, monitoreo interno ni medidas contra abuso. La presencia de un SDK cliente no prueba que su clave pública esté bien restringida o que los datos estén protegidos.

## Implicación para nuestro proyecto

Conviene elegir tecnología propia a partir de requisitos, no imitar las señales de Skora. Una SPA React/Vite con datos de estudiante en PostgreSQL administrado es apropiada para un producto autenticado que depende del navegador; las decisiones más sensibles son separación servidor/cliente para respuestas correctas, RLS, consentimiento/retención de datos de menores y backups. La elección se desarrolla en [alternativas tecnológicas](../docs/alternativas-tecnologicas.md) y [arquitectura propuesta](../docs/arquitectura-propuesta.md).
