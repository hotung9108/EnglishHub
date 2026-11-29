import {readFile,writeFile,access} from 'node:fs/promises';
import {execFileSync,spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(import.meta.dirname,'../../..');
const cli=(script,...args)=>JSON.parse(execFileSync(process.execPath,[script,...args],{cwd:resolve(root,'test'),encoding:'utf8'}));
const expected={selenium:170,api:8,legacy:133,bugs:110,edges:19};
for(const [scope,total]of Object.entries(expected)){const r=cli('scripts/find-tests.mjs',`--scope=${scope}`);assert.equal(r.total,total);for(const item of r.items){const p=item.origin||item.path;if(p)await access(resolve(root,p.startsWith('test/')?p:'test/'+p));}}
const found=cli('scripts/find-tests.mjs','ASG_009');assert.equal(found.total,1);assert.ok(found.items[0].path.includes('/uc012/'));
const api=cli('api/catalog.js','--check');assert.equal(api.suites.reduce((n,s)=>n+s.requestCount,0),623);assert.equal(api.executionEnabled,false);
for(const script of ['api/catalog.js','scripts/find-tests.mjs']){const r=spawnSync(process.execPath,[script,'--run'],{cwd:resolve(root,'test'),encoding:'utf8'});assert.notEqual(r.status,0);}
const mapping=JSON.parse(await readFile(resolve(root,'test/selenium/integrations/qase/mapping.json'),'utf8'));assert.equal(Object.keys(mapping.cases).length,170);
const record={offlineSearchCounts:expected,apiRequests:623,allIndexedSourcesExist:true,unknownExecutionFlagsRejected:true,qaseMappingsPreserved:170,stagingExecuted:false,qaseWrites:false};
await writeFile(resolve(import.meta.dirname,'verification.json'),JSON.stringify(record,null,2)+'\n');console.log(JSON.stringify(record));
