// Unit tests for the pre-consultation form rules. Run with:  npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { consultQuestions, isStudent, wordCount, STUDENT_OPTIONS, MIN_BOTTLENECK_WORDS } from './consultForm.js';

test('wordCount counts words, ignoring extra spaces', () => {
  assert.equal(wordCount('  one   two\nthree '), 3);
  assert.equal(wordCount(''), 0);
});

test('students skip the bottleneck question', () => {
  for (const s of STUDENT_OPTIONS) {
    assert.ok(isStudent(s));
    assert.ok(!consultQuestions({ profession: s }).some((q) => q.id === 'bottleneck'));
  }
});

test('everyone else is asked the bottleneck with a 30-word minimum', () => {
  const q = consultQuestions({ profession: 'Business owner or founder' }).find((x) => x.id === 'bottleneck');
  assert.equal(q?.minWords, MIN_BOTTLENECK_WORDS);
  assert.equal(MIN_BOTTLENECK_WORDS, 30);
});
