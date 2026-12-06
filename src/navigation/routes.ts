import type { IconName } from '../components/Icon';

export type RouteId = 'home' | 'diagnosis' | 'learn' | 'simulations' | 'progress' | 'goal' | 'profile';

type RouteBase = {
  id: RouteId;
  path: string;
  label: string;
  icon: IconName;
};

type MainRoute = RouteBase & { id: 'home'; kind: 'dashboard' };
export type ProvisionalRoute = RouteBase & {
  id: Exclude<RouteId, 'home' | 'learn'>;
  kind: 'provisional';
  description: string;
  includes: string[];
};

export type LearningPage = 'areas' | 'competencies' | 'classes' | 'lesson' | 'activity' | 'results';
export type LearningRoute = RouteBase & {
  id: 'learn';
  kind: 'learning';
  page: LearningPage;
  classId?: string;
  attemptId?: string;
};

export type AppRoute = MainRoute | ProvisionalRoute | LearningRoute;

export const appRoutes: AppRoute[] = [
  { id: 'home', path: '/', label: 'Inicio', icon: 'home', kind: 'dashboard' },
  {
    id: 'diagnosis', path: '/diagnostico', label: 'Diagnóstico', icon: 'diagnostic', kind: 'provisional',
    description: 'Una evaluación inicial orientativa en las cinco áreas de Saber 11.',
    includes: ['Realización sin crear una cuenta', 'Fortalezas y dificultades generales'],
  },
  {
    id: 'learn', path: '/aprender', label: 'Aprender', icon: 'book', kind: 'learning', page: 'areas',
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
    id: 'profile', path: '/perfil', label: 'Perfil y configuración', icon: 'user', kind: 'provisional',
    description: 'Gestiona la información básica y las preferencias de tu experiencia.',
    includes: ['Perfil e historial asociados a una cuenta', 'Opciones de configuración pendientes'],
  },
];

export const mobileRouteIds: RouteId[] = ['home', 'diagnosis', 'learn', 'simulations', 'progress'];

export function routeFromPath(pathname: string): AppRoute | null {
  const exactRoute = appRoutes.find(({ path }) => path === pathname);
  if (exactRoute) return exactRoute;

  const routes: Array<{ pattern: RegExp; page: LearningPage; label: string; classGroup: number; attempt?: boolean }> = [
    { pattern: /^\/aprender\/matematicas$/, page: 'competencies', label: 'Matemáticas', classGroup: 0 },
    { pattern: /^\/aprender\/matematicas\/interpretacion-y-representacion$/, page: 'classes', label: 'Interpretación y representación', classGroup: 0 },
    { pattern: /^\/clases\/([a-z0-9-]+)$/, page: 'lesson', label: 'Aprende', classGroup: 1 },
    { pattern: /^\/clases\/([a-z0-9-]+)\/demuestra$/, page: 'activity', label: 'Demuestra lo aprendido', classGroup: 1 },
    { pattern: /^\/resultados\/([a-z0-9-]+)$/, page: 'results', label: 'Resultados', classGroup: 1, attempt: true },
  ];
  for (const candidate of routes) {
    const match = pathname.match(candidate.pattern);
    if (!match) continue;
    const learningRoute = appRoutes.find((route): route is LearningRoute => route.id === 'learn')!;
    return {
      ...learningRoute,
      path: pathname,
      label: candidate.label,
      page: candidate.page,
      ...(candidate.classGroup === 1 ? { classId: match[1] } : {}),
      ...(candidate.attempt ? { attemptId: match[1] } : {}),
    };
  }
  return null;
}
