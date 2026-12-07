"""Read-only source/Qase comparison. Writes audit artifacts, never changes Qase or test results."""
import argparse, csv, hashlib, json, re, subprocess
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DEFAULT = ROOT / "production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130"

def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))

def csv_write(path, rows):
    if not rows:
        return
    with path.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)

def redact_test_data(value):
    if value and re.search(r'password|mật khẩu|bearer|token|secret|api[_ -]?key', str(value), re.I):
        return '[REDACTED: credential-bearing test data; review in source]'
    return value

def build(snapshot_path, out):
    snapshot = read(snapshot_path)
    remote = snapshot["cases"]
    ids = [c["id"] for c in remote]
    expected = snapshot["project"]["counts"]["cases"]
    if len(ids) != expected or len(set(ids)) != expected:
        raise ValueError("Snapshot incomplete or contains duplicate IDs")
    suites = {s["id"]: s for s in snapshot["suites"]}
    catalog = read(ROOT / "test/selenium/catalog/cases.json")
    index = read(ROOT / "test/selenium/catalog/case-index.json")
    mapping = read(ROOT / "test/selenium/integrations/qase/mapping.json")["cases"]
    mapped = {value: key for key, value in mapping.items()}
    local = {c["id"]: c for c in catalog["cases"]}
    semantic_path = out / "uc-semantic-review.json"
    semantic = {c["uc"]: c for c in read(semantic_path).get("useCases", [])} if semantic_path.exists() else {}
    executions = {}
    execution_runs = []
    for folder in sorted((ROOT / "test/selenium/reports").glob("coverage-audit*-20261130")):
        summary_file = folder / "summary.json"
        if not summary_file.exists():
            continue
        run = read(summary_file)
        execution_runs.append(dict(path=str(summary_file.relative_to(ROOT)), runId=run.get("runId"), counts=run.get("counts"),
                                   cleanupDisposition=run.get("cleanupDisposition"), complete=bool(run.get("finishedAt")),
                                   executionComplete=run.get("complete"), finishedAt=run.get("finishedAt"),
                                   procedureSha256=run.get("procedureSha256")))
        for case in run.get("results", []):
            previous = executions.get(case["id"])
            if previous is None or case.get("startedAt", "") > previous.get("startedAt", ""):
                executions[case["id"]] = dict(case, executionSource=str(summary_file.relative_to(ROOT)))
    inventory = []
    rows = []
    findings = []
    cloud_by = {c["id"]: c for c in remote}
    data_path = snapshot_path.with_name("qase-test-data.json")
    cloud_data = {c["id"]: c for c in read(data_path)["cases"]} if data_path.exists() else {}
    for c in remote:
        ancestors, current, visited = [], c["suite_id"], set()
        while current in suites:
            if current in visited:
                raise ValueError("Suite ancestry cycle")
            visited.add(current)
            s = suites[current]
            ancestors.append(s["title"])
            current = s["parent_id"]
        if c["id"] in mapped:
            entry = local[mapped[c["id"]]]
            category = "OUT_OF_SCOPE" if entry.get("scopeExclusion") else "SUPPLEMENTAL_DEEP" if c["suite_id"] == 320 else "CURRENT_SELENIUM"
        elif any(re.search(r"archive|nháp|lưu trữ", title, re.I) for title in ancestors):
            category = "ARCHIVE"
        elif c["suite_id"] in (317, 318, 319):
            category = "CURRENT_UNIT_INTEGRATION"
        elif c["suite_id"] in (314, 315, 320):
            category = "SUPPLEMENTAL"
        elif 218 in visited:
            category = "API_DEFINITIONS"
        elif 227 in visited:
            category = "LEGACY_NFR"
        else:
            category = "UNCLASSIFIED_REVIEW_REQUIRED"
        source = re.search(r"Local source:\s*([^\s]+)", c.get("description") or "")
        source_path = source.group(1).split("::")[0] if source else ""
        file_exists = (ROOT / source_path).is_file() if source_path else None
        inventory.append(dict(qaseId=c["id"], title=c["title"], suiteId=c["suite_id"], category=category,
                              suitePath=" / ".join(reversed(ancestors)), automation=c["automation"],
                              source=source_path, sourceExists=file_exists, steps=len(c["steps"])))
        if source_path and not file_exists:
            findings.append(dict(kind="SOURCE_MISSING", qaseId=c["id"], localId="", detail=source_path))
        if (category == "CURRENT_UNIT_INTEGRATION" or c["suite_id"] == 320) and c["automation"] != 2:
            findings.append(dict(kind="AUTOMATION_METADATA", qaseId=c["id"], localId=mapped.get(c["id"], ""), detail="Executable source exists or is catalogued; cloud automation is not Automated(2)."))
    for case_id, qid in mapping.items():
        q = cloud_by.get(qid)
        c = local[case_id]
        structural = "MATCH" if q and ("[" + case_id + "]") in q["title"] else "MISSING_OR_ID_TITLE_DRIFT"
        source = index[case_id].get("sourceFile") or ""
        code = (ROOT / "test/selenium" / source).read_text(encoding="utf-8") if source and (ROOT / "test/selenium" / source).is_file() else ""
        decisions = c.get("requirementDecisionIds", [])
        executed = executions.get(case_id, {})
        rows.append(dict(localId=case_id, qaseId=qid, requirement=c.get("requirement"), structural=structural,
                         source=source, executable=bool(code), scope="OUT_OF_SCOPE" if c.get("scopeExclusion") else "ACTIVE",
                         cloudSuite=q["suite_id"] if q else "", cloudAutomation=q["automation"] if q else "",
                         localPrecondition=c.get("precondition", ""), localTestData=redact_test_data(c.get("testData", "")),
                         cloudPrecondition=q.get("preconditions") if q else "",
                         cloudTestData=json.dumps(cloud_data.get(qid, {}).get("data", []), ensure_ascii=False),
                         localSteps=c.get("steps", ""), localExpected=c.get("expected", ""),
                         cloudSteps=json.dumps(q["steps"], ensure_ascii=False) if q else "",
                         semanticStatus="MANUAL_ASSERTION_REVIEW_REQUIRED", decisionIds=";".join(decisions),
                         execution=executed.get("status", "NOT_RUN_IN_THIS_AUDIT"),
                         executionSource=executed.get("executionSource", ""),
                         acceptanceRevision="DEPLOYED_SHA_NOT_VERIFIED"))
        if structural != "MATCH":
            findings.append(dict(kind=structural, qaseId=qid, localId=case_id, detail="Inspect mapping/title"))
    uc_rows = []
    for n in range(1, 36):
        uc = "UC" + str(n).zfill(3)
        cases = [c for c in catalog["cases"] if uc in (c.get("requirement") or "")]
        active = [c for c in cases if not c.get("scopeExclusion")]
        # This is a design inventory only. Each semantic facet is reviewed in UC_SEMANTIC_REVIEW.md.
        reviewed = semantic.get(uc, {}).get("facets", {})
        def facet(key):
            if isinstance(reviewed, dict):
                return reviewed.get(key, {}).get("status", "SEE_SEMANTIC_REVIEW")
            return next((f.get("status") for f in reviewed if f.get("facet") == key), "SEE_SEMANTIC_REVIEW")
        uc_rows.append(dict(uc=uc, title=catalog["specs"][uc]["text"].split("Tên Use case")[-1].split("Tác nhân")[0].strip(),
                            catalogCases=len(cases), activeCases=len(active),
                            mapped=sum(c["id"] in mapping for c in active),
                            caseIds=";".join(c["id"] for c in active),
                            designed="YES", implemented="SOURCE_PRESENT" if all(index[c["id"]].get("sourceFile") for c in active) else "PARTIAL",
                            mainFlow=facet("main"), alternatives=facet("alternative"), authorization=facet("permission"),
                            states=facet("state"), postconditions=facet("postcondition"),
                            auditExecuted=sum(c["id"] in executions for c in active),
                            auditPassed=sum(executions.get(c["id"], {}).get("status") == "PASSED" for c in active),
                            executedCurrentVersion="NOT_VERIFIED", acceptedCurrentVersion="NOT_VERIFIED"))
    out.mkdir(parents=True, exist_ok=True)
    csv_write(out / "qase-inventory.csv", inventory)
    csv_write(out / "selenium-sync.csv", rows)
    csv_write(out / "uc-matrix.csv", uc_rows)
    csv_write(out / "sync-findings.csv", findings)
    sha = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
    summary = dict(generatedAt=datetime.now(timezone.utc).isoformat(), localSha=sha, deployedSha="NOT_VERIFIED",
                   snapshotCapturedAt=snapshot["capturedAt"], snapshotSha256=hashlib.sha256(snapshot_path.read_bytes()).hexdigest(),
                   totalQase=len(remote), categories=dict(Counter(x["category"] for x in inventory)),
                   mappedSelenium=len(rows), structuralMatches=sum(x["structural"] == "MATCH" for x in rows),
                   sourceReferences=sum(bool(x["source"]) for x in inventory),
                   missingSourceReferences=sum(x["sourceExists"] is False for x in inventory),
                   findings=dict(Counter(x["kind"] for x in findings)),
                   auditExecutionRuns=execution_runs,
                   latestAuditResults=dict(Counter(c.get("status") for c in executions.values())),
                   semantics="No percentage inferred from counts; see per-UC review and measured NFR evidence.",
                   manualUnitCases="Empty step lists are allowed for source-linked unit tests and do not alone mean missing tests.")
    (out / "sync-summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--snapshot", type=Path, default=DEFAULT / "qase-snapshot.json")
    parser.add_argument("--out", type=Path, default=DEFAULT)
    args = parser.parse_args()
    print(json.dumps(build(args.snapshot, args.out), ensure_ascii=True, indent=2))
