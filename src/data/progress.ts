import { learningPilot } from './learningPilot.ts';

export const saberAreas = [
  'Matemáticas',
  'Lectura Crítica',
  'Sociales y Ciudadanas',
  'Ciencias Naturales',
  'Inglés',
] as const;

export type SaberArea = (typeof saberAreas)[number];

export type LearningSessionState = {
  startedLessonIds: string[];
  completedLessonIds: string[];
  completedActivities: number;
};

export const emptyLearningSession: LearningSessionState = {
  startedLessonIds: [],
  completedLessonIds: [],
  completedActivities: 0,
};

function addOnce(values: string[], value: string): string[] {
  return values.includes(value) ? values : [...values, value];
}

export function markLessonStarted(state: LearningSessionState, lessonId: string): LearningSessionState {
  return learningPilot.lessons.some(({ id }) => id === lessonId)
    ? { ...state, startedLessonIds: addOnce(state.startedLessonIds, lessonId) }
    : state;
}

export function markClassCompleted(state: LearningSessionState, lessonId: string): LearningSessionState {
  if (!learningPilot.lessons.some(({ id }) => id === lessonId)) return state;
  return {
    ...state,
    startedLessonIds: addOnce(state.startedLessonIds, lessonId),
    completedLessonIds: addOnce(state.completedLessonIds, lessonId),
  };
}

export function markActivitySubmitted(state: LearningSessionState): LearningSessionState {
  return { ...state, completedActivities: state.completedActivities + 1 };
}

export function summarizeLearningSession(state: LearningSessionState) {
  const validLessonIds = new Set(learningPilot.lessons.map(({ id }) => id));
  const started = new Set(state.startedLessonIds.filter((id) => validLessonIds.has(id)));
  const completed = new Set(state.completedLessonIds.filter((id) => validLessonIds.has(id)));
  const startedCompetencies = started.size > 0 ? 1 : 0;

  return {
    completedLessons: completed.size,
    totalLessons: learningPilot.lessons.length,
    startedCompetencies,
    completedActivities: Math.max(0, state.completedActivities),
  };
}

export type SimulationMode = 'area' | 'multiple' | 'complete';
export type SimulationAreaResult = { area: SaberArea; correct: number; total: number };
export type SimulationAttempt = {
  id: string;
  completedAt: string;
  mode: SimulationMode;
  areas: SaberArea[];
  resultLabel?: string | null;
  areaResults: SimulationAreaResult[];
};

export type ProgressReport = {
  scoreScale: { min: 0; max: 500 };
  studentAverage: null;
  averageStatus: 'no-simulations' | 'methodology-pending';
  nationalAverage: null;
  nationalStatus: 'unavailable';
  areaResults: Array<{ area: SaberArea; result: SimulationAreaResult | null }>;
  evolution: never[];
  history: SimulationAttempt[];
};

export function buildSimulationReport(attempts: SimulationAttempt[]): ProgressReport {
  const orderedAttempts = [...attempts].sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  const areaResults = saberAreas.map((area) => {
    const latest = orderedAttempts
      .flatMap(({ areaResults: results }) => results)
      .find((result) => result.area === area && Number.isInteger(result.correct)
        && Number.isInteger(result.total) && result.total > 0
        && result.correct >= 0 && result.correct <= result.total) ?? null;
    return { area, result: latest };
  });

  return {
    scoreScale: { min: 0, max: 500 },
    studentAverage: null,
    averageStatus: orderedAttempts.length ? 'methodology-pending' : 'no-simulations',
    nationalAverage: null,
    nationalStatus: 'unavailable',
    areaResults,
    evolution: [],
    history: orderedAttempts,
  };
}

