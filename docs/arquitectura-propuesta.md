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
  API --> STORE[Supabase Storage: assets propios]
  DB --> ENGINE[Funciones SQL / Edge Functions: selección, respuestas, calificación]
  ENGINE --> DB
  EDITOR[Editor/revisor] --> ADMIN[Panel editorial protegido]
  ADMIN --> API
  AUTH --> MAIL[SMTP transaccional: Resend u otro]
  CDN --> LOG[Telemetría mínima, con consentimiento si no es esencial]
```

El diagrama describe el destino lógico, no una configuración creada. Puede simplificarse aún más durante el piloto: hosting estático, Supabase y proveedor SMTP; evitar analítica externa al inicio.

## Componentes y límites

### Cliente web

- React + TypeScript + Vite; UI por módulos: Inicio, diagnóstico, práctica, simulacro, resultados, plan, perfil y administración.
- Cliente público solo usa clave publicable de Supabase. Nunca incluir `service_role`/secret key en código cliente o variables públicas.
- No descargar claves de respuesta antes del envío. Preguntas publicadas se presentan por función segura; la clave y racional pedagógico se mantienen en tabla no expuesta o schema privado.
- Guardado autosuficiente local de selección mientras navega, con indicador visible de sincronización; al reconectar, subir solo respuestas de usuario autenticado con verificación de propiedad.

### Backend/datos

- PostgreSQL es fuente de verdad para currículo, versiones de ítems, intentos, respuestas y progreso.
- Auth gestiona identidad/sesión; `profiles` mantiene únicamente preferencias y datos educativos indispensables.
- RLS activa en cada tabla expuesta. Las políticas deben expresar propietario, rol y estado de publicación; “usuario autenticado” por sí solo no concede acceso a todas las filas.
- Función/endpoint confiable crea intento, selecciona preguntas elegibles, guarda su versión y calcula resultado. No tomar respuesta correcta ni score enviado por el navegador como dato confiable.
- Edge Functions solo para operaciones que no se expresen de forma sencilla en Postgres o para integrar correo/servicios externos. Cualquier secreto vive en variables del backend.

### Identidad y permisos

Roles mínimos: visitante, estudiante autenticado, editor, revisor y administrador. Separar editor de revisor si hay equipo suficiente; durante el piloto puede ser una sola persona con registro de auditoría. La elevación a roles internos se hace desde backend/operación protegida, nunca desde campos que el usuario pueda editar. No usar `user_metadata` como autoridad para autorización.

### Privacidad y minimización

- Pedir solo correo/login y preferencias mínimas; evitar nombre legal, documento, fecha de nacimiento exacta, dirección, colegio, género u otros datos que no se necesiten para enseñar.
- Definir si menores pueden usar diagnóstico anónimo y cómo se recoge autorización/participación del representante legal para cuentas persistentes. Alinear con Ley 1581/2012, Decreto 1074/2015 y orientación SIC; requieren revisión jurídica local.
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

La primera versión usa aciertos/total por práctica, desgloses por área/competencia/evidencia y tiempos si se miden de manera transparente. Para una muestra pequeña mostrar denominador y cautela (“en estos 4 ítems”), no etiquetas deterministas de dominio ni estimado de puntaje ICFES. No afirmar escala oficial ni equivalencia con informe ICFES. Recomendaciones iniciales se basan en reglas explicables: evidencia con menor precisión en muestra suficiente, lección relacionada y nueva práctica espaciada.

## Panel administrativo

- **Banco editorial:** crear, editar, versionar, clasificar, etiquetar, previsualizar móvil/accesible, revisar referencias/licencia, aprobar y publicar.
- **Roles:** editor no se autoaprueba; reviewer aprueba; admin gestiona usuarios/roles y puede despublicar.
- **Reportes:** cola con motivo, usuario opcionalmente anonimizado, `item_version_id`, comentario, estado, responsable y resolución.
- **Datos generales:** métricas agregadas de uso y calidad de contenido, sin mostrar historiales individuales por defecto.
- **Auditoría:** quién cambió contenido, quién publicó, acciones administrativas, hora y resultado; sin guardar más PII de la necesaria.

## Disponibilidad y costo

Cloudflare Pages para frontend estático y Supabase Free para prototipo/piloto, con exportaciones/backups fuera de banda documentados. No guardar el único historial de estudiantes en el Free sin mecanismo de backup y restauración probado. Supabase puede pausar proyectos inactivos y Free no brinda backups automáticos; el correo de prueba no sirve para cualquier alumno. Antes de abrir registro público se decide presupuesto de dominio, correo, backup y servicio de producción. Establecer límites de gasto, alertas de cuota y respuesta cuando se alcanza límite: conservar datos, avisar y permitir modo consulta o reintentar, sin perder respuestas.

## Riesgos y mitigaciones

| Riesgo | Mitigación inicial |
|---|---|
| Se exponen claves de respuestas vía API | Separación de tabla/esquema y endpoint; pruebas de permisos y revisión de respuestas de red en la implementación. |
| RLS demasiado abierta o acceso cruzado a datos | RLS por tabla/operación, propiedad explícita, índices en columnas de política y tests negativos entre usuarios. |
| Pérdida de resultados por pausa/ausencia de backup | Exportación automática fuera del proveedor en piloto; backup restaurable; contrato de backup pagado antes de operar datos importantes. |
| Correo no llega o cuota gratuita se agota | Correo transaccional verificado, alertas, cuota sin sobrecargo automático, recuperación alternativa de cuenta. |
| Datos de estudiantes menores tratados sin base/consentimiento claro | Mínima recolección, diagnóstico invitado, flujo de autorización/derechos definido con asesoría. |
| Contenido oficial protegido o error factual | Producción original, registro de referencias/licencias, validación docente y control de cambios. |
| Índice estadístico engaña | Mostrar tamaño de muestra, advertencias y no predecir score oficial. |
| Quotas/CDN interrumpen un simulacro | Autosave con señal de persistencia, reintento idempotente, límites supervisados y prueba de recuperación. |

## Decisiones de arquitectura recomendadas

1. Monolito lógico: un frontend, una base PostgreSQL, una capa mínima de funciones seguras; no separar microservicios.
2. PostgreSQL relacional antes que NoSQL por relaciones entre ítems, pruebas, competencias, intentos y respuestas.
3. Currículo y datos de respuesta versionados; identidad aislada de contenido público.
4. Hosting de frontend independiente del backend para mantener portabilidad y cachear assets.
5. Ninguna IA requerida para completar una ruta de aprendizaje.

Fuentes técnicas clave: [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Supabase producción](https://supabase.com/docs/guides/deployment/going-into-prod), [Ley 1581](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981).
