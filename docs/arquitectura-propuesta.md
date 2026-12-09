# Arquitectura inicial propuesta

## Objetivo y supuestos

Plataforma web responsive para practicar Saber 11 desde celular o computador. Debe permitir acceso anónimo al contenido público/diagnóstico y cuenta opcional para persistir el progreso; las herramientas educativas fundamentales serán gratuitas. Se asume equipo pequeño, presupuesto muy acotado y un MVP de carga inicial moderada. La operación con estudiantes reales exige política de privacidad, consentimiento apropiado y respaldos aprobados antes del lanzamiento.

## Vista general

```mermaid
flowchart LR
  U[Estudiante: navegador móvil o escritorio] --> WEB[Vercel: SPA React + TypeScript + Vite]
  WEB -->|contenido público| WEB
  WEB --> AUTH[Firebase Authentication]
  WEB -->|ID token| API[Backend confiable: pendiente de selección]
  API -->|Admin SDK / acceso privilegiado| AUTH
  API --> DB[(Cloud Firestore)]
  WEB -->|SDK cliente + Security Rules| DB
  EDITOR[Editor/revisor] --> ADMIN[Panel editorial futuro]
  ADMIN --> API
```

**Estado:** Vercel para publicar el frontend, Firebase Authentication y Cloud Firestore como servicios objetivo están aprobados, pero ninguno está configurado ni conectado. El desarrollo sigue local. SEO, sitemap e indexación se prepararán después. Vercel no gestiona identidad ni almacena el progreso. La elegibilidad/costo del plan Vercel sigue pendiente por su restricción de uso personal/no comercial en Hobby. No hay registro público, Auth activo ni persistencia real; no tratar datos reales hasta resolver privacidad, menores, autorización jurídica y operación.

## Componentes y límites

### Cliente web

- React + TypeScript + Vite; navegación visible: **Inicio**, **Clases**, **Simulacros**, **Mi progreso** y **Mi perfil**. Las experiencias de clase están dentro de Clases; Diagnóstico se inicia desde Inicio y administración queda fuera de la navegación estudiantil.
- La configuración pública del SDK Firebase no equivale a una credencial administrativa; proteger datos con Firestore Security Rules. Nunca empaquetar service account, Admin SDK credential ni secretos en Vite, frontend o variables `VITE_*`.
- Contenido y claves de respuesta deben tener límites de acceso separados. El cliente no recibe respuestas correctas antes de finalizar; operaciones evaluativas sensibles pasan por backend confiable.
- Mantener el acceso público/invitado. La sincronización entre dispositivos se habilitará solo para perfiles/progreso autenticados cuando exista el flujo aprobado y autorización para datos reales.

### Backend/datos

- Cloud Firestore es la persistencia futura elegida para perfiles y progreso multidispositivo; su modelo de colecciones/documentos, índices y reglas sigue pendiente de diseño. Los documentos `docs/database/` describen una propuesta antigua de Supabase/PostgreSQL y no son instrucciones para crear tablas Firestore.
- Firebase Authentication es la identidad futura. El UID estable de Firebase Auth enlaza perfil y progreso; el nombre, username, password y datos educativos tienen propósitos y controles separados. No almacenar contraseñas en texto plano. El username debe normalizarse y ser único, pero reglas de normalización, reserva y exposición están pendientes.
- Acceso desde cliente a Firestore se limita mediante Security Rules por `request.auth.uid`, propiedad y esquema de campos. Las reglas deben negar por defecto; no confiar en ocultar botones ni en el cliente. Probar reglas con usuarios A/B en Emulator Suite antes de datos reales.
- Los SDK administrativos de Firebase omiten las Firestore Security Rules. Un backend confiable debe autenticar cada petición, validar UID/propiedad, entrada, estado y permisos y usar la identidad de servicio con privilegios mínimos.
- Para username/password, Firebase Auth requiere **custom authentication**: endpoint servidor valida el usuario y la contraseña, y solo entonces crea un Firebase custom token para el UID estable. El índice único de username y la credencial (hash de contraseña) requieren almacenamiento privado y un flujo coherente de alta entre Auth y Firestore; no está decidido que deban guardarse en Firestore y no deben ponerse en el perfil educativo. Definir repositorio privado, ciclo de vida e integración con Auth antes de implementar. La opción actual no usa email ni proveedor social.
- Selección/entrega/calificación de preguntas y recuperación de cuenta son operaciones sensibles de servidor. Mantener las claves ocultas hasta la retroalimentación autorizada. El servicio de backend queda sin elegir (comparativa y recomendación condicional en [alternativas tecnológicas](alternativas-tecnologicas.md)).

