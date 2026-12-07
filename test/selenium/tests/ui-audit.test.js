import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {reviews} from '../common/flows/ui-audit.js';

test('Every supplementary browser case has a unique Qase mapping and real approved requirement IDs',async()=>{
 const qase=JSON.parse(await readFile(new URL('../catalog/ui-audit-qase.json',import.meta.url)));
 const requirements=JSON.parse(await readFile(new URL('../../requirements/approved.json',import.meta.url)));
 const valid=new Set(requirements.rules.map(r=>r.id));
 assert.equal(new Set(reviews.map(c=>c.id)).size,reviews.length);
 assert.equal(new Set(qase.cases.map(c=>c.qaseId)).size,reviews.length);
 assert.deepEqual(new Set(qase.cases.map(c=>c.id)),new Set(reviews.map(c=>c.id)));
 for(const c of reviews){assert.ok(c.procedure.run);assert.ok(c.requirementDecisionIds.length);for(const id of c.requirementDecisionIds)assert.ok(valid.has(id),c.id+' unknown requirement '+id);}
});
