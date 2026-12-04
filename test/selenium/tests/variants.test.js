import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { installVariants, expandCatalog } from '../common/runner/variants.js';
import { executeCase, report } from '../common/runner/core.js';
import { scenarios, parentScenarios } from '../common/runner/registry.js';
import { UI } from '../common/ui/ui.js';
import { forms } from '../common/flows/support/common/nfr.js';

const root = new URL('../', import.meta.url);
const read = async name => JSON.parse(await readFile(new URL(name, root), 'utf8'));
const catalog = await read('catalog/cases.json');
const parents = await read('catalog/parent-cases.json');
const plan = await read('catalog/split-plan.json');
const additions = await read('catalog/additional-cases.json');
const cache = fileURLToPath(new URL('.cache/split-tests/', root));
await mkdir(cache, { recursive: true });
const fakeDriver = () => ({ executeScript: async () => null, takeScreenshot: async () => 'aW1hZ2U=', quit: async () => {} });

test('every original ID is traceable; reviewed metadata expands without loss', () => {
  assert.deepEqual(catalog, expandCatalog(parents, plan, additions));
  assert.equal(new Set(catalog.cases.filter(c => !c.addedInCampaign).map(c => c.parentId || c.id)).size, 170);
  for (const parent of parents.cases) {
    const children = catalog.cases.filter(c => c.parentId === parent.id);
    if (!plan.parents[parent.id]) {
      assert.deepEqual(catalog.cases.find(c => c.id === parent.id), parent);
    } else {
      assert.equal(children.length, plan.parents[parent.id].length);
      assert.ok(!scenarios[parent.id], 'A parent must not silently run its original combined procedure');
      for (const child of children) {
        assert.deepEqual(child.sourceReferences, parent.sourceReferences);
        assert.equal(child.originalExpected, parent.expected);
        if(child.scopeExclusion){assert.ok(!scenarios[child.id]);}else{assert.deepEqual(scenarios[child.id].coverage, parentScenarios[parent.id].coverage);}
      }
    }
  }
});

test('failed assertion and blocked setup each leave later children executable with separate fixtures and cleanup', async () => {
  const output = await mkdtemp(join(cache, 'isolation-'));
  const calls = [], fixtures = new Set(); let browsers = 0, closed = 0;
  const definitions = { X_001: {
    prepare(cleanup, ctx) {
      const fixture = { name: ctx.variant.name }; fixtures.add(fixture);
      cleanup('cleanup ' + fixture.name, () => calls.push('cleanup-' + fixture.name));
      if (fixture.name === 'blocked') throw new Error('setup unavailable');
      return fixture;
    },
    async run(ctx, fixture) {
      await ctx.step('independent assertion', () => {
        calls.push(fixture.name);
        if (fixture.name === 'fail') assert.fail('intentional mismatch');
      });
    }
  } };
  const localPlan = { parents: { X_001: ['fail', 'blocked', 'pass'].map(name => ({ suffix: name.toUpperCase(), params: { name } })) } };
  installVariants(definitions, { X_001: 'example.js' }, localPlan);
  try {
    const results = [];
    for (const [id, scenario] of Object.entries(definitions)) {
      results.push(await executeCase({ id, expected: 'Approved result' }, scenario, { output, buildDriver: async () => {
        browsers++; return { ...fakeDriver(), quit: async () => { closed++; } };
      } }));
    }
    assert.deepEqual(results.map(r => r.status), ['FAILED', 'BLOCKED', 'PASSED']);
    assert.equal(fixtures.size, 3); assert.equal(browsers, 3); assert.equal(closed, 3);
    assert.deepEqual(calls, ['fail', 'cleanup-fail', 'cleanup-blocked', 'pass', 'cleanup-pass']);
    const summary = await report(output, { total: 3, results });
    assert.deepEqual(summary.counts, { PASSED: 1, FAILED: 1, BLOCKED: 1, SKIPPED: 0 });
    for (const r of results) assert.equal((await readFile(join(output, r.id, 'execution.json'), 'utf8')).includes(r.id), true);
  } finally { await rm(output, { recursive: true, force: true }); }
});

