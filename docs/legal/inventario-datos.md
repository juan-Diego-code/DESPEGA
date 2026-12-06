# Inventario de datos personales previsto

**Estado: BORRADOR INTERNO. No hay recolección real de estos datos en la aplicación actual.**

## Estado actual

El frontend de DESPEGA muestra contenido de demostración. El avance de clases y resultados de actividad pueden mantenerse temporalmente en memoria del navegador; no se asocian a una cuenta ni se guardan en un backend. No hay Google OAuth, Supabase, base de datos ni almacenamiento remoto configurados. Los datos de demostración no son datos reales de estudiantes.

## Datos que se proyecta tratar si se aprueba una versión con cuentas

| Dato/categoría prevista | Estado y origen previsto | Necesidad y finalidad inicial | Almacenamiento y acceso previstos |
|---|---|---|---|
| Correo electrónico | NO RECOPILADO. Podría provenir de Google OAuth, si se implementa. | Identificar la cuenta y permitir el acceso/recuperación de cuenta. Confirmar si Google entrega o exige otros atributos y limitar los scopes. | Proveedor de autenticación y almacenamiento de cuenta aún por decidir. Acceso del titular y personal técnico estrictamente autorizado, por diseñar. |
| Nombre de usuario o alias | NO RECOPILADO. Lo elegiría el estudiante si se aprueba. El nombre de perfil de Google no debe asumirse como obligatorio. | Mostrar una identificación dentro de la plataforma. Evaluar si un alias basta y si el campo puede ser opcional. | Persistencia aún no definida; visible para el titular, salvo que una función futura requiera otra exposición revisada. |
| Avance de clases | NO RECOPILADO como dato asociado a identidad. Se deriva localmente en la sesión de demostración. En el futuro podría originarse en eventos de uso de la cuenta. | Reanudar clases y presentar el avance académico al propio estudiante. | Almacenamiento futuro no definido. Acceso individual; no se propone perfilado público ni acceso docente por defecto. |
| Respuestas y resultados de actividades de clase | NO RECOPILADOS en una base de datos. La actividad piloto calcula retroalimentación en el frontend y conserva estado solo durante la sesión. | Entregar explicaciones al finalizar la actividad y, si se aprueba persistencia, permitir repasar resultados propios. No convertirlos en resultados oficiales Saber 11. | Almacenamiento futuro no definido. La actividad formativa debe mantenerse diferenciada de los simulacros. |
| Resultados e intentos de simulacros | NO RECOPILADOS. Los simulacros todavía no son funcionales. | Calcular y mostrar al estudiante sus resultados e historial de simulacros completados. No hay método aprobado para combinar modalidades ni estimar puntajes. | Almacenamiento futuro no definido; acceso del estudiante y personal autorizado solo para soporte/operación según necesidad por validar. |

Estos datos pueden constituir datos personales cuando se vinculan o puedan vincularse con una persona. La clasificación jurídica concreta, las bases de legitimación y los actores que accederían deben validarse antes de recolectarlos.

## Datos que no se proyecta recopilar inicialmente

Fotografías, documentos de identidad, domicilios, teléfonos y fecha exacta de nacimiento. No se ha demostrado una necesidad para ellos. No se deben añadir al registro ni requerir para verificar representación legal sin análisis jurídico y de necesidad específico.

## Ciclo y accesos pendientes

- **Origen actual:** datos ficticios escritos en el código y estado pedagógico temporal de sesión; no son registros de usuarios.
- **Origen futuro previsto:** correo entregado por el flujo de Google; alias elegido por el estudiante; interacciones y resultados producidos dentro de DESPEGA. Esta descripción es condicional, no una integración existente.
- **Base, región y plazo de conservación:** `[PENDIENTE]`. No hay sistema de almacenamiento elegido/configurado para estos datos.
- **Responsable, encargados, personal con acceso y procedimiento de eliminación:** `[PENDIENTE]`.
- **Transferencias o transmisiones internacionales:** `[PENDIENTE]`; revisar el flujo de Google y cualquier proveedor que se elija antes de habilitarlos.
- **Datos sensibles:** no se planifica solicitarlos. Evitar preguntas o perfiles que puedan revelar categorías sensibles; revisar nuevas funciones antes de incorporarlas.
