"""Read actual Windows process handles as well as campaign evidence; no writes."""
import ctypes
from ctypes import wintypes
from datetime import datetime,timezone
import json
import pathlib
import re

root=pathlib.Path(__file__).resolve().parents[3]
folder=root/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
kernel=ctypes.WinDLL('kernel32',use_last_error=True)
kernel.OpenProcess.restype=wintypes.HANDLE
kernel.OpenProcess.argtypes=[wintypes.DWORD,wintypes.BOOL,wintypes.DWORD]
kernel.CloseHandle.argtypes=[wintypes.HANDLE]
kernel.GetProcessTimes.argtypes=[wintypes.HANDLE,ctypes.POINTER(wintypes.FILETIME),ctypes.POINTER(wintypes.FILETIME),ctypes.POINTER(wintypes.FILETIME),ctypes.POINTER(wintypes.FILETIME)]
kernel.GetExitCodeProcess.argtypes=[wintypes.HANDLE,ctypes.POINTER(wintypes.DWORD)]
kernel.QueryFullProcessImageNameW.argtypes=[wintypes.HANDLE,wintypes.DWORD,wintypes.LPWSTR,ctypes.POINTER(wintypes.DWORD)]
items=[]
for receipt in sorted((folder/'jobs').glob('*.json')):
    job=json.loads(receipt.read_text(encoding='utf-8-sig'))
    handle=kernel.OpenProcess(0x1000,False,job['pid'])
    state={'job':receipt.name,'pid':job['pid'],'live':False,'identityMatched':False}
    if handle:
        try:
            code=wintypes.DWORD();created=wintypes.FILETIME();exited=wintypes.FILETIME();kern=wintypes.FILETIME();user=wintypes.FILETIME()
            if kernel.GetExitCodeProcess(handle,ctypes.byref(code)) and kernel.GetProcessTimes(handle,ctypes.byref(created),ctypes.byref(exited),ctypes.byref(kern),ctypes.byref(user)):
                stamp=((created.dwHighDateTime<<32)+created.dwLowDateTime)/10000000-11644473600
                when=datetime.fromtimestamp(stamp,timezone.utc)
                expected=datetime.fromisoformat(re.sub(r'(\.\d{6})\d+',r'\1',job['requestedAt'].replace('Z','+00:00')))
                size=wintypes.DWORD(32768);image=ctypes.create_unicode_buffer(size.value)
                kernel.QueryFullProcessImageNameW(handle,0,image,ctypes.byref(size))
                state.update(startedAt=when.isoformat(),image=image.value,live=code.value==259,identityMatched=abs((when-expected).total_seconds())<5 and pathlib.Path(image.value).name.lower()=='node.exe')
        finally:kernel.CloseHandle(handle)
    log=pathlib.Path(job['stdout'])
    if log.exists():
        events=[]
        for line in log.read_text(encoding='utf-8',errors='replace').splitlines():
            try:events.append(json.loads(line))
            except ValueError:pass
        start=next((e for e in events if e.get('event')=='START'),None)
        if start:
            run=pathlib.Path(start['output']).resolve()
            if run.parent==folder.resolve() and (run/'summary.json').exists():
                try:
                    data=json.loads((run/'summary.json').read_text(encoding='utf-8'))
                    state.update(run=run.name,results=len(data['results']),total=data['total'],finishedAt=data.get('finishedAt'),counts=data.get('counts'),stopRequested=(run/'STOP_AFTER_CASE').exists())
                    active=sorted(run.glob('*/execution.json'),key=lambda p:p.stat().st_mtime)
                    if active:
                        case=json.loads(active[-1].read_text(encoding='utf-8'))
                        state['lastCase']={'id':case['id'],'finishedAt':case.get('finishedAt'),'steps':[(e['description'],e.get('status')) for e in case['log'][-2:]]}
                except ValueError:state['summaryRead']='PARTIAL_WRITE_RETRY'
        if events:state['lastEvent']=events[-1].get('event')
    items.append(state)
class MemoryStatus(ctypes.Structure):
    _fields_=[('length',wintypes.DWORD),('load',wintypes.DWORD)]+[(name,ctypes.c_ulonglong) for name in ['totalPhys','availPhys','totalPageFile','availPageFile','totalVirtual','availVirtual','availExtendedVirtual']]
memory=MemoryStatus();memory.length=ctypes.sizeof(memory);kernel.GlobalMemoryStatusEx(ctypes.byref(memory))
print(json.dumps({'at':datetime.now(timezone.utc).isoformat(),'memory':{'loadPercent':memory.load,'availablePhysicalMiB':memory.availPhys//1048576,'availableCommitMiB':memory.availPageFile//1048576},'jobs':items},ensure_ascii=True,indent=2))
