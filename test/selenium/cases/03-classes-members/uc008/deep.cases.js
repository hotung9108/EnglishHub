import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';

export const cases = {
  EP_CLS_001: scenario('admin', async (ctx, ui) => {
    await ctx.step('Phân lớp tương đương EP: Tạo lớp với sĩ số âm (-5) hoặc bằng 0 bị từ chối inline', async () => {
      await ui.nav('/admin/classes/add');
      const name = await ui.visible('input[aria-label*="Tên lớp"], input[name="name"], #class-name');
      await name.sendKeys('Class Boundary EP 001');

      await ui.button(/^(Tiếp theo: Phân công giáo viên|Next: Assign Teacher)$/i);
      await ctx.driver.sleep(500);

      await ui.button(/^(Tiếp theo: Thêm học viên|Next: Add Students)$/i);
      await ctx.driver.sleep(500);

      const capInput = await ui.visible('input[type=number][min="1"], input[aria-label*="Sĩ số tối đa"]');
      await capInput.clear();
      await capInput.sendKeys('0');

      const isAlertPresent = await ctx.driver.executeScript(`
        const alert = document.querySelector('[role="alert"], .error-text');
        return alert !== null && /sĩ số tối thiểu/i.test(alert.textContent);
      `);
      await ctx.evidence('ep-cls-001-zero-rejected', { isAlertPresent });
      assert.ok(isAlertPresent, 'Must display inline error for zero capacity');
    });
  }),

  EP_CLS_002: scenario('admin', async (ctx, ui) => {
    await ctx.step('Phân lớp tương đương EP: Tạo lớp với sĩ số vượt trần (>150) bị từ chối inline', async () => {
      await ui.nav('/admin/classes/add');
      const name = await ui.visible('input[aria-label*="Tên lớp"], input[name="name"], #class-name');
      await name.sendKeys('Class Boundary EP 002');

      await ui.button(/^(Tiếp theo: Phân công giáo viên|Next: Assign Teacher)$/i);
      await ctx.driver.sleep(500);

      await ui.button(/^(Tiếp theo: Thêm học viên|Next: Add Students)$/i);
      await ctx.driver.sleep(500);

      const capInput = await ui.visible('input[type=number][min="1"], input[aria-label*="Sĩ số tối đa"]');
      await capInput.clear();
      await capInput.sendKeys('151');

      const isAlertPresent = await ctx.driver.executeScript(`
        const alert = document.querySelector('[role="alert"], .error-text');
        return alert !== null && /không được vượt quá 150/i.test(alert.textContent);
      `);
      await ctx.evidence('ep-cls-002-max-exceeded', { isAlertPresent });
      assert.ok(isAlertPresent, 'Must display inline error when capacity exceeds 150');
    });
  }),

  BVA_CLS_001: scenario('admin', async (ctx, ui) => {
    await ctx.step('Phân tích giá trị biên BVA: Sĩ số biên dưới 1 và biên trên 150 hợp lệ', async () => {
      await ui.nav('/admin/classes/add');
      const name = await ui.visible('input[aria-label*="Tên lớp"], input[name="name"], #class-name');
      await name.sendKeys('Class BVA 001');

      await ui.button(/^(Tiếp theo: Phân công giáo viên|Next: Assign Teacher)$/i);
      await ctx.driver.sleep(500);

      await ui.button(/^(Tiếp theo: Thêm học viên|Next: Add Students)$/i);
      await ctx.driver.sleep(500);

      const capInput = await ui.visible('input[type=number][min="1"], input[aria-label*="Sĩ số tối đa"]');
      
      await capInput.clear();
      await capInput.sendKeys('1');
      const btnValid1 = await ui.button(/^(Tạo lớp học|Create Class)$/i, 'main', false);
      assert.equal(await btnValid1.isEnabled(), true, 'Capacity 1 must be valid');

      await capInput.clear();
      await capInput.sendKeys('150');
      const btnValid150 = await ui.button(/^(Tạo lớp học|Create Class)$/i, 'main', false);
      assert.equal(await btnValid150.isEnabled(), true, 'Capacity 150 must be valid');

      await ctx.evidence('bva-cls-001-boundaries-accepted', { min: 1, max: 150 });
    });
  }),
};
