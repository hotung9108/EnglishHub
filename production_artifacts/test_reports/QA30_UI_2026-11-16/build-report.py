import hashlib, json, re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
REPORTS = ROOT / 'test/selenium/reports'
main_name = 'srs-2026-11-16T12-39-05-110Z'
main = json.loads((REPORTS / main_name / 'summary.json').read_text(encoding='utf-8'))
supplements = []
for folder in sorted(REPORTS.glob('qa30-ui-2026-11-16T*')):
    path = folder / 'summary.json'
    if path.exists():
        supplements.append((folder.name, json.loads(path.read_text(encoding='utf-8'))))
cases = json.loads((HERE / 'qase-case-snapshot.json').read_text(encoding='utf-8'))
source_files = ['frontend/src/App.tsx', *[f'frontend/src/pages/StudentAssignment{x}.tsx' for x in ['Overview','Writing','Speaking','Reading','Listening']], 'frontend/src/components/assignments/ExamStepper.tsx', 'frontend/src/utils/studentQuiz.utils.ts', 'test/selenium/batch3/run-batch3.js', 'test/selenium/tools/qa30-ui-acceptance.mjs']
audit = []
for name in source_files:
    data = (ROOT/name).read_bytes()
    audit.append({'path':name,'sha256':hashlib.sha256(data).hexdigest()})
(HERE/'source-manifest.json').write_text(json.dumps(audit,indent=2),encoding='utf-8')
component = json.loads((HERE/'component-tests.json').read_text(encoding='utf-8'))
lines = ['# QA-30 — UI coverage and acceptance report', '',
    'Date: 16 November 2026 (Asia/Saigon). Card: https://trello.com/c/SOAP7i4O. Qase run: https://app.qase.io/run/EAM/dashboard/29.', '',
    '**Decision: NOT ACCEPTED / keep QA-30 open.** All five entry pages and ExamStepper exist, and a fresh four-skill attempt completes successfully. This does not establish 100% functional coverage. Reproduced failures and unresolved test/specification differences remain.', '',
    '## Evidence and scope', '',
    '- Local source: `develop`, HEAD `ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a`, with pre-existing uncommitted changes. Source hashes are in `source-manifest.json`; existing user work was preserved.',
    '- Live target: staging.hotung9108.me / api-staging.hotung9108.me/api/v1. Frontend HTTP 200 and unauthenticated API HTTP 401 passed connectivity checks.',
    '- Deployed frontend observed during four-skill test: `assets/index-D48xMHjm.js`. Bundle identity is not proof of a Git commit match.',
    '- FE-07 and FE-08 were read on Trello; both are in Done (Sprint 2). FE-07 developer comment links the student frontend branch. Existing FE-47, FE-49, FE-50 and FE-74 handoffs were reviewed. This session did not obtain a new direct developer conversation; previous confirmation checklist remains historical.',
    '- Requirements: docs/core/01.SRS.md UC15–21, docs/core/03.TP.md, Qase cases EAM-4751–4778, current Selenium catalog and developer handoffs.',
    '- Later clarification: `D:/ki7/prj1/outputs/MANUAL_ISSUES_2026-11-16/dac-ta-da-chot.md`, SHA256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`: unlimited Listening replays; 20 Writing words is an AI-grading prerequisite, not a universal submission limit. Do not invent a replay limit or min/max submission validation.', '',
    '## Coverage matrix', '',
    '| Requirement | Source / route | Verified behavior | Remaining acceptance gaps |',
    '|---|---|---|---|',
    '| UC15 Overview | StudentAssignmentOverview.tsx; `/student/assignments/:id/overview` | Detail page, closed assignment, history and start; DO_001,002,020,021. | DO_019: CTA remains enabled after maxSubmissions=2 and two completed attempts; no third attempt was submitted. |',
    '| UC16 Writing | StudentAssignmentWriting.tsx; `/student/assignments/:id` and `/student/assignments/writing/:id` | 50-word counter, LocalStorage draft survives reload, invalid-file rejection, PDF uploads to READY; all four-skill text submission persisted as a document. | Qase draft readback expects server draftText, unlike LocalStorage contract. Word boundary oracle remains unresolved; default 150 is display behavior, not approved universal validation. DOCX/oversize boundary not separately verified live. |',
    '| UC17 Speaking | StudentAssignmentSpeaking.tsx; `/student/assignments/speaking/:id` | Real MediaRecorder using browser fake microphone, playback, re-record, denied permission, READY audio upload; DO_006–008 and four-skill case. | No physical microphone or pronunciation/AI quality claim. Qase expects separate save-draft/import MP3/WAV actions absent from current UI. Size boundary not verified. |',
    '| UC18 Reading | StudentAssignmentReading.tsx; `/student/assignments/reading/:id` | Short answers and multi-skill module submission; MCQ component tests and separate live MCQ checks recorded below. | Highlight click has no effect (live failure and source lacks handler). No separate save-draft action. Three unanswered questions submitted without confirmation. Only MULTIPLE_CHOICE and SHORT_ANSWER are supported by studentQuiz.utils.ts; TFNG/Matching require scope resolution. |',
    '| UC19 Listening | StudentAssignmentListening.tsx; `/student/assignments/listening/:id` | Actual audio time advances; short answers and multi-skill submission; player loading/seek/retry covered by component tests. | No separate save-draft action. Replay limit in card is outdated: agreed behavior is unlimited. Audio error recovery not separately forced on staging. |',
    '| UC20–21 / Stepper | ExamStepper.tsx plus skill pages | One attempt Reading → Writing → Speaking → Listening; parent stays IN_PROGRESS until final part, then SUBMITTED; four persisted answers, document/audio READY. | Later modules are enabled immediately, unlike sequential-lock FE-49 handoff. First probe failed that lock assumption; rerun removed lock from the chain oracle and explicitly records accessibility, without treating locking as passed. Review header currently navigates to Overview; a dedicated pre-submit review/confirmation contract still needs acceptance reconciliation. |', '',
    '## Fresh execution results', '',
    f'Component tests: **{component["numPassedTests"]}/{component["numTotalTests"]} passed**, {component["numFailedTests"]} failed. These use mocked API/media in jsdom and do not replace live storage or microphone checks. jsdom emitted unimplemented media-method warnings; exit code was 0.', '',
    f'Main Selenium run: **{main["counts"]}** across {main["total"]} cases. DO_017 was not selected because the current catalog records the agreed auto-submit scope exclusion. Raw DO_012 remains BLOCKED in this runner, but later clarification resolves replay limiting as out of scope; its historical result is not rewritten.', '',
    '| Case | Raw result | Observed reason |', '|---|---|---|']
