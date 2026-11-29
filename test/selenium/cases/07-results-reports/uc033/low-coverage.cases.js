import assert from 'node:assert/strict';
import {scenario} from '../../../common/ui/ui.js';
import {normalize} from '../../../common/flows/low-uc-support.js';

async function fixture(ctx) {
  const clazz = await ctx.pool.createClass('Evaluation'); const users = [ctx.pool.users.student, ctx.pool.users.other];
  for (const user of users) await ctx.pool.member(clazz.id, user.id);
  return {clazz, users};
}
const path = (data, user) => `/students/${user.id}/evaluations?classId=${data.clazz.id}&limit=100`;
async function open(ctx, ui, data, user) {
  await ui.open(`/teacher/classes/${data.clazz.id}/progress`); await ui.rowAction(user.fullName, /báo cáo|report|chi tiết|details/i);
  await ui.visible('.tcd-drawer-box'); await ui.has(new RegExp(user.fullName), '.tcd-drawer-box');
}
async function create(ctx, ui, data, user, content) {
  const before = await ctx.pool.get('teacher', path(data, user)); const ids = new Set(before.data.map(e => e.id));
  await ui.fill('.tcd-drawer-box textarea', content); await ui.button(/^(Lưu nhận xét|Lưu đánh giá|Save Evaluation|Save)$/i, '.tcd-drawer-box');
  let entries;
  await ctx.driver.wait(async () => {entries = (await ctx.pool.get('teacher', path(data, user))).data.filter(e => !ids.has(e.id)); return entries.length > 0;}, 10000);
  for (const e of entries) ctx.pool.resources.push({type: 'evaluation', id: e.id, studentId: user.id, state: 'CREATED'});
  await ctx.pool.journal(); assert.equal(entries.length, 1); assert.equal(entries[0].content, content);
  assert.equal(entries[0].classId, data.clazz.id);
  await ctx.evidence('exact-saved-evaluation', entries[0]); return entries[0];
}
const teacher = run => scenario('teacher', run, fixture);
export const cases = {
  UC033_AUTO_STUDENT_ISOLATION: teacher(async (ctx, ui, data) => {
    await ctx.step('Hai học viên cùng lớp có lịch sử nhận xét tách biệt', async () => {
      const first = `Reading plan student A ${data.clazz.id}`, second = `Speaking plan student B ${data.clazz.id}`;
      await open(ctx, ui, data, data.users[0]); await create(ctx, ui, data, data.users[0], first);
      await open(ctx, ui, data, data.users[1]); await create(ctx, ui, data, data.users[1], second);
      for (const [i, own, foreign] of [[0, first, second], [1, second, first]]) {
        await open(ctx, ui, data, data.users[i]); await ui.has(new RegExp(own), '.tcd-eval-history-list');
        assert.ok(!(await ui.text('.tcd-eval-history-list')).includes(foreign));
        const actual = await ctx.pool.get('teacher', path(data, data.users[i])); assert.deepEqual(actual.data.map(e => e.content), [own]);
      }
    });
  }),
  UC033_AUTO_UNICODE_RELOAD: teacher(async (ctx, ui, data) => {
    await ctx.step('Nhận xét nhiều dòng được lưu đúng lớp và còn nguyên sau tải lại', async () => {
      const note = `Đánh giá năng lực lớp ${data.clazz.id}: cần luyện phát âm.\nHướng dẫn: đọc mỗi ngày và sửa thì quá khứ.`;
      const user = data.users[0]; await open(ctx, ui, data, user); const saved = await create(ctx, ui, data, user, note);
      await open(ctx, ui, data, user); await ui.has(/Đánh giá năng lực/, '.tcd-eval-history-content');
      assert.equal(normalize(await ui.text('.tcd-eval-history-content')), normalize(note));
      const actual = await ctx.pool.get('teacher', `/evaluations/${saved.id}`); assert.equal(actual.content, note);
    });
  }),
  UC033_AUTO_FOREIGN_TEACHER_WRITE: teacher(async (ctx, ui, data) => {
    await ctx.step('Giáo viên ngoài lớp không thêm được nhận xét vào học viên đích', async () => {
      const user = data.users[0], note = `Owner control ${data.clazz.id}`;
      await open(ctx, ui, data, user); const saved = await create(ctx, ui, data, user, note);
      const response = await ctx.pool.request('outsider', 'POST', `/students/${user.id}/evaluations`, {classId: data.clazz.id, content: 'Unauthorized injected evaluation'}, {allowError: true});
      if (response.status >= 200 && response.status < 300 && response.data?.id) {
        ctx.pool.resources.push({type: 'evaluation', id: response.data.id, studentId: user.id, state: 'CREATED'}); await ctx.pool.journal();
      }
      assert.ok([403, 404].includes(response.status));
      const actual = await ctx.pool.get('teacher', path(data, user)); assert.deepEqual(actual.data.map(e => e.id), [saved.id]);
      await open(ctx, ui, data, user); assert.equal(normalize(await ui.text('.tcd-eval-history-content')), note);
      await ctx.evidence('foreign-evaluation-write-denied', {status: response.status, unchangedEvaluationId: saved.id});
    });
  })
};
