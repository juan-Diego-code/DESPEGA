# DESPEGA — preparación para Saber 11

**Tu próximo logro comienza aquí.** DESPEGA es una plataforma independiente para preparar estudiantes colombianos para Saber 11. El objetivo del MVP es mantener gratuitas las herramientas educativas esenciales. Esta guía resume las decisiones del proyecto y el estado comprobado del frontend al **8 de diciembre de 2026**.

## Fuentes de verdad

- [Arquitectura propuesta](docs/arquitectura-propuesta.md): límites, flujos y decisiones técnicas conceptuales; no representa servicios configurados.
- [Diseño UI/UX](docs/diseno-ui-ux.md): identidad, navegación y especificación visual.
- [Modelo relacional histórico de Supabase/PostgreSQL](docs/database/modelo-relacional.md): se conserva como antecedente; no es la arquitectura vigente ni una guía de implementación. El modelo de Firestore está pendiente.
- [Archivo histórico de diseño de datos y auditorías Supabase](docs/database/README.md): propuestas PostgreSQL/RLS reemplazadas; no es el modelo Firebase vigente.
- [`docs/modelo-base-datos.md`](docs/modelo-base-datos.md): modelo histórico reemplazado, se conserva por trazabilidad.
- [Decisiones pendientes](docs/decisiones-pendientes.md): distingue reglas cerradas de aprobaciones por resolver.
- [Roadmap](docs/roadmap-desarrollo.md): etapas del MVP y avance actual.
- [Fuentes ICFES](research/fuentes-icfes.md): competencias, guías, licencias y criterio editorial.
- La investigación funcional/técnica de referencia está en [`research/`](research/) y las fuentes enlazadas en [`references/`](references/).

## Identidad y reglas aprobadas

- Marca: **DESPEGA**; descriptor: **Plataforma de preparación Saber 11**.
- Paleta Órbita: Azul Medianoche `#0B132B`, Azul Cobalto `#1C2541`, Cian Eléctrico `#00F5D4`, Naranja Propulsión `#FF5400`, Blanco Hielo `#F8FAFC`.
- Las herramientas educativas esenciales son gratuitas. No añadir servicios con cobros obligatorios, APIs pagas, créditos pagos ni facturación automática. Revisar cuotas gratuitas en documentación oficial antes de proponer servicios.
- Las áreas y competencias se alinean con fuentes públicas del ICFES, pero preguntas, textos, datos e ilustraciones deben ser originales salvo licencia/autorización expresa.
- **Clases:** catálogo Área → Módulo → Tema → Clase(s). Cada clase tiene “Aprende” y su propia actividad “Demuestra lo aprendido”, bloqueada hasta completarla; la retroalimentación aparece al finalizar.
- **Simulacros:** opcionales e independientes de las clases; modalidades por área, múltiples (2–5 áreas) y completos. No son actividades de clase.
- **Mi progreso:** reúne meta, resultados de simulacros, áreas, evolución e historial. No convertir porcentajes de clase a puntaje Saber 11 ni combinar modalidades sin método aprobado. El promedio nacional requiere fuente, año, población y escala comparables.
- Nunca presentar datos ficticios, temporales, estimaciones DESPEGA o puntajes oficiales como equivalentes. Ver [decisiones pendientes](docs/decisiones-pendientes.md) antes de cerrar reglas aún no aprobadas.

## Tecnologías y límites actuales

Frontend: **React + TypeScript + Vite**. Navegación propia basada en History API en `src/navigation/routes.ts`; no hay React Router. Dependencias de aplicación: React y React DOM. Desarrollo/build: TypeScript y Vite. Las pruebas usan el test runner integrado de Node (`node:test`).

**No hay servicios conectados ni desplegados.** La publicación pública del frontend en Vercel está aprobada, pero no se ha hecho; SEO, sitemap e indexación se prepararán después. Firebase Authentication es el proveedor de identidad elegido y Cloud Firestore almacenará perfiles y progreso entre dispositivos; ambos siguen pendientes de diseño detallado, configuración e integración. Vercel no es Auth ni base de datos. El acceso público y el estudio invitado sin cuenta se conservan. Supabase tuvo una inspección remota parcial y de solo lectura, documentada en [`docs/database/auditoria-supabase.md`](docs/database/auditoria-supabase.md); se conserva como historial, no es el proveedor seleccionado y no debe modificarse.

El registro aprobado pide solo `name`, `username` y `password`; el acceso usa nombre de usuario y contraseña. No solicitar correo, teléfono, fecha de nacimiento ni acceso social. Firebase Auth no implementa username/password directamente, por lo que el backend confiable para custom auth, credenciales y recuperación sigue pendiente de decisión. El código de recuperación posterior al registro está aprobado como requisito, no como flujo implementado. No habilitar registros ni persistencia real hasta resolver seguridad, privacidad y protección de menores, autorización jurídica, retención, eliminación, costos y operación. Ver [arquitectura](docs/arquitectura-propuesta.md), [decisiones pendientes](docs/decisiones-pendientes.md) y [alternativas tecnológicas](docs/alternativas-tecnologicas.md). No exponer credenciales administrativas de Firebase en el frontend.

