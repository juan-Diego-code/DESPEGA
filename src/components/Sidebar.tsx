import { appRoutes, navigationRouteIds, type RouteId } from '../navigation/routes';
import { AppLink } from './AppLink';
import { Icon } from './Icon';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  activeRouteId: RouteId | null;
  onNavigate: (path: string) => void;
};

export function Sidebar({ isOpen, onClose, activeRouteId, onNavigate }: SidebarProps) {
  function renderNavigationItem(id: RouteId) {
    const route = appRoutes.find((candidate) => candidate.id === id);
    if (!route) return null;
    const { label, icon, path } = route;
    const active = activeRouteId === id;

    return (
      <AppLink
        className={`nav-item${active ? ' nav-item--active' : ''}`}
        to={path}
        onNavigate={onNavigate}
        onClick={onClose}
        key={id}
        aria-current={active ? 'page' : undefined}
      >
        <Icon name={icon} className="nav-item__icon" />
        <span>{label}</span>
      </AppLink>
    );
  }

  return (
    <>
      {isOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Cerrar menú"
          onClick={onClose}
        />
      )}
      <aside id="primary-sidebar" className={`sidebar${isOpen ? ' sidebar--open' : ''}`} aria-label="Barra lateral">
        <button className="sidebar-mobile-close" type="button" onClick={onClose}>
          <Icon name="close" />
          <span>Cerrar menú</span>
        </button>
        <AppLink className="brand" to="/inicio" onNavigate={onNavigate} onClick={onClose} aria-label="DESPEGA, ir a Inicio">
          <img className="brand__logo" src="/brand/despega-logo.svg" alt="" aria-hidden="true" />
          <span className="brand__copy">
            <span className="brand__name">DESPEGA</span>
          </span>
        </AppLink>

        <nav className="sidebar__nav" aria-label="Navegación principal">
          {navigationRouteIds.map(renderNavigationItem)}
        </nav>

        <AppLink className="sidebar__legal-link" to="/legal" onNavigate={onNavigate} onClick={onClose} aria-current={activeRouteId === 'legal' ? 'page' : undefined}>
          Privacidad y condiciones
        </AppLink>

        <div className="sidebar__footer">
          <span className="sidebar__avatar" aria-hidden="true">D</span>
          <span className="sidebar__identity">
            <strong>Estudiante</strong>
            <span>Modo demostración</span>
          </span>
          <span className="sidebar__demo-dot" aria-label="Datos de demostración" />
        </div>
      </aside>
    </>
  );
}
