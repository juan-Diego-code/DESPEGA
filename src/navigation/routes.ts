import type { IconName } from '../components/Icon';
import { findSyllabusArea } from '../data/syllabus.ts';

export type RouteId = 'landing' | 'access' | 'home' | 'diagnosis' | 'learn' | 'simulations' | 'progress' | 'goal' | 'profile' | 'legal' | 'credits';

type RouteBase = {
  id: RouteId;
  path: string;
  label: string;
  icon: IconName;
};

type LandingRoute = RouteBase & { id: 'landing'; kind: 'landing' };
type AccessRoute = RouteBase & { id: 'access'; kind: 'access'; mode: 'register' | 'login' };
type MainRoute = RouteBase & { id: 'home'; kind: 'dashboard' };
export type ProvisionalRoute = RouteBase & {
  id: Exclude<RouteId, 'landing' | 'access' | 'home' | 'learn' | 'legal' | 'credits'>;
  kind: 'provisional';
  description: string;
  includes: string[];
};

export type LearningPage = 'areas' | 'modules' | 'topics' | 'classes' | 'lesson' | 'activity' | 'results';
export type LearningRoute = RouteBase & {
  id: 'learn';
  kind: 'learning';
  page: LearningPage;
  areaSlug?: string;
  moduleNumber?: number;
  topicNumber?: number;
  classId?: string;
  attemptId?: string;
};

export type LegalRoute = RouteBase & { id: 'legal'; kind: 'legal' };
export type CreditsRoute = RouteBase & { id: 'credits'; kind: 'credits' };
export type AppRoute = LandingRoute | AccessRoute | MainRoute | ProvisionalRoute | LearningRoute | LegalRoute | CreditsRoute;

export const appRoutes: AppRoute[] = [
  { id: 'landing', path: '/', label: 'Presentación', icon: 'home', kind: 'landing' },
  { id: 'access', path: '/acceso', label: 'Acceso', icon: 'user', kind: 'access', mode: 'register' },
  { id: 'home', path: '/inicio', label: 'Inicio', icon: 'home', kind: 'dashboard' },
  {
    id: 'diagnosis', path: '/diagnostico', label: 'Diagnóstico', icon: 'diagnostic', kind: 'provisional',
    description: 'Una evaluación inicial orientativa en las cinco áreas de Saber 11.',
    includes: ['Realización sin crear una cuenta', 'Fortalezas y dificultades generales'],
  },
  {
    id: 'learn', path: '/aprender', label: 'Clases', icon: 'book', kind: 'learning', page: 'areas',
  },
  {
    id: 'simulations', path: '/simulacros', label: 'Simulacros', icon: 'simulation', kind: 'provisional',
    description: 'Evaluaciones cronometradas con organización basada en la estructura oficial vigente.',
    includes: ['Simulacros completos y por área', 'Resultados detallados al finalizar'],
  },
  {
    id: 'progress', path: '/progreso', label: 'Mi progreso', icon: 'progress', kind: 'provisional',
    description: 'Consulta el desempeño por área y la evolución de los resultados guardados.',
    includes: ['Estadísticas con porcentajes y denominadores', 'Historial de resultados y evolución'],
  },
  {
    id: 'goal', path: '/meta', label: 'Mi meta', icon: 'target', kind: 'provisional',
    description: 'Define un objetivo personal en la escala de 0 a 500 y revisa tu avance.',
    includes: ['Meta personal editable', 'El objetivo no representa una predicción de puntaje'],
  },
  {
    id: 'profile', path: '/perfil', label: 'Mi perfil', icon: 'user', kind: 'provisional',
    description: 'Gestiona la información básica y las preferencias de tu experiencia.',
    includes: ['Perfil e historial asociados a una cuenta', 'Opciones de configuración pendientes'],
  },
  { id: 'legal', path: '/legal', label: 'Privacidad y condiciones', icon: 'book', kind: 'legal' },
  { id: 'credits', path: '/creditos', label: 'Créditos', icon: 'user', kind: 'credits' },
];

export const navigationRouteIds: RouteId[] = ['home', 'learn', 'simulations', 'progress', 'profile'];
export const mobileRouteIds = navigationRouteIds;

export function routeFromPath(location: string): AppRoute | null {
  const [pathname, search = ''] = location.split('?');
  const cleanPath = pathname.split('#')[0] || '/';

  if (cleanPath === '/acceso') {
    const mode = new URLSearchParams(search.split('#')[0]).get('mode') === 'login' ? 'login' : 'register';
    const route = appRoutes.find((candidate): candidate is AccessRoute => candidate.id === 'access')!;
    return { ...route, mode, label: mode === 'login' ? 'Iniciar sesión' : 'Registrarme' };
  }

  const exactRoute = appRoutes.find(({ path }) => path === cleanPath);
  if (exactRoute) return exactRoute;

  const learningRoute = appRoutes.find((route): route is LearningRoute => route.id === 'learn')!;
  const legacyPilotPath = '/aprender/matematicas/interpretacion-y-representacion';
  if (pathname === legacyPilotPath) {
    const area = findSyllabusArea('matematicas')!;
    const module = area.modules[1];
    const topic = module.topics[0];
    return { ...learningRoute, path: pathname, label: topic.title, page: 'classes', areaSlug: area.slug, moduleNumber: module.number, topicNumber: topic.number };
  }

  const catalogMatch = pathname.match(/^\/aprender\/([a-z-]+)(?:\/modulo-(\d+)(?:\/tema-(\d+))?)?$/);
  if (catalogMatch) {
    const [, areaSlug, moduleValue, topicValue] = catalogMatch;
    const area = findSyllabusArea(areaSlug);
    if (!area) return null;
    if (!moduleValue) return { ...learningRoute, path: pathname, label: area.title, page: 'modules', areaSlug };

    const moduleNumber = Number(moduleValue);
    const module = area.modules.find((item) => item.number === moduleNumber);
    if (!module) return null;
    if (!topicValue) return { ...learningRoute, path: pathname, label: module.title, page: 'topics', areaSlug, moduleNumber };

    const topicNumber = Number(topicValue);
    const topic = module.topics.find((item) => item.number === topicNumber);
    if (!topic) return null;
    return { ...learningRoute, path: pathname, label: topic.title, page: 'classes', areaSlug, moduleNumber, topicNumber };
  }

  const lessonRoutes: Array<{ pattern: RegExp; page: LearningPage; label: string; attempt?: boolean }> = [
    { pattern: /^\/clases\/([a-z0-9-]+)$/, page: 'lesson', label: 'Aprende' },
    { pattern: /^\/clases\/([a-z0-9-]+)\/demuestra$/, page: 'activity', label: 'Demuestra lo aprendido' },
    { pattern: /^\/resultados\/([a-z0-9-]+)$/, page: 'results', label: 'Resultados', attempt: true },
  ];
  for (const candidate of lessonRoutes) {
    const match = pathname.match(candidate.pattern);
    if (!match) continue;
    return {
      ...learningRoute,
      path: pathname,
      label: candidate.label,
      page: candidate.page,
      classId: match[1],
      ...(candidate.attempt ? { attemptId: match[1] } : {}),
    };
  }
  return null;
}
