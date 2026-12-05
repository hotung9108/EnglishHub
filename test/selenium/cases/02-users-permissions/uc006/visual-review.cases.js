import assert from 'node:assert/strict';
import {By,Key} from 'selenium-webdriver';
import {scenario} from '../../../common/ui/ui.js';
import {openPerson} from '../../../common/flows/management.js';

const id='VIS_UC006_PROFILE_EDIT';
export const definitions=[{id,title:'UC006 — Admin sửa họ tên, số điện thoại và chuyên môn giáo viên bằng UI; kiểm lại sau reload',requirement:'UC006',priority:'Cao',technique:'Phân lớp tương đương',requirementDecisionIds:['SRS-UC006','DEC-NAME-LENGTH'],precondition:'Admin ACTIVE; giáo viên tổng hợp riêng và giáo viên đối chứng; ghi build, browser và viewport thực. API chỉ chuẩn bị fixture và đọc kiểm tra chéo.',testData:'Họ tên hợp lệ Selenium Teacher Updated; số điện thoại10chữ số; chuyên môn IELTS Speaking and Writing; email và role giữ nguyên.',steps:'Admin đăng nhập và xác minh browser identity; tìm đúng giáo viên trong danh sách và mở hồ sơ; bấm Sửa, nhập ba trường qua bàn phím rồi Lưu; kiểm thông báo, dữ liệu API; reload hồ sơ và mở lại drawer; quay lại danh sách để kiểm tên mới; xác minh giáo viên đối chứng không đổi.',expected:'Đúng ID/email/TEACHER; fullName/phone/specialization lưu chính xác và còn đúng sau reload trong drawer. Email/role không đổi, giáo viên đối chứng không bị sửa. Không PASS từ toast hoặc có phần tử. Một luồng không đại diện toànUC006.',sourceReferences:{srs:'test/requirements/sources/final-srs-2026-11-21/text.txt',uc:'UC006 mục chỉnh sửa thông tin chuyên môn',gap:'UC006 cập nhật hồ sơ/chuyên môn chưa có procedure UI trong catalog hiện hành'},qaseId:31}];

async function enter(ctx,ui,label,value){
 let field;
 await ctx.driver.wait(async()=>{
  for(const e of await ctx.driver.findElements(By.css('.adm-drawer label'))){
   if(label.test((await e.getText()).trim())){const target=await e.getAttribute('for');assert.ok(target);field=await ctx.driver.findElement(By.id(target));return true;}
  }
  return false;
 },10000,'Profile drawer must expose '+label);
 await ui.click(field);await field.sendKeys(Key.chord(Key.CONTROL,'a'),value,Key.TAB);
 assert.equal(await field.getAttribute('value'),value,'Native field entry must retain the requested value');
}

export const cases={[id]:scenario('admin',async(ctx,ui,{user,values})=>{
 const controlId=ctx.pool.users.teacher.id;
 const controlBefore=await ctx.pool.get('admin',`/admin/users/${controlId}`);
 await ctx.step('Admin xác minh identity browser, tìm và mở đúng hồ sơ giáo viên',async()=>{
  const me=await ctx.driver.executeAsyncScript(`const done=arguments[arguments.length-1];fetch(arguments[0]+'/users/me',{headers:{Authorization:'Bearer '+localStorage.getItem('eh_access_token')}}).then(async r=>done({status:r.status,data:await r.json()})).catch(e=>done({error:String(e)}));`,ctx.pool.base);
  assert.equal(me.status,200);assert.equal(me.data.id,ctx.pool.users.admin.id);assert.equal(me.data.role,'ADMIN');await ctx.evidence('profile-editor-browser-identity',me);
  await ui.nav('/admin/teachers');await ui.fill('main input.adm-search-input',user.email);await openPerson(ctx,ui,'teachers',user);
  await ui.has(new RegExp(user.fullName));
  const before=await ctx.pool.get('admin',`/admin/users/${user.id}`);assert.equal(before.email,user.email);assert.equal(before.role,'TEACHER');
  await ctx.evidence('teacher-profile-before-edit',before);
 });
 await ctx.step('Mở drawer Sửa và nhập họ tên, điện thoại, chuyên môn bằng bàn phím',async()=>{
  await ui.button(/^Sửa$|^Edit$/i);await ui.visible('.adm-drawer');
  await enter(ctx,ui,/^Họ và tên$|^Full name$/i,values.fullName);
  await enter(ctx,ui,/^Số điện thoại$|^Phone$/i,values.phone);
  await enter(ctx,ui,/^Chuyên môn$|^Specialization$/i,values.specialization);
  if(ctx.captureState)await ctx.captureState('teacher-profile-edited-before-save');
 });
 let notified=false;
 await ctx.step('Lưu qua UI và đối soát đúng dữ liệu người được sửa',async()=>{
  await ui.button(/^Lưu thay đổi$|^Save Changes$/i,'.adm-drawer');
  try{await ui.feedback(/thành công|success/i);notified=true;}catch(e){if(e.name!=='TimeoutError')throw e;await ctx.evidence('profile-save-feedback',{observed:false,reason:e.message});}
  let actual;
  await ctx.driver.wait(async()=>{actual=await ctx.pool.get('admin',`/admin/users/${user.id}`);return ['fullName','phone','specialization'].every(k=>actual[k]===values[k]);},15000,'All three profile fields must persist for the selected teacher');
  assert.equal(actual.id,user.id);assert.equal(actual.email,user.email);assert.equal(actual.role,'TEACHER');
  await ctx.evidence('teacher-profile-saved',{actual,expected:values,notified});
  if(ctx.captureState)await ctx.captureState('teacher-profile-saved');
 });
 await ctx.step('Reload hồ sơ, mở lại drawer, kiểm giá trị và danh sách mới',async()=>{
  await ctx.driver.navigate().refresh();await ui.ready();await ui.has(new RegExp(values.fullName));
  await ui.button(/^Sửa$|^Edit$/i);await ui.visible('.adm-drawer');
  const fieldValues={};
  for(const label of await ctx.driver.findElements(By.css('.adm-drawer label'))){const target=await label.getAttribute('for');if(target)fieldValues[(await label.getText()).trim()]=await ctx.driver.findElement(By.id(target)).getAttribute('value');}
  for(const [pattern,value] of [[/^Họ và tên$|^Full name$/i,values.fullName],[/^Số điện thoại$|^Phone$/i,values.phone],[/^Chuyên môn$|^Specialization$/i,values.specialization]]){
   assert.ok(Object.entries(fieldValues).some(([label,actual])=>pattern.test(label)&&actual===value),'Reloaded drawer must retain '+pattern);
  }
  await ctx.evidence('teacher-profile-after-reload',{teacherId:user.id,fieldValues});if(ctx.captureState)await ctx.captureState('teacher-profile-after-reload');
  await ui.open('/admin/teachers');await ui.fill('main input.adm-search-input',user.email);await ui.has(new RegExp(values.fullName));
  const controlAfter=await ctx.pool.get('admin',`/admin/users/${controlId}`);
  for(const k of ['id','fullName','email','phone','specialization','role','status'])assert.deepEqual(controlAfter[k],controlBefore[k],'Unrelated teacher field '+k+' must not change');
  assert.ok(notified,'A successful profile update must provide visible feedback');
 });
},async ctx=>({user:await ctx.pool.createUser('TEACHER','ProfileEdit'),values:{fullName:'Selenium Teacher Updated',phone:'091'+String(Date.now()).slice(-7),specialization:'IELTS Speaking and Writing'}}))};
