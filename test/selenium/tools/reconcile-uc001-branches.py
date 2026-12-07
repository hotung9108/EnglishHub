"""Explicit UC001 source-to-assertion review; no case-count coverage inference."""
import hashlib
import json
from pathlib import Path
from PIL import Image

repo = Path(__file__).resolve().parents[3]
root = repo / 'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
baseline = root / 'pc-2026-12-03T09-25-58-021Z/srs-branch-checklist.json'
source = json.loads(baseline.read_text(encoding='utf-8'))
success = ['LOGIN_001', 'LOGIN_023', 'LOGIN_024']
locked = ['LOGIN_004', 'LOGIN_028_LOCKED_TEACHER', 'LOGIN_028_LOCKED_ADMIN']
validation = ['LOGIN_005', 'LOGIN_006', 'LOGIN_007', 'LOGIN_008']
mapping = {
    'UC001-MAIN-01': (success, 'open() opens /login without token; submit() types actual credentials for each role.'),
    'UC001-MAIN-02': (success, 'submit() clicks the real login submit control.'),
    'UC001-MAIN-03': (validation, 'required() checks native validity flags, nonempty browser validation message, no submit event and no token.'),
    'UC001-MAIN-04': (success + locked, 'identity() verifies API acceptance, exact ID/email/role and ACTIVE; lockedRole()/rejection() checks locked fixture and refusal.'),
    'UC001-MAIN-05': (success, 'dashboard() checks token and role URL; identity() calls /users/me using the browser token and checks exact role/identity.'),
    'UC001-MAIN-06': (success, 'dashboard() verifies the role-specific URL and visible main/navigation.'),
    'UC001-ALTERNATIVE-01': (['LOGIN_002', 'LOGIN_003', 'LOGIN_026_STUDENT'], 'rejection() checks generic credential error, /login and no token; retryLogin() corrects the password on the same form and verifies actual browser identity.'),
    'UC001-ALTERNATIVE-02': (locked, 'rejection() requires a locked-account error, login URL and no authentication token for all three roles.'),
    'UC001-POSTCONDITION-01': (success, 'authenticated-identity.json records HTTP200 and exact ACTIVE role/identity using the browser session.')
}
code_paths = ['cases/01-auth-profile/uc001/auth.cases.js', 'common/flows/support/common/auth.js']
current_hashes = {p: hashlib.sha256((repo / 'test/selenium' / p).read_bytes()).hexdigest() for p in code_paths}
latest = {}
for p in root.glob('*/summary.json'):
    summary = json.loads(p.read_text(encoding='utf-8'))
    for case in summary['results']:
        if case['id'] not in set(success + locked + validation + ['LOGIN_002', 'LOGIN_003', 'LOGIN_026_STUDENT']):
            continue
        key = (summary['device'], case['id'])
        if key not in latest or case.get('finishedAt', '') > latest[key][1].get('finishedAt', ''):
            latest[key] = (p.parent, case, summary)

