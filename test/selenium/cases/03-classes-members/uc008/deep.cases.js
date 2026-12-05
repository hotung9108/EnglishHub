import assert from 'node:assert/strict';
import { scenario } from '../../../common/ui/ui.js';
import { classForm } from '../../../common/flows/management.js';
import { businessDate } from '../../../common/time.js';

export const cases = {
  EP_CLS_001: scenario('admin', async (ctx, ui) => {
    await ctx.step('Phân lớp tương đương EP: Tạo lớp với sĩ số âm (-5) hoặc bằng 0 bị từ chối inline', async () => {
      await classForm(ctx,ui,ctx.pool.prefix+'-Capacity',businessDate(0),businessDate(30));
      const capInput = await ui.visible('main input[type=number]');
      await ui.fill('main input[type=number]',0);

      const isAlertPresent = await ctx.driver.executeScript(`
        const alert = document.querySelector('[role="alert"], .error-text');
        return alert !== null && /sĩ số tối thiểu/i.test(alert.textContent);
      `);
      await ctx.evidence('ep-cls-001-zero-rejected', { isAlertPresent });
      assert.ok(isAlertPresent, 'Must display inline error for zero capacity');
      await ui.fill('main input[type=number]',-5);
      await ui.has(/sĩ số tối thiểu/i,'[role=alert]');
      const submit=await ui.button(/^(Tạo lớp học|Create Class)$/i,'main',false);
      assert.equal(await submit.isEnabled(),false);
    });
  }),

  EP_CLS_002: scenario('admin', async (ctx, ui) => {
    await ctx.step('Phân lớp tương đương EP: Tạo lớp với sĩ số vượt trần (>150) bị từ chối inline', async () => {
      await classForm(ctx,ui,ctx.pool.prefix+'-Capacity',businessDate(0),businessDate(30));
      const capInput = await ui.visible('main input[type=number]');
      await ui.fill('main input[type=number]',151);

      const isAlertPresent = await ctx.driver.executeScript(`
        const alert = document.querySelector('[role="alert"], .error-text');
        return alert !== null && /không được vượt quá 150/i.test(alert.textContent);
      `);
      await ctx.evidence('ep-cls-002-max-exceeded', { isAlertPresent });
      assert.ok(isAlertPresent, 'Must display inline error when capacity exceeds 150');
      await ui.fill('main input[type=number]',999);
      await ui.has(/không được vượt quá 150/i,'[role=alert]');
      const submit=await ui.button(/^(Tạo lớp học|Create Class)$/i,'main',false);
      assert.equal(await submit.isEnabled(),false);
    });
  }),

  BVA_CLS_001: scenario('admin', async (ctx, ui) => {
    await ctx.step('Phân tích giá trị biên BVA: Sĩ số biên dưới 1 và biên trên 150 hợp lệ', async () => {
      await classForm(ctx,ui,ctx.pool.prefix+'-Capacity',businessDate(0),businessDate(30));
      const capInput = await ui.visible('main input[type=number]');
      
      await ui.fill('main input[type=number]',1);
      const btnValid1 = await ui.button(/^(Tạo lớp học|Create Class)$/i, 'main', false);
      assert.equal(await btnValid1.isEnabled(), true, 'Capacity 1 must be valid');

      await ui.fill('main input[type=number]',150);
      const btnValid150 = await ui.button(/^(Tạo lớp học|Create Class)$/i, 'main', false);
      assert.equal(await btnValid150.isEnabled(), true, 'Capacity 150 must be valid');

      await ctx.evidence('bva-cls-001-boundaries-accepted', { min: 1, max: 150 });
    });
  }),
};
