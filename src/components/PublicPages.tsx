import { isLegalConsentEnabled } from '../config/legalGate';
import type { Theme } from './ThemeToggle';
import { ThemeToggle } from './ThemeToggle';
import { AppLink } from './AppLink';
import { Icon } from './Icon';

type PublicPageProps = {
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
};

type LandingPageProps = PublicPageProps;

type AccessPageProps = PublicPageProps & { mode: 'register' | 'login' };

function PublicHeader({ theme, onToggleTheme, onNavigate }: PublicPageProps) {
  return (
    <>
      <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
      <header className="public-header">
        <AppLink className="public-brand" to="/" onNavigate={onNavigate} aria-label="DESPEGA, página principal">
          <img src="/brand/despega-logo.svg" alt="" aria-hidden="true" />
          <span>DESPEGA</span>
        </AppLink>
        <nav className="public-header__actions" aria-label="Enlaces del sitio">
          <AppLink className="public-header__legal" to="/legal" onNavigate={onNavigate}>Privacidad y condiciones</AppLink>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </header>
    </>
  );
}

function PublicFooter({ onNavigate }: Pick<PublicPageProps, 'onNavigate'>) {
  return (
    <footer className="public-footer">
      <span className="public-footer__credit">Creado por Diego Cortés</span>
      <nav className="public-footer__links" aria-label="Enlaces del pie de página">
        <AppLink to="/legal" onNavigate={onNavigate}>Privacidad y condiciones</AppLink>
        <AppLink to="/creditos" onNavigate={onNavigate}>Créditos</AppLink>
      </nav>
    </footer>
  );
}

