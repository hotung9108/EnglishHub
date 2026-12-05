"""Check links/identity between immutable checkpoint metadata and its state JSON."""
import json
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[3]/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
checked=[]
for run in root.iterdir():
    if not run.is_dir() or not (run/'summary.json').exists():continue
    for path in run.glob('*/named-state-*.json'):
        state=json.loads(path.read_text(encoding='utf-8'));issues=[]
        evidence=run/state['stateEvidence']
        if not evidence.exists():issues.append('MISSING_STATE_JSON')
        else:
            stored=json.loads(evidence.read_text(encoding='utf-8'))
            for key in ['identity','url','viewport']:
                if stored.get(key)!=state.get(key):issues.append('STATE_REFERENCE_'+key.upper()+'_MISMATCH')
        for key in ['screenshot','fullpage']:
            if not state.get(key) or not (run/state[key]).exists():issues.append('MISSING_'+key.upper())
        if state.get('screenshot') and (run/state['screenshot']).exists():
            with Image.open(run/state['screenshot']) as im:
                if im.size!=(state['viewport']['width'],state['viewport']['height']):issues.append('VIEWPORT_IMAGE_SIZE_MISMATCH')
        checked.append(dict(path=path.relative_to(root).as_posix(),label=state['label'],identity=state.get('identity'),issues=issues))
report=dict(states=len(checked),flagged=sum(bool(x['issues']) for x in checked),results=checked,
            limits='A reference mismatch may be a historical repeated-label overwrite; retain both raw screenshots and metadata, do not silently repair history. File/identity consistency does not replace visual review or functional assertions.')
(root/'named-state-integrity.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(dict(states=report['states'],flagged=report['flagged'],examples=[x for x in checked if x['issues']][:4])))
