export type SubjectPerformance = {
  id: string;
  name: string;
  icon: 'book' | 'math' | 'social' | 'science' | 'english';
  correct: number;
  total: number;
};

export type HistoryPoint = {
  year: string;
  score: number;
  fictional: true;
};

export type DashboardDemo = {
  dataLabel: string;
  studentName: string;
  score: {
    estimatedScore: number;
    goalScore: number;
    kind: 'despega-estimate-demo';
  };
  subjects: SubjectPerformance[];
  history: HistoryPoint[];
  strengths: string[];
  improvementAreas: string[];
  comparison: {
    status: 'unavailable';
    goalScore: number;
    year: null;
    source: null;
    reference: null;
  };
  recommendations: string[];
};

/** All values are fictional UI fixtures; none represent student or ICFES data. */
export const dashboardDemo: DashboardDemo = {
  dataLabel: 'Demostración — datos ficticios',
  studentName: 'Estudiante',
  score: {
    estimatedScore: 347,
    goalScore: 430,
    kind: 'despega-estimate-demo',
  },
  subjects: [
    { id: 'reading', name: 'Lectura Crítica', icon: 'book', correct: 18, total: 25 },
    { id: 'math', name: 'Matemáticas', icon: 'math', correct: 17, total: 25 },
    { id: 'social', name: 'Sociales y Ciudadanas', icon: 'social', correct: 14, total: 25 },
    { id: 'science', name: 'Ciencias Naturales', icon: 'science', correct: 16, total: 25 },
    { id: 'english', name: 'Inglés', icon: 'english', correct: 16, total: 25 },
  ],
  history: [
    { year: '2021', score: 100, fictional: true },
    { year: '2022', score: 190, fictional: true },
    { year: '2023', score: 350, fictional: true },
    { year: '2024', score: 300, fictional: true },
    { year: '2025', score: 470, fictional: true },
  ],
  strengths: ['Comprensión lectora', 'Análisis de datos'],
  improvementAreas: [
    'Comprensión de información específica',
    'Interpretación de datos',
    'Análisis de argumentos',
  ],
  comparison: {
    status: 'unavailable',
    goalScore: 430,
    year: null,
    source: null,
    reference: null,
  },
  recommendations: [
    'Practicar funciones trigonométricas',
    'Reforzar lectura crítica',
    'Iniciar un simulacro cuando esté disponible',
  ],
};

export function getAccuracy(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function getProgressToGoal(score: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((score / goal) * 100));
}