export function LandingPage({ theme, onToggleTheme, onNavigate }: LandingPageProps) {
  return (
    <div className="public-shell">
      <PublicHeader theme={theme} onToggleTheme={onToggleTheme} onNavigate={onNavigate} />
      <main className="public-main landing-page" id="main-content">
        <section className="landing-hero" aria-labelledby="landing-title">
          <div className="landing-hero__copy">
            <p className="eyebrow">TU PREPARACIÓN PARA SABER 11</p>
            <h1 id="landing-title">Tu próximo logro comienza aquí.</h1>
            <p className="landing-hero__lede">
              DESPEGA es una plataforma educativa gratuita para preparar a estudiantes colombianos para el examen Saber 11, con una ruta clara para aprender y avanzar a su ritmo.
            </p>
            <div className="landing-actions">
              <AppLink className="button button--primary" to="/acceso?mode=register" onNavigate={onNavigate}>
                Registrarme <Icon name="arrow" />
              </AppLink>
              <AppLink className="button button--secondary" to="/acceso?mode=login" onNavigate={onNavigate}>
                Iniciar sesión
              </AppLink>
            </div>
            <p className="landing-availability">Herramientas educativas esenciales gratuitas · Proyecto independiente, no oficial del ICFES.</p>
          </div>
          <aside className="landing-orbit" aria-label="Áreas del examen Saber 11">
            <span className="landing-orbit__badge"><Icon name="spark" /> Prepárate paso a paso</span>
            <div className="landing-orbit__center">
              <img src="/brand/despega-logo.svg" alt="" aria-hidden="true" />
              <strong>DESPEGA</strong>
              <span>Aprende · Practica · Avanza</span>
            </div>
            <div className="landing-orbit__areas">
              <span>Lectura Crítica</span><span>Matemáticas</span><span>Sociales y Ciudadanas</span><span>Ciencias Naturales</span><span>Inglés</span>
            </div>
          </aside>
        </section>

        <section className="landing-features" aria-labelledby="landing-features-title">
          <div className="landing-section-heading">
            <p className="eyebrow">UNA RUTA DE PREPARACIÓN</p>
            <h2 id="landing-features-title">Aprende con propósito y reconoce tu avance</h2>
          </div>
          <div className="landing-feature-grid">
            <article className="landing-feature">
              <span className="landing-feature__icon"><Icon name="book" /></span>
              <h3>Clases y prácticas</h3>
              <p>Aprende por áreas, módulos y temas; demuestra lo aprendido con actividades asociadas a cada clase.</p>
            </article>
            <article className="landing-feature">
              <span className="landing-feature__icon landing-feature__icon--orange"><Icon name="simulation" /></span>
              <h3>Simulacros opcionales</h3>
              <p>Prepárate con evaluaciones por área, múltiples áreas o un recorrido completo, cuando estén disponibles.</p>
            </article>
            <article className="landing-feature">
              <span className="landing-feature__icon"><Icon name="progress" /></span>
              <h3>Seguimiento de tu progreso</h3>
              <p>Consulta tu recorrido de clases y, más adelante, revisa la evolución de los resultados de tus simulacros.</p>
            </article>
          </div>
          <p className="landing-development-note">DESPEGA está en desarrollo. Algunas experiencias aún son demostrativas o están pendientes de implementación.</p>
        </section>
      </main>
      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
}

export function CreditsPage({ theme, onToggleTheme, onNavigate }: PublicPageProps) {
  return (
    <div className="public-shell">
      <PublicHeader theme={theme} onToggleTheme={onToggleTheme} onNavigate={onNavigate} />
      <main className="public-main credits-page" id="main-content">
        <AppLink className="credits-back" to="/" onNavigate={onNavigate}><Icon name="arrow" /> Volver a DESPEGA</AppLink>
        <section className="credits-intro" aria-labelledby="credits-title">
          <p className="eyebrow">EL PROYECTO Y SU CREADOR</p>
          <h1 id="credits-title">Créditos</h1>
          <h2>Diego Cortés</h2>
          <p className="credits-role">Desarrollador y creador de DESPEGA</p>
          <p>DESPEGA es un proyecto educativo y tecnológico desarrollado para apoyar a estudiantes en la preparación para el examen Saber 11.</p>
        </section>

        <section className="credits-services" aria-labelledby="credits-services-title">
          <p className="eyebrow">DESARROLLO DIGITAL</p>
          <h2 id="credits-services-title">¿Necesitas una página web para tu proyecto o negocio?</h2>
          <p>También desarrollo páginas web y soluciones digitales. Si tienes una idea, un emprendimiento o un proyecto que necesita presencia en internet, puedes contactarme para conversar sobre tu propuesta.</p>
        </section>

        <section className="credits-contact" aria-labelledby="credits-contact-title">
          <p className="eyebrow">CONTACTO</p>
          <h2 id="credits-contact-title">Conversemos</h2>
          <address>
            <a href="mailto:juandcortesa11@gmail.com">juandcortesa11@gmail.com</a>
            <a href="https://github.com/juan-Diego-code" target="_blank" rel="noopener noreferrer">GitHub · juan-Diego-code <span className="visually-hidden">(se abre en una pestaña nueva)</span></a>
          </address>
        </section>
      </main>
      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
}

function ConsentSection({
  id,
  title,
  description,
  linkLabel,
  onNavigate,
  control,
}: {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  onNavigate: (path: string) => void;
  control: 'disabled-checkbox' | 'pending';
}) {
  return (
    <section className="access-consent" aria-labelledby={`${id}-title`}>
      <div className="access-consent__copy">
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{description}</p>
        <AppLink to="/legal" onNavigate={onNavigate}>{linkLabel}</AppLink>
      </div>
      {control === 'disabled-checkbox' ? (
        <label className="access-consent__control">
          <input type="checkbox" disabled aria-label={`${title}: borrador, aceptación deshabilitada`} />
          <span>{id === 'terms' ? 'Acepto las condiciones' : 'Autorizo el tratamiento descrito'}</span>
          <strong>Borrador</strong>
        </label>
      ) : (
        <p className="access-consent__pending"><strong>Pendiente de validación</strong><span>No se habilita una casilla de autorización parental sin un procedimiento aprobado.</span></p>
      )}
    </section>
  );
}

export function AccessPage({ mode, theme, onToggleTheme, onNavigate }: AccessPageProps) {
  const googleAuthConnected = false;
  const canContinue = googleAuthConnected && isLegalConsentEnabled();
  const modeLabel = mode === 'register' ? 'Registro' : 'Inicio de sesión';

  return (
    <div className="public-shell">
      <PublicHeader theme={theme} onToggleTheme={onToggleTheme} onNavigate={onNavigate} />
      <main className="public-main access-page" id="main-content">
        <div className="access-heading">
          <AppLink className="access-back" to="/" onNavigate={onNavigate}><Icon name="arrow" /> Volver a DESPEGA</AppLink>
          <p className="eyebrow">ACCESO A LA PLATAFORMA</p>
          <h1>{mode === 'register' ? 'Crea tu acceso a DESPEGA' : 'Continúa tu preparación'}</h1>
          <p>Elige cómo deseas continuar. Antes de iniciar una autenticación, podrás revisar por separado las condiciones y la información sobre datos personales.</p>
        </div>

        <nav className="access-mode" aria-label="Tipo de acceso">
          <AppLink className={`access-mode__item${mode === 'register' ? ' access-mode__item--active' : ''}`} to="/acceso?mode=register" onNavigate={onNavigate} aria-current={mode === 'register' ? 'page' : undefined}>Registrarme</AppLink>
          <AppLink className={`access-mode__item${mode === 'login' ? ' access-mode__item--active' : ''}`} to="/acceso?mode=login" onNavigate={onNavigate} aria-current={mode === 'login' ? 'page' : undefined}>Iniciar sesión</AppLink>
        </nav>

        <form className="access-card" onSubmit={(event) => event.preventDefault()}>
          <div className="access-card__heading">
            <h2>{modeLabel} con Google</h2>
            <p>Introduce el correo de la cuenta de Google que usarías. No se enviará ni guardará mientras la autenticación no esté conectada.</p>
          </div>
          <label className="access-email-label" htmlFor="google-email">Correo electrónico de Google</label>
          <input className="access-email" id="google-email" type="email" autoComplete="email" placeholder="nombre@correo.com" />

          <div className="access-consents" aria-labelledby="consents-heading">
            <div className="access-consents__heading">
              <h2 id="consents-heading">Información y autorizaciones</h2>
              <p>Cada decisión es independiente. Los textos actuales son borradores y no se registra ninguna aceptación.</p>
            </div>
            <ConsentSection id="terms" title="Condiciones de uso" description="Naturaleza educativa, uso previsto, responsabilidades y límites del servicio." linkLabel="Consultar condiciones y borradores" onNavigate={onNavigate} control="disabled-checkbox" />
            <ConsentSection id="data" title="Tratamiento de datos personales" description="Finalidades y datos previstos, proveedores, almacenamiento, protección y derechos." linkLabel="Consultar privacidad y datos" onNavigate={onNavigate} control="disabled-checkbox" />
            <ConsentSection id="guardian" title="Participación del representante legal" description="El procedimiento aplicable a menores requiere definición y revisión jurídica." linkLabel="Consultar información para menores" onNavigate={onNavigate} control="pending" />
          </div>

          <button className="button button--primary access-continue" type="submit" disabled={!canContinue}>
            Continuar con Google <Icon name="arrow" />
          </button>
          <p className="access-status" role="status">Google todavía no está conectado y las aceptaciones permanecen deshabilitadas. Esta pantalla no inicia sesión ni registra datos.</p>
        </form>
        <p className="access-demo-link">¿Quieres explorar la demostración? <AppLink to="/inicio" onNavigate={onNavigate}>Ir al dashboard</AppLink></p>
      </main>
      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
}
