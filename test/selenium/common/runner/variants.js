import assert from 'node:assert/strict';

// Each child goes through executeCase separately: its own setup, browser,
// evidence, cleanup and status. Never swallow a business assertion to continue.
export function installVariants(scenarios, caseFiles, plan) {
  const parents = {};
  for (const [parentId, variants] of Object.entries(plan.parents)) {
    const parent = scenarios[parentId];
    assert.ok(parent, `Missing split parent ${parentId}`);
    assert.ok(variants.length > 1, `Split needs multiple children: ${parentId}`);
    parents[parentId] = parent;
    for (const variant of variants) {
      const id = `${parentId}_${variant.suffix}`;
      assert.match(variant.suffix, /^[A-Z0-9_]+$/);
      assert.ok(!scenarios[id], `Duplicate child ${id}`);
      const context = ctx => ({ ...ctx, variant: structuredClone(variant.params) });
      scenarios[id] = {
        ...parent,
        data: parent.data && typeof parent.data === 'object'
          ? { ...parent.data, role: variant.params.loginRole || parent.data.role }
          : parent.data,
        parentId,
        variant: structuredClone(variant.params),
        prepare: parent.prepare ? (cleanup, ctx) => parent.prepare(cleanup, context(ctx)) : undefined,
        run: (ctx, fixture) => parent.run(context(ctx), fixture)
      };
      caseFiles[id] = caseFiles[parentId];
    }
    delete scenarios[parentId];
    delete caseFiles[parentId];
  }
  return parents;
}

export function expandCatalog(parentCatalog, plan, additions = { cases: [] }) {
  const cases = parentCatalog.cases.flatMap(parent => {
    const variants = plan.parents[parent.id];
    if (!variants) return [structuredClone(parent)];
    return variants.map(variant => ({
      ...structuredClone(parent),
      id: `${parent.id}_${variant.suffix}`,
      parentId: parent.id,
      title: variant.title,
      ...(variant.scopeExclusion ? {scopeExclusion: structuredClone(variant.scopeExclusion)} : {}),
      variant: structuredClone(variant.params),
      originalSteps: parent.steps,
      originalExpected: parent.expected,
      steps: `1. Chuẩn bị dữ liệu và phiên riêng.\n2. ${variant.title}.\n3. Kiểm tra kết quả, lưu bằng chứng và cleanup.`,
      testData: JSON.stringify(variant.params),
      expected: variant.expected,
      qaseSyncStatus: variant.qaseSyncStatus || 'SEE_QASE_MAPPING'
    }));
  });
  cases.push(...structuredClone(additions.cases));
  assert.equal(new Set(cases.map(c => c.id)).size, cases.length);
  return { ...structuredClone(parentCatalog), total: cases.length, parentTotal: parentCatalog.total, splitVersion: plan.version, additionsTotal: additions.cases.length, cases };
}