### Identidad y permisos

#### Autenticación y acceso

**Estado: proveedor y requisitos de producto aprobados; diseño técnico e integración pendientes.**

La SPA seguirá siendo React + TypeScript + Vite. Firebase Authentication es el proveedor de identidad elegido. El usuario se registra con `name`, `username` y `password`, e inicia sesión con username y password. No se solicitarán email, teléfono o fecha de nacimiento; no se implementarán Google OAuth ni otros métodos sociales. El contenido público y el estudio invitado continúan sin cuenta. Estas decisiones no configuran Firebase, no habilitan registros públicos ni autorizan tratar datos reales.

- **Backend custom auth:** Firebase Auth no ofrece username/password como método estándar. Se necesita un servicio servidor que reciba y proteja la contraseña, resuelva username único, verifique el hash y emita custom token. Elegir servicio y diseño de credenciales sigue pendiente; no crear pseudo-emails ni confiar el proceso al frontend.
- **Sesión en React:** centralizar inicialización, estado de carga, `onAuthStateChanged`, cierre y expiración. La ruta protegida en cliente es solo UX; Firebase Security Rules y el backend validan cada operación de datos. Determinar persistencia y vencimiento adecuados para dispositivos compartidos antes de integrar.
- **UID y perfil:** usar Firebase Auth UID como identificador estable. Mantener identidad/credencial separadas del documento `profile`; no incluir contraseñas ni código de recuperación en el perfil. Username indexado y datos de autenticación deben estar protegidos contra lectura/listado del cliente.
- **Recuperación aprobada como requisito:** generar un código después del registro sin solicitar datos extra. Se propone generarlo con CSPRNG, mostrarlo una sola vez, conservar únicamente un verificador/hash privado, limitar intentos y consumirlo una vez. Entropía, vencimiento, rotación, restauración de acceso y consecuencias de perderlo requieren diseño/aprobación; no afirmar que el flujo ya existe.
- **Menores y altas:** alternativa de acceso y proceso/orden de autorización del representante requieren decisión de producto y revisión jurídica. No habilitar altas ni datos reales hasta resolverlas. La pantalla legal actual es demostrativa y sus casillas no acreditan autorización.

Sesiones, código de recuperación, cierre de cuenta, revocación de sesiones y borrado de datos necesitan un ciclo operativo completo. No existe política aprobada de retención ni eliminación.

Roles mínimos propuestos: visitante, estudiante autenticado, editor, revisor y administrador. Separar editor de revisor si hay equipo suficiente; durante el piloto puede ser una sola persona con registro de auditoría. La elevación a roles internos se hace desde backend/operación protegida, nunca desde campos que el usuario pueda editar. No confiar la autorización a datos de perfil editables por el usuario ni a claims que el cliente pueda modificar; los roles privilegiados se asignan y validan solo en backend confiable.

### Privacidad y minimización

- Formulario aprobado: solo `name`, `username` y `password`. No pedir correo, teléfono, fecha de nacimiento exacta, documento, dirección, colegio, género ni otra PII sin decisión nueva y justificación.
- Definir si menores pueden usar diagnóstico anónimo y cómo se recoge autorización/participación del representante legal para cuentas persistentes. Alinear con Ley 1581/2012, Decreto 1074/2015 y orientación SIC; requieren revisión jurídica local.
- Antes de cuentas de estudiantes, revisar con asesoría local el interés superior, autorización/participación del representante cuando corresponda, derechos, retención y transferencias a proveedores. No recopilar fecha de nacimiento exacta si no es indispensable; el diagnóstico invitado no pide datos personales.
- Guardar evidencia de versión de aviso/consentimiento y finalidades aceptadas, con fecha y forma de retirada.
- Nunca incluir edad, identidad o historial personal en analítica de terceros o prompts de IA. No perfilar publicidad ni vender datos.
- **Retención pendiente:** definir plazos y criterios por categoría (incluidos datos educativos, autorizaciones, registros de seguridad y copias de respaldo) y documentar supresión/anonimización conforme a las obligaciones aplicables. No existe una política aprobada; no conservar datos indefinidamente ni prometer eliminación hasta resolver el proceso. Proveer un canal para los derechos que correspondan.
- Usar HTTPS, políticas de CORS/orígenes, rate limit, CAPTCHA/protección antiabuso solo si es necesario, cabeceras seguras y monitoreo sin registrar secretos.

