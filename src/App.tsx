import { useEffect, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Icon } from './components/Icon';
import { Sidebar } from './components/Sidebar';
import { ThemeToggle, type Theme } from './components/ThemeToggle';

const mobileItems = [
  { label: 'Inicio', icon: 'home' as const, active: true },
  { label: 'Diagnóstico', icon: 'diagnostic' as const },
  { label: 'Practicar', icon: 'practice' as const },
  { label: 'Simulacros', icon: 'simulation' as const },
  { label: 'Progreso', icon: 'progress' as const },
];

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

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
      <Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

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
          <span className="topbar__context">Panel del estudiante</span>
          <div className="topbar__actions">
            <span className="topbar__demo-label"><span />Demostración</span>
            <ThemeToggle
              theme={theme}
              onToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            />
          </div>
        </header>

        <Dashboard studentName="Estudiante" />
      </div>

      <nav className="mobile-nav" aria-label="Navegación rápida">
        {mobileItems.map(({ label, icon, active }) => (
          <button
            className={`mobile-nav__item${active ? ' mobile-nav__item--active' : ''}`}
            type="button"
            key={label}
            aria-current={active ? 'page' : undefined}
            disabled={!active}
            title={active ? undefined : 'Disponible en una fase posterior'}
          >
            <Icon name={icon} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