## Estado comprobado del frontend

Implementado en el árbol de trabajo actual:

- Shell responsive con dashboard, cambio de tema claro/oscuro y rutas para secciones.
- Dashboard con **datos ficticios** identificados en la fuente `src/data/dashboardDemo.ts`.
- Piloto de Clases para Matemáticas → Interpretación y representación, con dos clases originales, evaluaciones propias, desbloqueo y resultados al finalizar. El avance y resultados viven en memoria; las claves del piloto en el cliente no están protegidas por servidor.
- Mi progreso muestra contadores de aprendizaje de la sesión y estados vacíos para datos de simulacros. No calcula promedio del estudiante ni nacional ni crea historial/evolución ficticios.

Parcial o no implementado:

- Solo hay contenido de clase para el piloto de Matemáticas; los demás temas del catálogo están pendientes.
- Simulacros, diagnóstico, perfil y algunas rutas auxiliares son provisionales. No hay intentos de simulacro que alimenten Mi progreso.
- No hay persistencia, cuentas, meta editable, banco editorial, scoring Saber 11, metodología de estimación, referencias nacionales integradas, administración ni despliegue.
- La navegación visible sigue el orden Inicio, Clases, Simulacros, Mi progreso y Mi perfil; Clases contiene el piloto. Verificar el código si se cambia esta decisión.
- En la verificación del 8 de diciembre de 2026 el checkout estaba limpio en `main`; `HEAD` coincidía con la referencia local `origin/main` en `63999e118256fe93281aaf8a918cd21614352d1b`. No se ejecutó `fetch`, por lo que esto no confirma si GitHub recibió cambios posteriores. El commit `63999e118256fe93281aaf8a918cd21614352d1b` contiene la suite RLS local.

## Estado reportado de la suite RLS local

El 7 de diciembre de 2026 se reportó que bootstrap, pruebas y cleanup finalizaron con código 0 en PostgreSQL 17 local. La limpieza de recursos temporales se verificó después. La revisión posterior fue estática y no repitió scripts ni pruebas. Esta ejecución local no valida Supabase remoto. La inspección del proyecto remoto de Supabase sigue siendo parcial y de solo lectura; no hay integración del frontend con Supabase.

El detalle de tareas pendientes y criterios de salida está en [`docs/roadmap-desarrollo.md`](docs/roadmap-desarrollo.md). La propuesta de arquitectura y el esquema relacional siguen siendo documentos conceptuales, no funcionalidades ya construidas.

## Trabajar y verificar

```sh
npm install          # solo al preparar un checkout sin dependencias instaladas
npm run dev
npm test
npm run typecheck
npm run build
git diff --check
```

No instalar paquetes si las dependencias existentes bastan. No crear/configurar backend ni desplegar sin autorización explícita y sin resolver los bloqueos de costo, privacidad y operación.

## Skills y configuración de Codex

Las skills, herramientas MCP y configuración global pertenecen al entorno/cuenta de Codex, no a este repositorio. En cada sesión verifica el catálogo disponible y lee el `SKILL.md` pertinente antes de usar una skill; no la des por instalada porque esté mencionada aquí o en conversaciones previas. La configuración global `~/.codex/AGENTS.md` es general y puede no existir en otra cuenta. Las instrucciones de este repositorio están en [`AGENTS.md`](AGENTS.md).

La inspección inicial consultó navegador y documentos oficiales; no se exploró ningún panel privado ni se instalaron dependencias. SkillUI y Vercel Agent Skills no aparecen en el catálogo disponible en esta auditoría. Strix no se ha ejecutado: no se solicitó auditoría activa y el frontend sigue en fase inicial/local; usar pruebas de seguridad solo sobre activos propios autorizados.

## Cómo retomar el proyecto

1. Leer `AGENTS.md`, este README y el estado de Git; conservar los cambios locales.
2. Consultar en el roadmap la etapa actual y en decisiones pendientes los bloqueos que afecten la tarea.
3. Leer [`docs/database/README.md`](docs/database/README.md) como índice de artefactos históricos Supabase/PostgreSQL; no usar su esquema RLS como modelo Firestore ni modificar el proyecto remoto.
4. Antes de implementar Auth o persistencia, resolver backend para custom auth, reglas Firestore, código de recuperación, costos, privacidad de menores, autorización jurídica, retención/eliminación, backups, scoring y fuentes nacionales.
