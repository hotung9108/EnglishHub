"""Package only manifest-verified artifacts; do not scoop up stale/unlisted files or .env."""
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[3]
DEST = ROOT / 'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130'

def main():
    manifest = json.loads((DEST / 'ui-audit-results.json').read_text(encoding='utf-8'))
    output = DEST / 'ui-qase-attachments'
    output.mkdir(exist_ok=True)
    bundles = []
    for case in manifest['cases']:
        files = [r for r in manifest['hashes'] if r['path'].startswith('ui-evidence/' + case['id'] + '/')]
        assert files
        target = output / (case['id'] + '.zip')
        with ZipFile(target, 'w', ZIP_DEFLATED) as archive:
            for record in files:
                path = DEST / record['path']
                assert hashlib.sha256(path.read_bytes()).hexdigest() == record['sha256']
                archive.write(path, record['path'])
            archive.writestr('case-manifest.json', json.dumps(case, ensure_ascii=False, indent=2))
            for name in ['UI_REVIEW.md','UI_MANUAL_CASES.md','UI_TECHNIQUES.md']:
                archive.write(DEST / name, name)
        bundles.append({'id': case['id'], 'case_id':case['qaseId'], 'file_path':str(target),
                        'filename':target.name, 'bytes':target.stat().st_size,
                        'sha256':hashlib.sha256(target.read_bytes()).hexdigest()})
    (output / 'manifest.json').write_text(json.dumps(bundles, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'bundles':len(bundles),'bytes':sum(b['bytes'] for b in bundles),
                      'largest':max(b['bytes'] for b in bundles)}))

if __name__ == '__main__':
    main()