for r in main['results']:
    reason = r.get('reason','All implemented assertions completed.').replace('|','/').replace('\n',' ')
    lines.append(f'| {r["id"]} | {r["status"]} | {reason} |')
lines += ['', '### Supplementary live checks (all execution attempts retained)', '', '| Run | Check | Result | Reason |', '|---|---|---|---|']
for name, run in supplements:
    for r in run['results']:
        reason=r.get('reason','All implemented assertions completed.').replace('|','/').replace('\n',' ')
        lines.append(f'| {name} | {r["id"]} | {r["status"]} | {reason} |')
lines += ['', 'The first MCQ probe used the sidebar-navigation helper for a detail URL, so it failed before opening an editor. This was an automation error, not a product defect. The helper call was corrected to normal browser navigation and both cases were rerun. Earlier failures are preserved above. Do not aggregate reruns as additional functional coverage.', '',
    '## Findings and disposition', '',
    '1. **Submission confirmation missing:** DO_010,013,014 reproduce submission without the required confirmation. DO_010 network evidence shows module POST 200 and final submission POST 200 despite three unanswered questions. Existing related issues #183, #232 and #356; no duplicate issue created.',
    '2. **Attempt-limit UI:** DO_019 completes attempts 1 and 2 with distinct IDs and timestamps, but the final CTA remains enabled. This proves the UI mismatch; it does not prove backend permits attempt 3.',
    '3. **Highlight:** QA30-HIGHLIGHT selects actual passage text and clicks the visible button; no highlight markup is created. Source button has no handler. Treat as a card acceptance gap; SRS UC18 itself only specifies passage/questions, so PM should reconcile optional scope.',
    '4. **Draft/save and scope mismatch:** DO_009/011 fail before save because the requested action does not exist. This is not proof that normal Reading/Listening final submission is broken: the four-skill flow succeeds. Qase expects server draft persistence and imported audio UI beyond current implementation.',
    '5. **Automation quality:** do not use legacy Batch 3 percentage as acceptance. It hardcodes class/assignment IDs (including assignment 1/default Writing 5), uses screenshots without business assertions for multiple cases, and maps several Qase IDs to the wrong cases. For example local UC21-STU-001 uses 4771, but Qase 4771 is UC21-STU-003 (edit protection); correct submit-success ID is 4769. No legacy runner was executed against shared hardcoded data.',
    '6. **Status transitions:** DO_023 is BLOCKED after real teacher grading; stable stages and API COMPLETED were observed, but intermediate SUBMITTED/GRADING labels need a defined trigger/mapping. Do not call it passed or a confirmed product defect.', '',
    '## Test plan and acceptance gate', '',
    'Use dedicated staging accounts/classes and fresh assignments; API prepares fixtures and reads results, while business actions use Selenium. Capture UI screenshots and exact submission/module IDs. Check successful persistence, failure non-mutation, draft restoration, media denial, answer changes, limits, duplicate submit and network interruption. Keep recording-device simulation separate from physical-microphone and AI-quality acceptance.', '',
    '| Area | Executable plan | Gate |', '|---|---|---|',
    '| UC15 | DO_001/002/019/020/021; compare UI limits/history with API | Fix enabled CTA after configured limit; repeat exact boundary. |',
    '| UC16 | DO_003/004/005, QA30-WORD50, QA30-PDF | Confirm draft contract and configured word/file limits; add DOCX and size-boundary live run. |',
    '| UC17 | DO_006/007/008; four-skill upload | Agree recorder-only versus imported audio/draft; physical microphone if required. |',
    '| UC18 | DO_009/010/015/018, QA30-READING-MCQ, QA30-HIGHLIGHT | Fix missing confirmation; agree save-draft, Highlight, TFNG/Matching scope. |',
    '| UC19 | DO_011/012, QA30-LISTENING-MCQ; four-skill and player component tests | Preserve unlimited replay; agree draft semantics and test retry on live audio failures. |',
    '| UC20–23 | DO_013–023 excluding DO_017; QA30-FOUR-SKILL | Reconcile review/confirmation and sequential lock, intermediate state mapping. |', '',
    'Qase run 29 uses existing IDs resolved by current case titles/steps, not legacy numeric offsets. Full case definitions not executed remain untested or blocked with explicit reasons; partial assertions do not yield a full-case PASS. See `qase-sync.json` for exact published results and coverage limits.', '',
    'Close QA-30 only after product fixes/scope decisions and corresponding retests establish all agreed acceptance criteria. Existing developer Done cards establish historical delivery, not current full acceptance. No production code was changed, and no commit/push/PR was performed.', '',
    '## Reproduce and evidence', '',
    '```powershell', 'cd D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium',
    'node remake/run.js DO_001 DO_002 DO_003 DO_004 DO_005 DO_006 DO_007 DO_008 DO_009 DO_010 DO_011 DO_012 DO_013 DO_014 DO_015 DO_016 DO_018 DO_019 DO_020 DO_021 DO_022 DO_023',
    'node tools/qa30-ui-acceptance.mjs', '```', '',
    'Configured QA bootstrap credentials must already be available locally; never include credentials/tokens/presigned URLs in shared evidence. Full scripts support their existing local .env loader.', '',
    f'- Main full HTML, screenshots, network and API readbacks: `test/selenium/reports/{main_name}/index.html`.',
    '- Supplementary folders listed above contain `index.html`, per-case PNG/JSON, `api-log.json`, fixture journal and cleanup reports.',
    '- `component-tests.json` contains local component results; `source-manifest.json` records source hashes.',
    '- Cleanup soft-deleted run-owned assignments/users and removed memberships. Class resources that the API archives remain retained data, explicitly listed in each cleanup.json; no database purge was performed. Main cleanup has no errors. Supplementary cleanup status is retained in its raw report.', '',
    '## Existing Qase acceptance definitions (reviewed snapshot)', '', '| Qase ID | Case |', '|---|---|']
for c in cases: lines.append(f'| EAM-{c["id"]} | {c["title"]} |')
(HERE/'QA30-REPORT.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print(json.dumps({'report':str(HERE/'QA30-REPORT.md'),'mainCounts':main['counts'],'supplementRuns':len(supplements)}))
