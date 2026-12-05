# Arquitectura inicial propuesta

## Objetivo y supuestos

Plataforma web responsive para practicar Saber 11 desde celular o computador. Debe permitir acceso anónimo al contenido público/diagnóstico y cuenta opcional para persistir el progreso; las herramientas educativas fundamentales serán gratuitas. Se asume equipo pequeño, presupuesto muy acotado y un MVP de carga inicial moderada. La operación con estudiantes reales exige política de privacidad, consentimiento apropiado y respaldos aprobados antes del lanzamiento.

## Vista general

```mermaid
flowchart LR
  U[Estudiante: navegador móvil o escritorio] --> CDN[Cloudflare Pages: React + Vite]
  CDN -->|Auth, catálogo público, lectura/escritura permitida| API[Supabase API]
  API --> AUTH[Supabase Auth]
  API --> DB[(PostgreSQL + RLS)]
  DB --> ENGINE[Funciones SQL / Edge Functions: selección, respuestas, calificación]
  ENGINE --> DB
  EDITOR[Editor/revisor] --> ADMIN[Panel editorial protegido]
  ADMIN --> API
  CDN --> LOG[Sin analítica externa en MVP]
```

El diagrama describe la propuesta, no una configuración creada. Para el MVP: Cloudflare Pages, Supabase Free y PostgreSQL; sin SMTP, Storage, IA, dominio de pago ni analítica externa. El registro persistente depende de resolver un método gratuito con recuperación aceptable.

## Componentes y límites

### Cliente web

- React + TypeScript + Vite; UI por módulos: Inicio, diagnóstico, práctica, simulacro, seguimiento/meta, perfil y administración.
- Cliente público solo usa clave publicable de Supabase. Nunca incluir `service_role`/secret key en código cliente o variables públicas.
- Claves y explicaciones por opción permanecen en tablas/esquemas no expuestos. La función entrega cada pregunta sin clave; solo después de registrar la respuesta devuelve corrección y explicación de ese ítem.
- Guardado autosuficiente local de selección mientras navega, con indicador visible de sincronización; al reconectar, subir solo respuestas de usuario autenticado con verificación de propiedad.

### Backend/datos

- PostgreSQL es fuente de verdad para currículo, versiones de ítems, intentos, respuestas, metas y progreso.
- Auth gestiona identidad/sesión; `profiles` mantiene solo preferencias y datos educativos indispensables. El diagnóstico invitado es temporal en el navegador y no recoge PII; guardar historial/metas requiere cuenta.
- RLS activa en cada tabla expuesta. Las políticas deben expresar propietario, rol y estado de publicación; “usuario autenticado” por sí solo no concede acceso a todas las filas.
- Función SQL/RPC confiable crea intento, selecciona preguntas elegibles, guarda versión/orden y tiempo, valida respuestas y calcula resultados. Nunca aceptar score o clave del navegador como dato confiable; la clave no se entrega antes de responder cada ítem.
- Edge Functions solo para operaciones que no se expresen de forma sencilla en Postgres o para integrar correo/servicios externos. Cualquier secreto vive en variables del backend.

### Identidad y permisos

Roles mínimos: visitante, estudiante autenticado, editor, revisor y administrador. Separar editor de revisor si hay equipo suficiente; durante el piloto puede ser una sola persona con registro de auditoría. La elevación a roles internos se hace desde backend/operación protegida, nunca desde campos que el usuario pueda editar. No usar `user_metadata` como autoridad para autorización.

### Privacidad y minimización

- Pedir solo correo/login y preferencias mínimas; evitar nombre legal, documento, fecha de nacimiento exacta, dirección, colegio, género u otros datos que no se necesiten para enseñar.
- Definir si menores pueden usar diagnóstico anónimo y cómo se recoge autorización/participación del representante legal para cuentas persistentes. Alinear con Ley 1581/2012, Decreto 1074/2015 y orientación SIC; requieren revisión jurídica local.
- Antes de cuentas de estudiantes, revisar con asesoría local el interés superior, autorización/participación del representante cuando corresponda, derechos, retención y transferencias a proveedores. No recopilar fecha de nacimiento exacta si no es indispensable; el diagnóstico invitado no pide datos personales.
- Guardar evidencia de versión de aviso/consentimiento y finalidades aceptadas, con fecha y forma de retirada.
- Nunca incluir edad, identidad o historial personal en analítica de terceros o prompts de IA. No perfilar publicidad ni vender datos.
- Retención definida: separar actividad educativa de registros de seguridad, purgar o anonimizar conforme a una política publicada. Proveer acceso, corrección, exportación y eliminación.
- Usar HTTPS, políticas de CORS/orígenes, rate limit, CAPTCHA/protección antiabuso solo si es necesario, cabeceras seguras y monitoreo sin registrar secretos.

### Seguridad de contenidos

