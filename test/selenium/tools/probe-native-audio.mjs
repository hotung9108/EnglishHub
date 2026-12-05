// Supplemental reviewer action against the single paused, owned WebDriver session.
// DOM reads locate native media controls; playback starts only with W3C pointer input.
import {writeFile} from 'node:fs/promises';
const [port,output]=process.argv.slice(2);
if(!/^\d+$/.test(port||'')||!output)throw Error('Supply owned driver port and evidence path');
const root='http://localhost:'+port;
async function call(path,body){const response=await fetch(root+path,body===undefined?{}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});const json=await response.json();if(!response.ok||json.value?.error)throw Error(JSON.stringify(json));return json.value;}
const sessions=await call('/sessions');if(sessions.length!==1)throw Error('Expected exactly one owned browser session');
const prefix='/session/'+sessions[0].id;
const read=()=>call(prefix+'/execute/sync',{script:'const a=document.querySelector("main audio");const r=a?.getBoundingClientRect();return {url:location.href,audio:!!a,controls:a?.controls,currentTime:a?.currentTime,duration:a?.duration,paused:a?.paused,error:a?.error?.code,rect:r?{x:r.x,y:r.y,width:r.width,height:r.height}:null,viewport:{width:innerWidth,height:innerHeight}}',args:[]});
const before=await read();if(!before.audio||!before.controls||!before.paused||before.rect.y<0||before.rect.y+before.rect.height>before.viewport.height)throw Error('Audio must be visible, paused and have native controls');
const x=Math.round(before.rect.x+20),y=Math.round(before.rect.y+before.rect.height/2);
await call(prefix+'/actions',{actions:[{type:'pointer',id:'reviewer-mouse',parameters:{pointerType:'mouse'},actions:[{type:'pointerMove',duration:0,origin:'viewport',x,y},{type:'pointerDown',button:0},{type:'pointerUp',button:0}]}]});
const deadline=Date.now()+8000;let after;
do{after=await read();if(after.error)throw Error('Audio decoding error');if(after.currentTime>before.currentTime+0.05)break;await new Promise(resolve=>setTimeout(resolve,100));}while(Date.now()<deadline);
const evidence={at:new Date().toISOString(),method:'W3C native pointer click on HTML audio play control; no JS play()',before,after,passed:after.currentTime>before.currentTime+0.05};
await writeFile(output,JSON.stringify(evidence,null,2));console.log(JSON.stringify(evidence));if(!evidence.passed)process.exitCode=1;
