import { useEffect, useState } from 'react';
import { canStartActivity, gradeActivity, learningPilot, type ActivityResult, type PilotLesson } from '../data/learningPilot';
import { classesForTopic, syllabusAreas, topicPath } from '../data/syllabus';
import type { LearningRoute } from '../navigation/routes';
import type { LearningSessionState } from '../data/progress';
import { AppLink } from './AppLink';
import { Icon } from './Icon';
import { SyllabusCatalog } from './SyllabusCatalog';

type LearningFlowProps = {
  route: LearningRoute;
  onNavigate: (path: string) => void;
  learningSession: LearningSessionState;
  onLessonStarted: (lessonId: string) => void;
  onLessonCompleted: (lessonId: string) => void;
  onActivityCompleted: () => void;
};

const classPath = (lessonId: string) => `/clases/${lessonId}`;
const activityPath = (lessonId: string) => `${classPath(lessonId)}/demuestra`;
const resultPath = (lessonId: string) => `/resultados/${lessonId}`;
const pilotArea = syllabusAreas.find((item) => item.slug === learningPilot.syllabusLocation.areaSlug)!;
const pilotModule = pilotArea.modules.find((item) => item.number === learningPilot.syllabusLocation.moduleNumber)!;
const pilotTopic = pilotModule.topics.find((item) => item.number === learningPilot.syllabusLocation.topicNumber)!;
const pilotTopicPath = topicPath(
  learningPilot.syllabusLocation.areaSlug,
  learningPilot.syllabusLocation.moduleNumber,
  learningPilot.syllabusLocation.topicNumber,
);

function Breadcrumbs({ route, lesson, onNavigate }: { route: LearningRoute; lesson?: PilotLesson; onNavigate: (path: string) => void }) {
  const location = route.areaSlug ? route : lesson ? learningPilot.syllabusLocation : undefined;
  const area = location && syllabusAreas.find((item) => item.slug === location.areaSlug);
  const module = area?.modules.find((item) => item.number === location?.moduleNumber);
  const topic = module?.topics.find((item) => item.number === location?.topicNumber);
  const page = route.page;
  const labels: Array<{ label: string; path?: string }> = [
    { label: 'Clases', path: '/aprender' },
    ...(area ? [{ label: area.title, path: `/aprender/${area.slug}` }] : []),
    ...(area && module ? [{ label: module.title, path: `/aprender/${area.slug}/modulo-${module.number}` }] : []),
    ...(area && module && topic ? [{ label: topic.title, path: topicPath(area.slug, module.number, topic.number) }] : []),
    ...(lesson && ['lesson', 'activity', 'results'].includes(page) ? [{ label: lesson.title }] : []),
    ...(page === 'activity' ? [{ label: 'Demuestra lo aprendido' }] : []),
    ...(page === 'results' ? [{ label: 'Resultados' }] : []),
  ];
  return <nav className="learning-breadcrumbs" aria-label="Ruta de navegación">{labels.map((item, index) => <span key={`${item.label}-${index}`}>{item.path ? <AppLink to={item.path} onNavigate={onNavigate}>{item.label}</AppLink> : <span aria-current="page">{item.label}</span>}{index < labels.length - 1 && <span aria-hidden="true">/</span>}</span>)}</nav>;
}

function Heading({ eyebrow, title, description, route, lesson, onNavigate }: {
  eyebrow: string; title: string; description: string; route: LearningRoute; lesson?: PilotLesson; onNavigate: (path: string) => void;
}) {
  return <><Breadcrumbs route={route} lesson={lesson} onNavigate={onNavigate} /><div className="page-heading learning-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="learning-lede">{description}</p></div><span className="demo-badge"><span />Contenido de demostración</span></div></>;
}

