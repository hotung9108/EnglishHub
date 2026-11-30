import assert from 'node:assert/strict';
import {scenario} from '../../../common/ui/ui.js';
import {start, record, submit, verifySubmitted} from '../../../common/flows/support/student/attempts.js';
export const cases = {
  UC017_AUTO_PERMISSION_RECOVERY: scenario('student', async (ctx, ui, {item}) => {
    await ctx.step('Từ chối micro, cấp lại quyền rồi ghi và nộp bản ghi thật', async () => {
      const descriptor = {name: 'microphone'};
      await ctx.driver.sendDevToolsCommand('Browser.setPermission', {permission: descriptor, setting: 'denied', origin: ctx.baseUrl});
      await start(ctx, ui, item); await (await ui.visible('.speaking-btn-record')).click();
      await ui.has(/quyền.*micro|micro.*quyền|microphone.*permission|permission.*microphone/i, '.speaking-error-banner');
      await ctx.driver.sendDevToolsCommand('Browser.setPermission', {permission: descriptor, setting: 'granted', origin: ctx.baseUrl});
      await ctx.driver.navigate().refresh(); await ui.ready(); await record(ctx, ui); await submit(ctx, ui, item);
      const actual = await verifySubmitted(ctx, item); const module = actual.modules.find(m => m.moduleId === item.moduleId);
      const detail = await ctx.pool.get('student', `/submission-modules/${module.id}`);
      assert.ok(detail.answers.some(a => a.audioStorageKey), 'Recovered recording must persist to private storage');
    });
  }, async ctx => ({item: await ctx.pool.assignment('SPEAKING')})),
  UC017_AUTO_SAVED_PLAYBACK_RELOAD: scenario('student', async (ctx, ui, data) => {
    await ctx.step('Phát bản ghi đã lưu sau tải lại kết quả, không dùng blob tạm', async () => {
      await ui.open(`/student/submissions/${data.submissionId}`);
      await ctx.driver.navigate().refresh(); await ui.ready(); const audio = await ui.visible('audio');
      const src = await audio.getAttribute('src'); assert.equal(new URL(src).protocol, 'https:');
      // Native media controls need a real user gesture before script playback.
      await audio.click(); await ctx.driver.executeScript('return arguments[0].play()', audio);
      await ctx.driver.wait(async () => ctx.driver.executeScript('return arguments[0].currentTime>0&&!arguments[0].error', audio), 15000);
      const actual = await ctx.pool.get('student', `/submissions/${data.submissionId}`);
      assert.ok(actual.submittedAt);
      const module = actual.modules.find(m => m.moduleId === data.item.moduleId);
      const detail = await ctx.pool.get('student', `/submission-modules/${module.id}`);
      assert.ok(detail.answers.some(a => a.audioStorageKey));
      await ctx.evidence('private-audio-playback', {submissionId: data.submissionId, sourceProtocol: 'https:', progressed: true});
    });
  }, async ctx => { const item = await ctx.pool.assignment('SPEAKING'); return {item, ...await ctx.pool.submitted(item)}; })
};
