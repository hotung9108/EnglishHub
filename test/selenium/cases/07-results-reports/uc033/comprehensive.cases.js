import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { normalize } from '../../../common/flows/low-uc-support.js';

async function evalClassFixture(ctx) {
  const clazz = await ctx.pool.createClass('UC033Ext');
  const student = ctx.pool.users.student;
  await ctx.pool.member(clazz.id, student.id);
  return { clazz, student };
}

async function openStudentDrawer(ui, clazz, student) {
  await ui.open(`/teacher/classes/${clazz.id}/progress`);
  await ui.rowAction(student.fullName, /báo cáo|report|chi tiết|details/i);
  await ui.visible('.tcd-drawer-box');
  await ui.has(new RegExp(student.fullName), '.tcd-drawer-box');
}

export const cases = {
  UC033_EXT_EMPTY_EVALUATION_REJECTED: scenario('teacher', async (ctx, ui, { clazz, student }) => {
    await ctx.step('Nhận xét rỗng hoặc chỉ toàn khoảng trắng bị khóa nút Lưu và từ chối qua API', async () => {
      await openStudentDrawer(ui, clazz, student);
      const saveBtn = await ui.visible('.tcd-drawer-box .tcd-btn-primary');
      assert.equal(await saveBtn.isEnabled(), false, 'Save evaluation button must start disabled when empty');

      await ui.fill('.tcd-drawer-eval-input', '    ');
      assert.equal(await saveBtn.isEnabled(), false, 'Whitespace-only evaluation must keep Save button disabled');

      const bad = await ctx.pool.request('teacher', 'POST', `/students/${student.id}/evaluations`, {
        classId: clazz.id,
        content: '   '
      }, { allowError: true });
      await ctx.evidence('empty-evaluation-rejected', { status: bad.status });
      assert.ok([400, 422].includes(bad.status), `Blank evaluation POST must return 400/422, got ${bad.status}`);

      const list = await ctx.pool.get('teacher', `/students/${student.id}/evaluations?classId=${clazz.id}&limit=50`);
      assert.equal(list.data.length, 0);
    });
  }, evalClassFixture),

  UC033_EXT_DELETE_OWN_EVALUATION: scenario('teacher', async (ctx, ui, { clazz, student }) => {
    await ctx.step('Giáo viên tạo rồi xóa nhận xét đánh giá của mình, lịch sử cập nhật sạch sau khi mở lại', async () => {
      const note = `Removable evaluation ${clazz.id}`;
      const created = await ctx.pool.request('teacher', 'POST', `/students/${student.id}/evaluations`, {
        classId: clazz.id,
        content: note
      });
      ctx.pool.resources.push({ type: 'evaluation', id: created.id, studentId: student.id, state: 'CREATED' });
      await ctx.pool.journal();

      await openStudentDrawer(ui, clazz, student);
      await ui.has(new RegExp(note), '.tcd-eval-history-list');

      const del = await ctx.pool.request('teacher', 'DELETE', `/evaluations/${created.id}`, undefined, { allowError: true });
      assert.ok([200, 204].includes(del.status));

      await openStudentDrawer(ui, clazz, student);
      assert.ok(!(await ui.text('.tcd-drawer-box')).includes(note), 'Deleted evaluation must no longer appear in drawer');
      await ctx.evidence('deleted-evaluation-verified', { evaluationId: created.id, status: del.status });
    });
  }, evalClassFixture),

  UC033_EXT_MULTIPLE_CHRONOLOGICAL_HISTORY: scenario('teacher', async (ctx, ui, { clazz, student }) => {
    await ctx.step('Hai nhận xét gửi liên tiếp cho cùng học viên được lưu giữ độc lập trong lịch sử đánh giá', async () => {
      const firstNote = `Milestone 1 feedback ${clazz.id}`;
      const secondNote = `Milestone 2 feedback ${clazz.id}`;
      await openStudentDrawer(ui, clazz, student);

      for (const content of [firstNote, secondNote]) {
        const beforeIds = new Set((await ctx.pool.get('teacher', `/students/${student.id}/evaluations?classId=${clazz.id}&limit=50`)).data.map(e => e.id));
        await ui.fill('.tcd-drawer-eval-input', content);
        await ui.button(/^(Lưu nhận xét|Lưu đánh giá|Save Evaluation|Save)$/i, '.tcd-drawer-box');
        let added;
        await ctx.driver.wait(async () => {
          const all = (await ctx.pool.get('teacher', `/students/${student.id}/evaluations?classId=${clazz.id}&limit=50`)).data;
          added = all.filter(e => !beforeIds.has(e.id));
          return added.length === 1;
        }, 10000);
        ctx.pool.resources.push({ type: 'evaluation', id: added[0].id, studentId: student.id, state: 'CREATED' });
        await ctx.pool.journal();
      }

      await openStudentDrawer(ui, clazz, student);
      await ctx.driver.wait(async () => (await ctx.driver.findElements(By.css('.tcd-eval-history-item'))).length >= 2, 10000, 'Drawer history must finish loading 2 saved evaluations');
      const items = await ctx.driver.findElements(By.css('.tcd-eval-history-item'));
      assert.equal(items.length, 2);
      const fullHistoryText = normalize(await ui.text('.tcd-eval-history-list'));
      assert.ok(fullHistoryText.includes(firstNote) && fullHistoryText.includes(secondNote));
      await ctx.evidence('multiple-evaluations-history', { count: items.length, firstNote, secondNote });
    });
  }, evalClassFixture)
};
