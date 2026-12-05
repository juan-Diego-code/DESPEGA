import test from 'node:test';
import assert from 'node:assert/strict';
import { dashboardDemo, getAccuracy, getProgressToGoal } from '../src/data/dashboardDemo.ts';

test('dashboard demo is explicitly fictional and contains the five Saber 11 areas', () => {
  assert.match(dashboardDemo.dataLabel, /datos ficticios/i);
  assert.equal(dashboardDemo.subjects.length, 5);
  assert.deepEqual(
    dashboardDemo.subjects.map(({ name }) => name),
    [
      'Lectura Crítica',
      'Matemáticas',
      'Sociales y Ciudadanas',
      'Ciencias Naturales',
      'Inglés',
    ],
  );
});

test('the demonstration uses one goal value and keeps the national reference unavailable', () => {
  assert.equal(dashboardDemo.score.goalScore, 430);
  assert.equal(dashboardDemo.comparison.goalScore, dashboardDemo.score.goalScore);
  assert.equal(dashboardDemo.comparison.status, 'unavailable');
  assert.equal(dashboardDemo.comparison.reference, null);
});

test('the demonstration never labels its estimated score as an official ICFES result', () => {
  assert.equal(dashboardDemo.score.estimatedScore, 347);
  assert.equal(dashboardDemo.score.kind, 'despega-estimate-demo');
  assert.notEqual(dashboardDemo.score.kind, 'icfes-official');
  assert.ok(dashboardDemo.history.every(({ fictional }) => fictional === true));
});

test('accuracy and goal progress are bounded and safe for empty denominators', () => {
  assert.equal(getAccuracy(18, 25), 72);
  assert.equal(getAccuracy(0, 0), 0);
  assert.equal(getProgressToGoal(347, 430), 81);
  assert.equal(getProgressToGoal(500, 430), 100);
  assert.equal(getProgressToGoal(100, 0), 0);
});
