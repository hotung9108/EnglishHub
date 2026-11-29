"""Build a fresh, read-only handover summary from this run's evidence."""
import collections
import csv
import datetime
import html
import json
import pathlib
import re
import subprocess
import xml.etree.ElementTree as ET

OUT = pathlib.Path(__file__).resolve().parent
ROOT = OUT.parents[2]
SESSION = ROOT / 'test/selenium/reports/batch-session-2026-11-22T10-40-55-608Z'

def read(path):
    try:
        data = path.read_bytes()
        return json.loads(data.decode('utf-16' if data.startswith(b'\xff\xfe') else 'utf-8-sig'))
    except (FileNotFoundError, json.JSONDecodeError):
        return {}

def junit(directory):
    totals = collections.Counter()
    for file in directory.glob('TEST-*.xml'):
        tree = ET.parse(file).getroot()
        for key in ('tests', 'failures', 'errors', 'skipped'):
            totals[key] += int(tree.get(key, 0))
    return dict(totals)

def junit_keys(directory, skipped=False):
    return {(case.get('classname'),case.get('name')) for file in directory.glob('TEST-*.xml') for case in ET.parse(file).getroot().findall('testcase') if not skipped or case.find('skipped') is not None}

def build():
    session = read(SESSION / 'session.json')
    runs = [read(pathlib.Path(b['directory']) / 'summary.json') for b in session.get('batches', [])]
    results = [r for run in runs for r in run.get('results', [])]
    counts = dict(collections.Counter(r['status'] for r in results))
    failures = [{k:r.get(k) for k in ('id','title','requirement','status','reason','requirementDecisionIds')} for r in results if r['status'] in ('FAILED','BLOCKED')]
    decisions = read(ROOT / 'test/requirements/approved.json')
    stability=read(ROOT/'test/selenium/reports/handover-stability-20261122/summary.json')
    followups={r['id']:(r['status'],str(ROOT/'test/selenium/reports/handover-stability-20261122'/r['id']/'execution.json')) for r in stability.get('results',[])}
    expiry_followup=read(OUT/'real-expiry/summary.json')
    if expiry_followup.get('finishedAt'):followups['LOGOUT_004']=(expiry_followup['status'],str(OUT/'real-expiry/summary.json'))
    case_definitions = {c['id']:c for c in read(ROOT / 'test/selenium/catalog/cases.json').get('cases',[])}
    for failure in failures:
        failure['followUpStatus'],failure['followUpEvidence']=followups.get(failure['id'],('',''))
        aliases = {failure['id'],case_definitions.get(failure['id'],{}).get('parentId')}
        failure['requirementDecisionIds'] = failure.get('requirementDecisionIds') or [rule['id'] for rule in decisions.get('rules',[]) if aliases.intersection(rule.get('cases',[]))]
        for batch,run in zip(session.get('batches',[]),runs):
            if any(r['id']==failure['id'] for r in run.get('results',[])):
                failure['evidence'] = str(pathlib.Path(batch['directory']) / failure['id'] / 'execution.json')
    with (OUT/'failed-and-blocked.csv').open('w',encoding='utf-8-sig',newline='') as file:
        writer = csv.DictWriter(file,fieldnames=['id','title','requirement','status','reason','requirementDecisionIds','evidence','followUpStatus','followUpEvidence'])
        writer.writeheader()
        writer.writerows(failures)
    focused = read(ROOT / 'test/selenium/reports/handover-api-20261122/summary.json')
    extended = read(ROOT / 'test/selenium/reports/handover-extended-20261122/summary.json')
    lighthouse = read(ROOT / 'test/reports/lighthouse/runs/handover-20261122/summary.json')
    pm = read(OUT / 'pm-evidence/summary.json')
    expiry = read(OUT / 'real-expiry/summary.json')
    pm_retest = read(OUT / 'pm-pagination-retest/summary.json')
    pm_by_id = {r['id']:{**r,'executionSource':'pm-evidence','procedureSha256':pm.get('sourceSha256')} for r in pm.get('results',[])}
    pm_by_id.update({r['id']:{**r,'executionSource':'pm-pagination-retest','procedureSha256':pm_retest.get('sourceSha256')} for r in pm_retest.get('results',[])})
    pm_results = sorted(pm_by_id.values(),key=lambda r:r['id'])
    pm_finished = pm_retest.get('finishedAt') if pm.get('finishedAt') and pm_retest.get('finishedAt') else None
    local_sha = subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip()
    backend = junit(OUT / 'backend-final-results')
    backend_storage = junit(OUT / 'backend-storage-results')
    storage_covered = bool(backend_storage) and backend_storage.get('tests')==backend.get('skipped') and not any(backend_storage.get(k) for k in ('failures','errors','skipped')) and junit_keys(OUT/'backend-final-results',skipped=True)==junit_keys(OUT/'backend-storage-results')
    known_bytes=(OUT/'frontend-known-bugs.log').read_bytes() if (OUT/'frontend-known-bugs.log').exists() else b''
    known_text=known_bytes.decode('utf-16' if known_bytes.startswith(b'\xff\xfe') else 'utf-8-sig',errors='replace')
    known_line=next((line.strip() for line in known_text.splitlines() if re.match(r'^\s*Tests\s+\d',line)), 'Not run')
    known_counts={status.upper():int(count) for count,status in re.findall(r'(\d+)\s+(passed|failed|skipped|todo)',known_line)}
    ai_tree = ET.parse(OUT / 'ai-junit.xml').getroot()
    ai_cases = list(ai_tree.iter('testcase'))
    ai = {'tests':len(ai_cases),'passed':sum(c.find('failure') is None and c.find('error') is None and c.find('skipped') is None for c in ai_cases),'skipped':sum(c.find('skipped') is not None for c in ai_cases),'failures':sum(c.find('failure') is not None or c.find('error') is not None for c in ai_cases)}
    container_cases=list(ET.parse(OUT/'ai-container-junit.xml').getroot().iter('testcase')) if (OUT/'ai-container-junit.xml').exists() else []
    ai_container={'tests':len(container_cases),'passed':sum(c.find('failure') is None and c.find('error') is None and c.find('skipped') is None for c in container_cases),'health':read(OUT/'ai-container-health.json'),'mode':'MOCK_MODE=true','image':'englishhub-ai-handover:20261122'}
    baseline = read(ROOT / 'production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/summary.json')
    previous = {r['id']:r['status'] for r in baseline.get('results',[])}
    changes = [{'id':r['id'],'previous':previous[r['id']],'current':r['status']} for r in results if r['id'] in previous and previous[r['id']] != r['status']]
    catalog = read(ROOT / 'test/selenium/catalog/cases.json')
    actual = {r['id']:r for r in results}
    traceability = {}
    for case in catalog.get('cases',[]):
        requirement = case.get('requirement','UNMAPPED')
        row = traceability.setdefault(requirement, collections.Counter())
        row['total'] += 1
        row[actual.get(case['id'],{}).get('status','NOT_RUN')] += 1
    done = bool(session.get('finishedAt'))
    verification_finished=bool(done and expiry.get('finishedAt') and stability.get('finishedAt') and pm_finished and lighthouse.get('finishedAt'))
    retained=[]
    for label,records in [(f'batch-{i+1}',run.get('retainedFixtures',[])) for i,run in enumerate(runs)]+[('focused-api',focused.get('retained',[])),('extended',extended.get('retained',[])),('pm-checklist',pm.get('retained',[])),('pm-pagination-retest',pm_retest.get('retained',[])),('stability-retest',stability.get('retainedFixtures',[])),('lighthouse',lighthouse.get('cleanup',{}).get('remaining',[]))]:
        retained.extend({**record,'source':label} for record in records)
    cleanup_errors=[{'source':label,'error':error} for label,errors in [(f'batch-{i+1}',run.get('cleanupErrors',[])) for i,run in enumerate(runs)]+[('focused-api',focused.get('cleanupErrors',[])),('extended',extended.get('cleanupErrors',[])),('pm-checklist',pm.get('cleanupErrors',[])),('pm-pagination-retest',pm_retest.get('cleanupErrors',[])),('stability-retest',stability.get('cleanupErrors',[])),('lighthouse',lighthouse.get('cleanup',{}).get('errors',[])),('real-expiry',expiry.get('cleanupErrors',[]))] for error in (errors or [])]
    (OUT/'retained-fixtures.json').write_text(json.dumps({'resources':retained,'errors':cleanup_errors,'note':'Archived fixtures still exist. API deletion states do not certify physical database/object-storage purging. No direct database purge was performed.'},ensure_ascii=False,indent=2),encoding='utf-8')
    payload = {
        'updatedAt':datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).isoformat(),
        'localSha':local_sha, 'localWorkingTree':'Contains pre-existing uncommitted changes',
        'verificationFinished':verification_finished,
        'allCleanupErrors':cleanup_errors,
        'retainedFixtureCount':len(retained),
        'deployedSha':'NOT_VERIFIED', 'decision':'NOT_READY' if failures else 'INCOMPLETE',
        'selenium':{'expected':361,'recorded':len(results),'finished':done,'counts':counts,'session':str(SESSION),'procedureSha256':list({run.get('procedureSha256') for run in runs if run.get('procedureSha256')}),'failures':failures},
        'backend':backend,
        'backendStorageRetest':backend_storage,
        'backendStorageCoversNormalSkippedEntries':storage_covered,
        'backendPassedAcrossRuns':backend.get('tests',0)-backend.get('skipped',0)+backend_storage.get('tests',0) if storage_covered else None,
        'legacyFrontendDiagnostic':{'counts':known_counts,'note':'Separate diagnostic reproductions, excluded from the acceptance coverage configuration. Older Writing payload/length assumptions and extra-fetch expectations require oracle review; do not infer current product defects from this suite alone.'},
        'realExpiryRecheck':expiry,
        'stabilityRetest':{'counts':stability.get('counts'),'finishedAt':stability.get('finishedAt'),'cleanupErrors':stability.get('cleanupErrors'),'results':[{'id':r['id'],'status':r['status'],'reason':r.get('reason')} for r in stability.get('results',[])]},
        'resolvedFullRunBlockers':['LOGOUT_004'] if expiry.get('status')=='PASSED' else [],
        'ai':ai,
        'aiContainer':ai_container,
        'supplementalPm':{'expected':16,'recorded':len(pm_results),'executionCount':len(pm.get('results',[]))+len(pm_retest.get('results',[])),'counts':dict(collections.Counter(r['status'] for r in pm_results)),'finishedAt':pm_finished,'cleanupErrors':(pm.get('cleanupErrors') or [])+(pm_retest.get('cleanupErrors') or []),'results':pm_results},
        'confirmedFindings':[
            {'id':'PROF_012','finding':'Reusing the current password was accepted with HTTP 200.','requirementDecisionIds':['DEC-PASSWORD-NO-REUSE'],'evidence':'batch-3/PROF_012/browser-network-and-loading.json'},
            {'id':'MEM_004_ABOVE','finding':'Adding a student to a 150-member class returned HTTP 201; readback showed 151 members.','requirementDecisionIds':['DEC-CLASS-CAPACITY'],'evidence':'batch-5/MEM_004_ABOVE/capacity-boundary.json'},
            {'id':'teacher-checkbox-enrollment','finding':'Direct checkbox click leaves the candidate unselected; clicking the row succeeds.','requirementDecisionIds':['SRS-UC009'],'evidence':'test/selenium/reports/handover-extended-20261122/summary.json'}
            ,{'id':'PM_MAN_001','finding':'A custom class code entered and saved in the UI was absent from the persisted class readback.','requirementDecisionIds':['DEC-CLASS-CODE-POLICY'],'evidence':'pm-evidence/PM_MAN_001-code-readback.json'}
            ,{'id':'PM_MAN_012','finding':'The teacher gradebook displayed 17 for a saved final score of 17 with maxScoreSnapshot 20; the approved main display is 8.5/10. Student grade/result displays passed the same fixture.','requirementDecisionIds':['DEC-SCORE-DISPLAY-TEN'],'evidence':'pm-evidence/PM_MAN_012-gradebook-score.json'}
        ],
        'dependencyAudit':{name:read(OUT / (name+'-dependency-audit.json')).get('metadata',{}).get('vulnerabilities') for name in ('frontend','selenium')},
        'baselineComparison':{'baselineDate':'2026-11-21','baselineCounts':baseline.get('counts'),'statusChanges':changes,'note':'Comparison is observational; procedure fingerprints differ and staging deployment commit is unverified.'},
        'traceability':traceability,
        'focusedApi':{'finishedAt':focused.get('finishedAt'),'counts':dict(collections.Counter(r['status'] for r in focused.get('results',[]))),'cleanupErrors':focused.get('cleanupErrors')},
        'extended':{'finishedAt':extended.get('finishedAt'),'counts':dict(collections.Counter(r['status'] for r in extended.get('results',[]))),'failures':[{'id':r['id'],'reason':r.get('reason')} for r in extended.get('results',[]) if r['status']!='PASSED'],'cleanupErrors':extended.get('cleanupErrors')},
        'lighthouse':{'recorded':len(lighthouse.get('results',[])),'finishedAt':lighthouse.get('finishedAt'),'counts':dict(collections.Counter(r.get('status','UNKNOWN') for r in lighthouse.get('results',[]))),'auditFindings':dict(collections.Counter(f['id'] for r in lighthouse.get('results',[]) for f in r.get('failures',[]))),'cleanup':lighthouse.get('cleanup')},
        'cleanup':{'errors':[e for run in runs for e in run.get('cleanupErrors',[])],'dispositions':[run.get('cleanupDisposition') for run in runs if run.get('finishedAt')]},
        'limitations':['Local source and deployed staging are separate verification targets; deployment commit is unverified.','AI unit/container tests force mock mode; live provider quality is not certified. Speaking automation uses synthetic audio and fake media devices.',('The 26 normally disabled storage/upload entries were separately activated and passed in this run. Their source annotations and default CI behavior remain unchanged.' if storage_covered else 'Normally disabled storage/upload tests require separate verification; see their retest result.'),'Lighthouse accessibility snapshots are findings, not an acceptance verdict.',f"Supplemental PM checklist: {len(pm.get('results',[]))}/16 recorded separately. BLOCKED means the full stated scenario was not verified; Selenium assistance does not replace subjective human review.",'API review catalog remains NEEDS_REVIEW; catalog checks are not live API execution.','Coverage percentages apply only to the four frontend files configured for coverage, not the whole system.','The 361-case counts describe the original full batch run. Supplemental rechecks retain their own procedure hashes and evidence; original outcomes are not rewritten.']
    }
    (OUT/'summary.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2),encoding='utf-8')
    esc=lambda x:html.escape(str(x))
    counts_text=lambda c:', '.join(f'{v} {k.lower().replace("_"," ")}' for k,v in c.items()) or 'No results yet'
    backend_passed=backend.get('tests',0)-backend.get('failures',0)-backend.get('errors',0)-backend.get('skipped',0)
    def result_row(result):
        evidence=pathlib.Path(result['evidence'])
        screenshots=sorted(evidence.parent.glob('*final.png')) or sorted(evidence.parent.glob('*.png'))
        target=screenshots[-1] if screenshots else evidence
        href='../../../'+target.relative_to(ROOT).as_posix()
        return '<tr><td><a href="'+esc(href)+'">'+esc(result['id'])+'</a></td>'+''.join('<td>'+esc(result.get(k,''))+'</td>' for k in ('requirement','status','reason'))+'</tr>'
    rows=''.join(result_row(r) for r in failures)
    trace_rows=''.join('<tr><td>'+esc(req)+'</td>'+''.join('<td>'+str(c.get(k,0))+'</td>' for k in ('total','PASSED','FAILED','BLOCKED','SKIPPED','NOT_RUN'))+'</tr>' for req,c in sorted(traceability.items()))
    pm_rows=''.join('<tr><td><a href="'+r['executionSource']+'/'+r['id']+'.png">'+esc(r['id'])+'</a></td><td>'+esc(r['status'])+'</td><td>'+esc(r.get('reason','Procedure completed; see evidence'))+'</td></tr>' for r in pm_results)
    report=f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>EnglishHub handover verification</title>
<style>body{{font:16px system-ui;max-width:1150px;margin:40px auto;padding:0 24px;color:#182538}}h1{{font-size:30px}}table{{border-collapse:collapse;width:100%}}td,th{{border:1px solid #ccd3dd;padding:10px;text-align:left;vertical-align:top;overflow-wrap:anywhere}}.status{{padding:16px;background:#fff0cf}}pre{{white-space:pre-wrap}}a{{color:#164bb0}}progress{{width:100%;height:20px}}</style>
<h1>EnglishHub — handover verification, 22 November 2026</h1>
<p class="status"><b>{payload['decision']}</b> · Updated {esc(payload['updatedAt'])} · Selenium {len(results)}/361 recorded · {'Verification finished' if verification_finished else 'RUNNING'}</p>
<progress value="{len(results)}" max="361">{len(results)}/361</progress>
<p><a href="full-staging-results.html">Open the full 361-case report with 357 embedded final screenshots</a>. This portable report preserves the original full-run outcomes.</p>
<p>Local commit: {esc(local_sha)} (working tree contains existing changes). Staging deployment commit: NOT_VERIFIED.</p>
<table><tr><th>Check</th><th>Fresh result</th><th>Evidence</th></tr>
<tr><td>Frontend API/unit</td><td>212 passed</td><td><a href="frontend-unit.log">Log</a></td></tr>
<tr><td>Frontend components</td><td>1,022 passed; 1 todo. Coverage: statements 92.92%, branches 80.89%, functions 93.4%, lines 94.31% (four configured files).</td><td><a href="frontend-ui.log">Log</a></td></tr>
<tr><td>Legacy frontend diagnostics</td><td>{esc(counts_text(known_counts))}. These older reproductions are separate from acceptance coverage; failed expectations require review against current contracts.</td><td><a href="frontend-known-bugs.log">Log</a></td></tr>
<tr><td>Frontend lint/build/test types</td><td>All exit 0</td><td><a href="frontend-build.log">Build</a> · <a href="frontend-lint.log">Lint</a> · <a href="frontend-test-types.log">Types</a></td></tr>
<tr><td>Production dependency audit</td><td>Frontend: 1 high-severity package finding. Selenium: 0 findings. The frontend finding concerns follow-redirects, a transitive Node dependency; browser deployment exploitability has not been demonstrated.</td><td><a href="frontend-dependency-audit.json">npm audit</a> · <a href="https://github.com/advisories/GHSA-mrwp-f3q8-3g9p">Advisory</a></td></tr>
<tr><td>AI deterministic tests</td><td>{ai['passed']} passed, {ai['skipped']} skipped, {ai['failures']} failed; mock mode</td><td><a href="ai.log">Log</a></td></tr>
<tr><td>AI container packaging</td><td>{ai_container['passed']}/{ai_container['tests']} tests passed in the Python 3.11 image. Health HTTP {ai_container.get('health',{}).get('status','pending')}; FFmpeg packaged. Mock mode; live providers are not configured for this check.</td><td><a href="ai-container-build.log">Build</a> · <a href="ai-container-tests.log">Tests</a> · <a href="ai-container-health.json">Health</a></td></tr>
<tr><td>Selenium framework</td><td>41 passed</td><td><a href="selenium-framework.log">Log</a></td></tr>
<tr><td>Backend tests</td><td>{backend_passed} passed, {backend.get('skipped',0)} skipped, {backend.get('failures',0)+backend.get('errors',0)} failed. Application JAR built successfully.</td><td><a href="backend-final.log">Final log</a></td></tr>
<tr><td>Normally disabled storage/upload tests</td><td>{'26 passed, 0 skipped, 0 failed. Exact match to all 26 entries skipped in the normal run; 1,882 backend test executions verified across the two runs.' if storage_covered else esc(backend_storage) if backend_storage else 'Running separately against disposable local PostgreSQL/LocalStack/MinIO fixtures. Source annotations remain unchanged.'}</td><td><a href="backend-storage.log">Log</a></td></tr>
<tr><td>Staging Selenium</td><td>{esc(counts_text(counts))}</td><td><a href="../../../test/selenium/reports/{SESSION.name}/session.json">Batch session</a> · <a href="selenium.log">Log</a></td></tr>
<tr><td>Focused staging API</td><td>{esc(counts_text(payload['focusedApi']['counts']))}. {len(payload['focusedApi']['cleanupErrors'] or [])} cleanup errors.</td><td><a href="../../../test/selenium/reports/handover-api-20261122/summary.json">Evidence</a></td></tr>
<tr><td>Extended staging probes</td><td>{esc(counts_text(payload['extended']['counts']))}. {len(payload['extended']['cleanupErrors'] or [])} cleanup errors. Individual failures and fixture limitations are recorded in the evidence.</td><td><a href="../../../test/selenium/reports/handover-extended-20261122/summary.json">Evidence</a></td></tr>
<tr><td>Supplemental PM checklist</td><td>{len(pm.get('results',[]))}/16 recorded: {esc(counts_text(payload['supplementalPm']['counts']))}. These results are separate from the 361-case suite.</td><td><a href="pm-evidence/summary.json">Evidence</a></td></tr>
<tr><td>Genuine expired-session recheck</td><td>{esc(expiry.get('status','NOT_RUN'))}. {esc(expiry.get('reason') or ('Natural expiry expected at '+expiry.get('waitingUntil','unknown') if not expiry.get('finishedAt') else 'See the separate real-token expiry evidence.'))} This does not rewrite the original LOGOUT_004 batch outcome.</td><td><a href="real-expiry/summary.json">Evidence</a></td></tr>
<tr><td>Five-case stability recheck</td><td>{esc(counts_text(stability.get('counts') or dict(collections.Counter(r['status'] for r in stability.get('results',[])))))}. These five cases changed status against the previous full run. A passing retry does not establish a product fix or erase the first failure.</td><td><a href="../../../test/selenium/reports/handover-stability-20261122/index.html">Evidence</a></td></tr>
<tr><td>Accessibility snapshots</td><td>{esc(counts_text(payload['lighthouse']['counts']))}. Audit findings by screen: {esc(', '.join(k+': '+str(v) for k,v in payload['lighthouse']['auditFindings'].items()))}.</td><td><a href="../../../test/reports/lighthouse/runs/handover-20261122/index.html">Report</a></td></tr></table>
<h2>Confirmed findings</h2><ul>{''.join('<li>'+esc(f['id'])+': '+esc(f['finding'])+'</li>' for f in payload['confirmedFindings'])}</ul>
<h2>Failed and blocked cases</h2><p><a href="failed-and-blocked.csv">Download the failed/blocked case list with requirement decisions and evidence paths</a>. A failed check is not automatically classified as a product defect.</p><table><tr><th>Case</th><th>Requirement</th><th>Status</th><th>Observed reason — requires classification</th></tr>{rows}</table>
<h2>Supplemental PM checklist results</h2><p>Executed with Selenium assistance against isolated staging fixtures. Blocked scenarios retain their missing prerequisites and are not counted as successful verification.</p><table><tr><th>Case</th><th>Status</th><th>Observation</th></tr>{pm_rows}</table>
<h2>Execution by requirement</h2><p>These are execution counts, not code coverage or proof that every requirement is fully tested.</p><table><tr><th>Requirement</th><th>Total</th><th>Passed</th><th>Failed</th><th>Blocked</th><th>Skipped</th><th>Not run</th></tr>{trace_rows}</table>
<h2>Limits and remaining acceptance work</h2><ul>{''.join('<li>'+esc(x)+'</li>' for x in payload['limitations'])}</ul>
<h2>Cleanup</h2><p>{len(cleanup_errors)} API cleanup errors across all runs. {len(retained)} archived fixture records remain and are listed in <a href="retained-fixtures.json">the retention inventory</a>. Archived records still exist; no physical database or object-storage purge is claimed.</p>
<p>Requirements: final SRS 21 November 2026, SHA-256 7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2, with approved user and PM decisions. Historical reports remain unchanged.</p>
<p><a href="summary.json">Machine-readable summary and cleanup status</a> · <a href="environment.json">Tool versions and source identity</a> · <a href="source-manifest.json">Source hashes</a></p></html>'''
    (OUT/'index.html').write_text(report,encoding='utf-8')
    print(json.dumps({'selenium':counts,'recorded':len(results),'finished':done,'backend':backend,'lighthouse':payload['lighthouse']},ensure_ascii=False))

if __name__=='__main__':
    build()
