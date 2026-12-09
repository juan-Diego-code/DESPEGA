# Documentación legal inicial de DESPEGA

**Estado general: BORRADORES INTERNOS — NO APROBADOS PARA PUBLICACIÓN NI USO COMO MECANISMO DE CONSENTIMIENTO.**

Esta carpeta organiza el inventario previsto de datos personales y borradores iniciales para revisión por el representante legal que corresponda y por un abogado colombiano. No constituye concepto jurídico, no acredita cumplimiento y no implementa tratamiento alguno.

## Contexto del proyecto

- **Proyecto:** DESPEGA, plataforma educativa gratuita de preparación para Saber 11, prevista para Colombia.
- **Creador y desarrollador:** Juan Diego Cortés Albarracin. Función informada: desarrollo y mantenimiento técnico.
- **Responsable del tratamiento:** `[PENDIENTE DE DEFINICIÓN Y VALIDACIÓN JURÍDICA]`. La identificación del desarrollador no significa que sea responsable legal. El desarrollador es menor de edad; la persona natural o jurídica que asumiría esa responsabilidad debe definirse con su representante legal y asesoría jurídica.
- **Estado técnico:** solo existe frontend de demostración. No hay autenticación, backend, Firebase, base de datos ni recopilación real de los datos de estudiantes descritos. Supabase es solo antecedente histórico.
- **Inicio de sesión previsto:** Firebase Authentication y Cloud Firestore son destinos aprobados, no configurados. El producto aprobó `name`, `username`, `password` para alta y username/password para acceso; no email, teléfono, fecha de nacimiento ni métodos sociales. Custom auth requiere backend aún por elegir; el código de recuperación posterior al alta es requisito, no implementación. No hay registro público ni autorización jurídica para datos reales; los borradores siguen sin aprobar.

## Estado de los documentos

| Documento | Estado | Propósito |
|---|---|---|
| [Inventario de datos](inventario-datos.md) | BORRADOR | Separar lo actual de lo previsto y describir ciclo, origen y accesos por definir. |
| [Matriz de finalidades](matriz-finalidades.md) | BORRADOR | Vincular cada dato previsto con una finalidad concreta y necesidad inicial. |
| [Política de tratamiento](politica-tratamiento-borrador.md) | BORRADOR — REVISIÓN JURÍDICA | Estructura de política y textos pendientes de completar. |
| [Aviso de privacidad](aviso-privacidad-borrador.md) | BORRADOR — NO PUBLICAR | Texto breve con campos legales y canal pendientes. |
| [Autorización](autorizacion-datos-borrador.md) | BORRADOR — NO IMPLEMENTAR | Modelo informativo, no es todavía una casilla ni un consentimiento válido. |
| [Procedimiento de derechos](procedimiento-derechos-borrador.md) | BORRADOR | Flujo propuesto para consultas y reclamos; canal y responsables pendientes. |
| [Tratamiento de datos de menores](tratamiento-datos-menores-borrador.md) | BORRADOR — REVISIÓN JURÍDICA | Salvaguardas y decisiones aún no resueltas para estudiantes menores. |
| [Pendientes jurídicos](pendientes-validacion-juridica.md) | PENDIENTE | Lista de decisiones para el representante legal, responsable del proyecto y abogado. |

## Marco de referencia consultado

- [Ley 1581 de 2012 — Gestor Normativo de Función Pública](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981).
- [Decreto 1074 de 2015, capítulo 25 — parte publicada en el Normograma de Cancillería](https://cancilleria.gov.co/sites/default/files/Normograma/docs/decreto_1074_2015_pr025.htm) y [continuación del capítulo](https://www.cancilleria.gov.co/sites/default/files/Normograma/docs/decreto_1074_2015_pr026.htm).
- [SIC: información para niños, niñas y adolescentes](https://sedeelectronica.sic.gov.co/transparencia/informacion-especifica/informacion-para-ninos-ninas-y-adolescentes) y [orientación de la SIC sobre protección de datos de menores](https://sedeelectronica.sic.gov.co/noticias/superindustria-ordena-tiktok-cumplir-con-el-estandar-colombiano-de-proteccion-de-datos).

La reglamentación citada fue consultada en el Gestor Normativo y en un normograma oficial disponible. Antes de publicar, deben verificarse nuevamente vigencia, modificaciones, instrucciones de la SIC y aplicabilidad al responsable real.
