# DESPEGA — preparación para Saber 11

**Tu próximo logro comienza aquí.** DESPEGA es una plataforma independiente para preparar estudiantes colombianos para Saber 11. El objetivo del MVP es mantener gratuitas las herramientas educativas esenciales. Esta guía resume las decisiones del proyecto y el estado comprobado del frontend al **6 de diciembre de 2026**.

## Fuentes de verdad

- [Arquitectura propuesta](docs/arquitectura-propuesta.md): límites, flujos y decisiones técnicas conceptuales; no representa servicios configurados.
- [Diseño UI/UX](docs/diseno-ui-ux.md): identidad, navegación y especificación visual.
- [Modelo de datos](docs/modelo-base-datos.md): modelo conceptual; no es migración ni base creada.
- [Decisiones pendientes](docs/decisiones-pendientes.md): distingue reglas cerradas de aprobaciones por resolver.
- [Roadmap](docs/roadmap-desarrollo.md): etapas del MVP y avance actual.
- [Fuentes ICFES](research/fuentes-icfes.md): competencias, guías, licencias y criterio editorial.
- La investigación funcional/técnica de referencia está en [`research/`](research/) y las fuentes enlazadas en [`references/`](references/).

## Identidad y reglas aprobadas

- Marca: **DESPEGA**; descriptor: **Plataforma de preparación Saber 11**.
- Paleta Órbita: Azul Medianoche `#0B132B`, Azul Cobalto `#1C2541`, Cian Eléctrico `#00F5D4`, Naranja Propulsión `#FF5400`, Blanco Hielo `#F8FAFC`.
- Las herramientas educativas esenciales son gratuitas. No añadir servicios con cobros obligatorios, APIs pagas, créditos pagos ni facturación automática. Revisar cuotas gratuitas en documentación oficial antes de proponer servicios.
- Las áreas y competencias se alinean con fuentes públicas del ICFES, pero preguntas, textos, datos e ilustraciones deben ser originales salvo licencia/autorización expresa.
- **Aprender:** área → competencia → varias clases. Cada clase contiene “Aprende” y su propia actividad “Demuestra lo aprendido”, bloqueada hasta completar la clase. La retroalimentación aparece al entregar toda la actividad.
- **Simulacros:** opcionales e independientes de las clases; modalidades por área, múltiples (2–5 áreas) y completos. No son actividades de clase.
- **Mi progreso:** reúne meta, resultados de simulacros, áreas, evolución e historial. No convertir porcentajes de clase a puntaje Saber 11 ni combinar modalidades sin método aprobado. El promedio nacional requiere fuente, año, población y escala comparables.
- Nunca presentar datos ficticios, temporales, estimaciones DESPEGA o puntajes oficiales como equivalentes. Ver [decisiones pendientes](docs/decisiones-pendientes.md) antes de cerrar reglas aún no aprobadas.

## Tecnologías y límites actuales

Frontend: **React + TypeScript + Vite**. Navegación propia basada en History API en `src/navigation/routes.ts`; no hay React Router. Dependencias de aplicación: React y React DOM. Desarrollo/build: TypeScript y Vite. Las pruebas usan el test runner integrado de Node (`node:test`).

**No hay backend conectado:** Supabase, PostgreSQL, autenticación, almacenamiento, servicios externos y despliegue no están configurados. Supabase + Cloudflare Pages siguen siendo una propuesta condicionada en [`docs/alternativas-tecnologicas.md`](docs/alternativas-tecnologicas.md), no una aprobación de cargos ni servicios activos. No exponer claves privadas en frontend.

## Estado comprobado del frontend

Implementado en el árbol de trabajo actual:

- Shell responsive con dashboard, cambio de tema claro/oscuro y rutas para secciones.
- Dashboard con **datos ficticios** identificados en la fuente `src/data/dashboardDemo.ts`.
- Piloto de Aprender para Matemáticas → Interpretación y representación, con dos clases originales de demostración, evaluaciones propias, desbloqueo y resultados al finalizar. El avance y los resultados viven en memoria; las claves incluidas en código cliente no tienen protección de servidor.
- Mi progreso muestra contadores de aprendizaje de la sesión y estados vacíos para datos de simulacros. No calcula promedio del estudiante ni nacional ni crea historial/evolución ficticios.

Parcial o no implementado:

- Aprender solo contiene una competencia piloto de Matemáticas; otras áreas muestran contenido pendiente.
- Simulacros, diagnóstico, perfil y algunas rutas auxiliares son provisionales. No hay intentos de simulacro que alimenten Mi progreso.
- No hay persistencia, cuentas, meta editable, banco editorial, scoring Saber 11, metodología de estimación, referencias nacionales integradas, administración ni despliegue.
- La decisión aprobada de navegación todavía no coincide por completo con el menú del código: el lateral conserva Diagnóstico y Mi meta como entradas; en móvil aparece Diagnóstico y no Perfil. No declarar la navegación finalizada hasta alinearla.
- Hay cambios frontend sin commit en el checkout auditado. Antes de trabajar, revisar `git status` y `git diff`; conservarlos y no asumir que son descartables.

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
3. Siguiente tarea recomendada: alinear el menú lateral y móvil con la navegación aprobada (Aprender, Mi progreso y Simulacros; Inicio y Perfil auxiliares), sin rehacer las pantallas ya existentes.
4. Después completar el flujo de simulacros y sus pruebas, antes de mostrar estadísticas de simulacros en Mi progreso. Mantener los puntajes y referencias nacionales vacíos hasta validar sus métodos y fuentes.
