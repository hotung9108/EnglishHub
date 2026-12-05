// Canonical deep tests own assertions, fixture cleanup and provenance.
// Historical STAGING_LIVE_RUN_20261130 artifacts remain unchanged.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const selected=process.argv.slice(2);
const defaults=['CEG_JRN_001','CEG_JRN_002','ST_SUB_001','JOURNEY_004','EP_CLS_001','EP_CLS_002','BVA_CLS_001','DT_CLS_001','BVA_GRD_001','BVA_GRD_002','DT_GRD_001','BVA_UPL_001'];
const result=spawnSync(process.execPath,[fileURLToPath(new URL('../run.js',import.meta.url)),...(selected.length?selected:defaults)],{stdio:'inherit',windowsHide:true});
if(result.error)throw result.error;
process.exitCode=result.status??1;
