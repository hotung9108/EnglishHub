import { writeFile, readFile, rename, copyFile } from 'node:fs/promises';

// Checkpoints contain progress only, never credentials. Keep the last complete
// version so a truncated write cannot turn the next resume into a fresh run.
export async function writeCheckpoint(path, value) {
  const temporary=`${path}.tmp-${process.pid}`;
  await writeFile(temporary,JSON.stringify(value,null,2)+'\n');
  try{JSON.parse(await readFile(path,'utf8'));await copyFile(path,path+'.previous');}
  catch(error){if(error.code!=='ENOENT'&&!(error instanceof SyntaxError))throw error;}
  await rename(temporary,path);
}

export async function readCheckpoint(path) {
  try{return JSON.parse(await readFile(path,'utf8'));}
  catch(original){
    try{return {...JSON.parse(await readFile(path+'.previous','utf8')),checkpointRecoveredFromPrevious:true};}
    catch{throw original;}
  }
}
