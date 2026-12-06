# Continuar DESPEGA

Guía de transferencia para retomar el proyecto desde otra sesión o cuenta de Codex. Estado revisado el **6 de diciembre de 2026**. Este documento resume el estado; las fuentes canónicas enlazadas conservan el detalle.

## Proyecto y decisiones aprobadas

DESPEGA es una plataforma independiente, gratuita en sus herramientas educativas esenciales, para preparar estudiantes colombianos para Saber 11. No es un producto oficial del ICFES ni una copia de otra plataforma.

- Marca: **DESPEGA**. Descriptor: “Plataforma de preparación Saber 11”. Eslogan: “Tu próximo logro comienza aquí”.
- Paleta Órbita: Azul Medianoche `#0B132B`, Azul Cobalto `#1C2541`, Cian Eléctrico `#00F5D4`, Naranja Propulsión `#FF5400`, Blanco Hielo `#F8FAFC`. Mantener temas claro/oscuro, responsive y accesibles.
- Navegación aprobada: **Aprender**, **Mi progreso** y **Simulacros**. Inicio y Perfil son accesos auxiliares. No añadir “Práctica libre” ni entradas independientes para Aprende/Demuestra.
- Aprender se organiza área → competencia → múltiples clases. Cada clase tiene Aprende y su propia actividad Demuestra lo aprendido; esta se desbloquea al completar la clase. La retroalimentación se entrega al finalizar toda la actividad.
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
- `docs/`: arquitectura, modelo conceptual, UI/UX, roadmap y decisiones.
- `research/fuentes-icfes.md`: fuentes académicas y criterios editoriales.

La arquitectura y el modelo de datos documentados son propuestas; no representan tablas ni servicios desplegados.

## Estado real del frontend

Implementado en el checkout auditado:

- Shell responsive, dashboard con tema claro/oscuro y datos explícitamente ficticios.
- Piloto Aprender: Matemáticas → Interpretación y representación, dos clases de demostración, actividad por clase, desbloqueo y retroalimentación al entregar.
- Mi progreso: conteos derivados de actividad en memoria de sesión y estados vacíos para simulacros.
- Pruebas existentes para dashboard, navegación, flujo de aprendizaje y progreso.

Pendiente o provisional:

- El menú de escritorio aún incluye Diagnóstico y Mi meta; la navegación móvil incluye Diagnóstico y no Perfil. Alinear ambos con la estructura aprobada es la **siguiente tarea recomendada**.
- El resto del currículo, diagnóstico funcional y simulacros son pendientes/provisionales; Perfil y otras rutas auxiliares no equivalen a funciones completas.
- Mi progreso no tiene intentos de simulacro, promedio estudiantil, estimación válida, comparación nacional ni historial/evolución. No calcula puntaje Saber 11.
- Persistencia actual solo en memoria de sesión para aprendizaje; no prometer guardado permanente.
- No hay autenticación, backend, Supabase, PostgreSQL, almacenamiento remoto, despliegue ni administración.
- En el piloto las claves de respuesta están en el cliente; esto es demostración y no cumple protección de respuestas para un servicio evaluativo real.

No declares completo el MVP por la existencia de pantallas o rutas provisionales.

## Estado de backend y decisiones abiertas

Supabase y Cloudflare Pages son opciones documentadas, no servicios aprobados/configurados. Antes de backend, cuentas o historial persistente se deben resolver privacidad y autorización para menores, autenticación/recuperación sin costo, retención y eliminación, cuotas gratuitas, backups/recuperación y disponibilidad aceptable.

También siguen pendientes: blueprint vigente y distribución/tiempos del simulacro completo; metodología de estimación y agregación entre modalidades; referencias nacionales comparables (fuente, año, población y escala); reglas de reintentos, completitud y efecto de cambios de contenido en desbloqueos; tratamiento de intentos sin cuenta. Sin aprobación/fuente válida, presentar estados “no disponible” en vez de cifras.

Consulta el registro completo y bloqueos en [`decisiones-pendientes.md`](decisiones-pendientes.md), y los criterios por etapa en [`roadmap-desarrollo.md`](roadmap-desarrollo.md).

## Cómo retomar sin rehacer trabajo

1. Leer primero [`../AGENTS.md`](../AGENTS.md), [`../README.md`](../README.md) y este documento.
2. Revisar `git status --short` y el diff de los archivos que se vayan a tocar. El checkout auditado ya contiene cambios funcionales locales en `src/` y `tests/`; conservarlos, no asumir que son descartables y no hacer reset/commit/push.
3. Para la tarea recomendada, consultar solo los apartados de navegación en [`diseno-ui-ux.md`](diseno-ui-ux.md), las reglas aprobadas de navegación en [`arquitectura-propuesta.md`](arquitectura-propuesta.md) y las rutas/componentes relevantes. Alinear etiquetas, destinos y sección activa en escritorio y móvil, preservando Inicio y Perfil como accesos auxiliares.
4. No rehacer el dashboard, el piloto de Aprender ni Mi progreso. Ejecutar las verificaciones afectadas y reportar resultados observados.
5. Antes de otra etapa, revisar [`decisiones-pendientes.md`](decisiones-pendientes.md) y [`roadmap-desarrollo.md`](roadmap-desarrollo.md); no convertir propuestas documentales en decisiones aprobadas.

Mantén cambios pequeños, lee solo archivos necesarios, reutiliza las fuentes canónicas y evita repetir investigación ya documentada. Las skills y herramientas pertenecen a cada cuenta/sesión: verifica el catálogo disponible y lee el `SKILL.md` pertinente antes de usarlas; no afirmes que están instaladas por aparecer en documentación. Playwright puede ayudar a revisar navegación responsive; Supabase solo será pertinente al autorizar una integración; Strix requiere auditoría autorizada de activos propios. No instales dependencias ni conectes servicios para la tarea de navegación.