rows = []
for branch in [b for b in source['items'] if b['uc'] == 'UC001']:
    cases, rationale = mapping[branch['branchId']]
    for device in ['pc', 'tablet', 'mobile']:
        evidence = []
        for case_id in cases:
            found = latest.get((device, case_id))
            entry = dict(caseId=case_id, status='NOT_EXECUTED', evidenceVerified=False)
            if found:
                run, case, summary = found
                entry.update(status=case['status'], run=run.name, execution=f'{run.name}/{case_id}/execution.json',
                             finishedAt=case.get('finishedAt'), deployment=summary.get('deployment'),
                             procedureSha256=summary['source']['procedureSha256'], screenshots=case.get('screenshots', []))
                fingerprints = json.loads((run / 'procedure-files.json').read_text(encoding='utf-8'))['files']
                entry['reviewedSourceMatchesExecutionHashes'] = all(fingerprints.get(p) == current_hashes[p] for p in code_paths)
                geometry = True
                for photo in case.get('screenshots', []):
                    if 'fullpage' in photo:
                        continue
                    with Image.open(run / photo) as im:
                        geometry &= im.size == (summary['profile']['width'], summary['profile']['height'])
                entry['geometryVerified'] = geometry
                identity_valid = True
                if case_id in success or case_id == 'LOGIN_026_STUDENT':
                    identity_file = run / case_id / 'authenticated-identity.json'
                    identity_valid = identity_file.exists()
                    if identity_valid:
                        identity = json.loads(identity_file.read_text(encoding='utf-8'))
                        expected_role = {'LOGIN_001': 'ADMIN', 'LOGIN_023': 'TEACHER', 'LOGIN_024': 'STUDENT', 'LOGIN_026_STUDENT': 'STUDENT'}[case_id]
                        identity_valid = identity['status'] == 200 and identity['body']['role'] == expected_role and identity['body']['status'] == 'ACTIVE'
                entry['identityReadbackVerifiedWhereApplicable'] = identity_valid
                entry['evidenceVerified'] = (case['status'] == 'PASSED' and bool(case.get('screenshots')) and geometry and identity_valid and entry['reviewedSourceMatchesExecutionHashes'])
            evidence.append(entry)
        rows.append(dict(branchId=branch['branchId'], requirement=branch['requirement'], device=device,
                         reviewedAssertion=rationale, mandatoryCaseIds=cases, evidence=evidence,
                         status='SCOPED_EXECUTION_EVIDENCE_VERIFIED' if all(e['evidenceVerified'] for e in evidence) else 'NOT_VERIFIED',
                         currentReleaseAcceptance='NOT_VERIFIED', all35UseCases='NOT_VERIFIED'))
out = dict(uc='UC001', source=str(baseline.relative_to(root)), sourceSrsSha256=source['sha256'],
           reviewedCodeSha256=current_hashes, rows=rows,
           limits=['Historical execution evidence is bound to its own deployment asset, timestamp and procedure hash. Deployed commit is not verified.',
                   'This verifies explicit UC001 flow assertions and screenshot geometry, not manual visual review of every screenshot.',
                   'Post-login authorization for every resource is an additional security scope, not silently treated as a UC001 SRS flow.',
                   'Any missing role/mandatory case keeps the whole branch-device group NOT_VERIFIED.'])
(root / 'UC001_BRANCH_EVIDENCE.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
lines = ['# UC001 — đối chiếu từng bước SRS và bằng chứng', '',
         'Đối chiếu chín mục SRS × ba cấu hình. `SCOPED_EXECUTION_EVIDENCE_VERIFIED` chỉ xác nhận assertion và artifact trong các lượt có phiên bản công bố; chưa nghiệm thu release hiện tại, chưa review trực quan mọi ảnh và chưa phủ mọi tài nguyên sau đăng nhập.', '',
         '| Nhánh SRS | Cấu hình | Bằng chứng bắt buộc đã xác minh | Trạng thái | Còn thiếu/cần rà |',
         '|---|---|---:|---|---|']
for row in rows:
    missing = ', '.join(e['caseId'] + ':' + e['status'] for e in row['evidence'] if not e['evidenceVerified']) or '—'
    lines.append(f"| {row['branchId']} | {row['device']} | {sum(e['evidenceVerified'] for e in row['evidence'])}/{len(row['evidence'])} | {row['status']} | {missing} |")
lines += ['', 'Chi tiết expected, assertion đã review, hash source, URL artifact và từng ca: [JSON](UC001_BRANCH_EVIDENCE.json). Không suy PASS từ số ca hay số ảnh. Đọc riêng dấu nhận diện triển khai của từng ca; không gộp các phiên bản thành một kết luận release.', '',
          'Mọi endpoint/quyền truy cập sau login thuộc kiểm thử phân quyền bổ sung; thiếu ma trận toàn tài nguyên không được che đi, nhưng cũng không tự bổ sung nội dung đó vào chín bước SRS UC001.']
(root / 'UC001_BRANCH_EVIDENCE.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(json.dumps(dict(branchDeviceGroups=len(rows), scopedEvidenceVerified=sum(r['status'] == 'SCOPED_EXECUTION_EVIDENCE_VERIFIED' for r in rows), notVerified=sum(r['status'] == 'NOT_VERIFIED' for r in rows))))
