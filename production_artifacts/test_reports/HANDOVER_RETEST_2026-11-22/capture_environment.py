import datetime
import hashlib
import json
import pathlib
import subprocess

out=pathlib.Path(__file__).resolve().parent
root=out.parents[2]
files=[]
for directory in ('frontend/src','backend/src','ai-service/app','ai-service/tests'):
    files.extend(p for p in (root/directory).rglob('*') if p.is_file() and '__pycache__' not in p.parts and p.suffix not in ('.pyc',))
for name in ('frontend/package.json','frontend/package-lock.json','frontend/vitest.config.ts','backend/build.gradle','backend/gradle/wrapper/gradle-wrapper.properties','ai-service/requirements.txt','test/selenium/package-lock.json'):
    path=root/name
    if path.exists():files.append(path)
manifest={p.relative_to(root).as_posix():hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(set(files))}
(out/'source-manifest.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
ai_python=out/'.venv/Scripts/python.exe'
versions=json.loads(subprocess.check_output([str(ai_python),'-c','import importlib.metadata as m,json;print(json.dumps({d.metadata["Name"]:d.version for d in m.distributions()}))'],text=True))
(out/'ai-dependencies.txt').write_text('\n'.join(f'{k}=={v}' for k,v in sorted(versions.items()))+'\n',encoding='utf-8')
lh=json.loads((root/'test/reports/lighthouse/runs/handover-20261122/summary.json').read_text(encoding='utf-8'))
environment={
 'capturedAt':datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).isoformat(),
 'localCommit':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 'branch':subprocess.check_output(['git','branch','--show-current'],cwd=root,text=True).strip(),
 'node':subprocess.check_output(['node','--version'],text=True).strip(),
 'java':subprocess.check_output(['java','--version'],text=True).splitlines(),
 'python':subprocess.check_output([str(ai_python),'--version'],text=True).strip(),
 'browsers':sorted({r['browser'] for r in lh['results']}),
 'lighthouse':sorted({r['lighthouseVersion'] for r in lh['results']}),
 'productTrackedDiff':subprocess.check_output(['git','diff','--name-only','--','frontend','backend','ai-service'],cwd=root,text=True).splitlines(),
 'manifestFiles':len(manifest),
 'deployedCommit':'NOT_VERIFIED; actuator/info returned 403 both without authentication and with an admin session.'
}
(out/'environment.json').write_text(json.dumps(environment,indent=2),encoding='utf-8')
print(json.dumps({k:environment[k] for k in ('node','python','browsers','manifestFiles','productTrackedDiff')}))
