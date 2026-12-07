import assert from 'node:assert/strict';
import { By, until } from 'selenium-webdriver';
import { afterLogin, logout, loginScreen, token, identity } from '../../../common/flows/support/common/auth.js';
import {UI} from '../../../common/ui/ui.js';

export const cases = {
  LOGOUT_008_STUDENT_MULTI_TAB_GUARD: afterLogin(async ctx => {
    const first = await ctx.driver.getWindowHandle();
    await ctx.step('Mở tab thứ hai với phiên Student đang đăng nhập', async () => {
      await ctx.driver.switchTo().newWindow('tab');
      await ctx.driver.get(new URL('/student/classes', ctx.baseUrl).href);
      await ctx.driver.wait(until.urlContains('/student/classes'), 10000);
    });
    const second = await ctx.driver.getWindowHandle();
    await ctx.driver.switchTo().window(first);
    await logout(ctx);
    await ctx.step('Tab thứ hai không còn giữ phiên hợp lệ sau khi đăng xuất', async () => {
      await ctx.driver.switchTo().window(second);
      await ctx.driver.navigate().refresh();
      await loginScreen(ctx);
      assert.equal(await token(ctx.driver), false);
      await ctx.driver.close();
      await ctx.driver.switchTo().window(first);
    });
  }, 'student'),

  LOGOUT_009_RELOGIN_DIFFERENT_ROLE: afterLogin(async ctx => {
    const ui=new UI(ctx);
    await logout(ctx);
    await ctx.step('Sau khi Teacher đăng xuất, đăng nhập lại bằng Student thành công và đúng vai trò', async () => {
      await ui.login('student');
      const me = await ctx.pool.get('student', '/users/me');
      assert.equal(me.role, 'STUDENT');
      await identity(ctx,ctx.pool.users.student,'student');
      await ctx.driver.wait(until.urlContains('/student/'), 10000);
      await ctx.evidence('logout-relogin-role-switch', { role: me.role, id: me.id });
    });
  }, 'teacher')
};
