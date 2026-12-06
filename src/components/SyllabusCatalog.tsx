import { areaPath, classesForTopic, modulePath, syllabusAreas, topicPath } from '../data/syllabus';
import type { LearningRoute } from '../navigation/routes';
import { AppLink } from './AppLink';
import { Icon } from './Icon';

type SyllabusCatalogProps = {
  route: LearningRoute;
  onNavigate: (path: string) => void;
};

export function SyllabusCatalog({ route, onNavigate }: SyllabusCatalogProps) {
  if (route.page === 'areas') {
    return (
      <section className="learning-card-grid" aria-label="Áreas del temario">
        {syllabusAreas.map((area) => (
          <AppLink className="panel learning-area-card learning-area-card--available" to={areaPath(area.slug)} onNavigate={onNavigate} key={area.slug}>
            <span className="learning-card-icon"><Icon name={area.slug === 'matematicas' ? 'math' : 'book'} /></span>
            <span className="learning-card-copy"><strong>{area.title}</strong><span>{area.modules.length} módulos</span></span>
            <Icon name="arrow" className="learning-card-arrow" />
          </AppLink>
        ))}
      </section>
    );
  }

  const area = syllabusAreas.find((item) => item.slug === route.areaSlug);
  if (!area) return null;

  if (route.page === 'modules') {
    return (
      <div className="syllabus-list" aria-label={`Módulos de ${area.title}`}>
        {area.modules.map((module) => {
          const availableTopicCount = module.topics.filter((topic) => classesForTopic(area.slug, module.number, topic.number).length > 0).length;
          return (
            <AppLink className="panel syllabus-entry" to={modulePath(area.slug, module.number)} onNavigate={onNavigate} key={module.number}>
              <span className="syllabus-entry-number">{String(module.number).padStart(2, '0')}</span>
              <span className="syllabus-entry-copy"><strong>{module.title}</strong><span>{module.topics.length} temas</span></span>
              <span className="syllabus-entry-meta">{availableTopicCount ? `${availableTopicCount} tema con clases` : 'Contenido pendiente'}{module.status === 'upcoming' ? ' · Próximamente' : ''}</span>
              <Icon name="arrow" className="learning-card-arrow" />
            </AppLink>
          );
        })}
      </div>
    );
  }

  if (route.page === 'topics') {
    const module = area.modules.find((item) => item.number === route.moduleNumber);
    if (!module) return null;
    return (
      <div className="syllabus-list" aria-label={`Temas del módulo ${module.title}`}>
        {module.topics.map((topic) => {
          const availableClasses = classesForTopic(area.slug, module.number, topic.number);
          return (
            <AppLink className="panel syllabus-entry" to={topicPath(area.slug, module.number, topic.number)} onNavigate={onNavigate} key={topic.number}>
              <span className="syllabus-entry-number">{String(topic.number).padStart(2, '0')}</span>
              <span className="syllabus-entry-copy"><strong>{topic.title}</strong></span>
              <span className={`syllabus-entry-meta${availableClasses.length ? ' syllabus-entry-meta--available' : ''}`}>
                {availableClasses.length ? `${availableClasses.length} clases disponibles` : 'Contenido pendiente'}{topic.status === 'upcoming' ? ' · Próximamente' : ''}
              </span>
              <Icon name="arrow" className="learning-card-arrow" />
            </AppLink>
          );
        })}
      </div>
    );
  }

  return null;
}
