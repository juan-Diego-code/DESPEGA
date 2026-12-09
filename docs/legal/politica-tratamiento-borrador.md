# Política de tratamiento de datos personales de DESPEGA

**Estado: BORRADOR — REVISIÓN JURÍDICA OBLIGATORIA. NO PUBLICAR.**<br>
**Versión:** `[PENDIENTE]` · **Fecha de vigencia:** `[PENDIENTE DE APROBACIÓN]`

> Este documento es una estructura de trabajo. Los campos pendientes impiden publicarlo como política definitiva. La versión final debe reflejar los flujos, proveedores, sistemas, responsable y canales reales de DESPEGA.

## 1. Responsable y contacto

- **Responsable del tratamiento:** `[PENDIENTE DE DEFINICIÓN Y VALIDACIÓN JURÍDICA]`.
- **Nombre o razón social:** `[PENDIENTE]`.
- **Domicilio y dirección:** `[PENDIENTE]`.
- **Correo y teléfono de contacto para datos personales:** `[PENDIENTE]`.
- **Persona o área que atenderá derechos:** `[PENDIENTE DE DESIGNACIÓN]`.

Juan Diego Cortés Albarracin es el creador y desarrollador informado de DESPEGA y tiene la función de desarrollo y mantenimiento técnico. Esta identificación no determina quién es el responsable legal. El desarrollador es menor de edad; la definición del responsable debe revisarse con su representante legal y asesoría jurídica.

## 2. Alcance y marco de referencia

Esta política se proyecta para el tratamiento futuro relacionado con cuentas y funciones educativas de la plataforma DESPEGA en Colombia. La plataforma actualmente es un frontend de demostración: no cuenta con autenticación, backend, Firebase ni una base de datos de estudiantes, y no realiza los tratamientos personales descritos como futuros. Supabase se conserva únicamente como antecedente de auditoría.

