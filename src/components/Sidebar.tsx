import { appRoutes, type RouteId } from '../navigation/routes';
import { AppLink } from './AppLink';
import { Icon } from './Icon';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  activeRouteId: RouteId | null;
  onNavigate: (path: string) => void;
};

export function Sidebar({ isOpen, onClose, activeRouteId, onNavigate }: SidebarProps) {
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
        <AppLink className="brand" to="/" onNavigate={onNavigate} onClick={onClose} aria-label="DESPEGA, ir a Inicio">
          <span className="brand__orbit" aria-hidden="true">
            <span />
          </span>
          <span className="brand__copy">
            <span className="brand__name">DESPEGA</span>
          </span>
        </AppLink>

        <nav className="sidebar__nav" aria-label="Navegación principal">
          {appRoutes.map(({ id, label, icon, path }) => {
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
          })}
        </nav>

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
