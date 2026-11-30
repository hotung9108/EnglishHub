import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {numericScore} from '../../../common/flows/uc-review-assertions.js';

const escaped = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
async function ownedClass(ctx, {students = 2, skill, submitted = false, zeroAndPending = false} = {}) {
  const clazz = await ctx.pool.createClass(ctx.test.id, ctx.pool.users.teacher.id);
  const users = [ctx.pool.users.student, ctx.pool.users.other].slice(0, students);
  for (const user of users) await ctx.pool.member(clazz.id, user.id);
  const item = skill ? await ctx.pool.assignment(skill, {classId: clazz.id}) : undefined;
  if (submitted) await ctx.pool.submitted(item);
  if (zeroAndPending) {
    const first = await ctx.pool.submitted(item);
    const grading = await ctx.pool.get('teacher', `/submission-modules/${first.submissionModuleId}/grading`);
    await ctx.pool.request('teacher', 'PUT', `/gradings/${grading.id}`, {finalScore: 0, finalFeedback: 'Official zero, not pending', note: 'Owned zero-score fixture'});
    const saved = await ctx.pool.get('teacher', `/gradings/${grading.id}`);
    assert.equal(saved.status, 'COMPLETED'); assert.equal(Number(saved.finalScore), 0);
    await ctx.pool.submitted(item, {student: 'other'});
  }
  return {clazz, users, item};
}
async function report(ctx, data) {
  const roster = await ctx.pool.get('teacher', `/classes/${data.clazz.id}/members`);
  const progress = await ctx.pool.get('teacher', `/reports/classes/${data.clazz.id}/progress`);
  assert.equal(progress.classId, data.clazz.id);
  assert.deepEqual(roster.data.map(m => m.studentId).sort((a, b) => a - b), data.users.map(u => u.id).sort((a, b) => a - b));
  assert.equal(progress.totalStudentCount, data.users.length);
  await ctx.evidence('owned-class-progress', {roster, progress});
  return progress;
}
async function open(ctx, ui, data) {
  await ui.open(`/teacher/classes/${data.clazz.id}/progress`);
  await ui.has(new RegExp(escaped(data.clazz.name)));
  assert.doesNotMatch(await ui.text(), /không có quyền|forbidden|unauthorized/i);
  await ui.visible('.tcd-table');
}
async function kpi(ctx, pattern) {
  const found = [];
  for (const el of await ctx.driver.findElements(By.css('.tcd-kpi-card'))) {
    if (pattern.test(await el.findElement(By.css('.tcd-kpi-label')).getText())) found.push(await el.findElement(By.css('.tcd-kpi-value')).getText());
  }
  assert.equal(found.length, 1, 'KPI must identify exactly one value');
  return found[0];
}
const teacher = (options, run) => scenario('teacher', run, ctx => ownedClass(ctx, options));

