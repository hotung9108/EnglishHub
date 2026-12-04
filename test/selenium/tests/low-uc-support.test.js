import test from 'node:test';
import assert from 'node:assert/strict';
import {transcriptOf} from '../common/flows/low-uc-support.js';

test('Speaking oracle accepts actual transcript formats and compares the full text', () => {
  assert.equal(transcriptOf('{"transcript":[{"word":"Daily"},{"word":"practice"}]}'), 'Daily practice');
  assert.equal(transcriptOf('{"transcript":"Daily  practice\nhelps."}'.replace('\n', '\\n')), 'Daily practice helps.');
  assert.equal(transcriptOf('Plain speech transcript.'), 'Plain speech transcript.');
  assert.equal(transcriptOf('"JSON string transcript."'), 'JSON string transcript.');
});
test('Speaking oracle rejects missing, malformed and empty transcripts', () => {
  for (const value of [null, '{}', '{"transcript":[]}', '{"transcript":[{}]}', '{"transcript":42}', '   ']) assert.throws(() => transcriptOf(value));
});
