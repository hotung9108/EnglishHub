"""Reconcile original SRS branches with current capture evidence, without inferring coverage."""
import argparse
import csv
import hashlib
import json
import pathlib
import re
import subprocess

root = pathlib.Path(__file__).resolve().parents[3]
parser = argparse.ArgumentParser()
parser.add_argument('run', type=pathlib.Path)
args = parser.parse_args()
out = args.run.resolve()
source = root / 'test/requirements/sources/final-srs-2026-11-21/text.txt'
text = source.read_text(encoding='utf-8')
sections = list(re.finditer(r'Mã Use case\s+(UC\d{3})\s+Tên Use case\s+', text))
assert len(sections) == 35, f'Expected 35 actual specifications, got {len(sections)}'
catalog = json.loads((root / 'test/selenium/catalog/cases.json').read_text(encoding='utf-8'))['cases']
summary = json.loads((out / 'summary.json').read_text(encoding='utf-8'))
extracts, branches = {}, []
for i, match in enumerate(sections):
    uc = match.group(1)
    caption = re.search(r'Bảng\s+\d+\s*:\s*Đặc tả', text[match.end():])
    assert caption, f'Missing closing caption for {uc}'
    end = match.end() + caption.start()
    body = text[match.start():end]
    extracts[uc] = body
    name = text[match.end():].splitlines()[0].strip()
    for kind, start_marker, end_marker in [
        ('MAIN', r'Dòng sự\s*kiện\s*chính', r'Các dòng sự\s*kiện\s*phụ|Hậu điều kiện'),
        ('ALTERNATIVE', r'Các dòng sự\s*kiện\s*phụ', r'Hậu điều kiện'),
        ('POSTCONDITION', r'Hậu điều kiện', r'\Z')
    ]:
        start = re.search(start_marker, body)
        if not start:
            branches.append(dict(uc=uc, name=name, branchId=f'{uc}-{kind}-SOURCE-REVIEW', kind=kind, requirement='Không tự suy diễn; cần review định dạng nguồn', sourceStatus='SOURCE_REVIEW_REQUIRED', evidenceStatus='NOT_VERIFIED', evidence=[]))
            continue
        tail = body[start.end():]
        stop = re.search(end_marker, tail)
        chunk = tail[:stop.start()] if stop else tail
        # Preserve wrapped lines. Each numbered step / bullet is a traceability item.
        points = re.split(r'(?m)(?=^\d+\.\s|^-\s|^•\s)', chunk.strip())
        for n, point in enumerate(filter(str.strip, points), 1):
            branches.append(dict(uc=uc, name=name, branchId=f'{uc}-{kind}-{n:02}', kind=kind, requirement=re.sub(r'\s+', ' ', point).strip(), sourceStatus='EXTRACTED_REQUIRES_SEMANTIC_REVIEW', evidenceStatus='NOT_VERIFIED', evidence=[], candidateCases=[c['id'] for c in catalog if c['requirement'] == uc and not c.get('scopeExclusion')]))
(out / 'srs-uc-extracts.json').write_text(json.dumps(extracts, ensure_ascii=False, indent=2), encoding='utf-8')
(out / 'srs-branch-checklist.json').write_text(json.dumps(dict(source=str(source.relative_to(root)), sha256=hashlib.sha256(source.read_bytes()).hexdigest(), note='Extraction is not semantic acceptance. Each branch requires explicit evidence mapping; case presence does not verify it.', items=branches), ensure_ascii=False, indent=2), encoding='utf-8')
with (out / 'srs-branch-checklist.csv').open('w', newline='', encoding='utf-8-sig') as f:
    writer = csv.DictWriter(f, fieldnames=['uc','name','branchId','kind','requirement','sourceStatus','evidenceStatus'])
    writer.writeheader()
    writer.writerows({k: item[k] for k in writer.fieldnames} for item in branches)
issues = subprocess.run(['gh','issue','list','--repo','hotung9108/EnglishHub','--state','open','--limit','100','--json','number,title,url,updatedAt'], cwd=root, check=True, capture_output=True, text=True, encoding='utf-8')
(out / 'github-open-issues.json').write_text(issues.stdout, encoding='utf-8')
print(json.dumps(dict(ucs=len(extracts), sourceItems=len(branches), results=len(summary['results']), evidenceStatus='NOT_VERIFIED_UNTIL_MAPPED')))
