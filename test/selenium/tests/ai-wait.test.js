import test from 'node:test';
import assert from 'node:assert/strict';
import {AI_WAIT_MS, AI_UI_WAIT_MS, waitForAIText} from '../common/flows/ai-wait.js';

test('AI UI polling tolerates an absent element and partial text until the actual result appears', async () => {
  const values = [null, '', 'partial transcript', 'full transcript']; const evidence = [];
  const ctx = {driver: {
    executeScript: async () => values.shift(),
    wait: async (predicate, budget) => {
      assert.equal(budget, AI_UI_WAIT_MS);
      for (let i = 0; i < 4; i++) if (await predicate()) return;
      assert.fail('The actual result was never accepted');
    }
  }, evidence: async (name, value) => evidence.push({name, value})};
  assert.equal(await waitForAIText(ctx, '.transcript', text => text === 'full transcript'), 'full transcript');
  assert.equal(evidence[0].value.lastText, 'full transcript');
  assert.ok(AI_WAIT_MS > 90000); assert.ok(AI_UI_WAIT_MS > 15000);
});

test('AI UI wait preserves a real browser error and records the wait evidence', async () => {
  const error = new Error('browser session disconnected'); const evidence = [];
  const ctx = {driver: {executeScript: async () => {throw error;}, wait: async predicate => predicate()}, evidence: async (name, value) => evidence.push(value)};
  await assert.rejects(() => waitForAIText(ctx, '.transcript', () => true), e => e === error);
  assert.equal(evidence.length, 1); assert.equal(evidence[0].lastText, null);
});
