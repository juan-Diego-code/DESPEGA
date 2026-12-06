import { isLegalConsentEnabled, legalReadiness } from '../config/legalGate';

const dataUses = [
  {
    data: 'Nombre o alias',
    purpose: 'Identificar al estudiante dentro de su experiencia personal.',
    status: 'Previsto; no se recopila ahora. Debe definirse si el nombre es necesario o basta un alias.',
  },
  {
    data: 'Correo electrónico',
    purpose: 'Gestionar una cuenta si se habilita el inicio de sesión.',
    status: 'Previsto; no se recopila ahora. Google no está conectado.',
  },
  {
    data: 'Meta académica',
    purpose: 'Mostrar el objetivo de aprendizaje elegido por el estudiante.',
    status: 'Prevista; no se guarda en una cuenta ni se persiste actualmente.',
  },
  {
    data: 'Progreso',
    purpose: 'Mostrar la evolución académica y permitir retomar clases.',
    status: 'No se almacena en un backend. El piloto puede conservar estado de aprendizaje temporalmente en memoria durante la sesión.',
  },
  {
    data: 'Resultados de simulacros',
    purpose: 'Mostrar al estudiante el desempeño y el historial de intentos.',
    status: 'No se recopilan; los simulacros aún no son funcionales.',
  },
  {
    data: 'Actividad en clases',
    purpose: 'Reflejar clases iniciadas/completadas y entregar retroalimentación formativa.',
    status: 'El piloto usa estado temporal de sesión; no se asocia con una cuenta ni se guarda en un servidor.',
  },
];

const draftDocuments = [
  ['Inventario de datos', 'Distingue los datos de demostración actuales de las categorías previstas y describe origen, finalidad, acceso y almacenamiento pendiente.'],
  ['Matriz de finalidades', 'Relaciona cada categoría de datos con un propósito educativo específico y sus límites propuestos.'],
  ['Política de tratamiento', 'Borrador que requiere identificar al responsable y completar contacto, proveedores, conservación, procedimientos y vigencia.'],
  ['Aviso de privacidad', 'Texto breve no publicable hasta completar responsable, contacto, política aprobada y canal de derechos.'],
  ['Autorización de datos', 'Modelo de contenido pendiente de revisión; no es una casilla activa ni prueba consentimiento.'],
  ['Procedimiento de derechos', 'Describe consultas y reclamos como flujo futuro; el canal y el equipo de atención están pendientes.'],
  ['Tratamiento de datos de menores', 'Recoge salvaguardas para NNA y deja pendiente el mecanismo de autorización y verificación.'],
  ['Pendientes de validación jurídica', 'Lista decisiones para el representante legal, la operación del proyecto y asesoría jurídica.'],
];

const pendingRequirements: Array<[string, boolean]> = [
  ['Responsable del tratamiento definido', legalReadiness.responsibleDefined],
  ['Canal de contacto confirmado', legalReadiness.contactConfirmed],
  ['Proveedor y ubicación de almacenamiento documentados', legalReadiness.storageProviderAndLocationDocumented],
  ['Política de privacidad aprobada', legalReadiness.privacyPolicyApproved],
  ['Aviso de privacidad aprobado', legalReadiness.privacyNoticeApproved],
  ['Condiciones de uso aprobadas', legalReadiness.termsApproved],
  ['Autorización de datos revisada', legalReadiness.dataAuthorizationReviewed],
  ['Procedimiento para menores validado', legalReadiness.minorsProcedureValidated],
  ['Revisión jurídica completada', legalReadiness.legalReviewCompleted],
];

function AcceptancePreview({ title, description, type }: { title: string; description: string; type: 'terms' | 'data' | 'guardian' }) {
  return (
    <article className="panel legal-acceptance-card">
      <p className="eyebrow">{type === 'guardian' ? 'MECANISMO PENDIENTE' : 'VISTA INACTIVA'}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      {type === 'guardian' ? (
        <p className="legal-pending-control"><span aria-hidden="true">—</span>No se presenta una casilla parental: el procedimiento no está diseñado ni validado.</p>
      ) : (
        <label className="legal-disabled-control">
          <input type="checkbox" disabled aria-label={`${title}: control inactivo, no registra aceptación`} />
          <span>{type === 'terms' ? 'Aceptación de condiciones' : 'Autorización de tratamiento'}</span>
          <strong>No habilitada</strong>
        </label>
      )}
    </article>
  );
}

