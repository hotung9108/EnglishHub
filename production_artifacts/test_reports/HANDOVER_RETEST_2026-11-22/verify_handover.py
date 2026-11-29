"""Verify report completeness/integrity, separately from product readiness."""
import hashlib
import json
import pathlib
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
from build_report import OUT, ROOT, SESSION, build, read

build()
summary=read(OUT/'summary.json')
session=read(SESSION/'session.json')
catalog=read(ROOT/'test/selenium/catalog/cases.json')
results=[r for b in session['batches'] for r in read(pathlib.Path(b['directory'])/'summary.json')['results']]
assert session.get('finishedAt') and all(b['state']=='COMPLETE' for b in session['batches'])
assert len(results)==361 and len({r['id'] for r in results})==361
assert {r['id'] for r in results}=={c['id'] for c in catalog['cases']}
assert len(summary['selenium']['procedureSha256'])==1
assert summary['backendPassedAcrossRuns']==1882
assert summary['ai']['passed']==194 and summary['ai']['failures']==0 and summary['ai']['skipped']==0
assert summary['aiContainer']['passed']==194 and summary['aiContainer']['health']['status']==200
assert summary['supplementalPm']['recorded']==16 and summary['supplementalPm']['finishedAt']
assert summary['realExpiryRecheck'].get('finishedAt'), 'Wait until the real-expiry check has finished and cleaned up'
assert not summary['cleanup']['errors']
assert summary['verificationFinished'] and not summary['allCleanupErrors']
assert summary['stabilityRetest']['finishedAt']
manifest=read(OUT/'source-manifest.json')
mismatches=[name for name,digest in manifest.items() if not (ROOT/name).exists() or hashlib.sha256((ROOT/name).read_bytes()).hexdigest()!=digest]
assert not mismatches, f'Tested source changed during verification: {mismatches}'
class Links(HTMLParser):
    def __init__(self):super().__init__();self.links=[]
    def handle_starttag(self,tag,attrs):
        if tag=='a':self.links.extend(v for k,v in attrs if k=='href' and v)
links=Links();links.feed((OUT/'index.html').read_text(encoding='utf-8'))
broken=[href for href in links.links if not urlsplit(href).scheme and not href.startswith('#') and not (OUT/unquote(urlsplit(href).path)).resolve().exists()]
assert not broken, f'Broken local evidence links: {broken}'
verification={'artifactIntegrity':'PASSED','productReadiness':summary['decision'],'fullSuiteCases':len(results),'procedureSnapshots':len(summary['selenium']['procedureSha256']),'sourceFilesUnchanged':len(manifest),'localLinksChecked':len(links.links),'brokenLinks':broken,'fullSuiteCounts':summary['selenium']['counts'],'supplementalPmCounts':summary['supplementalPm']['counts'],'realExpiryStatus':summary['realExpiryRecheck']['status']}
(OUT/'verification.json').write_text(json.dumps(verification,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(verification,ensure_ascii=False))
