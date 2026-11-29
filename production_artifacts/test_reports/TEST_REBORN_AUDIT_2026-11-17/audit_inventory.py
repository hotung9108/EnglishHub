from pathlib import Path
import os, json, hashlib

ROOT=Path(__file__).resolve().parents[3]
OUT=Path(__file__).parent
SKIP={'node_modules','.git','.cache','__pycache__','reports','evidence','screenshots','videos','backups'}
EXT={'.js','.mjs','.cjs','.ts','.tsx','.py','.md','.tex','.json','.cmd','.ps1','.sh'}
def files(root):
    for base,dirs,names in os.walk(root,followlinks=False):
        dirs[:]=[d for d in dirs if d not in SKIP and not d.startswith('.') and not (Path(base)/d).is_symlink()]
        for name in names:
            p=Path(base)/name
            if p.suffix in EXT and not name.startswith('.') and name not in {'package-lock.json','non_passed_analysis.json'}:
                yield p
def digest(p):
    return hashlib.sha256(p.read_bytes().replace(b'\r\n',b'\n')).hexdigest()
targets={}
for p in files(ROOT/'test'):
    targets.setdefault(digest(p),[]).append(str(p.relative_to(ROOT)).replace('\\','/'))
records=[]
for p in files(ROOT/'test_reborn'):
    records.append({'path':str(p.relative_to(ROOT)).replace('\\','/'),'bytes':p.stat().st_size,'normalizedSha256':digest(p),'sameContentInTest':targets.get(digest(p),[])})
sections={}
for r in records:
    key='/'.join(r['path'].split('/')[1:3])
    s=sections.setdefault(key,{'files':0,'sameContent':0,'differentContent':0})
    s['files']+=1;s['sameContent' if r['sameContentInTest'] else 'differentContent']+=1
result={'method':'Source/config/docs only; skips secrets, generated reports/evidence, dependencies and backups. Hash comparison normalizes CRLF to LF. Different hash does not prove unique behavior.','files':records,'sections':sections,'total':len(records),'sameContent':sum(bool(r['sameContentInTest']) for r in records)}
(OUT/'inventory.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'root':str(ROOT),'total':result['total'],'sameContent':result['sameContent'],'sections':sections},ensure_ascii=True))
