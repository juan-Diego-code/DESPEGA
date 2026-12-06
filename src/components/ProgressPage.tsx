import { buildSimulationReport, saberAreas, summarizeLearningSession, type LearningSessionState, type SaberArea, type SimulationAttempt } from '../data/progress';
import { AppLink } from './AppLink';
import { Icon } from './Icon';

type ProgressPageProps = {
  learningSession: LearningSessionState;
  onNavigate: (path: string) => void;
};

const simulationAttempts: SimulationAttempt[] = [];

const referenceCopy = {
  goal: 'Meta personal',
  student: 'Promedio actual del estudiante',
  national: 'Promedio nacional ICFES',
};

function AreaProgressCard({ area, result }: { area: SaberArea; result: ReturnType<typeof buildSimulationReport>['areaResults'][number]['result'] }) {
  return (
    <article className="panel progress-area-card">
      <h3>{area}</h3>
      {result ? (
        <>
          <div className="progress-area-count"><strong>{result.correct}/{result.total}</strong><span>respuestas correctas en el simulacro más reciente disponible</span></div>
          <div className="progress-track" role="progressbar" aria-label={`${area}: respuestas correctas en el simulacro más reciente`} aria-valuemin={0} aria-valuemax={result.total} aria-valuenow={result.correct}>
            <span className="progress-track__fill" style={{ width: `${Math.round((result.correct / result.total) * 100)}%` }} />
          </div>
        </>
      ) : (
        <p className="progress-empty-label"><Icon name="simulation" />Sin resultados de simulacros</p>
      )}
    </article>
  );
}

export function ProgressPage({ learningSession, onNavigate }: ProgressPageProps) {
  const report = buildSimulationReport(simulationAttempts);
  const learning = summarizeLearningSession(learningSession);

  return (
    <main className="dashboard-content progress-page" id="main-content">
      <div className="page-heading">
        <div><p className="eyebrow">TU RECORRIDO DESPEGA</p><h1>Mi progreso</h1><p className="progress-lede">Consulta por separado lo que has avanzado en clases y tu desempeño en simulacros.</p></div>
        <span className="demo-badge"><span />Datos de esta sesión</span>
      </div>

      <section className="panel score-reference-panel" aria-labelledby="score-reference-title">
        <div className="progress-section-heading"><div><p className="eyebrow">ESCALA DE REFERENCIA</p><h2 id="score-reference-title">Puntaje general · 0 a 500</h2></div></div>
        <p className="progress-section-copy">Las posiciones solo se mostrarán cuando existan valores válidos y comparables. Las actividades de clase no se convierten a puntajes Saber 11.</p>
        <div className="score-scale" role="img" aria-label="Escala de 0 a 500. No hay valores comparables disponibles para ubicar los tres marcadores.">
          <div className="score-scale__track" />
          <div className="score-scale__ticks" aria-hidden="true"><span>0</span><span>100</span><span>200</span><span>300</span><span>400</span><span>500</span></div>
        </div>
        <ul className="score-reference-list" aria-label="Referencias de puntaje">
          <li><span className="score-reference-marker score-reference-marker--goal" aria-hidden="true" /><span>{referenceCopy.goal}</span><strong>No definida</strong></li>
          <li><span className="score-reference-marker score-reference-marker--student" aria-hidden="true" /><span>{referenceCopy.student}</span><strong>{report.averageStatus === 'no-simulations' ? 'Sin simulacros completados' : 'Cálculo pendiente'}</strong></li>
          <li><span className="score-reference-marker score-reference-marker--national" aria-hidden="true" /><span>{referenceCopy.national}</span><strong>Dato oficial no disponible</strong></li>
        </ul>
        <p className="panel__note">No se muestra un promedio nacional porque no hay una referencia oficial comparable documentada. El promedio del estudiante requiere una metodología aprobada para combinar simulacros por área, múltiples y completos.</p>
      </section>

      <section className="progress-block" aria-labelledby="area-progress-title">
        <div className="progress-section-heading"><div><p className="eyebrow">SIMULACROS</p><h2 id="area-progress-title">Progreso por áreas</h2></div></div>
        <p className="progress-section-copy">El desempeño por área se consulta a partir de respuestas de simulacros completados, sin mezclar resultados de actividades de clase.</p>
        <div className="progress-area-grid">{saberAreas.map((area) => <AreaProgressCard key={area} area={area} result={report.areaResults.find((entry) => entry.area === area)?.result ?? null} />)}</div>
      </section>

      <div className="progress-lower-grid">
        <section className="panel progress-block" aria-labelledby="evolution-title">
          <div className="progress-section-heading"><div><p className="eyebrow">SIMULACROS</p><h2 id="evolution-title">Evolución</h2></div></div>
          {report.evolution.length ? <p className="progress-section-copy">La evolución aparecerá cuando haya resultados comparables.</p> : <div className="progress-empty-state"><span className="progress-empty-state__icon"><Icon name="progress" /></span><h3>Aún no hay evolución para mostrar</h3><p>Completa simulacros para registrar puntos con fecha y revisar cambios en tu desempeño. No se crean datos históricos de ejemplo.</p></div>}
          <p className="panel__note">Las actividades «Demuestra lo aprendido» se registran en el progreso de clases, no en esta gráfica.</p>
        </section>

        <section className="panel progress-block" aria-labelledby="learning-progress-title">
          <div className="progress-section-heading"><div><p className="eyebrow">APRENDER</p><h2 id="learning-progress-title">Progreso de aprendizaje</h2></div></div>
          <dl className="learning-progress-stats">
            <div><dt>Clases completadas</dt><dd>{learning.completedLessons}<span> / {learning.totalLessons}</span></dd></div>
            <div><dt>Competencias iniciadas</dt><dd>{learning.startedCompetencies}</dd></div>
            <div><dt>Actividades realizadas</dt><dd>{learning.completedActivities}</dd></div>
          </dl>
          <p className="panel__note">Estos datos reflejan esta sesión del navegador. No se guardan permanentemente y las actividades no son simulacros.</p>
          <AppLink className="button button--secondary progress-action" to="/aprender" onNavigate={onNavigate}>Continuar aprendiendo<Icon name="arrow" /></AppLink>
        </section>
      </div>

      <section className="panel progress-block progress-history" aria-labelledby="simulation-history-title">
        <div className="progress-section-heading"><div><p className="eyebrow">SIMULACROS</p><h2 id="simulation-history-title">Historial de simulacros</h2></div></div>
        {report.history.length ? (
          <ol className="progress-history-list">{report.history.map((attempt) => <li className="progress-history-item" key={attempt.id}><h3>{new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' }).format(new Date(attempt.completedAt))}</h3><dl><div><dt>Modalidad</dt><dd>{attempt.mode === 'area' ? 'Por área' : attempt.mode === 'multiple' ? 'Múltiple' : 'Completo'}</dd></div><div><dt>Áreas evaluadas</dt><dd>{attempt.areas.join(', ')}</dd></div><div><dt>Resultado</dt><dd>{attempt.resultLabel ?? 'No disponible'}</dd></div></dl></li>)}</ol>
        ) : (
          <div className="progress-empty-state progress-empty-state--compact"><span className="progress-empty-state__icon"><Icon name="simulation" /></span><h3>Aún no has completado simulacros</h3><p>Cuando termines uno, aquí verás la fecha, modalidad, áreas y resultado disponible.</p><AppLink className="button button--primary" to="/simulacros" onNavigate={onNavigate}>Ir a Simulacros<Icon name="arrow" /></AppLink></div>
        )}
      </section>
    </main>
  );
}
