import assert from 'node:assert/strict';
import { By } from 'selenium-webdriver';
import { scenario } from '../../../common/ui/ui.js';
import { openClass } from '../../../common/flows/management.js';
export const cases={
 DT_CLS_001:scenario('admin',async(ctx,ui)=>{
  await ctx.step('Full class decision: disable picker and reject the 151st student without changing roster',async()=>{
   const clazz=await ctx.pool.createClass('DecisionFull',ctx.pool.users.teacher.id,{description:'Sĩ số: 150'});
   for(let i=0;i<150;i++){
    const user=await ctx.pool.createUser('STUDENT','Full'+i);
    await ctx.pool.member(clazz.id,user.id);
   }
   const roster=async()=>{const out=new Map();for(let page=1;page<=3;page++){const r=await ctx.pool.get('admin','/classes/'+clazz.id+'/members?page='+page+'&limit=100');const before=out.size;for(const member of r.data)out.set(member.studentId,member);if(r.data.length<100||out.size===before)break;}return [...out.values()];};
   const before=await roster();assert.equal(before.length,150);
   await openClass(ctx,ui,clazz);
   await ui.button(/^(Danh sách học viên|Học viên|Thành viên|Student List|Students|Members)/i);
   await ui.button(/^(Chọn học viên có sẵn|Thêm học viên|Thêm học viên có sẵn|Add Student|Select Existing Students)$/i);
   await ui.has(/0 chỗ|0 slots|0 remaining|lớp.*đầy|class.*full/i,'body');
   await ui.fill('input[placeholder^="Tìm kiếm học viên theo tên"],input[placeholder^="Search by name, email, student ID"]',ctx.pool.users.empty.email);
   const checkbox=await ui.visible('input[type=checkbox]');assert.equal(await checkbox.isEnabled(),false);
   const rejected=await ctx.pool.request('admin','POST','/classes/'+clazz.id+'/members',{studentId:ctx.pool.users.empty.id},{allowError:true});
   if(rejected.status<300&&rejected.data.memberId){
    ctx.pool.resources.push({type:'member',id:rejected.data.memberId,classId:clazz.id,studentId:ctx.pool.users.empty.id,state:'CREATED'});await ctx.pool.journal();
   }
   const after=await roster();await ctx.evidence('full-class-decision',{before:before.length,after:after.length,rejected});
   assert.equal(rejected.status,409);assert.deepEqual(after.map(m=>m.studentId).sort(),before.map(m=>m.studentId).sort());
  });
 })
};
