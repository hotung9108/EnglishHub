import assert from 'node:assert/strict';
import { Blocked } from '../../../common/runner/core.js';
import { AI_WAIT_MS, AI_UI_WAIT_MS } from '../../../common/flows/ai-wait.js';
import { manual, grade, aiSuggestion } from '../../../common/flows/grading.js';
import { numericScore } from '../../../common/flows/uc-review-assertions.js';

async function requestWritingAI(ctx, ui, data) {
  ui.timeout = AI_UI_WAIT_MS;
  await ui.button(/^(Yêu cầu AI phân tích|Chấm bài bằng AI|Grade with AI|AI hỗ trợ chấm)$/i);
  let actual;
  try {
    await ctx.driver.wait(async () => {
      actual = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      return !!actual.aiFeedback || actual.status === 'FAILED';
    }, AI_WAIT_MS, 'Wait for Writing AI response');
  } catch (err) {
    if (err.name !== 'TimeoutError') throw err;
    throw new Blocked(`Writing AI service did not finish within ${AI_WAIT_MS / 1000}s.`);
  }
  if (actual.status === 'FAILED' || !actual.aiFeedback) {
    throw new Blocked(`Writing AI service returned ${actual.status} without aiFeedback.`);
  }
  const suggestion = await aiSuggestion(ctx, data);
  return { actual, suggestion };
}

export const cases = {
  UC025_EXT_CRITERIA_SUGGESTION_NON_FINAL: manual(async (ctx, ui, data) => {
    await ctx.step('AI trả về điểm đề xuất và nhận xét bài Viết nhưng không tự chốt thành điểm chính thức', async () => {
      const { actual, suggestion } = await requestWritingAI(ctx, ui, data);
      assert.ok(Number.isFinite(suggestion.suggestedScore));
      assert.ok(suggestion.suggestedScore >= 0 && suggestion.suggestedScore <= 10);
      assert.ok(String(actual.aiFeedback).trim().length > 0);
      assert.equal(actual.finalScore, null);
      assert.notEqual(actual.status, 'COMPLETED');

      await ctx.driver.navigate().refresh();
      await ui.ready();
      const afterReload = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(afterReload.finalScore, null);
      assert.notEqual(afterReload.status, 'COMPLETED');
      await ctx.evidence('writing-ai-non-final', { suggestedScore: suggestion.suggestedScore, finalScore: afterReload.finalScore });
    });
  }, 'WRITING'),

  UC025_EXT_TEACHER_OVERRIDE_AI_WRITING: manual(async (ctx, ui, data) => {
    await ctx.step('Giáo viên ghi đè điểm và nhận xét khác với đề xuất AI Writing, Học viên nhận đúng điểm Giáo viên chốt', async () => {
      const { suggestion } = await requestWritingAI(ctx, ui, data);
      const chosen = suggestion.suggestedScore === 7.5 ? 6.5 : 7.5;
      const teacherNote = `Official teacher override for submission ${data.submissionId}`;
      await grade(ctx, ui, data, chosen, teacherNote);

      await ui.login('student');
      await ui.open(`/student/submissions/${data.submissionId}`);
      assert.equal(numericScore(await ui.text('.result-score-number')), chosen);
      await ui.has(new RegExp(teacherNote.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      await ctx.evidence('writing-teacher-override-ai', { aiSuggested: suggestion.suggestedScore, chosen });
    });
  }, 'WRITING'),

  UC025_EXT_MANUAL_GRADING_WITHOUT_AI: manual(async (ctx, ui, data) => {
    await ctx.step('Giáo viên chấm điểm và gửi nhận xét bài Viết trực tiếp không cần kích hoạt AI', async () => {
      const before = await ctx.pool.get('teacher', `/gradings/${data.grading.id}`);
      assert.equal(before.aiFeedback ?? null, null);
      const note = `Direct manual grading without AI ${data.submissionId}`;
      const saved = await grade(ctx, ui, data, 8, note);
      assert.equal(saved.status, 'COMPLETED');
      assert.equal(Number(saved.finalScore), 8);
      await ctx.evidence('writing-manual-without-ai', saved);
    });
  }, 'WRITING')
};
