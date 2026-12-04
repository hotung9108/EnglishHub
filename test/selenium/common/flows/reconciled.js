import assert from 'node:assert/strict';
import {By} from 'selenium-webdriver';
import {scenario} from '../ui/ui.js';
import {student,start,answer,submit,verifySubmitted,attempts} from './support/student/attempts.js';
import {manual,grade,editor,score,feedback,save} from './grading.js';
import {teacher,reserve,form,created} from './support/teacher/assignments.js';
import {admin,members,openClass} from './management.js';

export const reconciled={
LOGIN_010:{data:{role:'admin',objective:'raw-login-email-whitespace'},async run(ctx){
 await ctx.step('Gửi JSON giữ nguyên khoảng trắng; API phải trả 400 và không cấp token',async()=>{
  const user=ctx.pool.users.admin;const mode=ctx.variant.mode;const email=mode==='LEADING'?` ${user.email}`:mode==='TRAILING'?`${user.email} `:` ${user.email} `;
  const actual=await ctx.pool.request(null,'POST','/auth/login',{email,password:user.password},{allowError:true});
  await ctx.evidence('raw-email-whitespace',{email,actual,scope:'Raw API; email input may trim before submission'});
  assert.equal(actual.status,400);assert.ok(!actual.data.accessToken&&!actual.data.refreshToken&&!actual.data.data?.accessToken);
 });
}},
MEM_004:admin(async(ctx,ui)=>{
 await ctx.step('Tạo lớp và roster riêng ở biên 149/150/151; đọc lại sau thao tác',async()=>{
  const target=150+ctx.variant.offset;const c=await ctx.pool.createClass('Capacity');
  for(let i=0;i<target-1;i++){const u=await ctx.pool.createUser('STUDENT',`Capacity${i}`);await ctx.pool.member(c.id,u.id);}
  const before=await ctx.pool.get('admin',`/classes/${c.id}/members?limit=200`);assert.equal(before.data.length,target-1);
  const candidate=await ctx.pool.createUser('STUDENT','CapacityCandidate');
  const result=await ctx.pool.request('admin','POST',`/classes/${c.id}/members`,{studentId:candidate.id},{allowError:true});
  if(result.status<300&&result.data.memberId){ctx.pool.resources.push({type:'member',id:result.data.memberId,classId:c.id,studentId:candidate.id,state:'CREATED'});await ctx.pool.journal();}
  const after=await ctx.pool.get('admin',`/classes/${c.id}/members?limit=200`);await ctx.evidence('capacity-boundary',{target,before:before.data.length,result,after:after.data.length});
  if(target<=150){assert.ok(result.status>=200&&result.status<300);assert.equal(after.data.length,target);}else{assert.ok(result.status>=400&&result.status<500);assert.equal(after.data.length,150);}
  await openClass(ctx,ui,c);await ui.has(new RegExp(c.name));
 });
}),
ASG_014:teacher(async(ctx,ui)=>{const r=await reserve(ctx);await ctx.step('Stepper số lần làm có min 1 và max 10 theo PR390',async()=>{await form(ctx,ui,r);const input=await ui.visible('input[type=number][placeholder="1"]');assert.equal(Number(await input.getAttribute('min')),1);assert.equal(Number(await input.getAttribute('max')),10);});}),
ASG_015:teacher(async(ctx)=>{await ctx.step('Kiểm đúng trường maxScore >=0.01 hoặc question.score >=0 theo API contract',async()=>{
 const item=await ctx.pool.assignment('READING',{status:'DRAFT'});const {field,value}=ctx.variant;const module=field==='maximumScore';
 const path=module?`/assignments/${item.id}/modules`:`/modules/${item.moduleId}/questions`;
 const payload=module?{skill:'WRITING',taskType:'ESSAY',orderIndex:2,instructions:'Score domain test',maxScore:value}:{content:'Score domain question',questionType:'SHORT_ANSWER',correctAnswer:{correctAnswer:'apple'},score:value,orderIndex:2};
 const actual=await ctx.pool.request('teacher','POST',path,payload,{allowError:true});await ctx.evidence('score-domain',{field,value,payload,actual});
 if(value<(module?0.01:0)){assert.equal(actual.status,400);}else if(value>=1000){assert.ok(actual.status<500,`Score ${value} caused unhandled server error HTTP ${actual.status} (#407)`);if(actual.status>=200&&actual.status<300){const saved=await ctx.pool.get('teacher',module?`/modules/${actual.data.id}`:`/modules/${item.moduleId}/questions`);assert.equal(Number(module?saved.maxScore:saved.data.find(q=>q.id===actual.data.id)?.score),value);}else{assert.equal(actual.status,400,`Out-of-range score ${value} must return HTTP 400 validation error, got ${actual.status}`);}}else{assert.ok(actual.status>=200&&actual.status<300,`Valid score rejected HTTP ${actual.status}`);const saved=await ctx.pool.get('teacher',module?`/modules/${actual.data.id}`:`/modules/${item.moduleId}/questions`);assert.equal(Number(module?saved.maxScore:saved.data.find(q=>q.id===actual.data.id)?.score),value);}
});}),
DO_004:student(async(ctx,ui,{item})=>{await ctx.step('Text-only Writing: 19 từ bị từ chối, 20 từ được nộp',async()=>{
 const n=ctx.variant.boundary==='min-1'?19:20;await start(ctx,ui,item);await answer(ctx,ui,item,Array(n).fill('practice').join(' '));
 if(n<20){await ui.button(/^Nộp bài(?:\s*\((?:Submit|Submit Writing)\))?$/i);await ui.error(/20|từ|word|ngắn|short/i);const list=await attempts(ctx,item);assert.ok(list.every(s=>!s.submittedAt));await ctx.evidence('writing-text-rejected',{words:n,attempts:list});}
 else{await submit(ctx,ui,item);await verifySubmitted(ctx,item);}
});}),
GRD_007:manual(async(ctx,ui,data)=>{await ctx.step('Điểm hợp lệ với nhận xét rỗng được lưu và đọc lại theo contract',async()=>{await grade(ctx,ui,data,7,'');await editor(ctx,ui,data);assert.equal(await(await ui.visible(feedback)).getAttribute('value'),'');});}),
GRD_014:scenario('student',async(ctx,ui,{item})=>{await ctx.step('Đáp án Nghe exact/case/whitespace đều đạt 10 theo quy tắc chuẩn hóa',async()=>{
 await start(ctx,ui,item);const text={exact:'apple',case:'APPLE',whitespace:'  apple  '}[ctx.variant.comparison];assert.ok(text);await answer(ctx,ui,item,text);await submit(ctx,ui,item);const result=await verifySubmitted(ctx,item);const m=result.modules.find(m=>m.moduleId===item.moduleId);let g;
 await ctx.driver.wait(async()=>{g=await ctx.pool.get('teacher',`/submission-modules/${m.id}/grading`);return g.finalScore!==null;},30000);await ctx.evidence('answer-normalization',{input:text,grading:g});assert.equal(Number(g.finalScore),10);
});},async ctx=>({item:await ctx.pool.assignment('LISTENING')}))
};
