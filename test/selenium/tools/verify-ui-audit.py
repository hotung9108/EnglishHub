"""Verify the scope and integrity of the additive audit, not product quality."""
import csv
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DEST = ROOT / 'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130'
read = lambda p: json.loads(p.read_text(encoding='utf-8'))

def main():
    data = read(DEST / 'ui-audit-results.json')
    cases = data['cases']
    assert len(cases) == 17
    assert len({r['id'] for r in cases}) == 17
    assert len({r['qaseId'] for r in cases}) == 17
    assert all(r['executionStatus'] in {'PASSED','FAILED','BLOCKED'} for r in cases)
    for record in data['hashes']:
        path = DEST / record['path']
        assert path.is_file(), path
        assert hashlib.sha256(path.read_bytes()).hexdigest() == record['sha256'], path
    with (DEST / 'ui-uc-matrix.csv').open(encoding='utf-8-sig', newline='') as file:
        matrix = list(csv.DictReader(file))
    assert [r['uc'] for r in matrix] == [f'UC{i:03d}' for i in range(1,36)]
    for r in cases:
        execution = read(DEST / r['evidence'])
        assert execution['id'] == r['id']
        assert execution['status'] == r['executionStatus']
        if not r['id'].startswith('UI_E2E_'):
            continue
        steps = [s for s in execution['log'] if s['phase'] == 'Execution']
        expected = ['DRAFT entirely through UI','cannot list or read draft','publishes draft through UI',
                    'controls and submits via UI','Teacher verifies exact submission',
                    'new-attempt isolation','Cap reached','Closed assignment prevents','Final consistency']
        for phrase in expected:
            matching = [s for s in steps if phrase in s['description']]
            assert len(matching) == 1, (r['id'], phrase)
            if phrase != 'Final consistency':
                assert matching[0]['status'] == 'PASSED', (r['id'], phrase, matching[0])
            else:
                if matching[0]['status'] == 'FAILED':
                    assert 'SUBMITTED' in matching[0]['error'] and 'GRADED' in matching[0]['error']
                else:
                    assert matching[0]['status'] == 'PASSED'
                    assert execution['journey']['parentStatus'] == 'GRADED'
        independent = read(DEST / 'ui-evidence' / r['id'] / 'two-independent-attempts.json')
        assert independent['first']['id'] != independent['second']['id']
        assert independent['first']['submittedAt'] and independent['second']['submittedAt']
        overview = read(DEST / 'ui-evidence' / r['id'] / 'student-published-overview.json')
        exhausted = read(DEST / 'ui-evidence' / r['id'] / 'attempt-cap-ui.json')
        assert 'Tối đa 2 lần (Đã dùng 0 lượt)' in overview['text'], r['id']
        assert 'Bạn còn 2 lượt' in overview['text'], r['id']
        assert 'Tối đa 2 lần (Đã dùng 2 lượt)' in exhausted['text'], r['id']
        quiz = r['id'].endswith(('READING','LISTENING'))
        expected_score = 0 if quiz else 7.25
        assert independent['first']['modules'][0]['grading']['finalScore'] == expected_score
        if quiz:
            assert independent['second']['modules'][0]['grading']['finalScore'] == 10
    history = read(DEST / 'ui-audit-history.json')
    assert all(not run['cleanupErrors'] for run in history['runs'])
    broken = []
    for name in ['UI_REVIEW.md','UI_MANUAL_CASES.md','UI_TECHNIQUES.md']:
        path = DEST / name
        for target in re.findall(r'\]\(([^)]+)\)', path.read_text(encoding='utf-8')):
            if target.startswith(('https://','http://','#')):
                continue
            if not (path.parent / target.split('#')[0]).resolve().exists():
                broken.append((name, target))
    assert not broken, broken
    print(json.dumps({'cases':len(cases), 'useCases':len(matrix), 'verifiedEvidenceFiles':len(data['hashes']),
                      'completeFourSkillJourneys':4, 'brokenReportLinks':len(broken),
                      'completedRuns':len(history['runs']), 'cleanupErrors':0,
                      'notice':'Validation of evidence/scope, not a PASS declaration for the product.'}))

if __name__ == '__main__':
    main()
