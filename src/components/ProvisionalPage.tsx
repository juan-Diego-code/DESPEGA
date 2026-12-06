import type { ProvisionalRoute } from '../navigation/routes';
import { AppLink } from './AppLink';
import { Icon } from './Icon';

type ProvisionalPageProps = {
  route: ProvisionalRoute;
  onNavigate: (path: string) => void;
};

export function ProvisionalPage({ route, onNavigate }: ProvisionalPageProps) {
  return (
    <main className="dashboard-content provisional-page" id="main-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PLATAFORMA DE PREPARACIÓN SABER 11</p>
          <h1>{route.label}</h1>
        </div>
        <span className="demo-badge"><span />Estructura inicial</span>
      </div>

      <section className="panel provisional-card" aria-labelledby="provisional-title">
        <span className="provisional-card__icon"><Icon name={route.icon} /></span>
        <h2 id="provisional-title">Contenido pendiente de implementación</h2>
        <p>{route.description}</p>
        <ul>
          {route.includes.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="panel__note">Esta pantalla es informativa. Sus funciones todavía no están disponibles.</p>
        <AppLink className="button button--secondary provisional-card__home" to="/inicio" onNavigate={onNavigate}>
          <Icon name="home" />
          Volver a Inicio
        </AppLink>
      </section>
    </main>
  );
}
