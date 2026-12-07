"""Resume unstarted capture batches, preserving the original queue and history."""
import ctypes
import argparse
import datetime as dt
import json
import pathlib
import shutil
import subprocess
import time
import urllib.error
import urllib.request

repo = pathlib.Path(__file__).resolve().parents[3]
root = repo / 'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
parser = argparse.ArgumentParser()
parser.add_argument('--plan', default='resume-20261204-plan-v2.json')
parser.add_argument('--state', default='resume-20261204-state.json')
parser.add_argument('--min-free-mib', type=int, default=1024)
parser.add_argument('--min-phys-mib', type=int, default=1500)
cli_args = parser.parse_args()
plan_path = (root / cli_args.plan).resolve()
state_path = (root / cli_args.state).resolve()
assert plan_path.parent == root.resolve() and state_path.parent == root.resolve(), 'Keep queue files within the campaign root'
plan = json.loads(plan_path.read_text(encoding='utf-8'))
assert not state_path.exists(), 'Do not overwrite a previous resume execution'
state = dict(plan=plan_path.name, startedAt=dt.datetime.now(dt.timezone.utc).isoformat(), status='RUNNING', tasks=[])

def save():
    temp = state_path.with_suffix('.tmp')
    temp.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding='utf-8')
    temp.replace(state_path)

def workers():
    script = "@(Get-CimInstance Win32_Process -Filter \"name = 'node.exe'\" | Where-Object { $_.CommandLine -match 'test[\\\\/]selenium[\\\\/]tools[\\\\/]capture-35uc\\.mjs' } | Select-Object -ExpandProperty ProcessId) | ConvertTo-Json -Compress"
    raw = subprocess.check_output(['powershell','-NoProfile','-Command',script], text=True).strip()
    return json.loads(raw) if raw else []

def available_memory():
    class MemoryStatus(ctypes.Structure):
        _fields_ = [('length', ctypes.c_ulong), ('load', ctypes.c_ulong)] + [(n, ctypes.c_ulonglong) for n in ['totalPhysical', 'availablePhysical', 'totalCommit', 'availableCommit', 'totalVirtual', 'availableVirtual', 'extendedVirtual']]
    info = MemoryStatus()
    info.length = ctypes.sizeof(info)
    assert ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(info))
    commit_mib = info.availableCommit // 1048576
    c_free_mib = shutil.disk_usage('C:\\').free // 1048576
    effective_commit_mib = commit_mib + max(0, c_free_mib - 256)
    return dict(physicalMiB=info.availablePhysical // 1048576, commitMiB=commit_mib, cFreeMiB=c_free_mib, effectiveCommitMiB=effective_commit_mib)

def api_tunnel_healthy():
    req = urllib.request.Request(
        'https://api-staging.hotung9108.me/api/v1/auth/login',
        data=b'{}',
        headers={'Content-Type': 'application/json', 'User-Agent': 'EnglishHub-QA-Queue/1.0'},
        method='POST',
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return (resp.status < 500, f'HTTP {resp.status}')
    except urllib.error.HTTPError as exc:
        return (exc.code < 500, f'HTTP {exc.code}')
    except Exception as exc:
        return (False, str(exc))

save()
for task in plan['tasks']:
    assert not workers(), 'A capture worker is still live; do not overlap browser batches'
    if (root / 'STOP_RESUME_QUEUE').exists():
        state['status'] = 'STOPPED_AT_TASK_BOUNDARY'
        break
    if shutil.disk_usage(root).free < cli_args.min_free_mib * 1024 * 1024:
        state['status'] = f'DEFERRED_STORAGE_BELOW_{cli_args.min_free_mib}_MIB'
        break
    state['availableMemory'] = available_memory()
    if state['availableMemory']['physicalMiB'] < cli_args.min_phys_mib or state['availableMemory']['effectiveCommitMiB'] < 1200:
        state['status'] = 'DEFERRED_MEMORY'
        break
    tunnel_ok, tunnel_detail = api_tunnel_healthy()
    if not tunnel_ok:
        state['status'] = 'DEFERRED_API_TUNNEL_OFFLINE'
        state['tunnelDetail'] = tunnel_detail
        break
    logs = root / 'jobs'
    stamp = dt.datetime.now(dt.timezone.utc).strftime('%Y%m%d-%H%M%S')
    stdout = logs / f"resume-{task['id']}-{stamp}.stdout.log"
    stderr = logs / f"resume-{task['id']}-{stamp}.stderr.log"
    cmd_args = [shutil.which('node'), 'test/selenium/tools/capture-35uc.mjs', f"--device={task['device']}", f"--cases-from={task['selection']}"]
    if task.get('journeys'):
        cmd_args.append('--journeys')
    if task.get('uiAudit'):
        cmd_args.append('--ui-audit')
    record = dict(task=task, startedAt=dt.datetime.now(dt.timezone.utc).isoformat(), stdout=str(stdout), stderr=str(stderr), status='RUNNING')
    with stdout.open('w', encoding='utf-8') as out, stderr.open('w', encoding='utf-8') as err:
        process = subprocess.Popen(cmd_args, cwd=repo, stdout=out, stderr=err, creationflags=subprocess.CREATE_NO_WINDOW)
        record['pid'] = process.pid
        state['tasks'].append(record)
        save()
        last_refresh = 0
        while process.poll() is None:
            record['lastProcessPollAt'] = dt.datetime.now(dt.timezone.utc).isoformat()
            record['processAlive'] = True
            save()
            if time.monotonic() - last_refresh >= 120:
                subprocess.run([shutil.which('python'), 'test/selenium/tools/build-uc35-gallery.py'], cwd=repo, capture_output=True)
                last_refresh = time.monotonic()
            time.sleep(5)
        record.update(exitCode=process.returncode, processAlive=False)
    starts = [json.loads(line) for line in stdout.read_text(encoding='utf-8').splitlines() if line.startswith('{')]
    start = next((x for x in starts if x.get('event') == 'START'), None)
    finished = next((x for x in starts if x.get('event') == 'FINISHED'), None)
    if not start:
        record['status'] = 'NO_START_RECORD'
        state['status'] = 'DEFERRED_NEEDS_REVIEW'
        break
    run = pathlib.Path(start['output'])
    summary = json.loads((run / 'summary.json').read_text(encoding='utf-8'))
    record.update(run=run.name, counts=summary.get('counts'), results=len(summary['results']), total=summary['total'], cleanupErrors=summary.get('cleanupErrors', []), status='EXECUTION_RECORDED')
    save()
    if not finished or summary.get('setupError') or summary.get('interruption') or summary.get('cleanupErrors'):
        state['status'] = 'DEFERRED_NEEDS_REVIEW'
        break
else:
    state['status'] = 'QUEUE_RECORDED_NOT_FULL_COVERAGE_ACCEPTANCE'
state['endedAt'] = dt.datetime.now(dt.timezone.utc).isoformat()
save()
subprocess.run([shutil.which('python'), 'test/selenium/tools/build-uc35-gallery.py'], cwd=repo, capture_output=True)
