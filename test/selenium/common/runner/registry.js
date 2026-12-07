import assert from 'node:assert/strict';
import {cases as group0} from "../../cases/01-auth-profile/uc001/auth.cases.js";
import {cases as group1} from "../../cases/01-auth-profile/uc002/auth.cases.js";
import {cases as group2} from "../../cases/01-auth-profile/uc003/profile.cases.js";
import {cases as group3} from "../../cases/02-users-permissions/uc004/admin-accounts.cases.js";
import {cases as group4} from "../../cases/02-users-permissions/uc005/admin-accounts.cases.js";
import {cases as group5} from "../../cases/02-users-permissions/uc005/student-attempts.cases.js";
import {cases as group6} from "../../cases/02-users-permissions/uc006/admin-teachers.cases.js";
import {cases as group7} from "../../cases/02-users-permissions/uc007/admin-students.cases.js";
import {cases as group8} from "../../cases/03-classes-members/uc008/admin-classes.cases.js";
import {cases as group9} from "../../cases/03-classes-members/uc009/admin-members.cases.js";
import {cases as group10} from "../../cases/03-classes-members/uc009/teacher-members.cases.js";
import {cases as group11} from "../../cases/03-classes-members/uc010/student-classes.cases.js";
import {cases as group12} from "../../cases/03-classes-members/uc010/teacher-classes.cases.js";
import {cases as group13} from "../../cases/04-assignments/uc011/teacher-assignments.cases.js";
import {cases as group14} from "../../cases/04-assignments/uc012/teacher-assignments.cases.js";
import {cases as group15} from "../../cases/04-assignments/uc013/teacher-assignments.cases.js";
import {cases as group16} from "../../cases/04-assignments/uc014/teacher-assignments.cases.js";
import {cases as group17} from "../../cases/05-attempts-submissions/uc015/student-attempts.cases.js";
import {cases as group18} from "../../cases/05-attempts-submissions/uc016/student-attempts.cases.js";
import {cases as group19} from "../../cases/05-attempts-submissions/uc017/student-attempts.cases.js";
import {cases as group20} from "../../cases/05-attempts-submissions/uc018/student-attempts.cases.js";
import {cases as group21} from "../../cases/05-attempts-submissions/uc019/student-attempts.cases.js";
import {cases as group22} from "../../cases/05-attempts-submissions/uc020/student-attempts.cases.js";
import {cases as group23} from "../../cases/05-attempts-submissions/uc021/student-attempts.cases.js";
import {cases as group24} from "../../cases/05-attempts-submissions/uc022/student-attempts.cases.js";
import {cases as group25} from "../../cases/05-attempts-submissions/uc023/student-attempts.cases.js";
import {cases as group26} from "../../cases/06-grading-scores/uc024/student-grading.cases.js";
import {cases as group27} from "../../cases/06-grading-scores/uc024/teacher-grading.cases.js";
import {cases as group28} from "../../cases/06-grading-scores/uc025/teacher-grading.cases.js";
import {cases as group29} from "../../cases/06-grading-scores/uc026/teacher-grading.cases.js";
import {cases as group30} from "../../cases/06-grading-scores/uc027/student-grading.cases.js";
import {cases as group31} from "../../cases/06-grading-scores/uc028/student-grading.cases.js";
import {cases as group32} from "../../cases/06-grading-scores/uc029/student-results.cases.js";
import {cases as group33} from "../../cases/06-grading-scores/uc029/teacher-progress.cases.js";
import {cases as group34} from "../../cases/06-grading-scores/uc030/teacher-progress.cases.js";
import {cases as group35} from "../../cases/07-results-reports/uc031/student-results.cases.js";
import {cases as group36} from "../../cases/07-results-reports/uc032/student-results.cases.js";
import {cases as group37} from "../../cases/07-results-reports/uc033/teacher-progress.cases.js";
import {cases as group38} from "../../cases/07-results-reports/uc034/teacher-progress.cases.js";
import {cases as group39} from "../../cases/07-results-reports/uc035/admin-reports.cases.js";
import {cases as group40} from "../../cases/08-nfr/nfr.cases.js";
export const scenarios={};
export const caseFiles={};
for(const [id,scenario] of Object.entries(group0)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/01-auth-profile/uc001/auth.cases.js";}
for(const [id,scenario] of Object.entries(group1)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/01-auth-profile/uc002/auth.cases.js";}
for(const [id,scenario] of Object.entries(group2)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/01-auth-profile/uc003/profile.cases.js";}
for(const [id,scenario] of Object.entries(group3)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/02-users-permissions/uc004/admin-accounts.cases.js";}
for(const [id,scenario] of Object.entries(group4)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/02-users-permissions/uc005/admin-accounts.cases.js";}
for(const [id,scenario] of Object.entries(group5)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/02-users-permissions/uc005/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group6)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/02-users-permissions/uc006/admin-teachers.cases.js";}
for(const [id,scenario] of Object.entries(group7)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/02-users-permissions/uc007/admin-students.cases.js";}
for(const [id,scenario] of Object.entries(group8)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/03-classes-members/uc008/admin-classes.cases.js";}
for(const [id,scenario] of Object.entries(group9)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/03-classes-members/uc009/admin-members.cases.js";}
for(const [id,scenario] of Object.entries(group10)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/03-classes-members/uc009/teacher-members.cases.js";}
for(const [id,scenario] of Object.entries(group11)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/03-classes-members/uc010/student-classes.cases.js";}
for(const [id,scenario] of Object.entries(group12)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/03-classes-members/uc010/teacher-classes.cases.js";}
for(const [id,scenario] of Object.entries(group13)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/04-assignments/uc011/teacher-assignments.cases.js";}
for(const [id,scenario] of Object.entries(group14)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/04-assignments/uc012/teacher-assignments.cases.js";}
for(const [id,scenario] of Object.entries(group15)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/04-assignments/uc013/teacher-assignments.cases.js";}
for(const [id,scenario] of Object.entries(group16)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/04-assignments/uc014/teacher-assignments.cases.js";}
for(const [id,scenario] of Object.entries(group17)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc015/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group18)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc016/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group19)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc017/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group20)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc018/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group21)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc019/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group22)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc020/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group23)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc021/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group24)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc022/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group25)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc023/student-attempts.cases.js";}
for(const [id,scenario] of Object.entries(group26)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc024/student-grading.cases.js";}
for(const [id,scenario] of Object.entries(group27)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc024/teacher-grading.cases.js";}
for(const [id,scenario] of Object.entries(group28)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc025/teacher-grading.cases.js";}
for(const [id,scenario] of Object.entries(group29)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc026/teacher-grading.cases.js";}
for(const [id,scenario] of Object.entries(group30)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc027/student-grading.cases.js";}
for(const [id,scenario] of Object.entries(group31)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc028/student-grading.cases.js";}
for(const [id,scenario] of Object.entries(group32)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc029/student-results.cases.js";}
for(const [id,scenario] of Object.entries(group33)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc029/teacher-progress.cases.js";}
for(const [id,scenario] of Object.entries(group34)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/06-grading-scores/uc030/teacher-progress.cases.js";}
for(const [id,scenario] of Object.entries(group35)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/07-results-reports/uc031/student-results.cases.js";}
for(const [id,scenario] of Object.entries(group36)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/07-results-reports/uc032/student-results.cases.js";}
for(const [id,scenario] of Object.entries(group37)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/07-results-reports/uc033/teacher-progress.cases.js";}
for(const [id,scenario] of Object.entries(group38)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/07-results-reports/uc034/teacher-progress.cases.js";}
for(const [id,scenario] of Object.entries(group39)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/07-results-reports/uc035/admin-reports.cases.js";}
for(const [id,scenario] of Object.entries(group40)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/08-nfr/nfr.cases.js";}

import {readFile} from 'node:fs/promises';
import {installVariants} from './variants.js';
const splitPlan=JSON.parse(await readFile(new URL('../../catalog/split-plan.json',import.meta.url),'utf8'));
export const parentScenarios=installVariants(scenarios,caseFiles,splitPlan);

import {cases as writingFileCases} from "../../cases/05-attempts-submissions/uc016/writing-files.cases.js";
for(const [id,scenario] of Object.entries(writingFileCases)){assert.ok(!scenarios[id]);scenarios[id]=scenario;caseFiles[id]="cases/05-attempts-submissions/uc016/writing-files.cases.js";}
import {cases as pm0} from "../../cases/02-users-permissions/uc007/pm-decisions.cases.js";
for(const [id,scenario] of Object.entries(pm0)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/02-users-permissions/uc007/pm-decisions.cases.js";}
import {cases as pm1} from "../../cases/03-classes-members/uc008/pm-decisions.cases.js";
for(const [id,scenario] of Object.entries(pm1)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/03-classes-members/uc008/pm-decisions.cases.js";}
import {cases as pm2} from "../../cases/04-assignments/uc013/pm-decisions.cases.js";
for(const [id,scenario] of Object.entries(pm2)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/04-assignments/uc013/pm-decisions.cases.js";}
import {cases as pm3} from "../../cases/04-assignments/uc011/pm-decisions.cases.js";
for(const [id,scenario] of Object.entries(pm3)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=scenario;caseFiles[id]="cases/04-assignments/uc011/pm-decisions.cases.js";}
const catalogForScope=JSON.parse(await readFile(new URL("../../catalog/cases.json",import.meta.url),"utf8"));
import {cases as review20} from '../../cases/05-attempts-submissions/uc020/review-additions.cases.js';
import {cases as status23} from '../../cases/05-attempts-submissions/uc023/status-additions.cases.js';
import {cases as progress34} from '../../cases/07-results-reports/uc034/progress-additions.cases.js';
for (const [group, file] of [
  [review20, 'cases/05-attempts-submissions/uc020/review-additions.cases.js'],
  [status23, 'cases/05-attempts-submissions/uc023/status-additions.cases.js'],
  [progress34, 'cases/07-results-reports/uc034/progress-additions.cases.js']
]) for (const [id, value] of Object.entries(group)) {
  assert.ok(!scenarios[id], `Duplicate case ${id}`); scenarios[id] = value; caseFiles[id] = file;
}
// LOW_UC_AUTOMATION_2026-11-24
import {cases as low0} from "../../cases/04-assignments/uc014/low-coverage.cases.js";
for(const [id,value] of Object.entries(low0)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/04-assignments/uc014/low-coverage.cases.js";}
import {cases as low1} from "../../cases/05-attempts-submissions/uc015/low-coverage.cases.js";
for(const [id,value] of Object.entries(low1)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/05-attempts-submissions/uc015/low-coverage.cases.js";}
import {cases as low2} from "../../cases/05-attempts-submissions/uc017/low-coverage.cases.js";
for(const [id,value] of Object.entries(low2)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/05-attempts-submissions/uc017/low-coverage.cases.js";}
import {cases as low3} from "../../cases/05-attempts-submissions/uc018/low-coverage.cases.js";
for(const [id,value] of Object.entries(low3)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/05-attempts-submissions/uc018/low-coverage.cases.js";}
import {cases as low4} from "../../cases/05-attempts-submissions/uc019/low-coverage.cases.js";
for(const [id,value] of Object.entries(low4)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/05-attempts-submissions/uc019/low-coverage.cases.js";}
import {cases as low5} from "../../cases/06-grading-scores/uc026/low-coverage.cases.js";
for(const [id,value] of Object.entries(low5)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/06-grading-scores/uc026/low-coverage.cases.js";}
import {cases as low6} from "../../cases/06-grading-scores/uc027/low-coverage.cases.js";
for(const [id,value] of Object.entries(low6)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/06-grading-scores/uc027/low-coverage.cases.js";}
import {cases as low7} from "../../cases/06-grading-scores/uc029/low-coverage.cases.js";
for(const [id,value] of Object.entries(low7)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/06-grading-scores/uc029/low-coverage.cases.js";}
import {cases as low8} from "../../cases/06-grading-scores/uc030/low-coverage.cases.js";
for(const [id,value] of Object.entries(low8)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/06-grading-scores/uc030/low-coverage.cases.js";}
import {cases as low9} from "../../cases/07-results-reports/uc031/low-coverage.cases.js";
for(const [id,value] of Object.entries(low9)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/07-results-reports/uc031/low-coverage.cases.js";}
import {cases as low10} from "../../cases/07-results-reports/uc032/low-coverage.cases.js";
for(const [id,value] of Object.entries(low10)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/07-results-reports/uc032/low-coverage.cases.js";}
import {cases as low11} from "../../cases/07-results-reports/uc033/low-coverage.cases.js";
for(const [id,value] of Object.entries(low11)){assert.ok(!scenarios[id],`Duplicate case ${id}`);scenarios[id]=value;caseFiles[id]="cases/07-results-reports/uc033/low-coverage.cases.js";}
// COMPREHENSIVE_UC_BALANCE_2026-11-25
import {cases as comp10} from "../../cases/03-classes-members/uc010/comprehensive.cases.js";
import {cases as comp13} from "../../cases/04-assignments/uc013/comprehensive.cases.js";
import {cases as comp14} from "../../cases/04-assignments/uc014/comprehensive.cases.js";
import {cases as comp15} from "../../cases/05-attempts-submissions/uc015/comprehensive.cases.js";
import {cases as comp17} from "../../cases/05-attempts-submissions/uc017/comprehensive.cases.js";
import {cases as comp18} from "../../cases/05-attempts-submissions/uc018/comprehensive.cases.js";
import {cases as comp19} from "../../cases/05-attempts-submissions/uc019/comprehensive.cases.js";
import {cases as comp20} from "../../cases/05-attempts-submissions/uc020/comprehensive.cases.js";
import {cases as comp21} from "../../cases/05-attempts-submissions/uc021/comprehensive.cases.js";
import {cases as comp22} from "../../cases/05-attempts-submissions/uc022/comprehensive.cases.js";
import {cases as comp23} from "../../cases/05-attempts-submissions/uc023/comprehensive.cases.js";
import {cases as comp25} from "../../cases/06-grading-scores/uc025/comprehensive.cases.js";
import {cases as comp26} from "../../cases/06-grading-scores/uc026/comprehensive.cases.js";
import {cases as comp27} from "../../cases/06-grading-scores/uc027/comprehensive.cases.js";
import {cases as comp28} from "../../cases/06-grading-scores/uc028/comprehensive.cases.js";
import {cases as comp29} from "../../cases/06-grading-scores/uc029/comprehensive.cases.js";
import {cases as comp30} from "../../cases/06-grading-scores/uc030/comprehensive.cases.js";
import {cases as comp31} from "../../cases/07-results-reports/uc031/comprehensive.cases.js";
import {cases as comp32} from "../../cases/07-results-reports/uc032/comprehensive.cases.js";
import {cases as comp33} from "../../cases/07-results-reports/uc033/comprehensive.cases.js";
import {cases as comp34} from "../../cases/07-results-reports/uc034/comprehensive.cases.js";
for (const [compGroup, compFile] of [
  [comp10, "cases/03-classes-members/uc010/comprehensive.cases.js"],
  [comp13, "cases/04-assignments/uc013/comprehensive.cases.js"],
  [comp14, "cases/04-assignments/uc014/comprehensive.cases.js"],
  [comp15, "cases/05-attempts-submissions/uc015/comprehensive.cases.js"],
  [comp17, "cases/05-attempts-submissions/uc017/comprehensive.cases.js"],
  [comp18, "cases/05-attempts-submissions/uc018/comprehensive.cases.js"],
  [comp19, "cases/05-attempts-submissions/uc019/comprehensive.cases.js"],
  [comp20, "cases/05-attempts-submissions/uc020/comprehensive.cases.js"],
  [comp21, "cases/05-attempts-submissions/uc021/comprehensive.cases.js"],
  [comp22, "cases/05-attempts-submissions/uc022/comprehensive.cases.js"],
  [comp23, "cases/05-attempts-submissions/uc023/comprehensive.cases.js"],
  [comp25, "cases/06-grading-scores/uc025/comprehensive.cases.js"],
  [comp26, "cases/06-grading-scores/uc026/comprehensive.cases.js"],
  [comp27, "cases/06-grading-scores/uc027/comprehensive.cases.js"],
  [comp28, "cases/06-grading-scores/uc028/comprehensive.cases.js"],
  [comp29, "cases/06-grading-scores/uc029/comprehensive.cases.js"],
  [comp30, "cases/06-grading-scores/uc030/comprehensive.cases.js"],
  [comp31, "cases/07-results-reports/uc031/comprehensive.cases.js"],
  [comp32, "cases/07-results-reports/uc032/comprehensive.cases.js"],
  [comp33, "cases/07-results-reports/uc033/comprehensive.cases.js"],
  [comp34, "cases/07-results-reports/uc034/comprehensive.cases.js"]
]) {
  for (const [id, value] of Object.entries(compGroup)) {
    assert.ok(!scenarios[id], `Duplicate case ${id}`);
    scenarios[id] = value;
    caseFiles[id] = compFile;
  }
}

// EXPANDED_10_CASES_2026-11-29
import {cases as exp02} from '../../cases/01-auth-profile/uc002/expanded10.cases.js';
import {cases as exp06} from '../../cases/02-users-permissions/uc006/expanded10.cases.js';
import {cases as exp09} from '../../cases/03-classes-members/uc009/expanded10.cases.js';
import {cases as exp10} from '../../cases/03-classes-members/uc010/expanded10.cases.js';
import {cases as exp13} from '../../cases/04-assignments/uc013/expanded10.cases.js';
import {cases as exp14} from '../../cases/04-assignments/uc014/expanded10.cases.js';
import {cases as exp15} from '../../cases/05-attempts-submissions/uc015/expanded10.cases.js';
import {cases as exp17} from '../../cases/05-attempts-submissions/uc017/expanded10.cases.js';
import {cases as exp18} from '../../cases/05-attempts-submissions/uc018/expanded10.cases.js';
import {cases as exp19} from '../../cases/05-attempts-submissions/uc019/expanded10.cases.js';
import {cases as exp20} from '../../cases/05-attempts-submissions/uc020/expanded10.cases.js';
import {cases as exp21} from '../../cases/05-attempts-submissions/uc021/expanded10.cases.js';
import {cases as exp22} from '../../cases/05-attempts-submissions/uc022/expanded10.cases.js';
import {cases as exp23} from '../../cases/05-attempts-submissions/uc023/expanded10.cases.js';
import {cases as exp24} from '../../cases/06-grading-scores/uc024/expanded10.cases.js';
import {cases as exp25} from '../../cases/06-grading-scores/uc025/expanded10.cases.js';
import {cases as exp26} from '../../cases/06-grading-scores/uc026/expanded10.cases.js';
import {cases as exp27} from '../../cases/06-grading-scores/uc027/expanded10.cases.js';
import {cases as exp28} from '../../cases/06-grading-scores/uc028/expanded10.cases.js';
import {cases as exp29} from '../../cases/06-grading-scores/uc029/expanded10.cases.js';
import {cases as exp30} from '../../cases/06-grading-scores/uc030/expanded10.cases.js';
import {cases as exp31} from '../../cases/07-results-reports/uc031/expanded10.cases.js';
import {cases as exp32} from '../../cases/07-results-reports/uc032/expanded10.cases.js';
import {cases as exp33} from '../../cases/07-results-reports/uc033/expanded10.cases.js';
import {cases as exp34} from '../../cases/07-results-reports/uc034/expanded10.cases.js';
import {cases as exp35} from '../../cases/07-results-reports/uc035/expanded10.cases.js';
import {cases as nfrExp} from '../../cases/08-nfr/nfr-expanded10.cases.js';
import {cases as deep08} from '../../cases/03-classes-members/uc008/deep.cases.js';
import {cases as deep09} from '../../cases/03-classes-members/uc009/deep.cases.js';
import {cases as deep21} from '../../cases/05-attempts-submissions/uc021/deep.cases.js';
import {cases as deep24} from '../../cases/06-grading-scores/uc024/deep.cases.js';
import {cases as deep30} from '../../cases/06-grading-scores/uc030/deep.cases.js';
for (const [expGroup, expFile] of [
  [exp02, 'cases/01-auth-profile/uc002/expanded10.cases.js'],
  [exp06, 'cases/02-users-permissions/uc006/expanded10.cases.js'],
  [exp09, 'cases/03-classes-members/uc009/expanded10.cases.js'],
  [exp10, 'cases/03-classes-members/uc010/expanded10.cases.js'],
  [exp13, 'cases/04-assignments/uc013/expanded10.cases.js'],
  [exp14, 'cases/04-assignments/uc014/expanded10.cases.js'],
  [exp15, 'cases/05-attempts-submissions/uc015/expanded10.cases.js'],
  [exp17, 'cases/05-attempts-submissions/uc017/expanded10.cases.js'],
  [exp18, 'cases/05-attempts-submissions/uc018/expanded10.cases.js'],
  [exp19, 'cases/05-attempts-submissions/uc019/expanded10.cases.js'],
  [exp20, 'cases/05-attempts-submissions/uc020/expanded10.cases.js'],
  [exp21, 'cases/05-attempts-submissions/uc021/expanded10.cases.js'],
  [exp22, 'cases/05-attempts-submissions/uc022/expanded10.cases.js'],
  [exp23, 'cases/05-attempts-submissions/uc023/expanded10.cases.js'],
  [exp24, 'cases/06-grading-scores/uc024/expanded10.cases.js'],
  [exp25, 'cases/06-grading-scores/uc025/expanded10.cases.js'],
  [exp26, 'cases/06-grading-scores/uc026/expanded10.cases.js'],
  [exp27, 'cases/06-grading-scores/uc027/expanded10.cases.js'],
  [exp28, 'cases/06-grading-scores/uc028/expanded10.cases.js'],
  [exp29, 'cases/06-grading-scores/uc029/expanded10.cases.js'],
  [exp30, 'cases/06-grading-scores/uc030/expanded10.cases.js'],
  [exp31, 'cases/07-results-reports/uc031/expanded10.cases.js'],
  [exp32, 'cases/07-results-reports/uc032/expanded10.cases.js'],
  [exp33, 'cases/07-results-reports/uc033/expanded10.cases.js'],
  [exp34, 'cases/07-results-reports/uc034/expanded10.cases.js'],
  [exp35, 'cases/07-results-reports/uc035/expanded10.cases.js'],
  [nfrExp, 'cases/08-nfr/nfr-expanded10.cases.js'],
  [deep08, 'cases/03-classes-members/uc008/deep.cases.js'],
  [deep09, 'cases/03-classes-members/uc009/deep.cases.js'],
  [deep21, 'cases/05-attempts-submissions/uc021/deep.cases.js'],
  [deep24, 'cases/06-grading-scores/uc024/deep.cases.js'],
  [deep30, 'cases/06-grading-scores/uc030/deep.cases.js'],
]) {
  for (const [id, value] of Object.entries(expGroup)) {
    assert.ok(!scenarios[id], `Duplicate case ${id}`);
    scenarios[id] = value;
    caseFiles[id] = expFile;
  }
}
for(const c of catalogForScope.cases)if(c.scopeExclusion){delete scenarios[c.id];delete caseFiles[c.id];}
