import json, hashlib
from pathlib import Path
from collections import Counter
ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent
SEL = ROOT / "test/selenium"
def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))
catalog = read(SEL/"catalog/cases.json")["cases"]
history = read(ROOT/"production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/summary.json")
ids = [c["id"] for c in catalog]
assert len(ids) == len(set(ids)) == 361
assert set(ids) == {c["id"] for c in history["results"]}
raw = {}
sources = {}
paths = list((SEL/"reports/final-srs-full-20261121").rglob("summary.json")) + list((SEL/"reports/final-srs-scr002-20261121").rglob("summary.json"))
for path in paths:
    if path.parent.name == "combined":
        continue
    run = read(path)
    if not isinstance(run, dict):
        continue
    for c in run.get("results", []):
        raw.setdefault(c["id"], []).append((path, c, run.get("procedureSha256")))
    sources[str(path.relative_to(ROOT))] = hashlib.sha256(path.read_bytes()).hexdigest()
rows, missing, mismatch = [], [], []
for c in history["results"]:
    candidates = [(p,r,h) for p,r,h in raw.get(c["id"],[]) if r.get("status")==c["status"] and r.get("finishedAt")==c.get("finishedAt")]
    if not candidates:
        mismatch.append(c["id"])
        continue
    p,r,h = candidates[0]
    links = [p.parent / name for name in r.get("screenshots",[]) + r.get("evidence",[])]
    absent = [str(x.relative_to(ROOT)) for x in links if not x.is_file()]
    missing += absent
    rows.append({"id":c["id"],"status":c["status"],"rawSummary":str(p.relative_to(ROOT)),"procedureSha256":h,"finishedAt":r.get("finishedAt"),"evidenceFiles":len(links),"missingEvidence":absent,"definitionMatchesHistory":all(str(c.get(k)).replace("Abc12345", "[REDACTED]").replace("Abc1234", "[REDACTED]")==str(next(x for x in catalog if x["id"]==c["id"]).get(k)).replace("Abc12345", "[REDACTED]").replace("Abc1234", "[REDACTED]") for k in ["title","steps","expected"])})
result={"catalogCount":len(ids),"matchedRawResults":len(rows),"counts":dict(Counter(x["status"] for x in rows)),"missingEvidence":missing,"unmatchedResults":mismatch,"definitionDifferences":[x["id"] for x in rows if not x["definitionMatchesHistory"]],"sourceSummaryHashes":sources,"rows":rows,"scope":"Read-only audit of historical staging execution; not a new live run"}
(OUT/"history-audit.json").write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf-8")
print(json.dumps({k:v for k,v in result.items() if k!="rows"},ensure_ascii=False))
assert not missing and not mismatch