El borrador toma como referencia la Ley 1581 de 2012, especialmente sus principios, reglas de autorización, derechos de titulares y protección de niños, niñas y adolescentes; el capítulo 25 del Decreto 1074 de 2015 y las instrucciones/orientaciones vigentes de la Superintendencia de Industria y Comercio (SIC). La aplicabilidad concreta, vigencia consolidada y requisitos adicionales requieren revisión jurídica antes de aprobación. [Ley 1581 de 2012](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981) · [Decreto 1074 de 2015, capítulo 25](https://cancilleria.gov.co/sites/default/files/Normograma/docs/decreto_1074_2015_pr025.htm).

## 3. Categorías de datos previstas

Los campos de cuenta aprobados como requisito de producto son `name`, `username` y `password` (la contraseña nunca se conservará en texto plano); se contempla un código de recuperación generado tras el alta. También se proyectan avance en clases, resultados de actividades formativas e intentos/resultados de simulacros. Su estado, origen, necesidad y almacenamiento están descritos en el [inventario](inventario-datos.md) y las finalidades propuestas en la [matriz](matriz-finalidades.md).

No se pretende recolectar inicialmente fotografías, documentos de identidad, domicilios, teléfonos, fecha exacta de nacimiento ni datos sensibles. Si el alcance cambia, deben revisarse necesidad, finalidad, información, autorización y salvaguardas antes de recolectar nuevos datos.

## 4. Finalidades propuestas

Sujetas a validación y autorización cuando corresponda:

1. Crear y gestionar una cuenta y permitir el acceso/recuperación.
2. Guardar y mostrar al titular su avance personal en las clases.
3. Entregar retroalimentación de actividades al final de cada actividad y permitir repaso personal si se habilita persistencia.
4. Registrar y mostrar resultados e historial de simulacros realizados por el propio estudiante.
5. Atender solicitudes de titulares o sus representantes y cumplir deberes legales aplicables.

No se propone mercadeo, publicidad conductual, venta de datos, clasificación pública de estudiantes ni uso para decisiones ajenas a la prestación educativa.

## 5. Operaciones, autorización e información

Si se implementa recolección, las operaciones previstas podrían comprender recolección, almacenamiento, consulta, actualización, uso, transmisión a encargados y supresión, solo para finalidades informadas. Salvo una excepción legal aplicable, la autorización debe obtenerse antes o a más tardar al recolectar, por un medio que permita consultar y probar la manifestación; el silencio no se toma como autorización. Se conservaría evidencia de la autorización y de la versión informativa aplicable. Los detalles se deben definir antes de lanzar cuentas. (Decreto 1074 de 2015, arts. 2.2.2.25.2.1–2.2.2.25.2.5).

## 6. Derechos de los titulares

Conforme a la normativa aplicable, los titulares pueden solicitar conocer, actualizar y rectificar sus datos; pedir prueba de la autorización cuando corresponda; ser informados sobre el uso; presentar quejas ante la SIC; y solicitar supresión o revocatoria cuando procedan. El acceso será gratuito en los términos legales. Para menores, sus derechos se ejercen por quienes estén facultados para representarlos, sin perjuicio de su derecho a ser escuchados según los criterios legales. El procedimiento propuesto está en [procedimiento de derechos](procedimiento-derechos-borrador.md).

## 7. Consultas y reclamos

El canal, responsable de atención y método de acreditación de identidad están pendientes. No se publican datos de contacto inventados. La política definitiva deberá incluir un canal sencillo y disponible y un procedimiento que cumpla los términos de ley. Los términos de consulta y reclamo se resumen en el documento de procedimiento y deben ser confirmados por asesoría jurídica antes de publicación.

## 8. Conservación y supresión

No se fija un plazo hasta conocer el sistema, las finalidades definitivas y los deberes legales/contractuales aplicables. Se propone conservar los datos solo por el tiempo razonable y necesario para la finalidad definida, documentar los períodos o criterios de conservación y suprimirlos cuando esta se cumpla, salvo obligación legal o contractual que requiera conservarlos. El plazo para cada categoría queda `[PENDIENTE]`.

## 9. Seguridad y confidencialidad

DESPEGA no afirma tener controles de backend actualmente. Antes de habilitar persistencia se deben definir y evidenciar controles proporcionales: mínimo privilegio, autenticación segura, protección en tránsito y almacenamiento, segregación de entornos, copias y recuperación, registro de accesos administrativos, gestión de incidentes y obligaciones de confidencialidad. Estas son tareas de diseño y buenas prácticas; no describen controles ya implementados. La normativa y las instrucciones vigentes de la SIC deben revisarse para fijar las medidas aplicables.

## 10. Encargados, terceros y flujos internacionales

No hay encargados ni integraciones de autenticación o almacenamiento configurados. Firebase Authentication y Cloud Firestore son destinos elegidos, no servicios activos; Google OAuth y otros métodos sociales no están aprobados. Antes de usar Firebase, Vercel o el backend elegido se deben identificar los datos, roles, términos, subencargados, ubicación, mecanismos contractuales, transferencias/transmisiones y mecanismos para ejercer derechos. La selección técnica no constituye aprobación jurídica ni determina por sí sola que exista una transferencia o transmisión.

## 11. Datos de niños, niñas y adolescentes

El público de DESPEGA incluye menores. La normativa establece una regla restrictiva para tratar sus datos, salvo datos públicos y sujeto a requisitos especiales. Toda función que trate datos de menores deberá respetar su interés superior y derechos fundamentales y cumplir el artículo 2.2.2.25.2.9 del Decreto 1074 de 2015 y normas concordantes. Cuando proceda, la autorización corresponde al representante legal, después de escuchar y valorar la opinión del menor según madurez, autonomía y comprensión. El mecanismo de autorización y verificación está pendiente y requiere revisión jurídica. Véase [tratamiento de datos de menores](tratamiento-datos-menores-borrador.md).

## 12. Cambios y vigencia

La versión final deberá definir fecha de entrada en vigor, período de vigencia de las bases de datos si las hubiere, control de versiones, forma de comunicar cambios y casos en que se deba obtener nueva autorización. Estos campos permanecen `[PENDIENTE]`. No se debe usar este borrador para recolectar datos ni presentarlo como política vigente.