### Seguridad de contenidos

- El contenido puede ser de lectura pública, pero clave/explicaciones se entregan solo cuando la política de feedback del intento lo permite. Actividad de clase y simulacro no exponen ninguna corrección antes del submit final.
- Firestore Security Rules por propiedad/UID y reglas de campos; backend valida permisos explícitamente porque Admin SDK omite Rules. Probar accesos permitidos y denegados entre cuentas en emulador.
- Separar datos de cuenta, datos de aprendizaje y respuestas de calificación; no permitir cambios de `user_id`, owner, resultado o rol desde la app.
- Un rol editorial solo publica ítems que tienen estado, versión, revisor, licencia/fuentes y vínculo curricular.
- Auditar cambios editoriales, permisos administrativos, eliminación de datos y acciones de soporte.

### Navegación y rutas funcionales propuestas

El menú visible sigue el orden **Inicio**, **Clases**, **Simulacros**, **Mi progreso** y **Mi perfil** en escritorio y móvil. Aprende y Demuestra lo aprendido son experiencias internas a una clase; meta, estadísticas e historial son contenidos de Mi progreso. Rutas públicas actuales incluyen `/`, `/acceso`, `/legal`, `/creditos`, `/inicio` (dashboard); el shell conserva rutas propias para Clases, simulacros, progreso y perfil. Diagnóstico, si se ofrece, parte desde Inicio y no es modalidad del menú. El estado real está en [README](../README.md). La propuesta de backend/datos no está conectada ni autoriza crear tablas.

El diagnóstico conserva su ruta directa `/diagnostico`, accesible desde Inicio, pero no es una entrada lateral. Los accesos heredados `/practicar` y `/meta` deben redirigir a Aprende y al bloque Meta de Mi progreso, respectivamente; no se muestran como apartados.

## Experiencias educativas y reglas funcionales

**Clases** navega el catálogo **área → módulo → tema → una o varias clases** conforme a `docs/temario-icfes.md`. La taxonomía de competencias/evidencias oficiales es una clasificación relacionada, no un nivel que reemplace módulo o tema. Cada clase ofrece dos experiencias vinculadas: **Aprende**, con contenido autónomo, y **Demuestra lo aprendido**, su evaluación propia. La actividad se desbloquea al completar esa clase y ofrece retroalimentación tras el envío completo.

```mermaid
flowchart TD
  A[Área] --> C[Competencia]
  C --> L[Clase independiente]
  L --> A[Aprende: contenido ordenado]
  L --> D[Demuestra lo aprendido: bloqueada]
  A -->|Completa clase| D2[Demuestra lo aprendido: desbloqueada]
  D2 -->|Entrega toda la actividad| R[Resultado y retroalimentación]
  O[Decisión opcional del estudiante] --> M{Modalidad de simulacro}
  M -->|Una área| T[10–100 preguntas elegidas]
  M -->|2–5 áreas| T
  M -->|Completo| F[Cantidad fija según blueprint oficial versionado]
  T --> X[Intento y resultado del simulacro]
  F --> X
  R --> P[Progreso e historial]
  X --> P
```

