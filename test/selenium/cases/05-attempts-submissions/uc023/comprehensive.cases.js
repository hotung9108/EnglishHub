import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { assignmentCard } from '../../../common/flows/support/student/attempts.js';
import { customAssignment, submitModuleViaApi } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  UC023_EXT_MULTIMODULE_MIXED_GRADING_STATUS: scenario('student', async (ctx, ui, { item, submissionId }) => {
    await ctx.step('Bài tập Đọc + Viết đã nộp giữ nhãn Chờ chấm khi phần Viết chưa được Giáo viên chấm', async () => {
      const detail = await ctx.pool.get('student', `/submissions/${submissionId}`);
      assert.ok(detail.submittedAt);
      const wMod = detail.modules.find(m => m.skill === 'WRITING');
      assert.equal(wMod.grading?.finalScore ?? null, null);

      const card = await assignmentCard(ctx, ui, item);
      const badgeText = await card.findElement(By.css('.std-asg-status-badge')).getText();
      await ctx.evidence('multimodule-mixed-status-badge', { assignmentId: item.id, submissionId, badgeText, modules: detail.modules });
      assert.match(badgeText, /Chờ chấm|Đang chấm|Đã nộp|Pending|Grading|Submitted/i);
      assert.doesNotMatch(badgeText, /Đã chấm|Đã có điểm|Graded/i, 'Card must not report Graded while Writing module is ungraded');
    });
  }, async ctx => {
    const item = await customAssignment(ctx, {
      modules: [
        { skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] },
        { skill: 'WRITING', maxScore: 10, questions: [] }
      ]
    });
    const sub = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    for (const modSpec of item.modulesList) {
      const sm = sub.modules.find(m => m.moduleId === modSpec.id);
      await submitModuleViaApi(ctx, sm.id, modSpec);
    }
    await ctx.pool.request('student', 'POST', `/submissions/${sub.id}/submit`);
    return { item, submissionId: sub.id };
  })
};
