import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { scenarios } from '../common/runner/registry.js';

const root = new URL('../', import.meta.url);
const readJson = async rel => JSON.parse(await readFile(new URL(rel, root), 'utf8'));

test('every Use Case from UC001 to UC035 has at least 10 active Selenium procedures and valid priority', async () => {
  const catalog = await readJson('catalog/cases.json');
  const validPriorities = new Set(['Cao', 'Trung bình', 'Thấp']);

  for (const entry of catalog.cases) {
    assert.ok(validPriorities.has(entry.priority), `Invalid or missing priority on ${entry.id}: ${entry.priority}`);
  }

  for (let i = 1; i <= 35; i++) {
    const uc = `UC${String(i).padStart(3, '0')}`;
    const active = catalog.cases.filter(c => c.requirement === uc && !c.scopeExclusion);
    assert.ok(active.length >= 10, `${uc} has only ${active.length} active cases (expected >= 10)`);
    for (const c of active) {
      assert.ok(scenarios[c.id], `Active case ${c.id} (${uc}) must have a registered executable scenario`);
    }
  }
});
