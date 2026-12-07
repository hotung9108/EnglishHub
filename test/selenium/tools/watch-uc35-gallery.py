"""Refresh the local review gallery while explicitly named runs execute.

The interval schedules report maintenance, never proves business synchronization.
This watcher starts no browser, retries no test and changes no product data.
"""
import argparse
import json
import pathlib
import subprocess
import sys
import time
from datetime import datetime, timezone

root=pathlib.Path(__file__).resolve().parents[3]
folder=root/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
p=argparse.ArgumentParser();p.add_argument('runs',nargs='+');p.add_argument('--hours',type=float,default=8);args=p.parse_args()
for name in args.runs:
    path=(folder/name).resolve()
    assert path.parent==folder.resolve() and (path/'summary.json').exists()
deadline=time.monotonic()+args.hours*3600
while time.monotonic()<deadline:
    try:
        states=[]
        for name in args.runs:
            data=json.loads((folder/name/'summary.json').read_text(encoding='utf-8'))
            states.append(dict(run=name,results=len(data['results']),total=data['total'],terminal=bool(data.get('finishedAt') or (folder/name/'interruption.json').exists())))
        result=subprocess.run([sys.executable,str(root/'test/selenium/tools/build-uc35-gallery.py')],cwd=root,capture_output=True,text=True,encoding='utf-8')
        if result.returncode:raise RuntimeError(result.stderr[-600:])
        state=dict(at=datetime.now(timezone.utc).isoformat(),runs=states,gallery=json.loads(result.stdout))
        (folder/'gallery-watch-status.json').write_text(json.dumps(state,ensure_ascii=False,indent=2),encoding='utf-8')
        print(json.dumps(state,ensure_ascii=True),flush=True)
        if all(s['terminal'] for s in states):break
    except (OSError,ValueError,RuntimeError) as error:
        # A producer can be halfway through summary.json; keep last valid output.
        print(json.dumps(dict(event='READ_RETRY_NEXT_INTERVAL',error=str(error)[:600])),flush=True)
    time.sleep(30)
