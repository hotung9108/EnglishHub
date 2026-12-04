import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {gradingFixture} from '../../../common/flows/grading.js';
import {official} from '../../../common/flows/low-uc-support.js';
import {numericScore} from '../../../common/flows/uc-review-assertions.js';

async function isolated(ctx, values) {
  const originalUser = ctx.pool.users.student, originalSession = ctx.pool.sessions.student;
  ctx.registerCleanup('Restore primary student identity after isolated analytics', async () => {
    ctx.pool.users.student = originalUser; ctx.pool.sessions.student = originalSession;
  });
  ctx.pool.users.student = await ctx.pool.createUser('STUDENT', 'Analytics'); await ctx.pool.login('student');
  const clazz = await ctx.pool.createClass('Analytics'); await ctx.pool.member(clazz.id, ctx.pool.users.student.id);
  const grades = [];
  for (const [skill, value] of values) {
    const data = await gradingFixture(ctx, skill, {classId: clazz.id}); await official(ctx, data, value); grades.push(data);
  }
  return {clazz, grades, values, publicData: {classId: clazz.id, studentId: ctx.pool.users.student.id, values}};
}
async function skillValue(ctx, skill) {
  const found = [];
  for (const card of await ctx.driver.findElements(By.css('.analytics-skill-block'))) {
    if (new RegExp(skill, 'i').test(await card.findElement(By.css('.analytics-skill-name')).getText())) found.push(await card.findElement(By.css('.analytics-score-val')).getText());
  }
  assert.equal(found.length, 1); return numericScore(found[0]);
}
async function report(ctx, ui, data) {
  await ui.open('/student/analytics');
  const actual = await ctx.pool.get('student', `/reports/students/${ctx.pool.users.student.id}/progress`);
  for (const [skill, value] of data.values) {
    const entries = actual.skillAverages.filter(e => e.skill === skill); assert.equal(entries.length, 1);
    assert.equal(Number(entries[0].averageScorePercent), value * 10);
    assert.equal(await skillValue(ctx, skill), value);
  }
  await ctx.evidence('isolated-student-analytics', actual);
}
export const cases = {
  UC031_AUTO_OFFICIAL_ZERO: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Reading đã chấm 0 phải hiển thị 0/10 trên đúng thẻ kỹ năng', () => report(ctx, ui, data));
  }, ctx => isolated(ctx, [['READING', 0]])),
  UC031_AUTO_DISTINCT_SKILL_AVERAGES: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Hai kỹ năng điểm 3 và 8 được thống kê độc lập đúng thẻ', async () => {
      await report(ctx, ui, data);
      for (const grade of data.grades) await ui.row(grade.item.title);
    });
  }, ctx => isolated(ctx, [['READING', 3], ['WRITING', 8]])),
  UC031_AUTO_FOREIGN_REPORT_DENIED: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Học viên xem được báo cáo mình và bị từ chối báo cáo người khác', async () => {
      await report(ctx, ui, data);
      const target = ctx.pool.users.other.id;
      const control = await ctx.pool.get('teacher', `/reports/students/${target}/progress?classId=${ctx.pool.class.id}`);
      assert.ok(control && typeof control === 'object');
      const response = await ctx.pool.request('student', 'GET', `/reports/students/${target}/progress`, undefined, {allowError: true});
      assert.ok([403, 404].includes(response.status), 'Network errors or empty 200 do not prove authorization');
      assert.ok(!(await ui.text()).includes(ctx.pool.users.other.fullName));
      await ctx.evidence('foreign-student-report', {targetStudentId: target, deniedStatus: response.status});
    });
  }, ctx => isolated(ctx, [['READING', 6]]))
};
