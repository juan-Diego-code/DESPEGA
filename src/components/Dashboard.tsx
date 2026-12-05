import { useState, type ReactNode } from 'react';
import {
  dashboardDemo,
  getAccuracy,
  getProgressToGoal,
} from '../data/dashboardDemo';
import { Icon, type IconName } from './Icon';

type PanelProps = {
  title: string;
  icon?: IconName;
  children: ReactNode;
  className?: string;
};

function Panel({ title, icon, children, className = '' }: PanelProps) {
  return (
    <section className={`panel ${className}`} aria-labelledby={`${className || 'panel'}-title`}>
      <h2 className="panel__title" id={`${className || 'panel'}-title`}>
        {icon && <Icon name={icon} />}
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

function ScoreSummary({ onContinue }: { onContinue: () => void }) {
  const { score } = dashboardDemo;
  const progress = getProgressToGoal(score.estimatedScore, score.goalScore);

  return (
    <section className="score-summary panel" aria-labelledby="score-heading">
      <div className="score-summary__metrics">
        <div className="score-summary__metric">
          <h2 id="score-heading">Estimación DESPEGA</h2>
          <p className="score-summary__value">{score.estimatedScore}<span>/500</span></p>
          <span className="score-summary__caption">Dato ficticio de demostración</span>
        </div>
        <div className="score-summary__metric score-summary__goal">
          <h2>Meta personal</h2>
          <p className="score-summary__value">{score.goalScore}<span>/500</span></p>
          <span className="score-summary__caption">Objetivo, no predicción</span>
        </div>
      </div>

      <div className="score-summary__progress-wrap">
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Progreso ilustrativo hacia la meta personal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <span className="progress-track__fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="score-summary__progress-label">{progress}% · ejemplo ficticio</span>
      </div>

      <button className="button button--primary score-summary__action" type="button" onClick={onContinue}>
        Continuar practicando
        <Icon name="arrow" />
      </button>
    </section>
  );
}

function SubjectPerformance() {
  return (
    <Panel title="Rendimiento por áreas" icon="progress" className="area-panel">
      <ul className="subject-list">
        {dashboardDemo.subjects.map((subject) => {
          const accuracy = getAccuracy(subject.correct, subject.total);
          return (
            <li className="subject-row" key={subject.id}>
              <Icon className="subject-row__icon" name={subject.icon} />
              <div className="subject-row__content">
                <div className="subject-row__labels">
                  <span>{subject.name}</span>
                  <strong>{accuracy}%</strong>
                </div>
                <div
                  className="mini-progress"
                  role="progressbar"
                  aria-label={`${subject.name}: ${accuracy} por ciento de aciertos; ${subject.correct} de ${subject.total}, dato ficticio`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={accuracy}
                >
                  <span style={{ width: `${accuracy}%` }} />
                </div>
                <span className="subject-row__detail">{subject.correct} de {subject.total} · datos ficticios</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function TrendChart() {
  const points = dashboardDemo.history.map(({ year, score }, index) => {
    const x = 32 + index * 65;
    const y = 158 - (score / 500) * 128;
    return { year, score, x, y };
  });
  const pointString = points.map(({ x, y }) => `${x},${y}`).join(' ');
  const areaPath = `M ${points[0].x} 158 L ${pointString.replaceAll(' ', ' L ')} L ${points.at(-1)?.x} 158 Z`;

  return (
    <Panel title="Evolución histórica" icon="progress" className="trend-panel">
      <p className="panel__note">Serie ilustrativa · datos ficticios</p>
      <div className="chart-wrap">
        <svg
          className="trend-chart"
          viewBox="0 0 340 205"
          role="img"
          aria-labelledby="trend-title trend-description"
        >
          <title id="trend-title">Evolución demostrativa del puntaje estimado</title>
          <desc id="trend-description">
            Gráfica ficticia de ejemplo entre 2021 y 2025. No representa resultados reales ni una serie ICFES.
          </desc>
          {[0, 100, 200, 300, 400, 500].map((tick) => {
            const y = 158 - (tick / 500) * 128;
            return (
              <g key={tick} className="chart-gridline">
                <line x1="32" x2="308" y1={y} y2={y} />
                <text x="24" y={y + 4} textAnchor="end">{tick}</text>
              </g>
            );
          })}
          <path className="chart-area" d={areaPath} />
          <polyline className="chart-line" points={pointString} />
          {points.map(({ year, score, x, y }, index) => (
            <g key={year}>
              <circle
                className={index === points.length - 1 ? 'chart-point chart-point--latest' : 'chart-point'}
                cx={x}
                cy={y}
                r="5"
              >
                <title>{`${year}: ${score}/500, dato ficticio`}</title>
              </circle>
              <text className="chart-year" x={x} y="184" textAnchor="middle">{year}</text>
            </g>
          ))}
        </svg>
      </div>
      <p className="chart-summary">Ejemplo ficticio: la serie varía durante cinco años. En tu cuenta aparecerían tus propios resultados.</p>
      <table className="sr-only">
        <caption>Datos ficticios de la gráfica de evolución</caption>
        <thead><tr><th scope="col">Año</th><th scope="col">Puntaje estimado de ejemplo</th></tr></thead>
        <tbody>
          {dashboardDemo.history.map(({ year, score }) => (
            <tr key={year}><th scope="row">{year}</th><td>{score} de 500 (dato ficticio)</td></tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

function Insights() {
  return (
    <Panel title="Fortalezas y aspectos por mejorar" icon="spark" className="insights-panel">
      <div className="insight-group">
        <h3><span className="insight-marker insight-marker--strength" />Fortalezas de ejemplo</h3>
        <ul>
          {dashboardDemo.strengths.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div className="insight-group insight-group--improve">
        <h3><span className="insight-marker insight-marker--improve" />Para seguir practicando</h3>
        <ul>
          {dashboardDemo.improvementAreas.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <p className="panel__note">Categorías ficticias, pendientes de vincular al banco curricular.</p>
    </Panel>
  );
}

function NationalComparison() {
  return (
    <Panel title="Comparativa nacional" icon="social" className="comparison-panel">
      <div className="comparison-empty">
        <span className="comparison-empty__icon"><Icon name="lock" /></span>
        <div>
          <strong>Referencia nacional no disponible</strong>
          <p>Se mostrará cuando exista una fuente verificable con año, población y escala comparables.</p>
        </div>
      </div>
      <span className="comparison-meta">No es un resultado oficial del ICFES</span>
    </Panel>
  );
}

function NextSteps({ onSelect }: { onSelect: (message: string) => void }) {
  return (
    <Panel title="Tu siguiente paso" icon="arrow" className="next-panel">
      <ul className="recommendation-list">
        {dashboardDemo.recommendations.map((recommendation, index) => (
          <li key={recommendation}>
            <button
              className="recommendation-button"
              type="button"
              onClick={() => onSelect('Esta recomendación es ilustrativa. Las prácticas se habilitarán en una siguiente fase.')}
            >
              <span className={`recommendation-marker${index === 0 ? ' recommendation-marker--active' : ''}`} />
              <span>{recommendation}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="panel__note">Recomendaciones ficticias de demostración.</p>
    </Panel>
  );
}

type DashboardProps = { studentName: string };

export function Dashboard({ studentName }: DashboardProps) {
  const [notice, setNotice] = useState('');

  function showDemoNotice() {
    setNotice('Esta es una vista de demostración. La práctica todavía no está conectada.');
  }

  return (
    <main className="dashboard-content" id="main-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PLATAFORMA DE PREPARACIÓN SABER 11</p>
          <h1>¡Hola, {studentName}! Es hora de seguir avanzando.</h1>
        </div>
        <span className="demo-badge"><span />{dashboardDemo.dataLabel}</span>
      </div>

      {notice && (
        <div className="inline-notice" role="status">
          <Icon name="spark" />
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} aria-label="Cerrar aviso"><Icon name="close" /></button>
        </div>
      )}

      <ScoreSummary onContinue={showDemoNotice} />

      <div className="dashboard-grid">
        <SubjectPerformance />
        <TrendChart />
        <Insights />
        <NationalComparison />
        <NextSteps onSelect={setNotice} />
      </div>

      <p className="dashboard-disclaimer">
        DESPEGA es una plataforma independiente. Esta pantalla usa datos ficticios y no muestra resultados oficiales del ICFES.
      </p>
    </main>
  );
}
