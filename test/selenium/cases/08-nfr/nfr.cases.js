import assert from 'node:assert/strict';

import { By } from 'selenium-webdriver';

import { scenario, UI } from "../../common/ui/ui.js";

import { Blocked } from "../../common/runner/core.js";

import { score as scoreInput, feedback as feedbackInput, save as saveGradeBtn, gradingFixture, editor, grade } from "../../common/flows/grading.js";

import { creation } from "../../common/flows/support/teacher/assignments.js";

import { attempts, overview, start, answer, submit, verifySubmitted } from "../../common/flows/support/student/attempts.js";

import { cases as loginCases } from "../01-auth-profile/uc001/auth.cases.js";

import { loginUi, browserEnvironment, forms, labels, admin } from "../../common/flows/support/common/nfr.js";

export const cases = {
NFR_001:admin(async(ctx,ui,data)=>{const collected={};await ctx.step(`Nhãn và dấu bắt buộc: ${ctx.variant.form}`,async()=>{
    await forms(ctx,ui,data,async(name,scope)=>{const fields=await labels(ctx,scope);collected[name]=fields;await ctx.evidence('labels-audit',collected);assert.ok(fields.length,`${name}: fields must exist`);const issues=fields.flatMap(field=>{const errors=[];if(!field.visible||!field.label)errors.push({field:field.type,placeholder:field.placeholder,error:'missing visible label'});if(field.required&&!/\*|bắt buộc|required/i.test(field.label)&&!field.nativeRequiredFeedback)errors.push({field:field.type,placeholder:field.placeholder,error:'required indicator missing'});return errors;});assert.deepEqual(issues,[],`${name}: label audit must satisfy all fields`);});
    await ctx.evidence('labels-audit',collected);
  });},ctx=>ctx.variant.form==='grading'?gradingFixture(ctx):undefined),

NFR_002:admin(async(ctx,ui,data)=>{
    const states={};const collect=async(label,route)=>{states[label]=await ctx.driver.executeScript('return window.__srsUiStates||[]');await ctx.evidence(`loading-${label}`,states[label]);assert.ok(states[label].some(s=>route.test(s.route)&&s.buttons.some(b=>b.disabled&&(b.spinner||/Đang|Loading|Saving|Signing|Submitting/i.test(b.text)))),`${label}: must expose real loading/disabled state`);};
    if(ctx.variant.action==='login') await ctx.step('Đăng nhập: disabled, loading và chống gửi lặp bằng request thật',async()=>{await loginUi(ctx,ui);await loginCases.LOGIN_019.run(ctx,ctx.pool.users.admin);await collect('login',/^\/login$/);});
    if(ctx.variant.action==='create') await ctx.step('Tạo bài tập qua UI: kết quả đúng và có phản hồi trạng thái',async()=>{await creation('WRITING').run(ctx);await collect('create',/\/teacher\/assignments\/create/);});
    if(ctx.variant.action==='submit') await ctx.step('Nộp bài qua UI: kết quả đúng và có phản hồi trạng thái',async()=>{await ui.login('student');await start(ctx,ui,data.quiz);await answer(ctx,ui,data.quiz);await submit(ctx,ui,data.quiz);await verifySubmitted(ctx,data.quiz);await collect('submit',/\/student\/assignments\//);});
    if(ctx.variant.action==='grading') await ctx.step('Lưu điểm qua UI: dữ liệu đúng, trạng thái đã chấm',async()=>{await ui.login('teacher');await editor(ctx,ui,data);await grade(ctx,ui,data,7,'SRS feedback status check');await collect('grading',/\/teacher\/assignments\/\d+\/submissions/);});
    if(ctx.variant.action==='login-fail') await ctx.step('Đăng nhập thất bại: hiện thông báo lỗi và không báo thành công',async()=>{
      await loginUi(ctx,ui);
      await ui.fill('#login-email',ctx.pool.users.admin.email);
      await ui.fill('#login-password','WrongPassword999!');
      await(await ui.visible('form.login-form button[type=submit]')).click();
      await ui.error(/sai|không đúng|không chính xác|không hợp lệ|invalid|incorrect/i);
      await ui.path('/login');
      assert.doesNotMatch(await ui.text('body'),/Đăng nhập thành công|Login successful/i);
      await ctx.screenshot('usa02-login-fail');
    });
    if(ctx.variant.action==='create-fail') await ctx.step('Tạo bài tập thiếu dữ liệu bắt buộc: báo lỗi và không chuyển trạng thái thành công',async()=>{
      await ui.login('teacher');
      await ui.nav('/teacher/classes');
      await ui.button(/^(Giao bài tập mới|Create Assignment)$/i);
      await ui.path('/teacher/assignments/create');
      await ui.fill('.assignment-edit-title-input','');
      await ui.button(/^(Giao bài tập|Create & Publish)$/i);
      await ui.path('/teacher/assignments/create');
      const feedbackObserved=await ctx.driver.executeScript(`
        const title=document.querySelector('.assignment-edit-title-input');
        const nativeMsg=title&&!title.checkValidity()?title.validationMessage:'';
        const uiText=document.body.innerText;
        return {nativeMsg,hasErrorText:/vui lòng|bắt buộc|tiêu đề|thiếu|không hợp lệ|required|title/i.test(uiText),hasFakeSuccess:/Tạo bài tập thành công|Đã giao bài tập|Created successfully/i.test(uiText)};
      `);
      await ctx.evidence('usa02-create-fail',feedbackObserved);
      assert.ok(feedbackObserved.nativeMsg||feedbackObserved.hasErrorText,'Missing title must trigger visible or native validation message');
      assert.equal(feedbackObserved.hasFakeSuccess,false,'Failed create must not display success feedback');
      await ctx.screenshot('usa02-create-fail');
    });
    if(ctx.variant.action==='submit-fail') await ctx.step('Nộp bài không hợp lệ (dưới ngưỡng từ tối thiểu): báo lỗi và không ghi nhận đã nộp',async()=>{
      await ui.login('student');
      await start(ctx,ui,data.writingQuiz);
      await answer(ctx,ui,data.writingQuiz,'Too short writing response.');
      await ui.button(/^Nộp bài(?:\s*\((?:Submit|Submit Writing)\))?$/i);
      await ctx.driver.wait(async()=>{
        const bodyText=await ctx.driver.executeScript('return document.body.innerText');
        return /tối thiểu|ít nhất|20\s*từ|quá ngắn|không hợp lệ|minimum|at least|words/i.test(bodyText);
      },10000,'Short writing submission must show clear rejection reason');
      const list=await attempts(ctx,data.writingQuiz);
      assert.equal(list.some(s=>!!s.submittedAt),false,'Rejected submission must not mark submittedAt');
      await ctx.screenshot('usa02-submit-fail');
    });
    if(ctx.variant.action==='grading-fail') await ctx.step('Lưu điểm vượt thang điểm tối đa: báo lỗi và không hoàn tất chấm',async()=>{
      await ui.login('teacher');
      await editor(ctx,ui,data);
      await ui.fill(scoreInput,15);
      await ui.fill(feedbackInput,'Invalid score above maximum');
      await ui.button(saveGradeBtn);
      const outcome=await ctx.driver.wait(async()=>{
        const check=await ctx.driver.executeScript(`
          const inp=document.querySelector('main input[type=number]');
          const nativeInvalid=inp&&!inp.checkValidity()?inp.validationMessage:'';
          const text=document.body.innerText;
          const visibleErr=/0.*10|tối đa|vượt quá|không hợp lệ|invalid|maximum|between/i.test(text);
          return (nativeInvalid||visibleErr)?{nativeInvalid,visibleErr,fakeSuccess:/Lưu điểm thành công|Đã gửi điểm|Saved successfully/i.test(text)}:false;
        `);
        return check;
      },10000,'Out-of-range score must show validation/error message');
      await ctx.evidence('usa02-grading-fail',outcome);
      assert.equal(outcome.fakeSuccess,false,'Failed grade save must not show success message');
      const readback=await ctx.pool.get('teacher',`/gradings/${data.grading.id}`);
      assert.notEqual(Number(readback.finalScore),15,'Out-of-range score 15 must not persist');
      await ctx.screenshot('usa02-grading-fail');
    });
  },async ctx=>{
    if(ctx.variant.action==='grading'||ctx.variant.action==='grading-fail')return gradingFixture(ctx);
    if(ctx.variant.action==='submit')return {quiz:await ctx.pool.assignment('READING')};
    if(ctx.variant.action==='submit-fail')return {writingQuiz:await ctx.pool.assignment('WRITING')};
    return {};
  }),

NFR_003:admin(async(ctx,ui,data)=>{
    if(ctx.variant.kind==='menu') for(const role of [ctx.variant.role])await ctx.step(`Điều hướng menu ${role}; từng nhãn phải mở đúng URL`,async()=>{
      await ui.login(role);const routes=await ctx.driver.executeScript('return Array.from(document.querySelectorAll("aside a[href]"),e=>({href:e.getAttribute("href"),text:e.innerText.trim()})).filter(e=>e.href.startsWith("/'+role+'/"))');assert.ok(routes.some(r=>r.href===ctx.variant.route),'Selected menu link must exist');
      for(const route of routes.filter(r=>r.href===ctx.variant.route)){assert.ok(route.text,'Menu needs visible name');await(await ui.visible('aside a[href="'+route.href+'"]')).click();await ui.path(route.href);await ui.ready();assert.doesNotMatch(await ui.text(),/404_NOT_FOUND|This page doesn.t exist/);await ctx.screenshot(`${role}-menu`);}
    });
    if(ctx.variant.kind==='inventory') await ctx.step('Đối chiếu menu thực tế với danh sách ca con',async()=>{await ui.login(ctx.variant.role);const actual=await ctx.driver.executeScript('return Array.from(document.querySelectorAll("aside a[href]"),e=>e.getAttribute("href")).filter(h=>h.startsWith(arguments[0]))','/'+ctx.variant.role+'/');await ctx.evidence('menu-coverage',{actual,planned:ctx.variant.routes});const missing=actual.filter(route=>!ctx.variant.routes.includes(route));if(missing.length)throw new Blocked('Menu chưa có case riêng: '+missing.join(', '));assert.ok(actual.length);});
    if(ctx.variant.kind==='back') await ctx.step(`Trang chi tiết/làm bài (${ctx.variant.screen}): điều hướng quay lại không cần nhập URL`,async()=>{
      if(ctx.variant.screen==='class'){await ui.login('teacher');await ui.nav('/teacher/classes');await ui.fill('.teacher-search-input',ctx.pool.class.name);await(await ui.visible('.teacher-class-card button.btn-primary')).click();await ui.ready();await ui.button(/^(Lớp học của tôi|My Classes)$/i);await ui.path('/teacher/classes');}
      if(ctx.variant.screen==='grading'){await ui.login('teacher');await editor(ctx,ui,data);await(await ui.visible('.tsd-back-link')).click();await ui.path(`/teacher/assignments/${data.item.id}`);}
      if(ctx.variant.screen==='result'){await ui.login('student');await ui.open(`/student/submissions/${data.submissionId}`);await(await ui.visible('.result-back-btn')).click();await ui.path('/student/assignments');}
      if(ctx.variant.screen==='student-overview'){
        await ui.login('student');
        await overview(ctx,ui,data.skillItem);
        await(await ui.visible('.overview-back-btn')).click();
        await ui.path('/student/assignments');
        await ctx.screenshot('back-student-overview');
      }
      if(['writing','speaking','reading','listening'].includes(ctx.variant.screen)){
        await ui.login('student');
        await start(ctx,ui,data.skillItem);
        const backBtn=await ctx.driver.wait(async()=>{
          for(const el of await ctx.driver.findElements(By.css('button,a,span[class*=crumb]'))){
            if(!await el.isDisplayed())continue;
            const txt=((await el.getText()).trim()+' '+(await el.getAttribute('title')||'')+' '+(await el.getAttribute('aria-label')||'')).trim();
            if(/^(Tổng quan bài thi|Exam Overview|Quay lại|Trở lại|Back)$/i.test(txt))return el;
          }
          return false;
        },10000,`${ctx.variant.screen} workspace must expose Back/Overview control`);
        await backBtn.click();
        await ctx.driver.wait(async()=>{
          const p=new URL(await ctx.driver.getCurrentUrl()).pathname;
          return p===`/student/assignments/${data.skillItem.id}/overview`||p==='/student/assignments';
        },10000);
        if((new URL(await ctx.driver.getCurrentUrl()).pathname).endsWith('/overview')){
          await(await ui.visible('.overview-back-btn')).click();
          await ui.path('/student/assignments');
        }
        await ctx.screenshot(`back-${ctx.variant.screen}`);
      }
    });
  },async ctx=>{
    if(ctx.variant.screen==='grading'||ctx.variant.screen==='result')return gradingFixture(ctx,'READING');
    if(ctx.variant.screen==='student-overview')return {skillItem:await ctx.pool.assignment('READING')};
    if(['writing','speaking','reading','listening'].includes(ctx.variant.screen))return {skillItem:await ctx.pool.assignment(ctx.variant.screen.toUpperCase())};
    return undefined;
  }),

NFR_004:admin(async(ctx,ui,data)=>{const actions={};await ctx.step('Ghi nhãn Lưu/Hủy/Sửa/Xóa trên bốn màn; đối chiếu cùng hành động',async()=>{
    for(const form of (ctx.variant.intent==='draft'?['assignment','grading']:['assignment'])) await forms({...ctx,variant:{...ctx.variant,form}},ui,data,async(name,scope)=>{actions[name]=await ctx.driver.executeScript('return Array.from(document.querySelector(arguments[0]).querySelectorAll("button"),e=>e.innerText.trim()).filter(t=>/Lưu|Hủy|Xóa|Sửa|Save|Cancel|Delete|Edit/i.test(t))',scope);});
    if(ctx.variant.intent==='cancel'){await ui.login('admin');await ui.nav('/admin/accounts');await ui.button(/^(Thêm tài khoản mới|Add New User)$/i);actions.account=await ctx.driver.executeScript('return Array.from(document.querySelectorAll(".adm-drawer button"),e=>e.innerText.trim()).filter(Boolean)');}
    await ctx.evidence('action-label-checklist',actions);
    const groups={
      draft:['assignment','grading'].filter(screen=>actions[screen]).map(screen=>({screen,labels:actions[screen].filter(t=>/^Lưu bản nháp(?: nhận xét)?$|^Save (?:Feedback )?Draft$/i.test(t))})),
      cancel:['assignment','account'].filter(screen=>actions[screen]).map(screen=>({screen,labels:actions[screen].filter(t=>/^Hủy(?: bỏ)?$|^Cancel$/i.test(t))}))
    };
    await ctx.evidence('same-intent-action-groups',groups);
    for(const [intent,group] of Object.entries(groups).filter(([intent])=>intent===ctx.variant.intent)){
      assert.equal(group.length,2,'Compare both required screens');assert.ok(group.every(g=>g.labels.length===1),`Each compared screen must expose the shared ${intent} action`);
      const verbs=group.map(g=>g.labels[0].replace(/ nhận xét$/i,'').replace(/^Save Feedback Draft$/i,'Save Draft').replace(/^Hủy bỏ$/i,'Hủy'));
      assert.equal(new Set(verbs).size,1,`Inconsistent wording for the same ${intent} action`);
    }
  });},ctx=>ctx.variant.intent==='draft'?gradingFixture(ctx):undefined),

NFR_005:admin(async(ctx,ui)=>{const icons={};await ctx.step('Thu biểu tượng cùng hành động từ tài khoản, lớp, bài; so sánh SVG',async()=>{
    for(const [role,route] of [['admin','accounts'],['admin','classes'],['teacher','assignments']]){await ui.login(role);await ui.nav(`/${role}/${route}`);icons[route]=await ctx.driver.executeScript(`return Array.from(document.querySelectorAll('main button'),e=>({action:e.title||e.getAttribute('aria-label')||e.innerText.trim(),svg:e.querySelector('svg')?.innerHTML})).filter(e=>e.svg)`);await ctx.screenshot(`${route}-icons`);}
    await ctx.evidence('icons-checklist',icons);
    const action={edit:/Sửa|Edit/i,delete:/Xóa|Delete/i,lock:/Khóa|Lock/i}[ctx.variant.action];
    const matches=Object.entries(icons).flatMap(([screen,list])=>list.filter(i=>action.test(i.action)).map(i=>({...i,screen})));
    await ctx.evidence('same-action-icon-comparison',{action:ctx.variant.action,matches,notApplicableScreens:Object.keys(icons).filter(screen=>!matches.some(i=>i.screen===screen))});
    if(matches.length<2)throw new Blocked('Chưa có ít nhất hai lần xuất hiện của cùng hành động để so sánh icon; không yêu cầu mọi màn đều có hành động này.');
    assert.equal(new Set(matches.map(i=>i.svg)).size,1,`Inconsistent icon ${action}`);
  });}),

NFR_006:admin(async(ctx,ui,lockedStudent)=>{await ctx.step('Đối chiếu nhãn badge trạng thái hiển thị giữa danh sách và trang chi tiết hồ sơ',async()=>{
    await ui.nav('/admin/accounts');await ui.fill('main input.adm-search-input',lockedStudent.email);const row=await ui.row(lockedStudent.email);const listBadge=(await row.findElement(By.css('.badge-blocked')).getText()).trim();assert.match(listBadge,/Bị khóa|Blocked|Locked/i);
    await ui.open(`/admin/students/${lockedStudent.id}`);await ui.ready();const detailBadge=(await(await ui.visible('main .badge-blocked')).getText()).trim();
    await ctx.evidence('status-checklist',{listBadge,detailBadge,studentId:lockedStudent.id});
    assert.equal(listBadge,detailBadge,'Same account status must display consistent badge text in list and detail view');
  });},async ctx=>{
    const u=await ctx.pool.createUser('STUDENT','StatusBadge');
    await ctx.pool.request('admin','PATCH',`/admin/users/${u.id}/status`,{status:'LOCKED'});
    return u;
  }),

NFR_007:admin(async(ctx,ui,{items})=>{await ctx.step(`Badge ${ctx.variant.route} ${ctx.variant.status} có chữ khi chuyển thang xám`,async()=>{
    const snapshots={};for(const [role,route] of [[ctx.variant.role,ctx.variant.route]]){await ui.login(role);await ui.nav(`/${role}/${route}`);if(route==='accounts'){const user=ctx.variant.status==='LOCKED'?ctx.pool.users.locked:ctx.pool.users.admin;await ui.fill('main input.adm-search-input',user.email);await ui.row(user.email);}else{await ui.select('.teacher-hero-actions select',ctx.pool.class.id);await ui.fill('input.teacher-search-input',items[0].title);await ui.has(new RegExp(items[0].title));}await ctx.driver.executeScript('document.documentElement.style.filter="grayscale(1)"');const badges=await ctx.driver.executeScript('return Array.from(document.querySelectorAll("main .badge,main .tcd-status-badge,main .teacher-assignment-card-status"),e=>e.innerText.trim()).filter((_,i,a)=>true)');assert.ok(badges.length,`${route}: badges required`);for(const text of badges)assert.ok(text&&/[A-Za-zÀ-ỹ]/u.test(text),'Status cannot be color only');snapshots[route]=badges;await ctx.screenshot(`${route}-grayscale`);}await ctx.evidence('text-status-badges',snapshots);
  });},async ctx=>{if(ctx.variant.route==='accounts')return{items:[]};const status=ctx.variant.status;const item=await ctx.pool.assignment('WRITING',{status:status==='CLOSED'?'PUBLISHED':status});if(status==='CLOSED')await ctx.pool.request('teacher','PATCH',`/assignments/${item.id}/status`,{status:'CLOSED'});return{items:[item]};}),

NFR_008:admin(async(ctx,ui,data)=>{const collected={};await ctx.step(`Bố cục ${ctx.variant.browser} ${ctx.variant.width}x${ctx.variant.height}: ${ctx.variant.form}, zoom 100%`,async()=>{
    for(const browser of [ctx.variant.browser]){
      const driver=ctx.driver;
      const local=ctx;
      const browserUi=new UI(local);
      for(const [width,height] of [[ctx.variant.width,ctx.variant.height]]){
        await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
        const env=await browserEnvironment(ctx);
        await ctx.evidence('browser-environment',env);
        assert.equal(env.innerWidth,width,'Actual CSS viewport width');assert.equal(env.innerHeight,height,'Actual CSS viewport height');
        await forms(local,browserUi,data,async(name,scope)=>{
          const selector=name==='result'
            ?'.result-back-btn,main button'
            :name==='accounts-table'
              ?'main input.adm-search-input,main .adm-header button,main tbody tr:first-child button'
              :name==='speaking'
                ?'.speaking-btn-record,.speaking-back-btn,main button'
                :'input,select,textarea,button[type=submit],.writing-textarea,.exam-short-answer-input';
          const auditResult=await driver.executeScript(`
            document.body.style.zoom='100%';
            const root=document.querySelector(arguments[0]);
            const controls=Array.from(root.querySelectorAll(arguments[1])).filter(e=>e.getClientRects().length&&!e.disabled);
            const issues=controls.map(e=>{
              e.scrollIntoView({block:'center',inline:'nearest'});
              const r=e.getBoundingClientRect();
              const cx=Math.min(Math.max(r.left+r.width/2,1),innerWidth-1);
              const cy=Math.min(Math.max(r.top+r.height/2,1),innerHeight-1);
              const hit=document.elementFromPoint(cx,cy);
              return {
                tag:e.tagName,
                text:(e.innerText||e.placeholder||e.title||e.getAttribute('aria-label')||e.type||'').trim().slice(0,60),
                clipped:r.left<-1||r.right>innerWidth+1,
                covered:!!hit&&!(e===hit||e.contains(hit)||hit.contains(e))
              };
            }).filter(e=>e.clipped||e.covered);
            const tableWrap=root.querySelector('table')?.parentElement;
            const scrollability={
              verticalScrollAllowed:getComputedStyle(document.scrollingElement||document.body).overflowY!=='hidden',
              tableFitsOrScrollsHorizontally:!tableWrap||tableWrap.scrollWidth<=tableWrap.clientWidth+2||['auto','scroll'].includes(getComputedStyle(tableWrap).overflowX)
            };
            return {controlCount:controls.length,issues,scrollability};
          `,scope,selector);
          collected[`${browser}-${width}x${height}-${name}`]=auditResult;
          await ctx.evidence('desktop-layout',collected);
          assert.ok(auditResult.controlCount>0,`${browser}: ${name} must expose interactive controls`);
          assert.equal(auditResult.scrollability.tableFitsOrScrollsHorizontally,true,`${browser}: ${name} wide table must fit or allow horizontal scroll`);
          assert.deepEqual(auditResult.issues,[],`${browser}: ${name} has clipped/covered controls at ${width}x${height}`);
        });
      }
    }
  });},async ctx=>{
    if(ctx.variant.form==='grading'||ctx.variant.form==='result')return gradingFixture(ctx,'READING');
    if(['writing','speaking','reading','listening'].includes(ctx.variant.form))return {skillItem:await ctx.pool.assignment(ctx.variant.form.toUpperCase())};
    return undefined;
  }),

NFR_009:admin(async(ctx,ui,data)=>{await ctx.step(`Danh sách (${ctx.variant.role}/${ctx.variant.route}): tìm rỗng, xóa bộ lọc và xác nhận khôi phục`,async()=>{
    const empty=/Không tìm thấy|không có.*kết quả|Chưa có bài tập|Chưa tham gia lớp|No .*found|No results|No assignments|No classes/i;
    for(const [role,route] of [[ctx.variant.role,ctx.variant.route]]){
      await ui.login(role);
      await ui.nav(`/${role}/${route}`);
      await ui.ready();
      const selector=role==='teacher'
        ?'.teacher-search-input'
        :role==='admin'
          ?'.adm-search-input'
          :'main input[type=search],main input[type=text],main input';
      const itemSelector=route==='accounts'
        ?'main tbody tr'
        :role==='admin'&&route==='classes'
          ?'main tbody tr,.adm-class-card'
          :role==='teacher'
            ?'.teacher-assignment-card'
            :route==='classes'
              ?'main h3,main [class*=card]'
              :'.std-asg-card';
      const baselineCount=await ctx.driver.wait(async()=>{
        const n=(await ctx.driver.findElements(By.css(itemSelector))).length;
        return n>0?n:false;
      },10000,`${role}/${route}: baseline list must be non-empty before search`);
      await ui.fill(selector,'zzzzz_no_match_qa');
      assert.equal(await(await ui.visible(selector)).getAttribute('value'),'zzzzz_no_match_qa');
      await ui.has(empty);
      await ctx.screenshot(`${role}-${route}-empty`);
      await ui.clearSearch(selector);
      const restoredCount=await ctx.driver.wait(async()=>{
        if(empty.test(await ui.text()))return false;
        const n=(await ctx.driver.findElements(By.css(itemSelector))).length;
        return n>=1?n:false;
      },10000,'Clearing the search must restore the nonempty fixture list');
      await ctx.evidence('empty-and-restored-counts',{role,route,baselineCount,restoredCount});
      assert.ok(restoredCount>=1,'Restored list must contain items');
      await ctx.screenshot(`${role}-${route}-restored`);
    }
  });},async ctx=>{
    if(ctx.variant.role==='student'&&ctx.variant.route==='assignments'){
      return {item:await ctx.pool.assignment('READING')};
    }
    return undefined;
  })
};

// Approved requirement register references; Lighthouse remains supporting evidence.
for(const [id,requirement] of Object.entries({NFR_001:'01',NFR_002:'02',NFR_003:'03',NFR_004:'04',NFR_005:'04',NFR_006:'04',NFR_007:'04',NFR_008:'05',NFR_009:'06'})){
  cases[id].requirementDecisionIds=[`SRS-USA-${requirement}`];
}
