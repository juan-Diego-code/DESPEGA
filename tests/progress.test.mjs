import test from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyLearningSession,
  markActivitySubmitted,
  markClassCompleted,
  markLessonStarted,
  summarizeLearningSession,
  buildSimulationReport,
  saberAreas,
} from '../src/data/progress.ts';

test('learning progress is derived from session events without turning class activities into simulations', () => {
  const started = markLessonStarted(emptyLearningSession, 'leer-tablas');
  const completed = markClassCompleted(started, 'leer-tablas');
  const afterActivity = markActivitySubmitted(completed);
  const summary = summarizeLearningSession(afterActivity);

  assert.deepEqual(summary, {
    completedLessons: 1,
    totalLessons: 2,
    startedCompetencies: 1,
    completedActivities: 1,
  });
  assert.equal(afterActivity.startedLessonIds.includes('leer-tablas'), true);
});

test('repeated class navigation and completion do not inflate class or competency counts', () => {
  let session = markLessonStarted(emptyLearningSession, 'leer-tablas');
  session = markLessonStarted(session, 'leer-tablas');
  session = markClassCompleted(session, 'leer-tablas');
  session = markClassCompleted(session, 'leer-tablas');

  assert.equal(summarizeLearningSession(session).completedLessons, 1);
  assert.equal(summarizeLearningSession(session).startedCompetencies, 1);
});

test('simulation summary has no fabricated score, national reference, area result, evolution or history', () => {
  const report = buildSimulationReport([]);
  assert.equal(report.studentAverage, null);
  assert.equal(report.averageStatus, 'no-simulations');
  assert.equal(report.nationalAverage, null);
  assert.equal(report.nationalStatus, 'unavailable');
  assert.equal(report.history.length, 0);
  assert.equal(report.evolution.length, 0);
  assert.deepEqual(report.areaResults.map(({ area, result }) => [area, result]), saberAreas.map((area) => [area, null]));
});

test('a simulation attempt still does not produce a combined 0–500 average without an approved method', () => {
  const report = buildSimulationReport([{
    id: 'attempt-1',
    completedAt: '2026-10-01T12:00:00Z',
    mode: 'multiple',
    areas: ['Matemáticas', 'Inglés'],
    areaResults: [],
  }]);
  assert.equal(report.studentAverage, null);
  assert.equal(report.averageStatus, 'methodology-pending');
  assert.equal(report.history.length, 1);
  assert.deepEqual(report.areaResults.map(({ result }) => result), [null, null, null, null, null]);
});
