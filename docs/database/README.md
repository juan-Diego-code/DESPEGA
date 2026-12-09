# Archivo histórico: propuesta Supabase/PostgreSQL

**Supabase/PostgreSQL dejó de ser la arquitectura seleccionada.** Firebase Authentication y Cloud Firestore son los destinos aprobados, aún no configurados ni integrados. Este directorio se conserva como historial técnico de propuestas y auditorías; no es el modelo vigente de Firebase ni autoriza cambios remotos. El proyecto Supabase se inspeccionó inicialmente en modo de solo lectura; los hallazgos están en [`auditoria-supabase.md`](auditoria-supabase.md). Esa inspección no modificó el proyecto y no fue un inventario completo. En el repositorio no se encontró configuración local, backend ni credenciales; no agregar secretos a la documentación.

## Contexto comprobado

El producto actual es React + TypeScript + Vite con rutas propias. Hay landing, acceso demostrativo sin autenticación real, dashboard demostrativo, página legal en borrador, créditos, catálogo de cinco áreas/18 módulos/135 temas, dos clases piloto originales de Matemáticas con evaluación propia y una vista Mi progreso que solo muestra contadores de sesión y estados vacíos para simulacros. El progreso del piloto está en memoria; la respuesta correcta también existe en el cliente y por tanto no está protegida por servidor. No hay resultados reales, intentos funcionales de simulacro ni persistencia.

La fuente académica del catálogo es [`../temario-icfes.md`](../temario-icfes.md). La jerarquía de navegación del catálogo Área → Módulo → Tema → Clase no reemplaza la taxonomía de competencias/evidencias del ICFES: ambas deben modelarse y relacionarse explícitamente. Hay una diferencia nominal que requiere decisión: el temario usa «Ciencias Sociales» y la interfaz/área Saber 11 «Sociales y Ciudadanas».

## Diseño propuesto

- Este material describe el diseño histórico PostgreSQL/Supabase (Auth, RLS y privilegios); no debe utilizarse para implementar el almacenamiento elegido de Firebase/Firestore.
- Separar currículo, contenido publicado y contenido editorial; versiones inmutables para clases, actividades, ítems, simulacros y referencias estadísticas.
- Mantener actividades de clase y simulacros como dominios e intentos distintos. No reutilizar el `attempts` genérico del modelo conceptual anterior sin resolver esa contradicción.
- Guardar claves en esquema privado/no expuesto y calcular/revelar resultados mediante operación confiable del servidor después del envío completo.
- Guardar datos de usuario solo al aprobar autenticación, privacidad de menores, finalidades, retención y recuperación. El diagnóstico sin cuenta permanece local durante la sesión por defecto.
- No almacenar porcentajes derivados como puntaje Saber 11. Estimaciones DESPEGA versionadas y resultados oficiales son conceptos separados.

## Documentos

- [Modelo relacional histórico reemplazado; conservar como referencia de decisiones pasadas](modelo-relacional.md)
- [Diagrama ER](diagrama-er.md)
- [Propuesta RLS](politicas-rls.md)
- [Diccionario de datos](diccionario-datos.md)
- [Plan de implementación](plan-implementacion.md)
- [Decisiones pendientes](decisiones-pendientes.md)
- [Auditoría de Supabase (solo lectura)](auditoria-supabase.md)
- [Auditoría y refinamientos](auditoria-diseno.md)

`docs/modelo-base-datos.md` se conserva como historial reemplazado; no se debe usar para implementar sin reconciliación aprobada. El desarrollo del producto continúa localmente; Vercel es el destino previsto para despliegue final, sujeto a resolver compatibilidad de uso y presupuesto.

## Fuentes oficiales técnicas

La propuesta histórica se apoyó en documentación oficial consultada el 6 de diciembre de 2026: [RLS en Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security), [gestión de datos de usuarios](https://supabase.com/docs/guides/auth/managing-user-data), [tablas y seguridad](https://supabase.com/docs/guides/database/tables), [PostgreSQL Row Security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) y [restricciones PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html). Antes de implementación se debe revalidar documentación, cuotas y configuración real del proyecto.

Notas históricas para una eventual revisión de la propuesta PostgreSQL: RLS no reemplaza `GRANT/REVOKE`; políticas de `UPDATE` necesitan proteger fila existente y nueva; las vistas tienen semántica de seguridad propia; las claves administrativas nunca van al navegador. La exposición automática de tablas nuevas depende de la configuración/API del proyecto: revisar Data API y privilegios efectivos, no asumir defaults.
