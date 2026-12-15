// Unit tests for the AI adoption assessment score. Run with:  npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assessmentQuestions, scoreAssessment, STAGES } from './assessment.js';

const scored = assessmentQuestions().filter((q) => q.scored);
const answerAll = (index: number) => Object.fromEntries(scored.map((q) => [q.id, q.options[index]]));

test('lowest answers score 0 and land in stage 1', () => {
  const r = scoreAssessment(answerAll(0));
  assert.equal(r?.score, 0);
  assert.equal(r?.stage.n, 1);
});

test('highest answers score 100 and land in stage 4', () => {
  const r = scoreAssessment(answerAll(4));
  assert.equal(r?.score, 100);
  assert.equal(r?.stage.n, 4);
});

test('middle answers score 50 and land in stage 2', () => {
  const r = scoreAssessment(answerAll(2));
  assert.equal(r?.score, 50);
  assert.equal(r?.stage.n, 2);
});

test('a missing or unknown answer gives no score', () => {
  const answers = answerAll(2);
  answers[scored[0].id] = 'Something else';
  assert.equal(scoreAssessment(answers), null);
});

test('focus areas are the two weakest areas', () => {
  const answers = answerAll(4);
  answers[scored[1].id] = scored[1].options[0];
  answers[scored[3].id] = scored[3].options[1];
  assert.deepEqual(scoreAssessment(answers)?.focus, [scored[1].area, scored[3].area]);
});

test('no focus areas when every area scores the same', () => {
  assert.deepEqual(scoreAssessment(answerAll(3))?.focus, []);
});

test('stages cover 0 to 100 without gaps', () => {
  assert.equal(STAGES.at(-1)?.max, 100);
  STAGES.forEach((s, i) => assert.equal(s.n, i + 1));
});
