# Reglas del repositorio DESPEGA

## Propósito y fuentes

DESPEGA es una plataforma independiente y gratuita en sus herramientas educativas esenciales para preparar estudiantes colombianos para el examen Saber 11. No es una copia de Skora ni un producto oficial del ICFES. Las decisiones aprobadas y el estado de implementación están resumidos en `README.md`; consúltalo junto con los documentos canónicos antes de una tarea.

- `docs/arquitectura-propuesta.md`: arquitectura y reglas funcionales. Es propuesta, no servicios desplegados.
- `docs/diseno-ui-ux.md`: identidad visual y comportamiento de pantallas.
- `docs/modelo-base-datos.md`: modelo conceptual, no SQL ni base existente.
- `docs/database/`: conserva propuestas y auditorías históricas de Supabase/PostgreSQL; no son la arquitectura de datos seleccionada ni autorizan cambios remotos. Firebase Authentication + Cloud Firestore son el destino aprobado, aún sin configuración, integración ni modelo Firestore detallado.
- `docs/database/modelo-relacional.md` es una propuesta histórica de Supabase/PostgreSQL, reemplazada para decisiones futuras por Firebase/Firestore; conservarla junto con su contexto de RLS, sin usarla como esquema actual. `docs/modelo-base-datos.md` también es histórico reemplazado.
- `docs/decisiones-pendientes.md`: propuestas, decisiones cerradas y bloqueos.
- `docs/roadmap-desarrollo.md`: avance y siguiente etapa.
- `research/fuentes-icfes.md`: alineación académica, licencias y política editorial.

No dupliques documentación si basta enlazar la fuente de verdad. Cuando el código y un documento difieran, verifica el estado real, conserva los cambios existentes e informa la discrepancia; actualiza la documentación afectada sin convertir una propuesta en decisión aprobada.

## Decisiones que no se deben cambiar arbitrariamente

- Marca **DESPEGA**, descriptor “Plataforma de preparación Saber 11”, eslogan “Tu próximo logro comienza aquí” y paleta Órbita: `#0B132B`, `#1C2541`, `#00F5D4`, `#FF5400`, `#F8FAFC`.
- La navegación visible actualmente es Inicio, Clases, Simulacros, Mi progreso y Mi perfil. Clases agrupa el aprendizaje; Aprende y Demuestra lo aprendido son experiencias asociadas a cada clase. No añadir “Práctica libre”.
- El catálogo se organiza área → módulo → tema → clases; cada clase tiene su evaluación propia, desbloqueada al completar esa clase. Competencias/evidencias son una taxonomía relacionada. Actividad y simulacro son tipos distintos; revelar retroalimentación solo al final del intento.
- Simulacros son opcionales y tienen modalidades por área, múltiples (2–5 áreas) y completo. No inventar cantidades oficiales, conversiones o comparaciones.
- No convertir porcentajes de actividad a puntajes Saber 11. Separar resultado formativo, estimación DESPEGA y resultado oficial ICFES. Un promedio nacional exige fuente, año, población, escala y comparabilidad verificables.
- Crear contenido educativo original; no copiar preguntas, textos ni gráficos protegidos del ICFES o de otras plataformas.
- Áreas: Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés. Usar `research/fuentes-icfes.md` como referencia de competencias y estructura; actualizarla solo verificando fuentes oficiales y licencias.
- Mi progreso puede mostrar conteos de clases/actividades disponibles durante la sesión. Mientras no haya simulacros y método aprobado, no mostrar promedio del estudiante, puntajes de área, evolución, historial ni comparación nacional inventados; la escala 0–500 no convierte porcentajes.
- Presupuesto: no introducir dependencia de cargos, créditos pagados, upgrade automático ni billing. Revalidar cuotas gratuitas en fuente oficial antes de recomendar un servicio.
- Publicación: Vercel está aprobado como destino del frontend público; no está desplegado. SEO, sitemap e indexación se preparan después. Vercel no es Auth ni base de datos. Confirmar elegibilidad/costo del plan antes de publicar; no activar facturación sin autorización.
- Identidad y datos futuros: Firebase Authentication es el proveedor elegido y Cloud Firestore almacenará perfiles/progreso para acceso multidispositivo; ambos siguen sin configurar ni integrar. La aplicación pública y el estudio invitado sin cuenta se conservan. El registro aprobado pide únicamente `name`, `username` y `password`; acceso por `username` + `password`; no solicitar correo, teléfono, fecha de nacimiento ni login social. Firebase Auth no acepta username/password directamente: no implementar hasta aprobar un backend confiable para custom auth, unicidad, hash de contraseña y recuperación. El código de recuperación se contempla después del registro, pero su flujo seguro está por diseñar.
- No habilitar registros ni persistencia de datos reales hasta resolver revisión jurídica, protección de menores, responsable/finalidades, derechos, retención/eliminación y operación. No guardar contraseñas en texto plano ni exponer credenciales administrativas de Firebase en el frontend. Firebase Admin SDK omite Firestore Security Rules; todo endpoint privilegiado debe verificar identidad, propiedad y permisos explícitamente.
- Proteger datos de estudiantes, minimizar PII y tener presente que parte del público puede ser menor. No activar persistencia/cuentas sin resolver privacidad, autorización, acceso y recuperación.