export const cases = {
  UC034_NEW_COMPLETION_RATE: teacher({skill: 'READING', submitted: true}, async (ctx, ui, data) => {
    await ctx.step('Một trong hai học viên nộp một bài: tỷ lệ hoàn thành phải là 50%', async () => {
      const progress = await report(ctx, data);
      const subs = await ctx.pool.get('teacher', `/submissions?assignmentId=${data.item.id}&limit=100`);
      const finalized = subs.data.filter(s => s.assignmentId === data.item.id && !!s.submittedAt);
      assert.deepEqual([...new Set(finalized.map(s => s.studentId))], [ctx.pool.users.student.id]);
      assert.equal(Number(progress.completionRatePercent), 50);
      await open(ctx, ui, data);
      assert.equal(Number((await kpi(ctx, /Tỷ lệ hoàn thành|Completion Rate/i)).replace('%', '')), 50);
      await ctx.evidence('independent-completion-oracle', {studentAssignmentPairs: 2, finalizedPairs: 1, expectedPercent: 50});
    });
  }),
  UC034_NEW_NOT_STARTED_GROUP: teacher({skill: 'READING', submitted: true}, async (ctx, ui, data) => {
    await ctx.step('Phân biệt học viên chưa làm với học viên đã nộp theo đúng danh tính', async () => {
      await report(ctx, data); await open(ctx, ui, data);
      const done = await ui.row(ctx.pool.users.student.fullName);
      const empty = await ui.row(ctx.pool.users.other.fullName);
      assert.match(await done.findElement(By.css('.tcd-submission-col')).getText(), /1\s*\/\s*1/);
      assert.match(await empty.findElement(By.css('.tcd-submission-col')).getText(), /0\s*\/\s*1/);
      const subs = await ctx.pool.get('teacher', `/submissions?assignmentId=${data.item.id}&limit=100`);
      assert.ok(!subs.data.some(s => s.assignmentId === data.item.id && s.studentId === ctx.pool.users.other.id));
      await ui.rowAction(ctx.pool.users.other.fullName, /báo cáo|report|chi tiết|details/i);
      await ui.has(new RegExp(escaped(ctx.pool.users.other.fullName)), '.tcd-drawer-box');
      await ctx.evidence('unstarted-student-identity', {unstartedStudentId: ctx.pool.users.other.id, completedStudentId: ctx.pool.users.student.id});
    });
  }),
  UC034_NEW_EMPTY_CLASS_DATA: teacher({}, async (ctx, ui, data) => {
    await ctx.step('Lớp có hai học viên và không có bài tập: dữ liệu rỗng đúng nghĩa', async () => {
      const assignments = await ctx.pool.get('teacher', `/classes/${data.clazz.id}/assignments?limit=100`);
      assert.deepEqual(assignments.data, []); await report(ctx, data); await open(ctx, ui, data);
      assert.equal(Number(await kpi(ctx, /Tổng số học viên|Enrolled Students/i)), 2);
      assert.doesNotMatch(await ui.text(), /NaN|Infinity/);
      await ui.button(/Danh sách Bài tập|^Assignments\s*(?:\d+)?$/i, '.tcd-tabs-bar');
      await ui.has(/chưa có bài tập|No assignments/i);
      assert.equal((await ctx.driver.findElements(By.css('.tcd-assignment-card'))).length, 0);
    });
  }),
  UC034_NEW_ZERO_STUDENTS: teacher({students: 0}, async (ctx, ui, data) => {
    await ctx.step('Lớp không có học viên: sĩ số 0, không lộ roster lớp khác hoặc NaN', async () => {
      await report(ctx, data); await open(ctx, ui, data);
      assert.equal(Number(await kpi(ctx, /Tổng số học viên|Enrolled Students/i)), 0);
      assert.equal((await ctx.driver.findElements(By.css('.tcd-table tbody .tcd-student-name'))).length, 0);
      assert.doesNotMatch(await ui.text(), /NaN|Infinity/);
      assert.ok(!(await ui.text()).includes(ctx.pool.users.student.fullName));
    });
  }),
  UC034_NEW_FOREIGN_CLASS_REPORT: scenario('outsider', async (ctx, ui, data) => {
    await ctx.step('Giáo viên ngoài lớp không đọc được báo cáo hoặc danh sách học viên đích', async () => {
      await report(ctx, data);
      const response = await ctx.pool.request('outsider', 'GET', `/reports/classes/${data.clazz.id}/progress`, undefined, {allowError: true});
      await ctx.evidence('foreign-report-response', response);
      assert.ok([403, 404].includes(response.status), 'Existing authorized report must refuse an unrelated teacher');
      await ctx.driver.get(new URL(`/teacher/classes/${data.clazz.id}/progress`, ctx.baseUrl).href);
      await ui.ready();
      const text = await ui.text();
      assert.ok(!text.includes(data.clazz.name), 'Foreign class name must not be disclosed');
      assert.ok(!text.includes(ctx.pool.users.student.fullName), 'Foreign student roster must not be disclosed');
    });
  }, ctx => ownedClass(ctx, {})),
  UC034_AUTO_ZERO_VS_PENDING: teacher({skill: 'WRITING', zeroAndPending: true}, async (ctx, ui, data) => {
    await ctx.step('Bảng tiến độ phân biệt điểm chính thức 0 với bài đang chờ chấm', async () => {
      const progress = await report(ctx, data);
      assert.equal(progress.scoredStudentCount, 1, 'Official zero counts as a scored student');
      await open(ctx, ui, data);
      const headers = await ctx.driver.findElements(By.css('.tcd-table thead th'));
      const names = await Promise.all(headers.map(h => h.getText()));
      const writing = names.findIndex(name => /^Writing$/i.test(name.trim())); assert.ok(writing >= 0);
      const cells = await (await ui.row(ctx.pool.users.student.fullName)).findElements(By.css('td'));
      assert.equal(numericScore(await cells[writing].getText()), 0);
      const pending = await (await ui.row(ctx.pool.users.other.fullName)).findElements(By.css('td'));
      assert.match((await pending[writing].getText()).trim(), /^(?:—|-|Chờ chấm|Đang chấm|Pending|Grading)$/i);
      await ctx.evidence('zero-versus-pending', {zeroStudentId: ctx.pool.users.student.id, pendingStudentId: ctx.pool.users.other.id, scoredStudentCount: progress.scoredStudentCount});
    });
  })
};