export function LearningFlow({ route, onNavigate, learningSession, onLessonStarted, onLessonCompleted, onActivityCompleted }: LearningFlowProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [latestResult, setLatestResult] = useState<{ lessonId: string; result: ActivityResult } | null>(null);
  const lesson = learningPilot.lessons.find(({ id }) => id === route.classId);
  const page = route.page;
  const completedIds = learningSession.completedLessonIds;
  const area = route.areaSlug ? syllabusAreas.find((item) => item.slug === route.areaSlug) : undefined;
  const module = area?.modules.find((item) => item.number === route.moduleNumber);
  const topic = module?.topics.find((item) => item.number === route.topicNumber);

  useEffect(() => {
    if (lesson && page === 'lesson') onLessonStarted(lesson.id);
  }, [lesson?.id, page, onLessonStarted]);

  const main = (() => {
    if (page === 'areas') return (
      <>
        <Heading eyebrow="RUTA DE APRENDIZAJE" title="Clases" description="Elige un área para explorar sus módulos, temas y clases." route={route} onNavigate={onNavigate} />
        <SyllabusCatalog route={route} onNavigate={onNavigate} />
      </>
    );
    if (page === 'modules') return (
      <>
        {!area ? <section className="panel learning-empty"><h1>Área no disponible</h1></section> : <>
          <Heading eyebrow={area.title} title="Módulos" description="Explora los temas de cada módulo." route={route} onNavigate={onNavigate} />
          <SyllabusCatalog route={route} onNavigate={onNavigate} />
        </>}
      </>
    );
    if (page === 'topics') return (
      <>
        {!area || !module ? <section className="panel learning-empty"><h1>Módulo no disponible</h1></section> : <>
          <Heading eyebrow={area.title} title="Temas" description="Selecciona un tema para ver las clases disponibles." route={route} onNavigate={onNavigate} />
          <SyllabusCatalog route={route} onNavigate={onNavigate} />
        </>}
      </>
    );
    if (page === 'classes') return (
      <>
        {!area || !module || !topic ? <section className="panel learning-empty"><h1>Tema no disponible</h1></section> : <>
        <Heading eyebrow={`${area.title} · ${module.title}`} title={topic.title} description={classesForTopic(area.slug, module.number, topic.number).length ? 'Cada clase incluye Aprende y su actividad Demuestra lo aprendido.' : 'El contenido de las clases para este tema está pendiente de preparación.'} route={route} onNavigate={onNavigate} />
        {classesForTopic(area.slug, module.number, topic.number).length === 0
          ? <section className="panel syllabus-empty" aria-label="Contenido pendiente"><span className="learning-status">Contenido pendiente</span><p>Este tema está incluido en el temario. Sus clases estarán disponibles cuando se prepare contenido educativo.</p></section>
          : <div className="learning-class-list">{classesForTopic(area.slug, module.number, topic.number).map((item, index) => {
          const completed = completedIds.includes(item.id);
          return <article className="panel learning-class-card" key={item.id}><span className="learning-class-number">{String(index + 1).padStart(2, '0')}</span><div className="learning-class-copy"><span className="learning-status">{completed ? 'Clase completada' : 'Clase de demostración'}</span><h2>{item.title}</h2><p>{item.summary}</p><div className="learning-class-actions"><AppLink className="button button--primary" to={classPath(item.id)} onNavigate={onNavigate}><Icon name="book" />{completed ? 'Repasar clase' : 'Aprende'}</AppLink>{completed ? <AppLink className="button button--secondary" to={activityPath(item.id)} onNavigate={onNavigate}>Demuestra lo aprendido<Icon name="arrow" /></AppLink> : <span className="learning-locked-label"><Icon name="lock" />Actividad bloqueada hasta completar la clase</span>}</div></div></article>;
        })}</div>}
        </>}
      </>
    );
    if (!lesson) return <section className="panel learning-empty"><h1>Clase no disponible</h1><p>Esta clase no forma parte del contenido piloto.</p><AppLink className="button button--secondary" to={pilotTopicPath} onNavigate={onNavigate}>Volver a las clases</AppLink></section>;

    if (page === 'lesson') return (
      <>
        <Heading eyebrow={`${pilotArea.title} · ${pilotTopic.title}`} title={lesson.title} description={lesson.summary} route={route} lesson={lesson} onNavigate={onNavigate} />
        <div className="lesson-layout"><aside className="panel lesson-outline"><h2>En esta clase</h2><ol>{lesson.sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}>{index + 1}. {section.title}</a></li>)}</ol><p>Lectura de demostración · sin tiempo límite</p></aside><div className="lesson-content">{lesson.sections.map((section, index) => <section className="panel lesson-section" id={section.id} key={section.id}><p className="eyebrow">PARTE {index + 1}</p><h2>{section.title}</h2><p>{section.body}</p>{section.example && <div className="lesson-example"><strong>Ejemplo</strong><p>{section.example}</p></div>}{section.takeaway && <p className="lesson-takeaway"><Icon name="spark" />{section.takeaway}</p>}</section>)}<div className="lesson-completion"><p>Al terminar la lectura, puedes desbloquear la actividad de esta clase.</p><button className="button button--primary" type="button" onClick={() => { onLessonCompleted(lesson.id); onNavigate(activityPath(lesson.id)); }}>Terminar clase y continuar<Icon name="arrow" /></button></div></div></div>
      </>
    );

    if (page === 'activity') {
      const unlocked = canStartActivity(lesson.id, completedIds);
      if (!unlocked) return <><Heading eyebrow="ACTIVIDAD DE CLASE" title="Demuestra lo aprendido" description="Completa primero la clase para habilitar su actividad." route={route} lesson={lesson} onNavigate={onNavigate} /><section className="panel learning-locked-panel"><Icon name="lock" /><div><h2>Actividad bloqueada</h2><p>Lee la clase y selecciona “Terminar clase” al final para continuar.</p><AppLink className="button button--primary" to={classPath(lesson.id)} onNavigate={onNavigate}>Ir a Aprende<Icon name="arrow" /></AppLink></div></section></>;
      return <>
        <Heading eyebrow={`${pilotArea.title} · ${pilotTopic.title}`} title="Demuestra lo aprendido" description="Responde las preguntas. Verás la revisión y las explicaciones al finalizar toda la actividad." route={route} lesson={lesson} onNavigate={onNavigate} />
        <div className="activity-intro"><span className="demo-badge"><span />Actividad original de demostración</span><span>{lesson.activity.questions.length} preguntas · sin límite de tiempo</span></div>
        <form className="activity-form" onSubmit={(event) => { event.preventDefault(); const result = gradeActivity(lesson.activity, answers); setLatestResult({ lessonId: lesson.id, result }); onActivityCompleted(); setAnswers({}); onNavigate(resultPath(lesson.id)); }}>
          {lesson.activity.questions.map((item, index) => <fieldset className="panel activity-question" key={item.id}><legend><span>Pregunta {index + 1} de {lesson.activity.questions.length}</span>{item.prompt}</legend><div className="activity-options">{item.options.map((option) => <label className={`activity-option${answers[item.id] === option.id ? ' activity-option--selected' : ''}`} key={option.id}><input type="radio" name={item.id} value={option.id} checked={answers[item.id] === option.id} onChange={() => setAnswers((current) => ({ ...current, [item.id]: option.id }))} /><span className="activity-option__marker" aria-hidden="true" /><span>{option.text}</span></label>)}</div></fieldset>)}
          <div className="activity-submit"><p>La retroalimentación aparecerá cuando entregues la actividad.</p><button className="button button--primary" type="submit">Finalizar y ver resultados<Icon name="arrow" /></button></div>
        </form>
      </>;
    }

    const result = latestResult?.lessonId === lesson.id ? latestResult.result : null;
    if (!result) return <><Heading eyebrow="ACTIVIDAD DE CLASE" title="Resultados no disponibles" description="Completa la actividad para consultar sus respuestas y explicaciones." route={route} lesson={lesson} onNavigate={onNavigate} /><section className="panel learning-empty"><p>Los resultados de esta demostración solo se conservan durante esta sesión.</p><AppLink className="button button--primary" to={canStartActivity(lesson.id, completedIds) ? activityPath(lesson.id) : classPath(lesson.id)} onNavigate={onNavigate}>Continuar<Icon name="arrow" /></AppLink></section></>;
    return <>
      <Heading eyebrow={`${pilotArea.title} · ${pilotTopic.title}`} title="Resultados de la actividad" description="Revisa cada respuesta y usa las explicaciones para decidir qué repasar." route={route} lesson={lesson} onNavigate={onNavigate} />
      <section className="panel result-summary" aria-live="polite"><span className="result-summary__score">{result.correctCount}<small> / {result.totalCount}</small></span><div><h2>{result.correctCount} correctas · {result.incorrectCount} incorrectas · {result.unansweredCount} sin responder</h2><p>Resultado formativo de esta actividad de demostración. No es un puntaje Saber 11.</p></div></section>
      <div className="result-review">{result.responses.map(({ question: item, selectedOptionId, status }, index) => <article className="panel result-item" key={item.id}><div className="result-item__heading"><span className={`result-status result-status--${status}`}>{status === 'correct' ? 'Correcta' : selectedOptionId ? 'Incorrecta' : 'Sin respuesta'}</span><span>Pregunta {index + 1}</span></div><h2>{item.prompt}</h2><p className="result-item__answer"><strong>Tu respuesta: </strong>{item.options.find(({ id }) => id === selectedOptionId)?.text ?? 'No seleccionaste una respuesta.'}</p>{status === 'incorrect' && <p className="result-item__answer"><strong>Respuesta correcta: </strong>{item.options.find(({ id }) => id === item.correctOptionId)?.text}</p>}<div className="result-explanation"><strong>Explicación</strong><p>{item.explanation}</p></div></article>)}</div>
      <section className="panel learning-next-step"><div><p className="eyebrow">SIGUIENTE PASO</p><h2>¿Qué puedes repasar?</h2><p>{result.incorrectCount || result.unansweredCount ? 'Vuelve a los conceptos de esta clase y revisa los pasos de interpretación.' : 'Buen trabajo en esta muestra. Repasa la clase para consolidar el método.'}</p></div><AppLink className="button button--secondary" to={classPath(lesson.id)} onNavigate={onNavigate}>Repasar clase<Icon name="arrow" /></AppLink><AppLink className="button button--primary" to={pilotTopicPath} onNavigate={onNavigate}>Volver al tema</AppLink></section>
    </>;
  })();

  return <main className="dashboard-content learning-page" id="main-content" data-attempt={route.attemptId ?? undefined}>{main}<p className="learning-demo-note">{learningPilot.dataLabel} El progreso de esta demostración se conserva solo mientras esta página permanezca abierta.</p></main>;
}