- Cada clase publicada tiene su propia actividad evaluativa versionada. No compartir una sola evaluación general entre todas las clases de una competencia. La cantidad de ítems se define por actividad y puede variar.
- Cada competencia incluye varias clases; marcarla como ruta completa solo cuando tenga al menos dos clases publicadas con sus respectivas actividades. Si se publica parcialmente durante la carga editorial, indicarlo como contenido en desarrollo.
- Desbloqueo: propuesta inicial, completar todas las secciones obligatorias y confirmar “Terminar clase”. No exigir una nota mínima para abrir la actividad; contenido completado y dominio demostrado son estados distintos. El criterio exacto para completar una clase queda por aprobar.
- En una actividad de clase, guardar respuestas y navegación durante el intento, pero no devolver claves, aciertos ni explicaciones hasta entregar toda la actividad. Al finalizar, mostrar correctas/incorrectas, explicación, resultado con numerador/denominador y aspectos por mejorar.
- “Simulacros” es voluntario e independiente de completar clases: una área, combinación de 2 a 5 áreas o completo (las cinco). Para área y múltiple: elección de 10–100 preguntas y tiempo sugerido visible antes del inicio. Para completo: cantidad fija y distribución del blueprint oficial vigente versionado, superior a 100 solo si lo establece esa edición. No anunciar cifras como oficiales sin fuente/edición comprobadas.
- Todo simulacro enviado debe producir un intento y resultado guardado. Los autenticados los conservan en su historial. Propuesta para visitantes: guardar temporalmente el intento y resultado bajo un identificador aleatorio de sesión, sin PII, sin añadirlo a un historial de cuenta y con expiración; no transferirlo automáticamente al registrarse. Aprobar legalmente el identificador/retención antes de implementarlo; si no se aprueba, no afirmar que el resultado quedó guardado.
- Intentos guardan snapshots de clase/actividad o blueprint, versión curricular, ítems, orden, tiempo y cálculo. Cambios editoriales futuros no alteran resultados anteriores.

### Reglas de progreso y comparabilidad

- La meta personal (0–500) es un objetivo, no una predicción. El promedio estimado del estudiante solo aparece si una conversión a escala 0–500 está validada, versionada y es aplicable a la muestra; no convertir porcentajes de acierto en puntaje Saber 11.
- El promedio nacional total y por área solo aparece con fuente oficial, año, población, definición, escala y condiciones de uso verificables. Esa referencia nacional no es el puntaje oficial individual del estudiante.
- **Mi progreso** concentra meta personal, promedio estimado del estudiante, promedio nacional, desempeño por área, evolución e historial. Las métricas formativas se presentan como aciertos/respuestas válidas con numerador, denominador, área, competencia y tipo de actividad. No promediar actividades de clase y simulacros con distinto tamaño, contenido o escala como si fueran equivalentes.
- Simulacro por área actualiza solo el área evaluada; el múltiple actualiza las áreas presentes, sin completar las ausentes. El total del múltiple solo se compara con intentos de igual selección, pesos, blueprint y método de calificación aprobados. El completo actualiza su serie de simulacros completos. No mezclar estas series.
- La evolución incluye fechas reales de intentos enviados, tipo de resultado y escala; no interpolar ni mostrar ceros cuando no hay intentos. En vacío, explicar cómo iniciar y mantener referencias nacional/estimada como no disponibles cuando no haya fuente o muestra válida.

## Flujo de actividad de clase y simulacro

