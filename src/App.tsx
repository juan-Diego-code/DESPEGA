import { useCallback, useEffect, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { LearningFlow } from './components/LearningFlow';
import { LegalPage } from './components/LegalPage';
import { AccessPage, CreditsPage, LandingPage } from './components/PublicPages';
import { ProgressPage } from './components/ProgressPage';
import { AppLink } from './components/AppLink';
import { Icon } from './components/Icon';
import { ProvisionalPage } from './components/ProvisionalPage';
import { Sidebar } from './components/Sidebar';
import { ThemeToggle, type Theme } from './components/ThemeToggle';
import { appRoutes, mobileRouteIds, routeFromPath } from './navigation/routes';
import { emptyLearningSession, markActivitySubmitted, markClassCompleted, markLessonStarted, type LearningSessionState } from './data/progress';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('despega-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // La preferencia del tema es opcional si el almacenamiento del navegador está bloqueado.
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pathname, setPathname] = useState(() => `${window.location.pathname}${window.location.search}`);
  const [learningSession, setLearningSession] = useState<LearningSessionState>(emptyLearningSession);
  const route = routeFromPath(pathname);

  const handleLessonStarted = useCallback((lessonId: string) => {
    setLearningSession((current) => markLessonStarted(current, lessonId));
  }, []);
  const handleLessonCompleted = useCallback((lessonId: string) => {
    setLearningSession((current) => markClassCompleted(current, lessonId));
  }, []);
  const handleActivityCompleted = useCallback(() => {
    setLearningSession(markActivitySubmitted);
  }, []);

  function navigate(path: string) {
    const currentLocation = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentLocation !== path) window.history.pushState(null, '', path);
    setPathname(path);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }

  useEffect(() => {
    const handlePopState = () => {
      setPathname(`${window.location.pathname}${window.location.search}`);
      setMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = `DESPEGA | ${route?.label ?? 'Página no encontrada'}`;
  }, [route]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('despega-theme', theme);
    } catch {
      // El selector sigue funcionando durante esta sesión sin persistir la preferencia.
    }
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  if (route?.kind === 'landing') {
    return <LandingPage theme={theme} onToggleTheme={toggleTheme} onNavigate={navigate} />;
  }

  if (route?.kind === 'access') {
    return <AccessPage mode={route.mode} theme={theme} onToggleTheme={toggleTheme} onNavigate={navigate} />;
  }

  if (route?.kind === 'credits') {
    return <CreditsPage theme={theme} onToggleTheme={toggleTheme} onNavigate={navigate} />;
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeRouteId={route?.id ?? null}
        onNavigate={navigate}
      />

      <div className="app-main">
        <header className="topbar">
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="primary-sidebar"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <span className="topbar__context">{route?.label ?? 'Página no encontrada'}</span>
          <div className="topbar__actions">
            <span className="topbar__demo-label"><span />Demostración</span>
            <ThemeToggle
              theme={theme}
              onToggle={toggleTheme}
            />
          </div>
        </header>

        {route?.kind === 'dashboard' && <Dashboard studentName="Estudiante" />}
        {route?.kind === 'learning' && <LearningFlow route={route} onNavigate={navigate} learningSession={learningSession} onLessonStarted={handleLessonStarted} onLessonCompleted={handleLessonCompleted} onActivityCompleted={handleActivityCompleted} />}
        {route?.id === 'progress' && <ProgressPage learningSession={learningSession} onNavigate={navigate} />}
        {route?.kind === 'legal' && <LegalPage />}
        {route?.kind === 'provisional' && route.id !== 'progress' && <ProvisionalPage route={route} onNavigate={navigate} />}
        {!route && (
          <main className="dashboard-content provisional-page" id="main-content">
            <div className="page-heading"><div><p className="eyebrow">DESPEGA</p><h1>Página no encontrada</h1></div></div>
            <section className="panel provisional-card">
              <p>La dirección que abriste no corresponde a una sección disponible.</p>
              <AppLink className="button button--secondary provisional-card__home" to="/inicio" onNavigate={navigate}>
                <Icon name="home" />Volver a Inicio
              </AppLink>
            </section>
          </main>
        )}
      </div>

      <nav className="mobile-nav" aria-label="Navegación principal">
        {mobileRouteIds.map((id) => {
          const item = appRoutes.find((candidate) => candidate.id === id);
          if (!item) return null;
          const active = route?.id === item.id;
          return (
            <AppLink
              className={`mobile-nav__item${active ? ' mobile-nav__item--active' : ''}`}
              to={item.path}
              onNavigate={navigate}
              key={item.id}
              aria-current={active ? 'page' : undefined}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </AppLink>
          );
        })}
      </nav>
    </div>
  );
}
