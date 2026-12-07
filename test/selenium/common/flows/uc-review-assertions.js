import assert from 'node:assert/strict';

export function assertQuestionState(snapshot, {count, active, answered = [], flagged = [], text}) {
  assert.equal(snapshot.questions.length, count, 'All question controls must belong to this module');
  assert.deepEqual(snapshot.questions.map(q => q.number), Array.from({length: count}, (_, n) => n + 1));
  assert.deepEqual(snapshot.questions.filter(q => q.active).map(q => q.number), [active]);
  assert.deepEqual(snapshot.questions.filter(q => q.flagged).map(q => q.number), flagged);
  for (const q of snapshot.questions) {
    // The active/bookmarked button has its own visual class; it need not also
    // have is-answered. The answer count and actual field are checked separately.
    if (!q.active && !q.flagged) assert.equal(q.answered, answered.includes(q.number), `Answer state of question ${q.number}`);
  }
  const progress = snapshot.progress.match(/(\d+)\s*\/\s*(\d+)/);
  assert.ok(progress, 'Question progress must contain a numerator and denominator');
  assert.equal(Number(progress[1]), answered.length);
  assert.equal(Number(progress[2]), count);
  if (text !== undefined) assert.equal(snapshot.value, text, 'The selected question must retain its own answer');
}

export function assertPendingSubmission(detail) {
  assert.ok(detail.submittedAt, 'Pending requires a real final submission timestamp');
  assert.ok(detail.modules.length > 0);
  assert.ok(detail.modules.every(m => m.grading?.finalScore == null), 'A pending fixture must have no official score');
}

export function numericScore(text) {
  const match = String(text).trim().replace(',', '.').match(/^(\d+(?:\.\d+)?)(?:\s*\/\s*10(?:\.0)?)?$/);
  assert.ok(match, `Expected an actual numeric score cell, got ${text}`);
  return Number(match[1]);
}