```mermaid
sequenceDiagram
  participant S as Estudiante
  participant W as Web
  participant F as Función segura
  participant DB as Cloud Firestore
  S->>W: Inicia Demuestra lo aprendido / simulacro
  W->>F: Solicita área, formato y filtros
  F->>DB: Valida elegibilidad y selecciona versiones publicadas
  DB-->>F: Ítems sin clave + IDs/versiones
  F->>DB: Crea attempt y snapshot de orden/grupos
  F-->>W: Preguntas, opciones, expires_at
  W-->>S: Pregunta y controles accesibles
  S->>W: Selecciona opción y navega
  W->>F: Guarda respuesta (con debounce y al cambiar página)
  F->>DB: Valida owner, estado y tiempo; upsert de respuesta
  Note over S,W: Ambas experiencias retienen la retroalimentación hasta la entrega completa.
  S->>W: Entrega actividad de clase o simulacro
  W->>F: Submit idempotente de la sesión
  F->>DB: Calcula score con clave protegida; congela intento
  F-->>W: Resultado, explicaciones y conteos compatibles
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

Guardar aciertos/total y desgloses aplicables por área, competencia y evidencia; tiempos solo si se miden de forma transparente. Distinguir puntaje formativo, estimación DESPEGA validada, promedio nacional oficial y eventual puntaje oficial individual (que no se infiere del simulacro). La meta no es predicción. No calcular estimación hasta aprobar metodología versionada; siempre mostrar denominador, fuente y cautela. Series separadas por tipo y comparables solo bajo la misma regla; recomendaciones explicables y muestra suficiente.

## Panel administrativo

- **Banco editorial:** crear, editar, versionar, clasificar, etiquetar, previsualizar móvil/accesible, revisar referencias/licencia, aprobar y publicar.
- **Roles:** editor no se autoaprueba; reviewer aprueba; admin gestiona usuarios/roles y puede despublicar.
- **Reportes:** cola con motivo, usuario opcionalmente anonimizado, `item_version_id`, comentario, estado, responsable y resolución.
- **Datos generales:** métricas agregadas de uso y calidad de contenido, sin mostrar historiales individuales por defecto.
- **Auditoría:** quién cambió contenido, quién publicó, acciones administrativas, hora y resultado; sin guardar más PII de la necesaria.

## Disponibilidad y costo

Desarrollo local y Vercel aprobado para publicación del frontend, todavía no desplegado. SEO e indexación siguen para una etapa posterior. Verificar elegibilidad/costo del plan antes de publicar; Hobby está limitado a uso personal/no comercial. Firestore tiene cuota gratuita pero operaciones excedentes/funciones de backup requieren plan/facturación según el uso; Cloud Functions requiere Blaze. No aceptar cargos ni habilitar billing sin aprobación. Si una operación segura no cabe en las condiciones aprobadas, aplazar la publicación o la función.

## Riesgos y mitigaciones

| Riesgo | Mitigación inicial |
|---|---|
| Se exponen claves de respuestas vía API | Separación de documentos/colecciones privados y endpoints; pruebas de Security Rules y revisión de respuestas de red en implementación. |
| Firestore Rules demasiado abiertas o acceso cruzado | Denegar por defecto; reglas por UID/propiedad/forma de documento y tests negativos entre usuarios. Backend Admin valida autorización explícitamente pues omite Rules. |
| Pérdida de resultados por pausa/ausencia de backup | Exportación manual cifrada fuera del proveedor y restauración probada antes del piloto; no prometer copia automática ni contratar servicio pago bajo la regla actual de $0. Si el respaldo manual no basta, no guardar historial persistente. |
| Registro por username/password implementado de forma insegura o recuperación irrecuperable | No activar cuentas hasta aprobar backend custom auth, hash lento con sal, anti-abuso y ciclo del código de recuperación. Sin email/teléfono, pérdida del código puede dejar la cuenta sin recuperación; definir soporte alternativo sin recoger datos extra o posponer cuentas. |
| Datos de estudiantes menores tratados sin base/consentimiento claro | Mínima recolección, diagnóstico invitado, flujo de autorización/derechos definido con asesoría. |
| Contenido oficial protegido o error factual | Producción original, registro de referencias/licencias, validación docente y control de cambios. |
| Índice estadístico engaña | Mostrar tamaño de muestra, advertencias y no predecir score oficial. |
| Comparación nacional no tiene referencia comparable | Mostrar fuente, año, cohorte, escala y límites; si falta evidencia verificable, indicar “referencia no disponible”. |
| Estimación se interpreta como puntaje oficial | Etiquetas persistentes para práctica, estimación DESPEGA y resultado oficial; no afirmar equivalencia sin validación. |
| Quotas/CDN interrumpen un simulacro | Autosave con señal de persistencia, reintento idempotente, límites supervisados y prueba de recuperación. |

## Modelo de amenazas ligero

| Abuso (probabilidad inicial) | Impacto | Mitigación/detección/recuperación |
|---|---|---|
| Un estudiante cambia el ID de petición para leer otro perfil/progreso (**media**) | Divulgación de datos educativos y pérdida de confianza | Firestore Rules condicionadas por `request.auth.uid`, validación de propiedad en backend Admin, tests con dos identidades y logs sin PII innecesaria. |
| Un usuario obtiene clave de respuesta antes de contestar o altera el resultado (**media**) | Simulacro pierde valor y estadísticas son falsas | Tabla privada para keys, endpoint seguro, cálculo server-side e idempotente; registrar versión de algoritmo e intento. |
| Atacante automatiza signup, diagnóstico o reportes (**media**) | Agotamiento de cuota y servicio indisponible; además, enumeración de usernames o abuso del endpoint de custom auth | Rate limits, tamaño máximo de payload, límites de envío, captcha solo ante abuso; cuotas/alertas y desactivar envío de exceso. |
| Cuenta editorial comprometida publica contenido malo o cambia roles (**baja-media**) | Información errónea, exposición de operaciones administrativas | MFA para cuentas internas si disponible, roles mínimos, separación autor/revisor, auditoría, despublicación y rollback de versiones. |
| Pérdida, filtración o retención indebida de información de menores (**media**) | Daño a privacidad y obligación de respuesta | Recolección mínima, consentimiento definido, cifrado TLS/en reposo según proveedor, retención/eliminación, acceso restringido, plan de incidentes y restauración. |

Estas probabilidades son estimaciones iniciales sin telemetría propia. Revisarlas con datos de uso y al concretar amenazas técnicas; no sustituyen una evaluación legal formal.

## Controles por límite de confianza y evidencia pendiente de implementación

- **Navegador ↔ API:** TLS, validar entradas/tamaños, cabeceras seguras, no incluir secrets, limitar abuso. Evidencia: configuración de deploy, revisión de bundle y pruebas de límites.
- **Cliente ↔ Firestore:** Rules con mínimo privilegio, ownership por UID y validación de forma/campos. Evidencia futura: reglas versionadas y pruebas en Firebase Emulator Suite.
- **Backend ↔ Firebase:** validar ID token, UID, autorización y entrada en cada operación; reducir IAM; el Admin SDK no respeta Firestore Rules. No usar service account key en frontend ni repositorio. Evidencia: pruebas negativas, permisos IAM revisados y secretos en entorno servidor.
- **Contenido ↔ estudiante:** servir solo publicado; ocultar answer key hasta el momento correcto; versionar pregunta y explicación. Evidencia: inspección de payloads y prueba del flujo de calificación.
- **Operación/admin:** MFA cuando esté disponible, cuentas internas separadas, auditoría y rotación/revocación de claves. Evidencia: lista de administradores, registros de auditoría y procedimiento de baja.
- **Datos ↔ proveedores:** documentar categorías, finalidades, subprocesadores, transferencias/retención y consentimiento; revisar legalmente los contratos. Evidencia: inventario de datos, política publicada y registro de autorización.
- **Disponibilidad:** backup independiente y prueba periódica de recuperación, monitorización de error/cuota y plan de incidente. Evidencia: reporte de restauración y checklist de release.

## Riesgo residual antes de lanzamiento

Sin revisión del flujo de menores, método de acceso gratuito, prueba de respaldo/restauración y aceptación explícita de pausa/indisponibilidad, no guardar datos identificables ni historial importante. Las cuotas gratuitas permiten un piloto con límites, no una garantía de servicio público continuo; si la continuidad necesaria no puede resolverse sin pagar, aplazar persistencia pública.

## Decisiones de arquitectura recomendadas

1. SPA React + TypeScript + Vite en Vercel; Auth con Firebase Authentication; perfiles/progreso en Firestore.
2. Mantener una sola frontera de backend confiable; no dividir en microservicios. La plataforma de funciones aún requiere decisión por costo, operación y credenciales.
3. Firebase Auth UID separa identidad de perfil y contenido; aplicar Security Rules al SDK cliente y verificación propia en Admin SDK.
4. Mantener hosting del frontend separado de Auth y Firestore. SEO/sitemap se implementan posteriormente.
5. Ninguna IA requerida para completar una ruta de aprendizaje.

Fuentes técnicas clave: [alternativas y cuotas registradas](alternativas-tecnologicas.md), [Firebase custom tokens](https://firebase.google.com/docs/auth/admin/create-custom-tokens), [Firebase Admin Auth](https://firebase.google.com/docs/auth/admin), [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started), [Firestore pricing](https://firebase.google.com/docs/firestore/pricing), [Ley 1581](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981).
