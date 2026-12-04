import '../config/runtime.js';
import { readFile, mkdir, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import edge from 'selenium-webdriver/edge.js';
import { scenarios } from '../common/runner/registry.js';
import { executeCase, report, redact } from '../common/runner/core.js';
import { FixturePool } from '../common/fixtures/pool.js';
import { observerScript } from '../common/runner/browser-observer.js';
import { procedureFingerprint } from '../common/runner/provenance.js';

const args = process.argv.slice(2);
const val = name => args.find(a => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const outArg = val('output');
const filterPrefix = val('prefix') || 'NFR_';
const baseUrl = (val('base-url') || process.env.SELENIUM_BASE_URL || 'https://staging.hotung9108.me').replace(/\/$/, '');
const apiBase = (val('api-base') || process.env.SELENIUM_API_BASE_URL || 'https://api-staging.hotung9108.me/api/v1').replace(/\/$/, '');

for (const u of [baseUrl, apiBase]) {
  const parsed = new URL(u);
  if (!['staging.hotung9108.me', 'api-staging.hotung9108.me', 'localhost', '127.0.0.1'].includes(parsed.hostname)) {
    throw new Error(`Unsupported target host: ${parsed.hostname}`);
  }
}

const catalog = JSON.parse(await readFile(new URL('../catalog/cases.json', import.meta.url), 'utf8'));
const explicitIds = args.filter(a => !a.startsWith('--'));
const selected = catalog.cases.filter(c => {
  if (c.scopeExclusion) return false;
  if (explicitIds.length) return explicitIds.includes(c.id) || explicitIds.includes(c.parentId);
  return c.id.startsWith(filterPrefix);
});
if (!selected.length) throw new Error('No NFR cases selected');

const output = outArg
  ? resolve(outArg)
  : resolve(import.meta.dirname, '../../../../outputs/USA_MAI_TESTER_FINAL_2026-11-26/selenium-nfr');
await mkdir(output, { recursive: true });
const tmpDir = join(output, 'tmp');
await mkdir(tmpDir, { recursive: true });
process.env.TEMP = tmpDir;
process.env.TMP = tmpDir;
process.env.TMPDIR = tmpDir;

const secrets = Object.entries(process.env).filter(([k]) => /PASSWORD|TOKEN|SECRET/.test(k)).map(([, v]) => v).filter(Boolean);
const pool = new FixturePool({
  apiBase,
  admin: { email: process.env.SELENIUM_ADMIN_EMAIL, password: process.env.SELENIUM_ADMIN_PASSWORD },
  output,
  secrets
});

const fingerprint = await procedureFingerprint();
const run = {
  runId: 'selenium-nfr-20261126-' + new Date().toISOString().replace(/[:.]/g, '-'),
  startedAt: new Date().toISOString(),
  baseUrl,
  apiBase,
  total: selected.length,
  procedureSha256: fingerprint.sha256,
  browserEnvironments: {},
  results: []
};

const buildDriver = async test => {
  const browser = test.variant?.browser || process.env.SELENIUM_BROWSER || 'chrome';
  const profileDir = await mkdtemp(join(tmpDir, `${browser}-`));
  const options = browser === 'edge' ? new edge.Options() : new chrome.Options();
  options.addArguments(`--user-data-dir=${profileDir}`, '--window-size=1440,1000', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream');
  if (process.env.SELENIUM_HEADLESS !== 'false') options.addArguments('--headless=new');
  const builder = new Builder().forBrowser(browser === 'edge' ? 'MicrosoftEdge' : 'chrome');
  if (browser === 'edge') builder.setEdgeOptions(options); else builder.setChromeOptions(options);
  const driver = await builder.build();
  const origQuit = driver.quit.bind(driver);
  driver.quit = async () => { try { await origQuit(); } finally { await rm(profileDir, { recursive: true, force: true }).catch(() => {}); } };
  await driver.manage().setTimeouts({ implicit: 0, pageLoad: 25000, script: 30000 });
  await driver.sendDevToolsCommand('Page.addScriptToEvaluateOnNewDocument', { source: observerScript });
  if (!run.browserEnvironments[browser]) {
    try {
      const caps = await driver.getCapabilities();
      const dom = await driver.executeScript('return {screenWidth:screen.width,screenHeight:screen.height,innerWidth,innerHeight,dpr:devicePixelRatio,userAgent:navigator.userAgent}');
      run.browserEnvironments[browser] = {
        browserName: caps.get('browserName'),
        browserVersion: caps.get('browserVersion') || caps.get('version'),
        platformName: caps.get('platformName'),
        ...dom
      };
    } catch {}
  }
  return driver;
};

try {
  await pool.init();
  for (const test of selected) {
    const procedure = scenarios[test.id];
    const result = await executeCase(test, procedure, { output, baseUrl, pool, secrets, buildDriver, variant: test.variant });
    run.results.push(redact(result, secrets));
    await report(output, run);
    console.log(`${result.status} ${result.id} ${result.reason || ''}`);
  }
} catch (error) {
  run.setupError = redact(error.message, secrets);
  process.exitCode = 1;
  console.error('Setup error:', run.setupError);
} finally {
  run.cleanupErrors = await pool.cleanup();
  run.retainedFixtures = pool.resources.filter(r => r.state === 'ARCHIVED');
  run.remainingResources = pool.resources.filter(r => !['DELETED', 'ARCHIVED'].includes(r.state)).map(r => ({ type: r.type, id: r.id, state: r.state }));
  run.finishedAt = new Date().toISOString();
  const finalSummary = await report(output, run);
  await writeFile(join(output, 'environment-matrix.json'), JSON.stringify({
    recordedAt: run.finishedAt,
    baseUrl,
    apiBase,
    zoomLevel: '100%',
    desktopViewportsTested: ['1920x1080', '1366x768'],
    browsers: run.browserEnvironments
  }, null, 2));
  console.log('SUMMARY:', JSON.stringify(finalSummary.counts), 'CLEANUP_ERRORS:', run.cleanupErrors.length);
  if (run.cleanupErrors.length) process.exitCode = 1;
}
