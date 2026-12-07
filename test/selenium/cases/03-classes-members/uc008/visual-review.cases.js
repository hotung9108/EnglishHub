import assert from 'node:assert/strict';
import {scenario} from '../../../common/ui/ui.js';

export const cases={},definitions=[];
for(const role of ['teacher','student'])for(const operation of ['create','edit','close']){
 const id=`VIS_UC008_${role.toUpperCase()}_${operation.toUpperCase()}_DENIED`;
 const roleName=role==='teacher'?'Giáo viên':'Học viên',actionName={create:'tạo',edit:'chỉnh sửa',close:'đóng'}[operation];
 definitions.push({id,title:`UC008 — ${roleName} không được ${actionName} lớp của Quản lý`,requirement:'UC008',priority:'Cao',technique:'Bảng quyết định',requirementDecisionIds:['SRS-UC008','SRS-UC005'],precondition:'Tài khoản kiểm thử ACTIVE; lớp đối chứng do Admin tạo, xác minh GET 200; phiên trình duyệt đúng vai trò.',testData:`Vai trò: ${roleName} (${role}); thao tác: ${actionName} (${operation}); dữ liệu hợp lệ theo lớp đối chứng; chỉ dùng dữ liệu thuộc lượt chạy.`,steps:'1. Đăng nhập giao diện và kiểm đúng danh tính bằng token trình duyệt. 2. Mở URL quản trị lớp trực tiếp. 3. Chụp trang bị từ chối hoặc điều hướng. 4. Kiểm tra chéo thao tác thay đổi bằng đúng vai trò. 5. Đọc lại lớp đối chứng bằng Admin.',expected:'Phiên đúng người và vai trò. Không truy cập được màn quản trị lớp. Server trả 403 cho yêu cầu thay đổi hợp lệ của vai trò không được phép; lớp không đổi. Mỗi quy tắc vai trò × thao tác có kết quả riêng.',sourceReferences:{srs:'test/requirements/sources/final-srs-2026-11-21/text.txt',uc:'UC008 tác nhân Quản lý; UC005 phân quyền',gap:'UC008-PERMISSION'},qaseId:null});
 cases[id]=scenario(role,async(ctx,ui,{control})=>{
  await ctx.step(`UI: xác minh phiên ${role} và mở URL quản trị ${operation} lớp`,async()=>{
   const identity=await ctx.driver.executeAsyncScript(`const done=arguments[arguments.length-1];fetch(arguments[0]+'/users/me',{headers:{Authorization:'Bearer '+localStorage.getItem('eh_access_token')}}).then(async r=>done({status:r.status,body:await r.json()})).catch(e=>done({error:String(e)}));`,ctx.pool.base);
   await ctx.evidence('browser-identity',identity);assert.equal(identity.status,200);assert.equal(identity.body.id,ctx.pool.users[role].id);assert.equal(identity.body.role,role.toUpperCase());
   const route=operation==='create'?'/admin/classes/create':`/admin/classes/${control.id}`;
   await ctx.driver.get(new URL(route,ctx.baseUrl).href);
   await ctx.driver.wait(async()=>new URL(await ctx.driver.getCurrentUrl()).pathname!==route,15000,'Non-admin must not retain the protected class route');
   const target=new URL(await ctx.driver.getCurrentUrl()).pathname;
   assert.ok(target.startsWith('/'+role+'/')||['/403','/forbidden'].includes(target),`Unexpected denial route: ${target}`);
   await ui.ready();await ctx.evidence('protected-route',{requested:route,actual:target,role});
  });
  await ctx.step(`Kiểm tra chéo: ${role}/${operation} bị403 và giữ nguyên lớp`,async()=>{
   const before=await ctx.pool.get('admin',`/classes/${control.id}`);
   const path=operation==='create'?'/classes':`/classes/${control.id}`;
   const method=operation==='create'?'POST':'PUT';
   const name=`${ctx.pool.prefix}-Denied-${role}-${Date.now()}`;
   const body=operation==='create'?{name,level:'B1',teacherId:ctx.pool.users.teacher.id,startDate:control.startDate,endDate:control.endDate}:operation==='edit'?{description:`${ctx.pool.prefix} unauthorized description`}:{status:'COMPLETED'};
   let reserved;
   if(operation==='create'){reserved={type:'class',name,teacherId:ctx.pool.users.teacher.id,state:'RESERVED'};ctx.pool.resources.push(reserved);await ctx.pool.journal();}
   const response=await ctx.pool.request(role,method,path,body,{allowError:true});
   if(reserved&&response.status>=200&&response.status<300&&response.data.id){reserved.id=response.data.id;reserved.state='CREATED';await ctx.pool.journal();}
   const after=await ctx.pool.get('admin',`/classes/${control.id}`);
   await ctx.evidence('mutation-denied-readback',{role,operation,path,method,body,response,before,after});
   assert.equal(response.status,403,'Valid mutation from a non-admin must be forbidden');
   for(const key of ['id','name','description','level','status','teacherId','startDate','endDate'])assert.deepEqual(after[key],before[key],`Class ${key} must remain unchanged`);
  });
 },async ctx=>{
  const control=await ctx.pool.createClass(`Permission-${role}-${operation}`);
  if(operation==='edit')await ctx.pool.request('admin','PUT',`/classes/${control.id}`,{description:`${ctx.pool.prefix} admin positive control`});
  if(operation==='close'){
   await ctx.pool.request('admin','PUT',`/classes/${control.id}`,{status:'COMPLETED'});
   assert.equal((await ctx.pool.get('admin',`/classes/${control.id}`)).status,'COMPLETED');
   await ctx.pool.request('admin','PUT',`/classes/${control.id}`,{status:'ACTIVE'});
   assert.equal((await ctx.pool.get('admin',`/classes/${control.id}`)).status,'ACTIVE');
  }
  await ctx.evidence('admin-positive-control',{operation,control:await ctx.pool.get('admin',`/classes/${control.id}`),note:'Owned API fixture establishes the same endpoint exists; non-admin behaviour is exercised through UI then API cross-check.'});
  return{control};
 });
}