test('real USER_007: a name validation failure does not prevent email and role checks', async () => {
  const output = await mkdtemp(join(cache, 'required-fields-'));
  const methods = ['login', 'nav', 'visible', 'fill', 'select', 'button'];
  const originals = Object.fromEntries(methods.map(name => [name, UI.prototype[name]]));
  const visited = []; let activeField, userCount = 0;
  for (const method of ['login', 'nav', 'select']) UI.prototype[method] = async () => {};
  UI.prototype.button = async () => ({ click: async () => {} });
  UI.prototype.fill = async (field, value) => { if (value === '') { activeField = field; visited.push(field); } };
  UI.prototype.visible = async () => ({
    click: async () => {}, getAttribute: async () => 'STUDENT', findElements: async () => []
  });
  try {
    const results = [];
    for (const id of ['USER_007_NAME', 'USER_007_EMAIL', 'USER_007_ROLE']) {
      activeField = null;
      const driver = { ...fakeDriver(), executeScript: async script => script.startsWith('return {missing:')
        ? { missing: !activeField?.includes('placeholder'), message: 'required' } : null };
      const pool = { users: { admin: {} }, events: [], createUser: async () => ({ id: ++userCount, email: `u${userCount}@example.invalid`, fullName: 'Test', role: 'STUDENT' }) };
      results.push(await executeCase(catalog.cases.find(c => c.id === id), scenarios[id], { output, pool, buildDriver: async () => driver }));
    }
    assert.deepEqual(results.map(r => r.status), ['FAILED', 'PASSED', 'PASSED']);
    assert.equal(userCount, 3);
    assert.equal(visited.length, 2);
    assert.ok(visited[1].includes('type=email'));
    assert.ok(results[2].log.some(l => l.description.includes('Vai trò')));
  } finally {
    Object.assign(UI.prototype, originals);
    await rm(output, { recursive: true, force: true });
  }
});

test('old parent selection expands exactly its children; choosing one child does not run siblings', () => {
  const list = (...args) => JSON.parse(execFileSync(process.execPath, [fileURLToPath(new URL('run.js', root)), ...args, '--list'], { encoding: 'utf8' }));
  assert.deepEqual(list('GRD_013').cases.map(c => c.id), ['GRD_013_SCORE_0', 'GRD_013_SCORE_5', 'GRD_013_SCORE_10']);
  assert.equal(list('USER_007_EMAIL').selected, 1);
  assert.equal(list('USER_007', 'USER_007_EMAIL').selected, 3);
});

test('new child cases never claim an existing parent Qase ID as their own', async () => {
  const index = await read('catalog/case-index.json');
  const mapping = await read('integrations/qase/mapping.json');
  for (const child of catalog.cases.filter(c => c.parentId)) {
    if(!mapping.cases[child.id]){assert.equal(index[child.id].qaseCaseId,null);assert.equal(index[child.id].qaseSyncStatus,"PENDING_CHILD_CASE_CREATION");continue;}
    assert.equal(index[child.id].qaseCaseId, mapping.cases[child.id]);
    assert.ok(Number.isInteger(index[child.id].qaseCaseId));
    assert.notEqual(index[child.id].qaseCaseId,mapping.parentCases[child.parentId]);
    assert.equal(index[child.id].parentQaseCaseId, mapping.parentCases[child.parentId]);
    assert.equal(index[child.id].qaseSyncStatus, 'SYNCHRONIZED');
  }
});

test('assignment form audit visits its target directly, without login/class/grading form prerequisites', async () => {
  const visits = [], roles = [], routes = [];
  const ui = {
    login: async role => roles.push(role), nav: async route => routes.push(route),
    button: async () => {}, visible: async () => {}
  };
  await forms({ variant: { form: 'assignment' }, screenshot: async () => {} }, ui, undefined, async (name, scope) => visits.push([name, scope]));
  assert.deepEqual(visits, [['assignment', 'main']]);
  assert.deepEqual(roles, ['teacher']);
  assert.deepEqual(routes, ['/teacher/classes']);
});

test('each browser, viewport and form has its own ID; absent Edge cannot suppress Chrome cases', () => {
  const variants = catalog.cases.filter(c => c.parentId === 'NFR_008');
  assert.equal(variants.length, 48);
  for (const browser of ['chrome', 'edge']) for (const width of [1920, 1366]) {
    const children = variants.filter(c => c.variant.browser === browser && c.variant.width === width);
    assert.equal(children.length, 12);
    assert.equal(new Set(children.map(c => c.variant.form)).size, 12);
  }
});