- El contenido puede ser de lectura pública, pero clave/explicaciones después de responder se protegen para impedir respuesta de API que revela toda la clave.
- RLS para ownership de intentos/respuestas; prueba explícita de accesos permitidos y denegados entre cuentas.
- Separar datos de cuenta, datos de aprendizaje y respuestas de calificación; no permitir cambios de `user_id`, owner, resultado o rol desde la app.
- Un rol editorial solo publica ítems que tienen estado, versión, revisor, licencia/fuentes y vínculo curricular.
- Auditar cambios editoriales, permisos administrativos, eliminación de datos y acciones de soporte.

## Flujo de práctica y simulacro

```mermaid
sequenceDiagram
  participant S as Estudiante
  participant W as Web
  participant F as Función segura
  participant DB as PostgreSQL
  S->>W: Inicia práctica / simulacro
  W->>F: Solicita área, formato y filtros
  F->>DB: Valida elegibilidad y selecciona versiones publicadas
  DB-->>F: Ítems sin clave + IDs/versiones
  F->>DB: Crea attempt y snapshot de orden/grupos
  F-->>W: Preguntas, opciones, expires_at
  W-->>S: Pregunta y controles accesibles
  S->>W: Selecciona opción y navega
  W->>F: Guarda respuesta (con debounce y al cambiar página)
  F->>DB: Valida owner, estado y tiempo; upsert de respuesta
  S->>W: Entrega intento
  W->>F: Submit idempotente
  F->>DB: Calcula score con clave protegida; congela intento
  F-->>W: Resultado, explicación por opción y conteo por competencia
```

### Estados/fiabilidad del intento

- Estados: `in_progress`, `submitted`, `expired`, `abandoned` (si se define). Transiciones controladas en backend.
- El servidor establece `started_at` y `expires_at`; el reloj del navegador es presentación solamente.
- Guardar respuesta por ítem y marcar timestamp; debounce corto más persistencia al salir de pregunta, con reintento idempotente.
- Reanudar solo si sigue dentro de política de tiempo. Si hay una desconexión, indicar qué queda guardado; no prometer operación offline en el MVP.
- `submit` debe ser idempotente: una segunda solicitud devuelve el mismo resultado y no recalifica ni crea doble historial.
- Ítems que comparten lectura/tabla/experimento se guardan como un grupo indivisible para que no se rompa contexto.
- Conservar snapshots/versiones para que cambios de contenido no modifiquen resultados ya calculados.

### Calificación y seguimiento

La primera versión usa aciertos/total por práctica, desgloses por área/competencia/evidencia y tiempos si se miden transparentemente. Distinguir: puntaje formativo de práctica, estimación DESPEGA y resultado oficial ICFES. La meta sobre 500 es un objetivo personal, no una predicción. No llamar “estimación” a un puntaje hasta definir una metodología versionada y validada; siempre mostrar denominador, fuente y cautela. No importar ni representar como oficial un resultado que DESPEGA haya calculado. Recomendaciones iniciales se basan en reglas explicables y muestras suficientes.

## Panel administrativo

- **Banco editorial:** crear, editar, versionar, clasificar, etiquetar, previsualizar móvil/accesible, revisar referencias/licencia, aprobar y publicar.
- **Roles:** editor no se autoaprueba; reviewer aprueba; admin gestiona usuarios/roles y puede despublicar.
- **Reportes:** cola con motivo, usuario opcionalmente anonimizado, `item_version_id`, comentario, estado, responsable y resolución.
- **Datos generales:** métricas agregadas de uso y calidad de contenido, sin mostrar historiales individuales por defecto.
- **Auditoría:** quién cambió contenido, quién publicó, acciones administrativas, hora y resultado; sin guardar más PII de la necesaria.

## Disponibilidad y costo

Cloudflare Pages Free en `*.pages.dev` y Supabase Free son la propuesta para piloto sin facturación. No usar dominio propio, Supabase Storage, SMTP ni API de pago. Supabase Free puede pausar proyectos inactivos y no ofrece backup automático; requiere exportación manual cifrada y restauración probada antes de guardar historial real. No hay SLA ni backup garantizados; este stack no garantiza continuidad a $0. Desactivar billing/upgrades y, al agotar una cuota, detener o degradar la función sin perder respuestas. Si el riesgo no se acepta, aplazar persistencia pública.

## Riesgos y mitigaciones

