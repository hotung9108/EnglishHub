// Read-only supplemental snapshot. Never sends click, typing or navigation commands.
import {readFile,writeFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
const [port,directory,label]=process.argv.slice(2);
if(!/^\d+$/.test(port||'')||!directory||!label||!/^[a-zA-Z0-9_-]+$/.test(label))throw Error('Supply owned port, existing case directory and safe label');
const folder=resolve(directory),execution=JSON.parse(await readFile(join(folder,'execution.json'),'utf8'));
if(execution.finishedAt)throw Error('Case already terminal; do not attach to a different session');
async function call(path,body){const response=await fetch('http://localhost:'+port+path,body===undefined?{}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});const json=await response.json();if(!response.ok||json.value?.error)throw Error('Driver command failed');return json.value;}
const sessions=await call('/sessions');if(sessions.length!==1)throw Error('Expected one owned session');
const prefix='/session/'+sessions[0].id;
const state=await call(prefix+'/execute/sync',{script:`return {url:location.href,title:document.title,text:(document.querySelector('main')||document.body).innerText,viewport:{width:innerWidth,height:innerHeight},requests:(window.__srsNetwork||[]).map(r=>({path:r.path,method:r.method,status:r.status,at:r.at}))}`,args:[]});
if(new URL(state.url).hostname!=='staging.hotung9108.me')throw Error('Not the staging browser');
await writeFile(join(folder,label+'.json'),JSON.stringify({caseId:execution.id,at:new Date().toISOString(),method:'Supplemental read-only WebDriver screenshot while action pending; no UI mutation',...state},null,2));
await writeFile(join(folder,label+'.png'),await call(prefix+'/screenshot'),'base64');
console.log(JSON.stringify({caseId:execution.id,url:state.url,viewport:state.viewport,path:join(folder,label+'.png')}));