## Código, herramientas y organización

Frontend actual: React + TypeScript + Vite. No hay router externo: `src/navigation/routes.ts` usa rutas propias. Código en `src/components/`, datos de demostración y reglas locales en `src/data/`; pruebas en `tests/`. Usa los componentes, tokens y temas claro/oscuro existentes; no rehagas el dashboard ni el flujo de Aprender sin necesidad directa.

El propietario informa que existe un proyecto remoto Supabase. Una inspección parcial y de solo lectura confirmó el proyecto y documentó `public.rls_auto_enable()` y el event trigger `ensure_rls`; el inventario no es completo y el estado histórico está en `docs/database/auditoria-supabase.md`. Supabase deja de ser el proveedor seleccionado; conservar el proyecto sin cambios. No hay integración frontend, backend, Auth, Firestore ni persistencia remota activos. Los documentos de `docs/database/` son artefactos históricos de Supabase/PostgreSQL y no autorizan SQL remoto. No exponer secretos ni credenciales administrativas en el frontend. Los datos locales/de demostración no son persistentes ni resultados reales.

Antes de cambiar: revisar `git status` y el diff relevante; no descartar ni sobrescribir trabajo sin autorización. Mantener TypeScript estricto, accesibilidad, responsive, ambos temas y estados vacíos/error. Evitar dependencias nuevas y lecturas de archivos no relacionados. Para ahorrar tokens, reutilizar hallazgos documentados, leer solo secciones pertinentes y no repetir investigación vigente sin motivo. Añadir o ejecutar verificaciones adecuadas al alcance solicitado usando los scripts existentes y reportar resultados reales; no afirmar que una prueba se ejecutó sin hacerlo.

Comandos actuales (`package.json`):

- `npm run dev`
- `npm test` — Node `node:test` sobre `tests/*.test.mjs`
- `npm run typecheck`
- `npm run build`
- `git diff --check`

Las skills y herramientas Codex dependen de la sesión/cuenta. Comprueba el catálogo disponible y lee las instrucciones de una skill antes de usarla; no asumas su instalación por menciones en documentos. No instales skills ni dependencias sin necesidad y autorización cuando corresponda. No hagas commits, push ni publicación sin petición expresa.

No ejecutes pruebas activas de seguridad sobre Skora ni otros sistemas de terceros. Una auditoría con Strix u otra herramienta activa requiere petición/autorización y debe limitarse a activos DESPEGA propios y controlados.

## Estado del frontend y pruebas locales al 8 de diciembre de 2026

Hay un shell responsive, temas, dashboard con datos ficticios explícitamente marcados, catálogo de 5 áreas/18 módulos/135 temas, piloto de Matemáticas con dos clases y evaluaciones propias, y Mi progreso con contadores de sesión y vacíos de simulacros. También hay landing, acceso demostrativo, legal y créditos. Revisar estado de Git antes de cada tarea y conservar cambios ajenos.

El 7 de diciembre se reportó la ejecución de la suite RLS local en PostgreSQL 17: bootstrap, pruebas y cleanup finalizaron con código 0, y luego se verificó la limpieza de recursos temporales. La revisión posterior fue estática y no repitió scripts ni pruebas. Esta ejecución local no valida Supabase remoto.

El resto del currículo, diagnóstico funcional, simulacros reales, autenticación, backend, persistencia, administración y despliegue siguen pendientes. No describas el MVP completo como terminado. El siguiente diseño debe tratar Firebase/Firestore y el backend de autenticación personalizada; no aplicar el esquema histórico de `docs/database/`.