| Riesgo | Mitigación inicial |
|---|---|
| Se exponen claves de respuestas vía API | Separación de tabla/esquema y endpoint; pruebas de permisos y revisión de respuestas de red en la implementación. |
| RLS demasiado abierta o acceso cruzado a datos | RLS por tabla/operación, propiedad explícita, índices en columnas de política y tests negativos entre usuarios. |
| Pérdida de resultados por pausa/ausencia de backup | Exportación manual cifrada fuera del proveedor y restauración probada antes del piloto; no prometer copia automática ni contratar servicio pago bajo la regla actual de $0. Si el respaldo manual no basta, no guardar historial persistente. |
| Registro/recuperación dependen de SMTP de pago o proveedor externo | No activar cuentas persistentes hasta definir un método de acceso $0 con recuperación aceptable; el SMTP Free de Supabase no es correo público. |
| Datos de estudiantes menores tratados sin base/consentimiento claro | Mínima recolección, diagnóstico invitado, flujo de autorización/derechos definido con asesoría. |
| Contenido oficial protegido o error factual | Producción original, registro de referencias/licencias, validación docente y control de cambios. |
| Índice estadístico engaña | Mostrar tamaño de muestra, advertencias y no predecir score oficial. |
| Comparación nacional no tiene referencia comparable | Mostrar fuente, año, cohorte, escala y límites; si falta evidencia verificable, indicar “referencia no disponible”. |
| Estimación se interpreta como puntaje oficial | Etiquetas persistentes para práctica, estimación DESPEGA y resultado oficial; no afirmar equivalencia sin validación. |
| Quotas/CDN interrumpen un simulacro | Autosave con señal de persistencia, reintento idempotente, límites supervisados y prueba de recuperación. |

## Modelo de amenazas ligero

| Abuso (probabilidad inicial) | Impacto | Mitigación/detección/recuperación |
|---|---|---|
| Un estudiante cambia el ID de una petición para leer respuestas o historial de otra cuenta (**media**) | Divulgación de datos educativos y pérdida de confianza | RLS por fila y operación, propiedad vinculada a `auth.uid()`, índices de ownership, test negativo entre dos usuarios; alertar accesos denegados inusuales. |
| Un usuario obtiene clave de respuesta antes de contestar o altera el resultado (**media**) | Simulacro pierde valor y estadísticas son falsas | Tabla privada para keys, endpoint seguro, cálculo server-side e idempotente; registrar versión de algoritmo e intento. |
| Atacante automatiza signup, diagnóstico o reportes (**media**) | Agotamiento de cuota/correo y servicio indisponible | Rate limits, tamaño máximo de payload, límites de envío, captcha solo ante abuso; cuotas/alertas y desactivar envío de exceso. |
| Cuenta editorial comprometida publica contenido malo o cambia roles (**baja-media**) | Información errónea, exposición de operaciones administrativas | MFA para cuentas internas si disponible, roles mínimos, separación autor/revisor, auditoría, despublicación y rollback de versiones. |
| Pérdida, filtración o retención indebida de información de menores (**media**) | Daño a privacidad y obligación de respuesta | Recolección mínima, consentimiento definido, cifrado TLS/en reposo según proveedor, retención/eliminación, acceso restringido, plan de incidentes y restauración. |

Estas probabilidades son estimaciones iniciales sin telemetría propia. Revisarlas con datos de uso y al concretar amenazas técnicas; no sustituyen una evaluación legal formal.

## Controles por límite de confianza y evidencia pendiente de implementación

- **Navegador ↔ API:** TLS, validar entradas/tamaños, cabeceras seguras, no incluir secrets, limitar abuso. Evidencia: configuración de deploy, revisión de bundle y pruebas de límites.
- **API ↔ PostgreSQL:** menor privilegio, RLS y grants explícitos por tabla, políticas de lectura/escritura y pruebas cruzadas. Evidencia: migraciones, suite pgTAP/RLS, matriz de roles y consultas de control.
- **Contenido ↔ estudiante:** servir solo publicado; ocultar answer key hasta el momento correcto; versionar pregunta y explicación. Evidencia: inspección de payloads y prueba del flujo de calificación.
- **Operación/admin:** MFA cuando esté disponible, cuentas internas separadas, auditoría y rotación/revocación de claves. Evidencia: lista de administradores, registros de auditoría y procedimiento de baja.
- **Datos ↔ proveedores:** documentar categorías, finalidades, subprocesadores, transferencias/retención y consentimiento; revisar legalmente los contratos. Evidencia: inventario de datos, política publicada y registro de autorización.
- **Disponibilidad:** backup independiente y prueba periódica de recuperación, monitorización de error/cuota y plan de incidente. Evidencia: reporte de restauración y checklist de release.

## Riesgo residual antes de lanzamiento

Sin revisión del flujo de menores, método de acceso gratuito, prueba de respaldo/restauración y aceptación explícita de pausa/indisponibilidad, no guardar datos identificables ni historial importante. Las cuotas gratuitas permiten un piloto con límites, no una garantía de servicio público continuo; si la continuidad necesaria no puede resolverse sin pagar, aplazar persistencia pública.

## Decisiones de arquitectura recomendadas

1. Monolito lógico: un frontend, una base PostgreSQL, una capa mínima de funciones seguras; no separar microservicios.
2. PostgreSQL relacional antes que NoSQL por relaciones entre ítems, pruebas, competencias, intentos y respuestas.
3. Currículo y datos de respuesta versionados; identidad aislada de contenido público.
4. Hosting de frontend independiente del backend para mantener portabilidad y cachear assets.
5. Ninguna IA requerida para completar una ruta de aprendizaje.

Fuentes técnicas clave: [alternativas y cuotas registradas](alternativas-tecnologicas.md), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Supabase producción](https://supabase.com/docs/guides/deployment/going-into-prod), [Ley 1581](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981).
