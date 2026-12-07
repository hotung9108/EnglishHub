"""Verify authored plan and the exported workbook read-only; never rewrites XLSX."""
import collections, hashlib, json, pathlib, re, zipfile
from datetime import datetime, timezone
from xml.etree import ElementTree as ET
from openpyxl import load_workbook

ROOT=pathlib.Path(__file__).resolve().parents[4]
OUT=ROOT/'outputs/englishhub-test-plan-20261130'
AUDIT=ROOT/'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130'
data=json.loads((OUT/'plan-data.json').read_text(encoding='utf-8'))
sheets={x['name']:x for x in data['sheets']}
checks=[]
def check(label,condition,detail=''):
    checks.append({'label':label,'passed':bool(condition),'detail':detail})
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
wb=load_workbook(OUT/'EnglishHub_Test_Plan.xlsx',data_only=False)
cached=load_workbook(OUT/'EnglishHub_Test_Plan.xlsx',data_only=True)
check('11 named sheets and order',wb.sheetnames==list(sheets))
check('8 master plans',len(sheets['MASTER_PLAN']['rows'])==8)
uc=sheets['UC_35']['rows']
check('35 exact UC IDs',set(x[0] for x in uc)=={f'UC{i:03}' for i in range(1,36)})
check('175 facets; 5 each',len(uc)==175 and all(v==5 for v in collections.Counter(x[0] for x in uc).values()))
check('12 exact NFR IDs',set(x['requirement'] for x in data['requirements'])=={p+f'-{i:02}' for p in ['USA','MAI'] for i in range(1,7)})
check('Six techniques',set(x[1] for x in sheets['KY_THUAT_6']['rows'])=={'EP','BVA','EP+BVA','DT','ST','CEG'})
cases=sheets['USA_CASES']['rows']+sheets['MAI_CASES']['rows']
check('Unique planned case IDs',len({x[0] for x in cases})==len(cases))
check('Every case has preconditions, data, steps, expected, assertion, source',all(all(str(x[i]).strip() for i in [0,1,2,3,6,7,8,9,10,11,12,13]) for x in cases))
check('Every case has step-level expected',all(len(re.findall(r'(?m)^\d+\.',x[10]))==len(re.findall(r'(?m)^\d+\.',x[11])) and len(re.findall(r'(?m)^\d+\.',x[10]))>=2 for x in cases))
check('Every planned target remains NOT_RUN',all(x[18]=='NOT_RUN' and x[23:25]==['NO','NO'] for x in cases))
check('Qase IDs only from existing manual cases',all(not x[14] or re.fullmatch(r'EAM-80(?:1[7-9]|2[0-9])',x[14]) for x in cases))
check('29 historical results preserved',len(sheets['KET_QUA_BANG_CHUNG']['rows'])==29)
check('10 parent-oracle failures explicitly classified',sum('NEEDS_ORACLE_REVIEW' in x[11] for x in sheets['KET_QUA_BANG_CHUNG']['rows'])==10)
check('All source hashes unchanged',all(digest(ROOT/x['path'])==x['sha256'] for x in data['sources']),f'{len(data["sources"])} source files')
for name,spec in sheets.items():
    ws=wb[name]
    check(name+' row count',ws.max_row>=len(spec['rows'])+4)
    check(name+' filter table',any(t.autoFilter is not None for t in ws.tables.values()))
    check(name+' freeze rows/columns',ws.freeze_panes in ['B5','C5'],str(ws.freeze_panes))
    # Compare every source cell. Public attachment URL cells are intentionally rendered as hyperlinks.
    mismatches=[]
    for ri,row in enumerate(spec['rows'],5):
        for ci,expected in enumerate(row,1):
            actual=ws.cell(ri,ci).value
            if name=='KET_QUA_BANG_CHUNG' and ci==10 and ri<=21:
                if expected and (not isinstance(actual,str) or expected not in actual):mismatches.append((ri,ci))
            else:
                if name=='KET_QUA_BANG_CHUNG' and ci==6 and isinstance(actual,datetime):
                    actual=actual.replace(tzinfo=timezone.utc).isoformat(timespec='milliseconds').replace('+00:00','Z')
                if actual!=expected and not (expected=='' and actual is None):mismatches.append((ri,ci))
    check(name+' exact data exported',not mismatches,str(mismatches[:3]))
    check(name+' preview exists',(OUT/'previews'/f'{name}.png').exists())
for name in ['USA_CASES','MAI_CASES']:
    rules=wb[name].data_validations.dataValidation
    check(name+' dropdown lists',len(rules)>=5)
summary=cached['TONG_QUAN']
for cell,value in {'B29':1325,'B30':23,'B31':0,'B32':0,'B33':0,'B34':1348,'B35':0,'B36':1348,'B37':'NOT_VERIFIED','B38':'NOT_VERIFIED','B39':'NOT_VERIFIED','B40':'NOT_VERIFIED','B41':285,'B42':29,'B43':175}.items():
    check('Exported formula cache '+cell,summary[cell].value==value,str(summary[cell].value))
check('12 release verdicts NOT_VERIFIED',all(summary[f'G{i}'].value=='NOT_VERIFIED' for i in range(48,60)))
formula_errors=[]
for ws in cached:
    for row in ws:
        for c in row:
            if c.data_type=='e': formula_errors.append((ws.title,c.coordinate,c.value))
check('No Excel error cells',not formula_errors,str(formula_errors[:3]))
fchecks=json.loads((OUT/'formula-verification.json').read_text())
check('Input-driven formula tests passed',len(fchecks)>=19 and all(x['ok'] for x in fchecks),str(len(fchecks)))
md=AUDIT/'TEST_PLAN_TOAN_DU_AN.md'
text=md.read_text(encoding='utf-8')
check('Markdown workbook link resolves',(AUDIT/'../../../outputs/englishhub-test-plan-20261130/EnglishHub_Test_Plan.xlsx').resolve().is_file())
check('Markdown covers all NFR and UC',all(x in text for x in {r[0] for r in uc}|{r['requirement'] for r in data['requirements']}))
check('Markdown preserves no-execution limitation','không phải báo cáo một lượt chạy mới' in text and 'Chưa kiểm thử toàn vẹn' in text)
report={'verifiedAt':datetime.now(timezone.utc).isoformat(),'allPassed':all(x['passed'] for x in checks),'checkCount':len(checks),'checks':checks,'counts':data['counts'],'files':[{'path':str(p.relative_to(ROOT)),'bytes':p.stat().st_size,'sha256':digest(p)} for p in [md,OUT/'EnglishHub_Test_Plan.xlsx',OUT/'plan-data.json']],'engineLimit':'Formula behaviour checked in Artifact Tool and exported cached values read with openpyxl; native Microsoft Excel recalculation was not executed.','productExecution':'No live product tests, scanner runs, CI triggers or Qase/GitHub writes in this delivery.'}
(OUT/'verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'allPassed':report['allPassed'],'checks':len(checks),'failed':[x for x in checks if not x['passed']],'counts':data['counts'],'files':report['files']},ensure_ascii=False))
raise SystemExit(0 if report['allPassed'] else 1)
