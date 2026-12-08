# Continuar DESPEGA

Guía de transferencia para retomar el proyecto desde otra sesión o cuenta de Codex. Estado revisado el **8 de diciembre de 2026**. Este documento resume el estado; las fuentes canónicas enlazadas conservan el detalle.

## Proyecto y decisiones aprobadas

DESPEGA es una plataforma independiente, gratuita en sus herramientas educativas esenciales, para preparar estudiantes colombianos para Saber 11. No es un producto oficial del ICFES ni una copia de otra plataforma.

- Marca: **DESPEGA**. Descriptor: “Plataforma de preparación Saber 11”. Eslogan: “Tu próximo logro comienza aquí”.
- Paleta Órbita: Azul Medianoche `#0B132B`, Azul Cobalto `#1C2541`, Cian Eléctrico `#00F5D4`, Naranja Propulsión `#FF5400`, Blanco Hielo `#F8FAFC`. Mantener temas claro/oscuro, responsive y accesibles.
- Navegación aprobada: **Inicio**, **Clases**, **Simulacros**, **Mi progreso**, **Mi perfil**, en ese orden. No añadir “Práctica libre” ni entradas independientes para Aprende/Demuestra.
- Clases navega área → módulo → tema → una o varias clases. La taxonomía de competencias/evidencias es una clasificación relacionada. Cada clase tiene Aprende y su propia actividad Demuestra lo aprendido; esta se desbloquea al completar la clase. La retroalimentación se entrega al finalizar toda la actividad.
- Simulacros son opcionales e independientes: por área, múltiples (2–5 áreas) y completo. No son actividades de clase.
- Las cinco áreas son Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés. El contenido debe ser original; no reutilizar material protegido sin permiso/licencia.
- Mi progreso reúne meta, puntajes de simulacros, áreas, evolución e historial. No convertir porcentajes de actividades a puntajes Saber 11, mezclar muestras incompatibles ni inventar cifras nacionales. Diferenciar resultado de práctica, estimación DESPEGA y resultado oficial ICFES.

## Tecnologías y comandos

Frontend: React + TypeScript + Vite; navegación propia basada en History API (`src/navigation/routes.ts`), sin React Router. React/React DOM son dependencias de aplicación; Vite y TypeScript construyen el proyecto. Pruebas con `node:test`; no hay servicios externos configurados.

```sh
npm run dev
npm test
npm run typecheck
npm run build
git diff --check
```

No instalar paquetes por defecto. Revisar cuotas oficiales y riesgo de cargos antes de proponer cualquier servicio: el objetivo operativo del MVP es $0, sin facturación automática ni APIs de pago.

## Estructura útil

- `src/App.tsx`: composición de la aplicación y selección de rutas.
- `src/navigation/routes.ts`: rutas y navegación.
- `src/components/`: dashboard, shell, flujo de aprendizaje y pantallas.
- `src/data/`: datos de demostración y estado/lógica local.
- `src/styles.css`: estilos, tokens y temas.
- `tests/`: pruebas de navegación, datos, aprendizaje y progreso.
- `docs/`: arquitectura, UI/UX, roadmap, decisiones y diseño de datos Supabase (`docs/database/`).
- `research/fuentes-icfes.md`: fuentes académicas y criterios editoriales.

La arquitectura y el modelo de datos documentados son propuestas; no representan tablas ni servicios desplegados. El proyecto remoto Supabase tuvo una inspección inicial, parcial y de solo lectura, documentada en [`database/auditoria-supabase.md`](database/auditoria-supabase.md); no se completó un inventario. No hay integración del frontend con Supabase.

## Estado real del frontend

Implementado en el checkout auditado:

- Shell responsive, dashboard con tema claro/oscuro y datos explícitamente ficticios.
- Piloto de Clases: Matemáticas → Interpretación y representación, dos clases de demostración, actividad por clase, desbloqueo y retroalimentación al entregar.
- Mi progreso: conteos derivados de actividad en memoria de sesión y estados vacíos para simulacros.
- Pruebas existentes para dashboard, navegación, flujo de aprendizaje y progreso.

Pendiente o provisional:

