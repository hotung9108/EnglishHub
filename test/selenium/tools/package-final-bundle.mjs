import { execFileSync } from 'node:child_process';
import { mkdir, rm, cp, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '../../..');
const prj1Root = resolve(root, '../..'); // D:\ki7\prj1
const zipName = 'BAO_CAO_VA_MINH_CHUNG_ENGLISHHUB_FINAL_20261130.zip';
const zipPath = join(root, zipName);
const tempDir = join(root, 'temp_final_bundle');

console.log('Cleaning up temporary folders...');
await rm(tempDir, { recursive: true, force: true });
await mkdir(tempDir, { recursive: true });

// 00. Member quick guide
console.log('Copying member quick guide...');
await cp(
  join(root, 'docs/core/HD_SU_DUNG_CHO_THANH_VIEN.md'),
  join(tempDir, '00_HUONG_DAN_SU_DUNG_CHO_THANH_VIEN.md')
);

// 01. Tai_Lieu_Do_An_Core
console.log('Copying core documents...');
const dirCore = join(tempDir, '01_Tai_Lieu_Do_An_Core');
await mkdir(dirCore, { recursive: true });
await cp(join(root, 'docs/core'), dirCore, { recursive: true });
// remove the member guide from core subfolder if present to keep it clean
await rm(join(dirCore, 'HD_SU_DUNG_CHO_THANH_VIEN.md'), { force: true });

// 02. Minh_Chung_Staging_Thuc_Te
console.log('Copying staging live run evidence & screenshots...');
const dirStaging = join(tempDir, '02_Minh_Chung_Staging_Thuc_Te');
await mkdir(dirStaging, { recursive: true });
await cp(join(root, 'test/reports/STAGING_LIVE_RUN_20261130'), dirStaging, { recursive: true });

// 03. Bao_Cao_Lighthouse_Staging
console.log('Copying Lighthouse staging audit...');
const dirLighthouse = join(tempDir, '03_Bao_Cao_Lighthouse_Staging');
await mkdir(dirLighthouse, { recursive: true });
await cp(join(root, 'test/reports/lighthouse/runs/staging-live-20261130'), dirLighthouse, { recursive: true });

// 04. Cong_Cu_Va_Dashboard_Bao_Ve
console.log('Copying defense presentation dashboard...');
const dirDashboard = join(tempDir, '04_Cong_Cu_Va_Dashboard_Bao_Ve');
await mkdir(dirDashboard, { recursive: true });
await cp(join(prj1Root, 'BAO_VE_DO_AN.html'), join(dirDashboard, 'BAO_VE_DO_AN.html'));
await cp(join(prj1Root, 'HUONG_DAN_BAO_VE_TESTER.md'), join(dirDashboard, 'HUONG_DAN_BAO_VE_TESTER.md'));

// 05. Kich_Ban_Kiem_Thu_Selenium
console.log('Copying Selenium test scripts...');
const dirScripts = join(tempDir, '05_Kich_Ban_Kiem_Thu_Selenium');
await mkdir(dirScripts, { recursive: true });
await cp(join(root, 'test/selenium/tools/live-staging-deep-test.mjs'), join(dirScripts, 'live-staging-deep-test.mjs'));
await cp(join(root, 'test/selenium/cases/03-classes-members/uc008/deep.cases.js'), join(dirScripts, 'uc008-deep.cases.js'));
await cp(join(root, 'test/selenium/cases/03-classes-members/uc009/deep.cases.js'), join(dirScripts, 'uc009-deep.cases.js'));
await cp(join(root, 'test/selenium/cases/05-attempts-submissions/uc021/deep.cases.js'), join(dirScripts, 'uc021-deep.cases.js'));
await cp(join(root, 'test/selenium/cases/06-grading-scores/uc024/deep.cases.js'), join(dirScripts, 'uc024-deep.cases.js'));
await cp(join(root, 'test/selenium/cases/06-grading-scores/uc030/deep.cases.js'), join(dirScripts, 'uc030-deep.cases.js'));

// Compress into ZIP
console.log('Compressing bundle into ZIP...');
execFileSync('powershell', [
  '-NoProfile',
  '-Command',
  `Compress-Archive -Path '${tempDir}/*' -DestinationPath '${zipPath}' -Force`
], { stdio: 'inherit' });

// Also put into production_artifacts
const prodArtifactsDir = join(root, 'production_artifacts');
await mkdir(prodArtifactsDir, { recursive: true });
await cp(zipPath, join(prodArtifactsDir, zipName));

// Clean temp
await rm(tempDir, { recursive: true, force: true });

const s = await stat(zipPath);
console.log(`\n======================================================`);
console.log(`[SUCCESS] Bundle created: ${zipName}`);
console.log(`[SIZE] ${(s.size / 1024 / 1024).toFixed(2)} MB`);
console.log(`[PATH 1] ${zipPath}`);
console.log(`[PATH 2] ${join(prodArtifactsDir, zipName)}`);
console.log(`======================================================\n`);
