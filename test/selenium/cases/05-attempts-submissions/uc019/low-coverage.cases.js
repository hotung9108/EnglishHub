import assert from 'node:assert/strict';
import {student, start, submit, verifySubmitted} from '../../../common/flows/support/student/attempts.js';
import {question, savedAnswers} from '../../../common/flows/low-uc-support.js';
export const cases = {
  UC019_AUTO_DISTINCT_GAPS: student(async (ctx, ui, {item}) => {
    await ctx.step('Nghe audio thật và lưu ba chỗ trống khác nhau đúng câu', async () => {
      await start(ctx, ui, item);
      // Listening has a visible custom Play button and a hidden audio element.
      await ui.button(/^(Phát âm thanh|Phát|Play|Phát audio|Play Audio)$/i);
      await ctx.driver.wait(() => ctx.driver.executeScript('return Array.from(document.querySelectorAll("audio")).some(a=>a.currentTime>0&&!a.error)'), 15000);
      const values = ['morning', 'library', 'seven'];
      for (let i = 0; i < 3; i++) await question(ctx, ui, i + 1, values[i]);
      await submit(ctx, ui, item); const actual = await verifySubmitted(ctx, item);
      assert.deepEqual(await savedAnswers(ctx, item, actual), Object.fromEntries(item.questions.map((q, i) => [q.id, values[i]])));
    });
  }, 'LISTENING', {questions: 3})
};
