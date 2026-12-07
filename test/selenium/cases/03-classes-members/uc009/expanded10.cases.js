import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { assertForbiddenOrNotFound } from '../../../common/flows/comprehensive-support.js';

export const cases = {
  MEM_009_DUPLICATE_ADD_GUARD: scenario('admin', async (ctx, ui, { clazz, student }) => {
    await ctx.step('Admin tìm học viên đã ghi danh trong picker và không thể chọn thêm lần hai',async()=>{
      await ui.open(`/admin/classes/${clazz.id}`);
      await ui.button(/^Chọn học viên có sẵn$|^Select Existing Students$/i);
      await ui.fill('input[placeholder*="Tìm kiếm học viên theo tên, email"],input[placeholder*="Search by name, email"]',student.email);
      await ctx.driver.wait(()=>ctx.driver.executeScript(`return (window.__srsNetwork||[]).some(r=>r.path===arguments[0]&&r.status===200&&new URLSearchParams(r.query).get('q')===arguments[1])`, `/api/v1/classes/${clazz.id}/candidates`, student.email),15000,'Picker query for the exact student must finish');
      await ui.has(/Không tìm thấy học viên nào phù hợp|Không còn tài khoản học viên nào khả dụng|Tất cả học viên trong hệ thống đã ở trong lớp này|No matching students found|No other students available/i,'body');
      const modal=await ui.visible('.card:has(input[placeholder*="Tìm kiếm học viên theo tên, email"]),.card:has(input[placeholder*="Search by name, email"])');
      const checkboxes=await modal.findElements(By.css('input[type=checkbox]'));
      for(const checkbox of checkboxes){
        const same=await ctx.driver.executeScript('return arguments[0].parentElement?.parentElement?.textContent.includes(arguments[1])',checkbox,student.email);
        if(same)assert.equal(await checkbox.isEnabled(),false,'Already enrolled student cannot be selected again');
      }
      const submit=await ui.button(/^(Thêm 0 học viên vào lớp|Thêm vào lớp|Add 0 student.*|Add to Class)$/i,'body',false);
      assert.equal(await submit.isEnabled(),false,'No enabled Add action for zero selectable students');
      if(ctx.captureState)await ctx.captureState('duplicate-member-not-selectable');
    });
    await ctx.step('Thêm học viên đã có trong lớp qua API phải từ chối trùng lặp an toàn', async () => {
      const dup = await ctx.pool.request('admin', 'POST', `/classes/${clazz.id}/members`, { studentId: student.id }, { allowError: true });
      await ctx.evidence('duplicate-class-member', { status: dup.status, body: dup.data });
      assert.ok([400, 409].includes(dup.status), `Duplicate add must reject with 400/409, got ${dup.status}`);
      const list = await ctx.pool.get('admin', `/classes/${clazz.id}/members`);
      const occurrences = list.data.filter(m => m.studentId === student.id).length;
      await ctx.evidence('duplicate-member-roster',{studentId:student.id,roster:list.data,occurrences});
      assert.equal(occurrences, 1, 'Student must appear only once in class members');
    });
  }, async ctx => {
    const clazz = await ctx.pool.createClass('DupMemGuard');
    const student = await ctx.pool.createUser('STUDENT', 'DupMemStd');
    await ctx.pool.member(clazz.id, student.id);
    return { clazz, student };
  }),

  MEM_010_STUDENT_CANNOT_MUTATE_MEMBERS: scenario('student', async (ctx, ui) => {
    await ctx.step('Học viên không thể tự thêm hoặc xóa thành viên lớp học qua API', async () => {
      await assertForbiddenOrNotFound(ctx, 'student', 'POST', `/classes/${ctx.pool.class.id}/members`, { studentId: ctx.pool.users.student.id }, 'student-add-member-denied');
      await assertForbiddenOrNotFound(ctx, 'student', 'DELETE', `/classes/${ctx.pool.class.id}/members/${ctx.pool.users.student.id}`, undefined, 'student-remove-member-denied');
    });
  })
};