export function LegalPage() {
  const enabled = isLegalConsentEnabled();

  return (
    <main className="dashboard-content legal-page" id="main-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">INFORMACIÓN DEL PROYECTO</p>
          <h1>Privacidad y condiciones</h1>
          <p className="legal-lede">Consulta cómo se prepara DESPEGA para comunicar sus condiciones y el tratamiento de datos antes de habilitar cuentas.</p>
        </div>
        <span className="legal-status-pill">{enabled ? 'Revisión completa' : 'Borradores · aceptación deshabilitada'}</span>
      </div>

      <div className="legal-draft-alert" role="status">
        <strong>Estos textos son borradores, no políticas definitivas.</strong>
        <span>No se aceptan condiciones ni autorizaciones en esta pantalla. El acceso a DESPEGA sigue abierto y no se bloquea.</span>
      </div>

      <nav className="legal-section-nav" aria-label="Secciones de privacidad y condiciones">
        <a href="#condiciones">Condiciones de uso</a>
        <a href="#privacidad">Privacidad</a>
        <a href="#derechos">Derechos</a>
        <a href="#autorizaciones">Autorizaciones futuras</a>
        <a href="#documentos-base">Documentos base</a>
      </nav>

      <section className="panel legal-section" id="condiciones" aria-labelledby="legal-terms-heading">
        <div className="legal-section-heading">
          <p className="eyebrow">CONTENIDO PRELIMINAR · REVISIÓN PENDIENTE</p>
          <h2 id="legal-terms-heading">Condiciones de uso</h2>
          <p>Esta síntesis es informativa y no sustituye un documento de condiciones aprobado.</p>
        </div>
        <ul className="legal-bullet-list">
          <li>DESPEGA es un proyecto educativo y tecnológico desarrollado como parte de un proceso de aprendizaje en desarrollo de software.</li>
          <li>Su objetivo es ayudar a reforzar conocimientos para la preparación del examen Saber 11; no es una plataforma oficial del ICFES.</li>
          <li>El uso de las herramientas educativas se proyecta gratuito y es voluntario.</li>
          <li>La plataforma puede tener errores, interrupciones, cambios o limitaciones mientras evoluciona.</li>
          <li>DESPEGA no garantiza resultados específicos en el examen.</li>
          <li>Se espera que las personas utilicen los servicios de manera correcta y respetuosa.</li>
          <li>Cualquier límite de responsabilidad solo se aplicará en la medida permitida por la legislación colombiana. No hay una exoneración absoluta en este borrador.</li>
        </ul>
      </section>

      <section className="panel legal-section" id="privacidad" aria-labelledby="legal-privacy-heading">
        <div className="legal-section-heading">
          <p className="eyebrow">TRANSPARENCIA SOBRE LOS DATOS</p>
          <h2 id="legal-privacy-heading">Política de privacidad</h2>
          <p>La tabla describe finalidades previstas y separa lo que ocurre hoy de lo que todavía no está implementado.</p>
        </div>
        <div className="legal-data-grid">
          {dataUses.map(({ data, purpose, status }) => (
            <article className="legal-data-card" key={data}>
              <h3>{data}</h3>
              <dl>
                <div><dt>Finalidad prevista</dt><dd>{purpose}</dd></div>
                <div><dt>Estado actual</dt><dd>{status}</dd></div>
              </dl>
            </article>
          ))}
        </div>

        <div className="legal-subsections">
          <section>
            <h3>Acceso a la información</h3>
            <p><strong>Hoy:</strong> no se recopilan datos personales para cuentas y no hay una base de datos de estudiantes en servidor. Los datos del dashboard son ficticios; el piloto puede mantener progreso temporal en memoria de sesión.</p>
            <p><strong>Futuro:</strong> el acceso del estudiante y cualquier acceso operativo o de soporte todavía deben definirse con controles y permisos limitados.</p>
          </section>
          <section>
            <h3>Proveedores y almacenamiento</h3>
            <p>El inicio de sesión con Google está previsto, pero no conectado. Supabase y cualquier proveedor de almacenamiento tampoco están configurados. El proveedor y la ubicación de almacenamiento siguen pendientes; no se ha confirmado un país o región.</p>
            <p>Antes de habilitar cuentas se deberá documentar qué proveedores reciben datos, bajo qué función y dónde se procesan.</p>
          </section>
          <section>
            <h3>Protección de la información</h3>
            <p>No se promete seguridad absoluta. Actualmente no existe una base de datos de estudiantes ni controles de backend que puedan presentarse como implementados. Las medidas técnicas, accesos y respuesta a incidentes deberán definirse y verificarse antes de persistir datos.</p>
          </section>
        </div>
      </section>

      <section className="panel legal-section" id="derechos" aria-labelledby="legal-rights-heading">
        <div className="legal-section-heading">
          <p className="eyebrow">EJERCICIO DE DERECHOS</p>
          <h2 id="legal-rights-heading">Tus derechos</h2>
          <p>Cuando exista tratamiento de datos, el procedimiento debe permitir que las personas ejerzan sus derechos de manera clara.</p>
        </div>
        <ul className="legal-rights-list">
          <li><strong>Conocer:</strong> solicitar información sobre los datos personales y su uso.</li>
          <li><strong>Corregir:</strong> pedir actualización o rectificación de información inexacta o incompleta.</li>
          <li><strong>Consultar o reclamar:</strong> presentar una consulta o un reclamo sobre el tratamiento.</li>
          <li><strong>Solicitar supresión o revocatoria:</strong> pedirlas cuando correspondan según la ley y las obligaciones aplicables.</li>
        </ul>
        <p className="legal-contact-note"><strong>Canal de contacto:</strong> pendiente de definición. Esta interfaz no recibe ni tramita solicitudes.</p>
      </section>

      <section className="legal-section" id="autorizaciones" aria-labelledby="legal-acceptance-heading">
        <div className="legal-section-heading">
          <p className="eyebrow">NO REGISTRA CONSENTIMIENTOS</p>
          <h2 id="legal-acceptance-heading">Autorizaciones futuras</h2>
          <p>Las tres decisiones se mantienen separadas. Los controles son solo una referencia visual y no pueden activarse ni guardar una aceptación.</p>
        </div>
        <div className="legal-acceptance-grid">
          <AcceptancePreview type="terms" title="Condiciones de uso" description="Requiere un texto de condiciones aprobado y una versión identificable." />
          <AcceptancePreview type="data" title="Tratamiento de datos personales" description="Debe explicar finalidades y datos autorizados por separado de las condiciones de uso." />
          <AcceptancePreview type="guardian" title="Representación legal de menores" description="El procedimiento requiere definición y revisión jurídica antes de diseñar una autorización parental." />
        </div>
      </section>

      <section className="panel legal-section" aria-labelledby="legal-readiness-heading">
        <div className="legal-section-heading">
          <p className="eyebrow">ESTADO DE HABILITACIÓN</p>
          <h2 id="legal-readiness-heading">La aceptación legal no está habilitada</h2>
          <p>La activación está bloqueada en código y no puede encenderse mediante una variable de entorno de desarrollo.</p>
        </div>
        <ul className="legal-readiness-list">
          {pendingRequirements.map(([label, ready]) => (
            <li key={label as string}>
              <span className={ready ? 'legal-readiness-dot legal-readiness-dot--ready' : 'legal-readiness-dot'} aria-hidden="true" />
              <span>{label as string}</span>
              <strong>{ready ? 'Confirmado' : 'Pendiente'}</strong>
            </li>
          ))}
        </ul>
        <p className="legal-note">Aunque se completara esta lista, todavía haría falta una autorización explícita en el código, revisión y pruebas antes de desplegar un flujo real.</p>
      </section>

      <section className="panel legal-section" id="documentos-base" aria-labelledby="legal-documents-heading">
        <div className="legal-section-heading">
          <p className="eyebrow">DOCUMENTOS DE REFERENCIA</p>
          <h2 id="legal-documents-heading">Borradores legales del proyecto</h2>
          <p>Los textos de esta interfaz resumen la documentación interna. Los documentos fuente continúan como borradores y no se publican como políticas vigentes.</p>
        </div>
        <div className="legal-document-list">
          {draftDocuments.map(([title, summary]) => (
            <details className="legal-document" key={title}>
              <summary><span>{title}</span><span className="legal-draft-label">Borrador</span></summary>
              <p>{summary}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="legal-footer-note">Consulta el índice interno de documentos legales con el equipo del proyecto. La publicación de una versión definitiva requiere completar los pendientes y obtener revisión jurídica.</p>
    </main>
  );
}
