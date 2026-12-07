import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {gradingFixture} from '../../../common/flows/grading.js';
import {official, normalize} from '../../../common/flows/low-uc-support.js';
import {numericScore} from '../../../common/flows/uc-review-assertions.js';
async function feedback(ui, expected) {
  assert.equal(normalize(await ui.text('.result-teacher-feedback-content')), normalize(expected));
}
export const cases = {
  UC032_AUTO_WRONG_ANSWER_COMPARISON: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Bài chữa hiển thị đáp án sai của học viên và đáp án đúng riêng biệt', async () => {
      await ui.open(`/student/submissions/${data.submissionId}`);
      const card = await ui.visible('.result-mcq-card'); const values = await card.findElements(By.css('.result-mcq-meta strong'));
      assert.equal(values.length, 2); assert.equal(await values[0].getText(), 'banana'); assert.equal(await values[1].getText(), 'apple');
      assert.match(await card.getAttribute('class'), /is-incorrect/); await feedback(ui, data.note);
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING'); const sub = await ctx.pool.submitted(item, {answer: 'banana'});
    const grading = await ctx.pool.get('teacher', `/submission-modules/${sub.submissionModuleId}/grading`);
    const data = {item, ...sub, grading, note: `Wrong answer reviewed ${sub.submissionId}`}; await official(ctx, data, 0, data.note); return data;
  }),
  UC032_AUTO_ATTEMPT_SPECIFIC_FEEDBACK: scenario('student', async (ctx, ui, {first, second}) => {
    await ctx.step('Hai lượt cùng bài có điểm và nhận xét riêng, không lấy nhầm lượt mới nhất', async () => {
      for (const [current, other, value] of [[first, second, 3], [second, first, 8], [first, second, 3]]) {
        await ui.open(`/student/submissions/${current.submissionId}`); await feedback(ui, current.note);
        assert.ok(!(await ui.text('.result-teacher-feedback-content')).includes(other.note));
        assert.equal(numericScore(await ui.text('.result-score-number')), value);
      }
    });
  }, async ctx => {
    const first = await gradingFixture(ctx, 'READING'); first.note = `First attempt ${first.submissionId}`; await official(ctx, first, 3, first.note);
    const sub = await ctx.pool.submitted(first.item); const grading = await ctx.pool.get('teacher', `/submission-modules/${sub.submissionModuleId}/grading`);
    const second = {item: first.item, ...sub, grading, note: `Second attempt ${sub.submissionId}`}; await official(ctx, second, 8, second.note); return {first, second};
  }),
  UC032_AUTO_WRITING_UNICODE_FEEDBACK: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Nhận xét Writing tiếng Việt nhiều dòng được lưu và đọc lại nguyên nội dung', async () => {
      await ui.open(`/student/submissions/${data.submissionId}`); await feedback(ui, data.note);
      await ctx.driver.navigate().refresh(); await ui.ready(); await feedback(ui, data.note);
      // The module endpoint returns a summary; the grading detail owns feedback.
      const actual = await ctx.pool.get('student', `/gradings/${data.grading.id}`);
      assert.equal(actual.finalFeedback, data.note); assert.equal(numericScore(await ui.text('.result-score-number')), 7);
    });
  }, async ctx => {const data = await gradingFixture(ctx); data.note = `Nhận xét riêng bài ${data.submissionId}: cần sửa thì quá khứ.\nGiữ dấu tiếng Việt: luyện đọc, viết và phản hồi rõ ràng.`; await official(ctx, data, 7, data.note); return data;})
};
