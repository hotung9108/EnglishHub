import test from 'node:test';
import assert from 'node:assert/strict';
import {assertQuestionState, assertPendingSubmission, numericScore} from '../common/flows/uc-review-assertions.js';

test('question review rejects a flag on the wrong question even when counts match', () => {
  const state = {questions: [{number: 1, active: true, flagged: false, answered: false}, {number: 2, active: false, flagged: true, answered: false}], progress: '0 / 2 đã làm', value: ''};
  assertQuestionState(state, {count: 2, active: 1, flagged: [2], text: ''});
  assert.throws(() => assertQuestionState(state, {count: 2, active: 1, flagged: [1]}));
});
test('review rejects stale text and a false answered count independently', () => {
  const state = {questions: [{number: 1, active: true, flagged: false, answered: false}], progress: '1 / 1 đã làm', value: 'old'};
  assert.throws(() => assertQuestionState(state, {count: 1, active: 1, answered: [1], text: 'new'}));
  assert.throws(() => assertQuestionState({...state, value: 'new', progress: '0 / 1 đã làm'}, {count: 1, active: 1, answered: [1], text: 'new'}));
});
test('pending fixture cannot hide a genuine official zero behind falsy checks', () => {
  assertPendingSubmission({submittedAt: '2026-11-24T00:00:00Z', modules: [{grading: {finalScore: null}}]});
  assert.throws(() => assertPendingSubmission({submittedAt: '2026-11-24T00:00:00Z', modules: [{grading: {finalScore: 0}}]}));
  assert.throws(() => assertPendingSubmission({submittedAt: null, modules: [{grading: {finalScore: null}}]}));
});
test('score oracle accepts official zero and refuses dates, placeholders and unrelated text', () => {
  assert.equal(numericScore('0 / 10'), 0); assert.equal(numericScore('7,5'), 7.5);
  for (const text of ['—', 'Chờ chấm', '2026-11-24', 'Hạn nộp 7 ngày']) assert.throws(() => numericScore(text));
});
