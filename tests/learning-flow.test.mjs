import test from 'node:test';
import assert from 'node:assert/strict';
import { canStartActivity, gradeActivity, learningPilot } from '../src/data/learningPilot.ts';

test('each pilot class has its own activity and activities stay locked until class completion', () => {
  const [first, second] = learningPilot.lessons;
  assert.notEqual(first.activity.id, second.activity.id);
  assert.equal(canStartActivity(first.id, []), false);
  assert.equal(canStartActivity(first.id, [first.id]), true);
});

test('activity grading returns correct, incorrect and explanations only for submitted results', () => {
  const activity = learningPilot.lessons[0].activity;
  const answers = Object.fromEntries(activity.questions.map((question, index) => [
    question.id,
    index === 0 ? question.correctOptionId : question.options.find((option) => option.id !== question.correctOptionId).id,
  ]));

  const result = gradeActivity(activity, answers);
  assert.equal(result.correctCount, 1);
  assert.equal(result.incorrectCount, activity.questions.length - 1);
  assert.equal(result.totalCount, activity.questions.length);
  assert.ok(result.responses.every((response) => response.question.explanation.length > 0));
});

test('unanswered items are included in the result and clearly distinguished', () => {
  const activity = learningPilot.lessons[0].activity;
  const result = gradeActivity(activity, {});
  assert.equal(result.correctCount, 0);
  assert.equal(result.incorrectCount, 0);
  assert.equal(result.unansweredCount, activity.questions.length);
  assert.ok(result.responses.every((response) => response.status === 'unanswered'));
});
