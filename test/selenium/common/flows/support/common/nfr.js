import assert from 'node:assert/strict';

import { By } from 'selenium-webdriver';

import { scenario, UI } from "../../../ui/ui.js";

import { Blocked } from "../../../runner/core.js";

import { gradingFixture, editor, grade } from "../../grading.js";

import { start } from "../student/attempts.js";

async function loginUi(ctx,ui){
  await ctx.driver.get(new URL('/login',ctx.baseUrl).href);
  await ctx.driver.executeScript('localStorage.clear();sessionStorage.clear()');
  await ctx.driver.get(new URL('/login',ctx.baseUrl).href);
  await ui.visible('#login-email');
}

async function browserEnvironment(ctx){
  const caps=await ctx.driver.getCapabilities?.();
  const domEnv=await ctx.driver.executeScript('return {innerWidth,innerHeight,dpr:devicePixelRatio,screenWidth:screen.width,screenHeight:screen.height,userAgent:navigator.userAgent}');
  return {
    browserName:caps?.get?.('browserName')||ctx.variant?.browser||'chrome',
    browserVersion:caps?.get?.('browserVersion')||caps?.get?.('version')||'unknown',
    platformName:caps?.get?.('platformName')||'windows',
    ...domEnv
  };
}

async function forms(ctx,ui,data,visit){
  const target=ctx.variant?.form;
  if(!target||target==='login'){await loginUi(ctx,ui);await visit('login','form.login-form');await ctx.screenshot('login-form');}
  if(!target||target.startsWith('class')){
    await ui.login('admin');await ui.nav('/admin/classes');await ui.button(/^(Tạo lớp học mới|Create New Class)$/i);await ui.visible('main form');
    if(!target||target==='class-step1'){await visit('class-step1','main form');await ctx.screenshot('class-form');}
    if(!target||target!=='class-step1'){
      await ui.fill('main form input[type=text]','Selenium Layout Sample');await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);
      if(!target||target==='class-step2'){await visit('class-step2','main form');await ctx.screenshot('class-step2');}
      if(!target||target==='class'){await ui.button(/^(Tiếp theo|Tiếp tục|Next|Continue)/i);await visit('class','main form');await ctx.screenshot('class-step3');}
    }
  }
  if(!target||target==='assignment'){await ui.login('teacher');await ui.nav('/teacher/classes');await ui.button(/^(Giao bài tập mới|Create Assignment)$/i);await ui.visible('.assignment-edit-title-input');await visit('assignment','main');await ctx.screenshot('assignment-form');}
  if(!target||target==='grading'){await ui.login('teacher');await editor(ctx,ui,data);await visit('grading','main');await ctx.screenshot('grading-form');}
  if(['writing','speaking','reading','listening'].includes(target)){
    await ui.login('student');
    await start(ctx,ui,data.skillItem);
    await visit(target,'main');
    await ctx.screenshot(`${target}-workspace`);
  }
  if(target==='result'){
    await ui.login('student');
    await ui.open(`/student/submissions/${data.submissionId}`);
    await ui.visible('.result-back-btn');
    await visit('result','main');
    await ctx.screenshot('student-result');
  }
  if(target==='accounts-table'){
    await ui.login('admin');
    await ui.nav('/admin/accounts');
    await ui.visible('main table');
    await visit('accounts-table','main');
    await ctx.screenshot('accounts-table');
  }
}

async function labels(ctx,scope){return ctx.driver.executeScript(`
  const root=document.querySelector(arguments[0]);
  return Array.from(root.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),textarea,select')).filter(e=>e.getClientRects().length&&!e.readOnly&&!e.disabled).map(e=>{
    let label=e.labels?.[0]||e.closest('label')||e.closest('.adm-form-group')?.querySelector('label')||e.parentElement.querySelector('label');
    if(!label){let container=e.parentElement;for(let level=0;container&&level<3;level++,container=container.parentElement){
      const inputs=container.querySelectorAll('input:not([type=hidden]),textarea,select');
      const candidates=container.querySelectorAll('label');
      if(inputs.length===1&&candidates.length===1){label=candidates[0];break;}
    }}
    const previous=e.value;
    let nativeRequiredFeedback=false;
    if(e.required&&e.willValidate){
      try{e.value='';nativeRequiredFeedback=e.validity.valueMissing&&!e.checkValidity()&&!!e.validationMessage.trim();}
      finally{e.value=previous;}
    }
    return {type:e.type,placeholder:e.placeholder,required:e.required,label:label?.innerText?.trim()||'',visible:!!label?.getClientRects().length,nativeRequiredFeedback};
  });`,scope);}

const admin=(run,prepare)=>scenario('admin',run,prepare);

export { loginUi, browserEnvironment, forms, labels, admin };
