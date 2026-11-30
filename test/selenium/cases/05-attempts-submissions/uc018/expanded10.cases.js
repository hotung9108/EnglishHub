import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';
import { start, answer } from '../../../common/flows/support/student/attempts.js';

export const cases = {
  UC018_EXT_PASSAGE_AND_QUESTION_VISIBLE: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Không gian làm bài Reading hiển thị đầy đủ đoạn văn và câu hỏi', async () => {
      await start(ctx, ui, item);
      await ui.has(/SRS READING module/i);
      await ui.visible('.exam-short-answer-input');
      await ctx.evidence('reading-passage-question-visible', { id: item.id });
    });
  }, async ctx => ({ item: await customAssignment(ctx, { modules: [{ skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] }] }) })),

  UC018_EXT_DRAFT_SHORT_ANSWER_RELOAD_PERSISTS: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Câu trả lời Reading đã lưu nháp được giữ nguyên sau khi tải lại trang', async () => {
      await start(ctx, ui, item);
      await answer(ctx, ui, item, 'persisted-reading-ans');
      await ctx.driver.sleep(1200);
      await ctx.driver.navigate().refresh();
      await ui.ready();
      const val = await (await ui.visible('.exam-short-answer-input')).getAttribute('value');
      assert.equal(val, 'persisted-reading-ans');
      await ctx.evidence('reading-draft-persisted', { val });
    });
  }, async ctx => ({ item: await customAssignment(ctx, { modules: [{ skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] }] }) }))
};
