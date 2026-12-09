# Consideraciones para datos personales de niños, niñas y adolescentes

**Estado: BORRADOR — REVISIÓN JURÍDICA Y DEL REPRESENTANTE LEGAL OBLIGATORIA.**

DESPEGA prevé como público a estudiantes de distintas edades, incluidos menores de edad. Hoy la aplicación no registra cuentas ni conserva datos personales de estudiantes en un backend. Este documento establece criterios para decisiones futuras, no habilita el tratamiento.

## Reglas que deben guiar el diseño

La Ley 1581 de 2012 y el artículo 2.2.2.25.2.9 del Decreto 1074 de 2015 establecen una regla restrictiva para el tratamiento de datos de niños, niñas y adolescentes, con excepción para datos públicos y sujeto a requisitos especiales. El tratamiento debe respetar el interés superior y los derechos fundamentales del menor; cuando proceda, la autorización corresponde a su representante legal y debe precederla el ejercicio del derecho del menor a ser escuchado, valorando su opinión conforme a madurez, autonomía y capacidad para comprender. Las personas responsables y encargadas deben velar por el uso adecuado. La aplicación de estas reglas a cada función de DESPEGA requiere revisión jurídica. Véase la [Ley 1581](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981), el [Decreto 1074](https://cancilleria.gov.co/sites/default/files/Normograma/docs/decreto_1074_2015_pr025.htm) y la [orientación de la SIC para NNA](https://sedeelectronica.sic.gov.co/transparencia/informacion-especifica/informacion-para-ninos-ninas-y-adolescentes).

## Salvaguardas de producto propuestas

- Explicar el tratamiento en lenguaje claro tanto al menor como a su representante, con información adecuada a edad y comprensión.
- Recoger solo datos estrictamente necesarios para la finalidad educativa, sin pedir documento, fotografía, domicilio, teléfono o fecha exacta de nacimiento como rutina.
- Separar progreso privado del estudiante de cualquier exposición a terceros; no crear clasificación pública o perfilado comercial.
- Diseñar acceso, supresión, recuperación de cuenta y ejercicio de derechos considerando la representación legal y la opinión del menor.
- Evaluar riesgos y proveedores antes de habilitar analítica, publicidad, autenticación o persistencia.

Las viñetas anteriores son buenas prácticas de diseño, no sustituyen requisitos legales ni una revisión jurídica de las funciones concretas.

## Pendientes de diseño y validación

1. Determinar con abogado qué tratamiento puede hacerse para las funciones educativas propuestas y si la autorización del representante legal resulta necesaria en cada flujo.
2. Diseñar un mecanismo adecuado, efectivo y demostrable para autorización y verificación de representación; evaluar cómo escuchar al menor según madurez y comprensión.
3. No fijar una edad mínima de registro en este borrador. Cualquier regla de edad debe tener justificación, análisis jurídico y una alternativa compatible con el objetivo educativo.
4. No pedir identificación del menor ni de sus padres como mecanismo por defecto. Si se considera alguna verificación documental, demostrar necesidad, minimizar los datos y obtener aprobación jurídica previa.
5. Definir canal, respuesta a titulares y representantes, retención de evidencia de autorización, corrección, revocatoria/supresión e incidentes.
6. Revisar los datos tratados por Firebase Authentication/Firestore, Vercel y el backend futuro, así como destinatarios y ubicaciones; no hay métodos sociales aprobados.

## No afirmar

Este borrador no afirma que DESPEGA ya tenga autorización, mecanismos de verificación, salvaguardas operativas o cumplimiento legal para menores. No implementar cuenta ni recolección hasta resolver los pendientes de [validación jurídica](pendientes-validacion-juridica.md).
