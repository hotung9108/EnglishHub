import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { start, submit, verifySubmitted } from '../../../common/flows/support/student/attempts.js';
import { question } from '../../../common/flows/low-uc-support.js';
import { customAssignment } from '../../../common/flows/comprehensive-support.js';

async function selectMcqOption(ctx, optionText) {
  const options = await ctx.driver.findElements(By.css('.exam-option-item'));
  let matched;
  for (const el of options) {
    if ((await el.getText()).includes(optionText)) {
      matched = el;
      break;
    }
  }
  assert.ok(matched, `MCQ option containing "${optionText}" must be visible`);
  await matched.click();
  await ctx.driver.wait(async () => (await matched.getAttribute('class')).includes('is-selected'), 5000);
}

export const cases = {
  UC018_EXT_MCQ_OPTION_SELECTION: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Làm bài Đọc trắc nghiệm MCQ: chọn rồi đổi phương án trước khi nộp lưu đúng phương án cuối', async () => {
      await ui.open(`/student/assignments/${item.id}/overview`);
      await (await ui.visible('.overview-cta-btn')).click();
      await ui.visible('.exam-options-group');

      await selectMcqOption(ctx, 'banana');
      await selectMcqOption(ctx, 'apple');
      await submit(ctx, ui, item);

      const sub = await verifySubmitted(ctx, item, 1);
      const subMod = sub.modules.find(m => m.moduleId === item.moduleId);
      const stored = await ctx.pool.get('student', `/submission-modules/${subMod.id}`);
      await ctx.evidence('reading-mcq-stored', stored);
      assert.equal(stored.answers.length, 1);
      assert.equal(stored.answers[0].questionId, item.questions[0].id);
      assert.deepEqual(stored.answers[0].content?.selectedOptionIds, [1]);
    });
  }, async ctx => ({
    item: await customAssignment(ctx, {
      modules: [{
        skill: 'READING',
        maxScore: 10,
        questions: [{ type: 'MULTIPLE_CHOICE', options: ['apple', 'banana', 'orange', 'pear'], answer: 'apple', score: 10 }]
      }]
    })
  })),

  UC018_EXT_MIXED_QUESTION_TYPES: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Bài Đọc kết hợp câu MCQ và câu trả lời ngắn lưu tách biệt đúng cả hai loại đáp án', async () => {
      await ui.open(`/student/assignments/${item.id}/overview`);
      await (await ui.visible('.overview-cta-btn')).click();
      await ui.visible('.exam-options-group');
      await selectMcqOption(ctx, 'orange');

      await question(ctx, ui, 2, 'library');
      await ui.has(/2\s*\/\s*2\s*đã làm/i, '.exam-progress-badge');
      await submit(ctx, ui, item);

      const sub = await verifySubmitted(ctx, item, 1);
      const subMod = sub.modules.find(m => m.moduleId === item.moduleId);
      const stored = await ctx.pool.get('student', `/submission-modules/${subMod.id}`);
      const byQ = Object.fromEntries(stored.answers.map(a => [a.questionId, a.content]));
      await ctx.evidence('reading-mixed-types-stored', byQ);
      assert.deepEqual(byQ[item.questions[0].id]?.selectedOptionIds, [3]);
      assert.equal(byQ[item.questions[1].id]?.text, 'library');
    });
  }, async ctx => ({
    item: await customAssignment(ctx, {
      modules: [{
        skill: 'READING',
        maxScore: 10,
        questions: [
          { type: 'MULTIPLE_CHOICE', options: ['apple', 'banana', 'orange', 'pear'], answer: 'orange', score: 5 },
          { type: 'SHORT_ANSWER', answer: 'library', score: 5 }
        ]
      }]
    })
  })),

  UC018_EXT_PREV_NEXT_BOUNDARY_NAV: scenario('student', async (ctx, ui, { item }) => {
    await ctx.step('Điều hướng bằng nút Câu sau và Câu trước giữ nguyên đoạn văn đọc và trạng thái câu trả lời', async () => {
      await start(ctx, ui, item);
      await ui.fill('.exam-short-answer-input', 'first-ans');
      await ui.button(/^Câu sau/i);
      await ui.has(/2/, '.exam-question-number-badge');
      await ui.fill('.exam-short-answer-input', 'second-ans');
      await ui.button(/^Câu trước/i);
      await ui.has(/1/, '.exam-question-number-badge');
      assert.equal(await (await ui.visible('.exam-short-answer-input')).getAttribute('value'), 'first-ans');
      await ui.has(new RegExp(item.instructions), 'main');
      await ctx.evidence('reading-prev-next-nav', { assignmentId: item.id });
    });
  }, async ctx => ({ item: await ctx.pool.assignment('READING', { questions: 2 }) })),

  UC018_EXT_SUBMITTED_READONLY_LOCK: scenario('student', async (ctx, ui, { item, submitted }) => {
    await ctx.step('Sau khi đã nộp hết lượt bài Đọc, mở lại URL làm bài không cho sửa và API chặn nộp đè', async () => {
      await ctx.driver.get(new URL(`/student/assignments/reading/${item.id}?submissionId=${submitted.submissionId}&moduleId=${item.moduleId}`, ctx.baseUrl).href);
      await ctx.driver.wait(async () => {
        const currentPath = new URL(await ctx.driver.getCurrentUrl()).pathname;
        if (!currentPath.includes(`/student/assignments/reading/${item.id}`)) return true;
        const inputs = await ctx.driver.findElements(By.css('.exam-short-answer-input'));
        if (!inputs.length) return false;
        return !(await inputs[0].isEnabled());
      }, 12000);

      const overwrite = await ctx.pool.request('student', 'POST', `/submission-modules/${submitted.submissionModuleId}/submit`, {
        answers: [{ questionId: item.questions[0].id, content: { text: 'tampered' } }]
      }, { allowError: true });
      await ctx.evidence('reading-post-submit-lock', { status: overwrite.status, currentUrl: await ctx.driver.getCurrentUrl() });
      assert.ok([400, 403, 409, 422].includes(overwrite.status), `Submitted module must refuse overwrite, got ${overwrite.status}`);

      const stored = await ctx.pool.get('student', `/submission-modules/${submitted.submissionModuleId}`);
      assert.equal(stored.answers[0].content?.text, 'apple');
    });
  }, async ctx => {
    const item = await ctx.pool.assignment('READING', { maxSubmissions: 1 });
    const submitted = await ctx.pool.submitted(item, { answer: 'apple' });
    return { item, submitted };
  })
};
