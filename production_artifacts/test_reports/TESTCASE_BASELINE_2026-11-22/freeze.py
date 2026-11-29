import concurrent.futures
import hashlib
import json
from pathlib import Path
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent
def read(p):
    return json.loads((ROOT / p).read_text(encoding='utf-8'))
def write(name, value):
    (OUT / name).write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding='utf-8')

catalog = read('test/selenium/catalog/cases.json')
manual = read('test/manual/pm-decisions-2026-11-21/cases.json')['cases']
register = read('test/requirements/approved.json')
assert len(catalog['cases']) == 361
assert len(manual) == 16
assert not register['pendingDecisionIds']
ids = [c['id'] for c in catalog['cases']] + [c['id'] for c in manual]
assert len(set(ids)) == 377

def get_comments(number):
    result = subprocess.run(['gh', 'api', f'repos/hotung9108/EnglishHub/issues/{number}/comments', '--paginate'], capture_output=True, encoding='utf-8', check=True)
    comments = json.loads(result.stdout)
    return {'issue': number, 'pmComments': [dict(url=c['html_url'], updatedAt=c['updated_at'], body=c['body']) for c in comments if c['user']['login'] == 'hotung9108']}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    live = list(pool.map(get_comments, [339, 340, 343, 347, 351, 352, 358, 360, 372]))
assert all(x['pmComments'] for x in live)
write('pm-comments-current.json', live)

rows = []
for kind, cases in [('SELENIUM', catalog['cases']), ('PM_SUPPLEMENT', manual)]:
    for case in cases:
        decisions = set(case.get('requirementDecisionIds', []))
        for rule in register['rules']:
            if case['id'] in rule.get('cases', []) + rule.get('manualCases', []):
                decisions.add(rule['id'])
        rows.append({**{k: case.get(k) for k in ['id', 'requirement', 'title', 'precondition', 'steps', 'expected']}, 'kind': kind, 'scope': 'EXCLUDED' if case.get('scopeExclusion') else 'IN_SCOPE', 'scopeExclusion': case.get('scopeExclusion'), 'requirementDecisionIds': sorted(decisions)})
write('cases-frozen.json', rows)
paths = [ROOT / 'test/selenium/catalog/cases.json', ROOT / 'test/manual/pm-decisions-2026-11-21/cases.json']
paths += sorted((ROOT / 'test/requirements').rglob('*'))
paths += sorted((ROOT / 'test/selenium/cases').rglob('*.js'))
paths += sorted((ROOT / 'test/selenium/common').rglob('*.js'))
paths = sorted(set(p for p in paths if p.is_file()))
manifest = {str(p.relative_to(ROOT)).replace('\\', '/'): hashlib.sha256(p.read_bytes()).hexdigest() for p in paths}
write('manifest.json', {'createdAt': datetime.now(timezone.utc).isoformat(), 'baselineId': 'EH-TC-2026-11-22-v1', 'decision': 'FROZEN_FOR_TEST_EXECUTION', 'seleniumCatalog': 361, 'seleniumInScope': 357, 'excluded': 4, 'pmSupplement': 16, 'pendingBusinessDecisions': [], 'files': manifest})
assert sum(r['scope'] == 'EXCLUDED' for r in rows) == 4
assert all(c['precondition'] and c['steps'] and c['expected'] for c in rows)
print(json.dumps({'baseline': 'EH-TC-2026-11-22-v1', 'definitions': len(rows), 'sourceFilesHashed': len(manifest), 'liveIssuesChecked': len(live), 'validation': 'PASSED'}))
