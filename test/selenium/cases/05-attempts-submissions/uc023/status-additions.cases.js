import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {assignmentCard, attempts} from '../../../common/flows/support/student/attempts.js';
import {assertPendingSubmission, numericScore} from '../../../common/flows/uc-review-assertions.js';

async function fixture(ctx, state, finalScore) {
  const item = await ctx.pool.assignment('WRITING');
  if (state === 'new') return {item};
  if (state === 'running') {
    const attempt = await ctx.pool.request('student', 'POST', `/assignments/${item.id}/submissions`);
    assert.equal(attempt.status, 'IN_PROGRESS');
    return {item, submissionId: attempt.id};
  }
  const submitted = await ctx.pool.submitted(item);
  const grading = await ctx.pool.get('teacher', `/submission-modules/${submitted.submissionModuleId}/grading`);
  const feedback = `${ctx.test.id}: official feedback for this exact submission`;
  if (state === 'graded') {
    await ctx.pool.request('teacher', 'PUT', `/gradings/${grading.id}`, {finalScore, finalFeedback: feedback, note: 'Dedicated status fixture'});
    const saved = await ctx.pool.get('teacher', `/gradings/${grading.id}`);
    assert.equal(saved.status, 'COMPLETED'); assert.equal(Number(saved.finalScore), finalScore);
  }
  return {item, ...submitted, grading, feedback, finalScore};
}
async function badge(ctx, ui, data, pattern) {
  const card = await assignmentCard(ctx, ui, data.item);
  const el = await card.findElement(By.css('.std-asg-status-badge'));
  const text = await el.getText();
  await ctx.evidence('exact-assignment-status', {assignmentId: data.item.id, submissionId: data.submissionId, text});
  assert.match(text, pattern);
  return card;
}
const statusCase = (state, run, value) => scenario('student', run, ctx => fixture(ctx, state, value));
async function officialScore(ctx, ui, data) {
  await badge(ctx, ui, data, /Đã chấm|Đã có điểm|Graded/i);
  // Result view has an actual score field; do not regex-match a digit in a date.
  const card = await assignmentCard(ctx, ui, data.item);
  await card.findElement(By.css('.std-asg-action-btn')).click();
  await ui.path(`/student/submissions/${data.submissionId}`); await ui.ready();
  await ui.has(new RegExp(data.feedback.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  const fields = await ctx.driver.findElements(By.css('.result-score-value,.result-score-number,.result-total-score,.sr-score-value,.sr-score-number'));
  const values = [];
  for (const el of fields) if (await el.isDisplayed()) values.push(await el.getText());
  await ctx.evidence('official-score-fields', {expected: data.finalScore, values, submissionId: data.submissionId});
  assert.ok(values.length, 'Result must expose a score value field');
  assert.ok(values.some(text => {try {return numericScore(text) === data.finalScore;} catch {return false;}}), 'Actual score field must show the official value, including zero');
  const detail = await ctx.pool.get('student', `/submissions/${data.submissionId}`);
  const mod = detail.modules.find(m => m.id === data.submissionModuleId);
  assert.equal(mod.grading.status, 'COMPLETED'); assert.equal(Number(mod.grading.finalScore), data.finalScore);
}

export const cases = {
  UC023_NEW_NOT_STARTED: statusCase('new', async (ctx, ui, data) => {
    await ctx.step('Bài chưa có lượt làm: nhãn Chưa làm của đúng assignment', async () => {
      assert.deepEqual(await attempts(ctx, data.item), []);
      await badge(ctx, ui, data, /Chưa làm|Not started/i);
      assert.deepEqual(await attempts(ctx, data.item), []);
    });
  }),
  UC023_NEW_IN_PROGRESS: statusCase('running', async (ctx, ui, data) => {
    await ctx.step('Lượt đang dở thật: nhãn Đang làm, chưa có submittedAt', async () => {
      const detail = await ctx.pool.get('student', `/submissions/${data.submissionId}`);
      assert.equal(detail.status, 'IN_PROGRESS'); assert.ok(!detail.submittedAt);
      await badge(ctx, ui, data, /Đang làm|In progress/i);
    });
  }),
  UC023_NEW_SUBMITTED_PENDING: statusCase('pending', async (ctx, ui, data) => {
    await ctx.step('Đã nộp nhưng chưa có điểm: Chờ chấm/Đang chấm theo quyết định đã chốt', async () => {
      const detail = await ctx.pool.get('student', `/submissions/${data.submissionId}`);
      assertPendingSubmission(detail); await ctx.evidence('pending-submission', detail);
      await badge(ctx, ui, data, /Chờ chấm|Đang chấm|Pending|Grading/i);
    });
  }),
  UC023_NEW_GRADED_SUMMARY: statusCase('graded', async (ctx, ui, data) => {
    await ctx.step('Điểm chính thức 7/10: nhãn đã chấm và số UI đúng bài/lượt', () => officialScore(ctx, ui, data));
  }, 7),
  UC023_NEW_GRADED_ZERO: statusCase('graded', async (ctx, ui, data) => {
    await ctx.step('Điểm chính thức 0 vẫn là đã chấm, không bị coi như null', () => officialScore(ctx, ui, data));
  }, 0),
  UC023_NEW_CORRECTION_LINK: statusCase('graded', async (ctx, ui, data) => {
    await ctx.step('Nút xem bài chữa mở đúng submission và nhận xét được công bố', async () => {
      const card = await badge(ctx, ui, data, /Đã chấm|Đã có điểm|Graded/i);
      await card.findElement(By.css('.std-asg-action-btn')).click();
      await ui.path(`/student/submissions/${data.submissionId}`); await ui.ready();
      assert.ok((await ui.text()).includes(data.item.title));
      assert.ok((await ui.text()).includes(data.feedback));
      await ctx.evidence('correction-link-identity', {assignmentId: data.item.id, submissionId: data.submissionId, url: await ctx.driver.getCurrentUrl(), feedback: data.feedback});
    });
  }, 6)
};
