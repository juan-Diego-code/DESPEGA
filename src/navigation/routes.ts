import type { IconName } from '../components/Icon';

export type RouteId = 'home' | 'diagnosis' | 'practice' | 'simulations' | 'progress' | 'goal' | 'profile';

type RouteBase = {
  id: RouteId;
  path: string;
  label: string;
  icon: IconName;
};

type MainRoute = RouteBase & { id: 'home'; kind: 'dashboard' };
export type ProvisionalRoute = RouteBase & {
  id: Exclude<RouteId, 'home'>;
  kind: 'provisional';
  description: string;
  includes: string[];
};

export type AppRoute = MainRoute | ProvisionalRoute;

export const appRoutes: AppRoute[] = [
  { id: 'home', path: '/', label: 'Inicio', icon: 'home', kind: 'dashboard' },
  {
    id: 'diagnosis', path: '/diagnostico', label: 'Diagnóstico', icon: 'diagnostic', kind: 'provisional',
    description: 'Una evaluación inicial orientativa en las cinco áreas de Saber 11.',
    includes: ['Realización sin crear una cuenta', 'Fortalezas y dificultades generales'],
  },
  {
    id: 'practice', path: '/practicar', label: 'Practicar', icon: 'practice', kind: 'provisional',
    description: 'Práctica con preguntas originales organizadas por área y competencia.',
    includes: ['Selección de área y competencia', 'Explicación pedagógica de las respuestas'],
  },
  {
    id: 'simulations', path: '/simulacros', label: 'Simulacros', icon: 'simulation', kind: 'provisional',
    description: 'Evaluaciones cronometradas con organización basada en la estructura oficial vigente.',
    includes: ['Simulacros completos y por área', 'Resultados detallados al finalizar'],
  },
  {
    id: 'progress', path: '/progreso', label: 'Progreso', icon: 'progress', kind: 'provisional',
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

export const mobileRouteIds: RouteId[] = ['home', 'diagnosis', 'practice', 'simulations', 'progress'];

export function routeFromPath(pathname: string): AppRoute | null {
  return appRoutes.find(({ path }) => path === pathname) ?? null;
}