- La siguiente fase de backend depende de revisar y aprobar la propuesta de [`database/README.md`](database/README.md); no crear tablas ni conectar el proyecto antes de resolver sus decisiones pendientes.
- El resto del currículo, diagnóstico funcional y simulacros son pendientes/provisionales; Perfil y otras rutas auxiliares no equivalen a funciones completas.
- Mi progreso no tiene intentos de simulacro, promedio estudiantil, estimación válida, comparación nacional ni historial/evolución. No calcula puntaje Saber 11.
- Persistencia actual solo en memoria de sesión para aprendizaje; no prometer guardado permanente.
- No hay autenticación, backend, conexión Supabase, PostgreSQL integrado, almacenamiento remoto, despliegue ni administración.
- En el piloto las claves de respuesta están en el cliente; esto es demostración y no cumple protección de respuestas para un servicio evaluativo real.

## Verificación local reciente y estado Git

El 7 de diciembre de 2026 se reportó que la suite RLS local terminó con código 0 en sus fases de bootstrap, pruebas y cleanup, usando PostgreSQL 17. La limpieza de los recursos temporales se verificó después. La revisión posterior fue estática y no repitió scripts ni pruebas; el resultado local no valida Supabase remoto.

La verificación Git del 8 de diciembre encontró el checkout limpio en `main`, con `HEAD` igual a la referencia local `origin/main`: `63999e118256fe93281aaf8a918cd21614352d1b`. No se ejecutó `fetch`, así que la comparación no confirma si GitHub tiene cambios posteriores. Ese commit contiene la suite RLS local.

No declares completo el MVP por la existencia de pantallas o rutas provisionales.

## Estado de backend y decisiones abiertas

El proyecto Supabase tuvo una inspección inicial, parcial y de solo lectura, documentada en [`database/auditoria-supabase.md`](database/auditoria-supabase.md); falta completar el inventario y no está conectado ni configurado en este repo. Antes de backend, cuentas o historial persistente se deben resolver privacidad y autorización para menores, autenticación/recuperación sin costo, retención y eliminación, cuotas gratuitas, backups/recuperación y disponibilidad aceptable. La propuesta vigente de esquema/RLS vive en [`database/modelo-relacional.md`](database/modelo-relacional.md). Vercel es destino final indicado, pero Hobby es personal/no comercial; resolver compatibilidad de uso y costo antes de publicar.

También siguen pendientes: blueprint vigente y distribución/tiempos del simulacro completo; metodología de estimación y agregación entre modalidades; referencias nacionales comparables (fuente, año, población y escala); reglas de reintentos, completitud y efecto de cambios de contenido en desbloqueos; tratamiento de intentos sin cuenta. Sin aprobación/fuente válida, presentar estados “no disponible” en vez de cifras.

Consulta el registro completo y bloqueos en [`decisiones-pendientes.md`](decisiones-pendientes.md), y los criterios por etapa en [`roadmap-desarrollo.md`](roadmap-desarrollo.md).

## Cómo retomar sin rehacer trabajo

1. Leer primero [`../AGENTS.md`](../AGENTS.md), [`../README.md`](../README.md) y este documento.
2. Revisar `git status --short` y el diff de archivos que se vayan a tocar; conservar cambios existentes y no hacer reset/commit/push sin petición.
3. Leer [`database/README.md`](database/README.md) y luego los documentos específicos que correspondan. El modelo relacional vigente está en `database/modelo-relacional.md`; el modelo anterior es histórico y no se debe usar para preparar SQL.
4. No rehacer dashboard, piloto de Matemáticas ni Mi progreso. No conectar backend ni persistir datos de estudiantes hasta aprobación de diseño, privacidad y operación.
5. Antes de otra etapa, revisar [`decisiones-pendientes.md`](decisiones-pendientes.md) y [`roadmap-desarrollo.md`](roadmap-desarrollo.md); no convertir propuestas documentales en decisiones aprobadas.

Mantén cambios pequeños, lee solo archivos necesarios, reutiliza las fuentes canónicas y evita repetir investigación ya documentada. Las skills y herramientas pertenecen a cada cuenta/sesión: verifica el catálogo disponible y lee el `SKILL.md` pertinente antes de usarlas; no afirmes que están instaladas por aparecer en documentación. Playwright puede ayudar a revisar navegación responsive; Supabase solo será pertinente al autorizar una integración; Strix requiere auditoría autorizada de activos propios. No instales dependencias ni conectes servicios para la tarea de navegación.
