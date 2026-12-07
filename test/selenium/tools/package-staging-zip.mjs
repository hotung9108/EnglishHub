import { execFileSync } from 'node:child_process';
import { mkdir, rm, cp, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '../../..');
const zipName = 'BAO_CAO_VA_MINH_CHUNG_STAGING_THUC_TE_20261130.zip';
const zipPath = join(root, zipName);
const tempDir = join(root, 'temp_staging_pkg');

await rm(tempDir, { recursive: true, force: true });
await mkdir(tempDir, { recursive: true });

// 1. Copy docs/core
await cp(join(root, 'docs/core'), join(tempDir, 'docs_core'), { recursive: true });

// 2. Copy STAGING_LIVE_RUN_20261130
await cp(join(root, 'test/reports/STAGING_LIVE_RUN_20261130'), join(tempDir, 'staging_live_run'), { recursive: true });

// 3. Copy Lighthouse run
await cp(join(root, 'test/reports/lighthouse/runs/staging-live-20261130'), join(tempDir, 'lighthouse_staging_live'), { recursive: true });

// 4. Copy scripts
await mkdir(join(tempDir, 'scripts'), { recursive: true });
await cp(join(root, 'test/selenium/tools/live-staging-deep-test.mjs'), join(tempDir, 'scripts/live-staging-deep-test.mjs'));

// 5. Compress using powershell Compress-Archive
console.log('Compressing staging bundle...');
execFileSync('powershell', [
  '-NoProfile',
  '-Command',
  `Compress-Archive -Path '${tempDir}/*' -DestinationPath '${zipPath}' -Force`
], { stdio: 'inherit' });

// 6. Copy to production_artifacts
const prodArtifactsDir = join(root, 'production_artifacts');
await mkdir(prodArtifactsDir, { recursive: true });
await cp(zipPath, join(prodArtifactsDir, zipName));

await rm(tempDir, { recursive: true, force: true });

const s = await stat(zipPath);
console.log(`Successfully created: ${zipName} (${(s.size / 1024 / 1024).toFixed(2)} MB)`);
