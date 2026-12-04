export async function button(page,pattern){
 await page.waitForFunction(source=>Array.from(document.querySelectorAll('button')).some(b=>b.getClientRects().length&&new RegExp(source,'i').test(b.innerText.trim())),{},pattern.source);
 const buttons=await page.$$('button');
 for(const b of buttons){if(!await b.isVisible())continue;const text=await b.evaluate(e=>e.innerText.trim());if(pattern.test(text)){await b.click();return;}}
 throw new Error('Missing button '+pattern);
}
export async function prepare(page,target,pool){
 const action=target.prepare;
 if(!action)return;
 if(action==='invalid-login'){
  await page.type('#login-email','invalid-lighthouse@example.invalid');await page.type('#login-password','InvalidPassword999!');await page.click('button[type=submit]');
  await page.waitForFunction(()=>/sai|không đúng|không chính xác|không hợp lệ|invalid|incorrect|not found/i.test(document.body.innerText));return;
 }
 if(action==='verify-empty'){
  await pool.login(target.role);const own=await pool.get(target.role,'/classes?limit=100');if(own.data?.length!==0)throw new Error('Expected genuinely empty class list');return;
 }
 if(action==='empty-search'){
  const input=await page.$('main input[type=search],main input[type=text],main input.adm-search-input,.teacher-search-input,.std-search-input');if(!input)throw new Error('Search field not found');
  await input.click({clickCount:3});await input.type(pool.prefix+'-no-match-zzz');await page.waitForFunction(()=>/không tìm thấy|không có.*kết quả|chưa có.*lớp|chưa có.*bài tập|danh sách trống|no .*found|no results|no classes|no assignments/i.test(document.querySelector('main')?.innerText||''));return;
 }
 if(action==='evaluation-dialog'){await page.click('button[title="Xem chi tiết học viên"],button[title="View Student"]');await page.waitForSelector('.tcd-drawer-eval-input',{visible:true});return;}
 if(action==='account-dialog'){
  await button(page,/^(Thêm tài khoản mới|Add New User)$/i);await page.waitForSelector('.adm-drawer',{visible:true});return;
 }
 if(action==='member-dialog'){
  await button(page,/^(Danh sách học viên|Học viên|Thành viên|Student List|Students|Members)(\s*\(?\d*\)?)?$/i);
  await button(page,/^(Chọn học viên có sẵn|Thêm học viên|Thêm học viên có sẵn|Add Student|Select Existing Students)$/i);
  await page.waitForSelector('input[placeholder^="Tìm kiếm học viên theo tên"],input[placeholder^="Search by name, email, student ID"]',{visible:true});return;
 }
 if(action.startsWith('class-step')){
  await page.type('main form input[type=text]',pool.prefix+'-Unsaved');await button(page,/^(Tiếp theo|Tiếp tục|Next|Continue)/i);
  await page.waitForFunction(()=>document.querySelector('main form')?.innerText.includes('Giáo viên')||document.querySelector('main form')?.innerText.includes('Teacher'));
  if(action==='class-step3')await button(page,/^(Tiếp theo|Tiếp tục|Next|Continue)/i);
  return;
 }
 if(action.startsWith('add-')){
  await button(page,/^(Thêm module|Add module)/i);
  const skill=action.slice(4),pattern={reading:/Đọc|Reading/i,listening:/Nghe|Listening/i,speaking:/Nói|Speaking/i}[skill];
  await button(page,pattern);
  const selector=skill==='speaking'?'main textarea':skill==='listening'?'input[type=file]':'main textarea';
  await page.waitForSelector(selector);return;
 }
 throw new Error('Unknown preparation '+action);
}
