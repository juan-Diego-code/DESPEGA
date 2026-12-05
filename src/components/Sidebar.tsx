import { Icon, type IconName } from './Icon';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const navigation: { label: string; icon: IconName; active?: boolean }[] = [
  { label: 'Inicio', icon: 'home', active: true },
  { label: 'Diagnóstico', icon: 'diagnostic' },
  { label: 'Practicar', icon: 'practice' },
  { label: 'Simulacros', icon: 'simulation' },
  { label: 'Mi progreso', icon: 'progress' },
  { label: 'Mi meta', icon: 'target' },
  { label: 'Perfil y configuración', icon: 'user' },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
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
        <a className="brand" href="#main-content" onClick={onClose}>
          <span className="brand__orbit" aria-hidden="true">
            <span />
          </span>
          <span className="brand__copy">
            <span className="brand__name">DESPEGA</span>
            <span className="brand__slogan">Tu próximo logro comienza aquí.</span>
          </span>
        </a>

        <nav className="sidebar__nav" aria-label="Navegación principal">
          {navigation.map(({ label, icon, active }) => (
            <button
              className={`nav-item${active ? ' nav-item--active' : ''}`}
              type="button"
              key={label}
              aria-current={active ? 'page' : undefined}
              aria-disabled={!active}
              disabled={!active}
              title={active ? undefined : 'Disponible en una fase posterior'}
              onClick={active ? onClose : undefined}
            >
              <Icon name={icon} className="nav-item__icon" />
              <span>{label}</span>
              {!active && <span className="sr-only">Disponible en una fase posterior</span>}
            </button>
          ))}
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
