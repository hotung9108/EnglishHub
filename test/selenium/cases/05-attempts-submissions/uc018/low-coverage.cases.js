import assert from 'node:assert/strict';
import {student, start, submit, verifySubmitted} from '../../../common/flows/support/student/attempts.js';
import {question, savedAnswers} from '../../../common/flows/low-uc-support.js';
export const cases = {
  UC018_AUTO_DISTINCT_ANSWERS: student(async (ctx, ui, {item}) => {
    await ctx.step('Ba câu trả lời khác nhau được lưu đúng questionId', async () => {
      await start(ctx, ui, item); const values = ['apple', 'banana', 'orange'];
      for (let i = 0; i < values.length; i++) await question(ctx, ui, i + 1, values[i]);
      await submit(ctx, ui, item); const actual = await verifySubmitted(ctx, item);
      assert.deepEqual(await savedAnswers(ctx, item, actual), Object.fromEntries(item.questions.map((q, i) => [q.id, values[i]])));
    });
  }, 'READING', {questions: 3}),
  UC018_AUTO_EDIT_BEFORE_SUBMIT: student(async (ctx, ui, {item}) => {
    await ctx.step('Sửa đáp án trước nộp: chỉ lưu giá trị cuối', async () => {
      await start(ctx, ui, item); await question(ctx, ui, 1, 'obsolete'); await question(ctx, ui, 1, 'apple');
      await submit(ctx, ui, item); const actual = await verifySubmitted(ctx, item);
      assert.deepEqual(await savedAnswers(ctx, item, actual), {[item.questions[0].id]: 'apple'});
    });
  }, 'READING'),
  UC018_AUTO_NAVIGATION_RETAINS: student(async (ctx, ui, {item}) => {
    await ctx.step('Chuyển câu qua lại giữ đúng đáp án từng câu đến khi nộp', async () => {
      await start(ctx, ui, item); const values = ['first value', 'second value', 'third value'];
      for (let i = 0; i < 3; i++) await question(ctx, ui, i + 1, values[i]);
      for (const i of [0, 2, 1]) assert.equal(await (await question(ctx, ui, i + 1)).getAttribute('value'), values[i]);
      await submit(ctx, ui, item); const actual = await verifySubmitted(ctx, item);
      assert.deepEqual(await savedAnswers(ctx, item, actual), Object.fromEntries(item.questions.map((q, i) => [q.id, values[i]])));
    });
  }, 'READING', {questions: 3})
};
