import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';

export const cases = {
  TCHR_010_SEARCH_NO_RESULT_AND_RESET: scenario('admin', async (ctx, ui) => {
    await ctx.step('Tìm giáo viên không tồn tại hiển thị thông báo rỗng và xóa lọc khôi phục danh sách', async () => {
      await ui.nav('/admin/teachers');
      await ui.ready();
      const searchSel = 'main input[type=search], main input.adm-search-input, main input';
      await ui.fill(searchSel, 'no_matching_teacher_qa_999');
      await ui.has(/Không tìm thấy|không có.*giáo viên|No .*found|No teachers/i);
      await ui.clearSearch(searchSel);
      await ui.has(new RegExp(ctx.pool.users.teacher.email, 'i'));
      await ctx.evidence('teacher-search-reset', { teacherEmail: ctx.pool.users.teacher.email });
    });
  })
};
