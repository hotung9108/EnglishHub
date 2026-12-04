import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';
import { start, answer } from '../../../common/flows/support/student/attempts.js';

export const cases = {
  UC019_EXT_AUDIO_SOURCE_LOADED: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Bài tập Listening tải hợp lệ thẻ audio phát âm thanh trên trình duyệt', async () => {
      await start(ctx, ui, item);
      const audioSrc = await ctx.driver.executeScript('const a=document.querySelector("audio");return a?(a.currentSrc||a.src||a.querySelector("source")?.src||""):null;');
      await ctx.evidence('listening-audio-src', { audioSrc });
      assert.ok(audioSrc && /^https?:/i.test(audioSrc), `Listening workspace must load audio URL, got ${audioSrc}`);
    });
  }, async ctx => ({ item: await customAssignment(ctx, { modules: [{ skill: 'LISTENING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] }] }) })),

  UC019_EXT_LISTENING_ANSWER_PERSISTS_RELOAD: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Câu trả lời Listening được bảo toàn sau khi tải lại trang', async () => {
      await start(ctx, ui, item);
      await answer(ctx, ui, item, 'listening-draft-val');
      await ctx.driver.sleep(1200);
      await ctx.driver.navigate().refresh();
      await ui.ready();
      const val = await (await ui.visible('.exam-short-answer-input')).getAttribute('value');
      assert.equal(val, 'listening-draft-val');
      await ctx.evidence('listening-draft-reloaded', { val });
    });
  }, async ctx => ({ item: await customAssignment(ctx, { modules: [{ skill: 'LISTENING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] }] }) }))
};
