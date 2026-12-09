# Inventario de datos personales previsto

**Estado: BORRADOR INTERNO. No hay recolección real de estos datos en la aplicación actual.**

## Estado actual

El frontend de DESPEGA muestra contenido de demostración. El avance de clases y resultados de actividad pueden mantenerse temporalmente en memoria del navegador; no se asocian a una cuenta ni se guardan en un backend. No hay Firebase Authentication, Cloud Firestore, backend ni almacenamiento remoto configurados. Supabase se conserva como historial y Google OAuth no forma parte del acceso aprobado. Los datos de demostración no son datos reales de estudiantes.

## Datos que se proyecta tratar si se aprueba una versión con cuentas

| Dato/categoría prevista | Estado y origen previsto | Necesidad y finalidad inicial | Almacenamiento y acceso previstos |
|---|---|---|---|
| `name` | Campo aprobado como requisito de producto; todavía no recopilado. | Personalizar la plataforma; finalidad y base jurídica por revisar. | Futuro perfil en Firestore; región, acceso y reglas pendientes. |
| `username` | Campo aprobado como requisito de producto; todavía no recopilado. | Identificador único de cuenta e inicio de sesión; reglas de normalización y exposición pendientes. | Índice privado administrado por backend confiable; evitar listado/enumeración. Firestore Rules y acceso pendientes. |
| `password` | Campo aprobado como requisito de producto; todavía no recopilado. | Autenticar mediante custom auth, pendiente de backend. | Nunca conservar texto plano: hash adaptativo en servidor/almacenamiento privado; algoritmo y operación pendientes. No incluirlo en perfil ni logs. |
| Código de recuperación | Requisito aprobado para generarse después del registro; no se solicita en formulario y aún no existe. | Recuperar acceso sin datos adicionales. | Propuesta: secreto aleatorio mostrado una vez y verificador protegido; entropía, vencimiento, rotación, límites y pérdida pendientes. |
| Avance de clases | NO RECOPILADO como dato asociado a identidad. Se deriva localmente en la sesión de demostración. En el futuro podría originarse en eventos de uso de la cuenta. | Reanudar clases y presentar el avance académico al propio estudiante. | Almacenamiento futuro no definido. Acceso individual; no se propone perfilado público ni acceso docente por defecto. |
| Respuestas y resultados de actividades de clase | NO RECOPILADOS en una base de datos. La actividad piloto calcula retroalimentación en el frontend y conserva estado solo durante la sesión. | Entregar explicaciones al finalizar la actividad y, si se aprueba persistencia, permitir repasar resultados propios. No convertirlos en resultados oficiales Saber 11. | Almacenamiento futuro no definido. La actividad formativa debe mantenerse diferenciada de los simulacros. |
| Resultados e intentos de simulacros | NO RECOPILADOS. Los simulacros todavía no son funcionales. | Calcular y mostrar al estudiante sus resultados e historial de simulacros completados. No hay método aprobado para combinar modalidades ni estimar puntajes. | Almacenamiento futuro no definido; acceso del estudiante y personal autorizado solo para soporte/operación según necesidad por validar. |

Estos datos pueden constituir datos personales cuando se vinculan o puedan vincularse con una persona. La clasificación jurídica concreta, las bases de legitimación y los actores que accederían deben validarse antes de recolectarlos.

## Datos que no se proyecta recopilar inicialmente

Fotografías, documentos de identidad, domicilios, teléfonos y fecha exacta de nacimiento. No se ha demostrado una necesidad para ellos. No se deben añadir al registro ni requerir para verificar representación legal sin análisis jurídico y de necesidad específico.

## Ciclo y accesos pendientes

- **Origen actual:** datos ficticios escritos en el código y estado pedagógico temporal de sesión; no son registros de usuarios.
- **Origen futuro previsto:** `name`, `username` y `password` recibidos al registrarse; hash y UID gestionados por backend; código generado después del alta; actividad educativa si se aprueba persistencia. Firebase Auth + Firestore son destinos aprobados, aún no configurados.
- **Base, región y plazo de conservación:** `[PENDIENTE]`. No hay sistema de almacenamiento elegido/configurado para estos datos.
- **Responsable, encargados, personal con acceso y procedimiento de eliminación:** `[PENDIENTE]`.
- **Transferencias o transmisiones internacionales:** `[PENDIENTE]`; revisar ubicación, roles, subencargados y términos de Firebase/Google, Vercel y backend antes de usar datos reales.
- **Datos sensibles:** no se planifica solicitarlos. Evitar preguntas o perfiles que puedan revelar categorías sensibles; revisar nuevas funciones antes de incorporarlas.
