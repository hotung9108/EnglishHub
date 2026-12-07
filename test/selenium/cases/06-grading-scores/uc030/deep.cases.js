import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { gradingFixture,editor,grade } from '../../../common/flows/grading.js';
import { adjustment,exactStudentResult } from '../../../common/flows/deep-evidence.js';
export const cases={
 JOURNEY_004:scenario('teacher',async(ctx,ui,data)=>{
  await ctx.step('Adjust score with reason and verify student and administrator history',async()=>{
   const feedback='Reviewed initial submission';
   await editor(ctx,ui,data);await grade(ctx,ui,data,6,feedback);
   const note='Audit '+ctx.pool.prefix+' score 6 to 7.5';
   await adjustment(ctx,ui,data,7.5,note);await exactStudentResult(ctx,ui,data,7.5,feedback);
   await ui.login('admin');await ui.open('/admin/audit/gradings');
   await ui.fill('main input[type=search],main input[type=text]',ctx.pool.users.student.fullName);
   await ui.has(new RegExp(ctx.pool.users.student.fullName));
   const verifyHistory=async label=>{
    await ui.rowAction('GR-'+data.grading.id,/^Xem lịch sử sửa điểm$|^Audit Logs$/i);
    await ui.visible('.adm-drawer');
    await ctx.driver.wait(async()=>(await ui.text('.adm-drawer')).includes(note),10000,'Exact adjustment reason must load in the selected grading drawer');
    const matches=[];
    for(const row of await ctx.driver.findElements(By.css('.adm-drawer tbody tr')))if((await row.getText()).includes(note))matches.push(row);
    assert.equal(matches.length,1,'Exactly one matching adjustment row');
    const cells=await matches[0].findElements(By.css('td'));const values=await Promise.all(cells.map(c=>c.getText()));
    assert.equal(values[0],ctx.pool.users.teacher.fullName);assert.equal(Number(values[1].replace(',','.')),6);assert.equal(Number(values[2].replace(',','.')),7.5);assert.equal(values[3],note);
    await ctx.evidence(label,{gradingId:data.grading.id,note,cells:values,drawer:await ui.text('.adm-drawer')});
    if(ctx.captureState)await ctx.captureState(label);
   };
   await verifyHistory('administrator-grade-history');
   await ui.click(await ui.visible('.adm-drawer button[aria-label="Đóng"],.adm-drawer button[aria-label="Close"]'));
   await ctx.driver.navigate().refresh();await ui.ready();
   await ui.fill('main input[type=search],main input[type=text]',ctx.pool.users.student.fullName);
   await verifyHistory('administrator-grade-history-after-reload');
  });
 },ctx=>gradingFixture(ctx)),
 DT_GRD_001:scenario('teacher',async(ctx,ui,data)=>{
  await ctx.step('Empty reason rejected; supplied reason saved with exact audit history',async()=>{
   await editor(ctx,ui,data);await grade(ctx,ui,data,7,'Initial feedback');
   await adjustment(ctx,ui,data,8.5,'Chấm phúc khảo theo đơn yêu cầu');
   await exactStudentResult(ctx,ui,data,8.5,'Initial feedback');
  });
 },ctx=>gradingFixture(ctx))
};
