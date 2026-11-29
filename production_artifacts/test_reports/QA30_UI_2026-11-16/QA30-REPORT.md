# QA-30 — UI coverage and acceptance report

Date: 16 November 2026 (Asia/Saigon). Card: https://trello.com/c/SOAP7i4O. Qase run: https://app.qase.io/run/EAM/dashboard/29.

**Decision: NOT ACCEPTED / keep QA-30 open.** All five entry pages and ExamStepper exist, and a fresh four-skill attempt completes successfully. This does not establish 100% functional coverage. Reproduced failures and unresolved test/specification differences remain.

## Evidence and scope

- Local source: `develop`, HEAD `ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a`, with pre-existing uncommitted changes. Source hashes are in `source-manifest.json`; existing user work was preserved.
- Live target: staging.hotung9108.me / api-staging.hotung9108.me/api/v1. Frontend HTTP 200 and unauthenticated API HTTP 401 passed connectivity checks.
- Deployed frontend observed during four-skill test: `assets/index-D48xMHjm.js`. Bundle identity is not proof of a Git commit match.
- FE-07 and FE-08 were read on Trello; both are in Done (Sprint 2). FE-07 developer comment links the student frontend branch. Existing FE-47, FE-49, FE-50 and FE-74 handoffs were reviewed. This session did not obtain a new direct developer conversation; previous confirmation checklist remains historical.
- Requirements: docs/core/01.SRS.md UC15–21, docs/core/03.TP.md, Qase cases EAM-4751–4778, current Selenium catalog and developer handoffs.
- Later clarification: `D:/ki7/prj1/outputs/MANUAL_ISSUES_2026-11-16/dac-ta-da-chot.md`, SHA256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`: unlimited Listening replays; 20 Writing words is an AI-grading prerequisite, not a universal submission limit. Do not invent a replay limit or min/max submission validation.

## Coverage matrix

| Requirement | Source / route | Verified behavior | Remaining acceptance gaps |
|---|---|---|---|
| UC15 Overview | StudentAssignmentOverview.tsx; `/student/assignments/:id/overview` | Detail page, closed assignment, history and start; DO_001,002,020,021. | DO_019: CTA remains enabled after maxSubmissions=2 and two completed attempts; no third attempt was submitted. |
| UC16 Writing | StudentAssignmentWriting.tsx; `/student/assignments/:id` and `/student/assignments/writing/:id` | 50-word counter, LocalStorage draft survives reload, invalid-file rejection, PDF uploads to READY; all four-skill text submission persisted as a document. | Qase draft readback expects server draftText, unlike LocalStorage contract. Word boundary oracle remains unresolved; default 150 is display behavior, not approved universal validation. DOCX/oversize boundary not separately verified live. |
| UC17 Speaking | StudentAssignmentSpeaking.tsx; `/student/assignments/speaking/:id` | Real MediaRecorder using browser fake microphone, playback, re-record, denied permission, READY audio upload; DO_006–008 and four-skill case. | No physical microphone or pronunciation/AI quality claim. Qase expects separate save-draft/import MP3/WAV actions absent from current UI. Size boundary not verified. |
| UC18 Reading | StudentAssignmentReading.tsx; `/student/assignments/reading/:id` | Short answers and multi-skill module submission; MCQ component tests and separate live MCQ checks recorded below. | Highlight click has no effect (live failure and source lacks handler). No separate save-draft action. Three unanswered questions submitted without confirmation. Only MULTIPLE_CHOICE and SHORT_ANSWER are supported by studentQuiz.utils.ts; TFNG/Matching require scope resolution. |
| UC19 Listening | StudentAssignmentListening.tsx; `/student/assignments/listening/:id` | Actual audio time advances; short answers and multi-skill submission; player loading/seek/retry covered by component tests. | No separate save-draft action. Replay limit in card is outdated: agreed behavior is unlimited. Audio error recovery not separately forced on staging. |
| UC20–21 / Stepper | ExamStepper.tsx plus skill pages | One attempt Reading → Writing → Speaking → Listening; parent stays IN_PROGRESS until final part, then SUBMITTED; four persisted answers, document/audio READY. | Later modules are enabled immediately, unlike sequential-lock FE-49 handoff. First probe failed that lock assumption; rerun removed lock from the chain oracle and explicitly records accessibility, without treating locking as passed. Review header currently navigates to Overview; a dedicated pre-submit review/confirmation contract still needs acceptance reconciliation. |

## Fresh execution results

Component tests: **348/348 passed**, 0 failed. These use mocked API/media in jsdom and do not replace live storage or microphone checks. jsdom emitted unimplemented media-method warnings; exit code was 0.

Main Selenium run: **{'PASSED': 13, 'FAILED': 6, 'BLOCKED': 3, 'SKIPPED': 0}** across 22 cases. DO_017 was not selected because the current catalog records the agreed auto-submit scope exclusion. Raw DO_012 remains BLOCKED in this runner, but later clarification resolves replay limiting as out of scope; its historical result is not rewritten.

| Case | Raw result | Observed reason |
|---|---|---|
| DO_001 | PASSED | All implemented assertions completed. |
| DO_002 | PASSED | All implemented assertions completed. |
| DO_003 | PASSED | All implemented assertions completed. |
| DO_004 | BLOCKED | Blocked: UC016 yêu cầu hiển thị word count limit nhưng không chốt min/max số từ; Excel cũng ghi xác nhận limit. Cần cấu hình bài mẫu có giới hạn được phê duyệt. |
| DO_005 | PASSED | All implemented assertions completed. |
| DO_006 | PASSED | All implemented assertions completed. |
| DO_007 | PASSED | All implemented assertions completed. |
| DO_008 | PASSED | All implemented assertions completed. |
| DO_009 | FAILED | TimeoutError: Missing action /^(Lưu câu trả lời/Lưu bài Đọc/Save Answers/Save Reading)$/i Wait timed out after 10241ms |
| DO_010 | FAILED | TimeoutError: Expected visible text /3\s*(câu/questions)/(?:còn trống/unanswered).*3/i Wait timed out after 10101ms |
| DO_011 | FAILED | TimeoutError: Missing action /^(Lưu câu trả lời/Lưu bài Nghe/Save Answers/Save Listening)$/i Wait timed out after 10397ms |
| DO_012 | BLOCKED | Blocked: Excel ghi nếu bật giới hạn; UC019 không quy định max lượt nghe và API cấu hình module hiện không có giới hạn. Cần quy tắc/cấu hình được phê duyệt. |
| DO_013 | FAILED | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10186ms |
| DO_014 | FAILED | TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay Wait timed out after 10210ms |
| DO_015 | PASSED | All implemented assertions completed. |
| DO_016 | PASSED | All implemented assertions completed. |
| DO_018 | PASSED | All implemented assertions completed. |
| DO_019 | FAILED | AssertionError: Expected values to be strictly equal:  true !== false  |
| DO_020 | PASSED | All implemented assertions completed. |
| DO_021 | PASSED | All implemented assertions completed. |
| DO_022 | PASSED | All implemented assertions completed. |
| DO_023 | BLOCKED | Blocked: Đã nộp và giáo viên chấm thật, API COMPLETED; chưa xác lập được tiền điều kiện riêng cho nhãn SUBMITTED, GRADING. UI hiện Chờ chấm trong khi API PENDING; mở màn chấm chưa chứng minh đã chuyển sang trạng thái Đang chấm. Cần chốt ánh xạ trạng thái/trigger; không dùng nhãn cuối để cho toàn bộ ca PASS. |

### Supplementary live checks (all execution attempts retained)

| Run | Check | Result | Reason |
|---|---|---|---|
| qa30-ui-2026-11-16T12-42-38-794Z | QA30-WORD50 | PASSED | All implemented assertions completed. |
| qa30-ui-2026-11-16T12-42-38-794Z | QA30-PDF | PASSED | All implemented assertions completed. |
| qa30-ui-2026-11-16T12-42-38-794Z | QA30-HIGHLIGHT | FAILED | AssertionError: Highlight must mark the selected passage; button presence alone is insufficient |
| qa30-ui-2026-11-16T12-42-38-794Z | QA30-FOUR-SKILL | FAILED | AssertionError: Expected values to be strictly equal:  true !== false  |
| qa30-ui-2026-11-16T12-44-39-237Z | QA30-FOUR-SKILL | PASSED | All implemented assertions completed. |
| qa30-ui-2026-11-16T12-45-56-747Z | QA30-READING-MCQ | FAILED | TimeoutError: Missing visible control aside a[href="/student/assignments/462/overview"] Wait timed out after 10084ms |
| qa30-ui-2026-11-16T12-45-56-747Z | QA30-LISTENING-MCQ | FAILED | TimeoutError: Missing visible control aside a[href="/student/assignments/463/overview"] Wait timed out after 10136ms |
| qa30-ui-2026-11-16T12-47-32-338Z | QA30-READING-MCQ | PASSED | All implemented assertions completed. |
| qa30-ui-2026-11-16T12-47-32-338Z | QA30-LISTENING-MCQ | PASSED | All implemented assertions completed. |

The first MCQ probe used the sidebar-navigation helper for a detail URL, so it failed before opening an editor. This was an automation error, not a product defect. The helper call was corrected to normal browser navigation and both cases were rerun. Earlier failures are preserved above. Do not aggregate reruns as additional functional coverage.

## Findings and disposition

1. **Submission confirmation missing:** DO_010,013,014 reproduce submission without the required confirmation. DO_010 network evidence shows module POST 200 and final submission POST 200 despite three unanswered questions. Existing related issues #183, #232 and #356; no duplicate issue created.
2. **Attempt-limit UI:** DO_019 completes attempts 1 and 2 with distinct IDs and timestamps, but the final CTA remains enabled. This proves the UI mismatch; it does not prove backend permits attempt 3.
3. **Highlight:** QA30-HIGHLIGHT selects actual passage text and clicks the visible button; no highlight markup is created. Source button has no handler. Treat as a card acceptance gap; SRS UC18 itself only specifies passage/questions, so PM should reconcile optional scope.
4. **Draft/save and scope mismatch:** DO_009/011 fail before save because the requested action does not exist. This is not proof that normal Reading/Listening final submission is broken: the four-skill flow succeeds. Qase expects server draft persistence and imported audio UI beyond current implementation.
5. **Automation quality:** do not use legacy Batch 3 percentage as acceptance. It hardcodes class/assignment IDs (including assignment 1/default Writing 5), uses screenshots without business assertions for multiple cases, and maps several Qase IDs to the wrong cases. For example local UC21-STU-001 uses 4771, but Qase 4771 is UC21-STU-003 (edit protection); correct submit-success ID is 4769. No legacy runner was executed against shared hardcoded data.
6. **Status transitions:** DO_023 is BLOCKED after real teacher grading; stable stages and API COMPLETED were observed, but intermediate SUBMITTED/GRADING labels need a defined trigger/mapping. Do not call it passed or a confirmed product defect.

## Test plan and acceptance gate

Use dedicated staging accounts/classes and fresh assignments; API prepares fixtures and reads results, while business actions use Selenium. Capture UI screenshots and exact submission/module IDs. Check successful persistence, failure non-mutation, draft restoration, media denial, answer changes, limits, duplicate submit and network interruption. Keep recording-device simulation separate from physical-microphone and AI-quality acceptance.

| Area | Executable plan | Gate |
|---|---|---|
| UC15 | DO_001/002/019/020/021; compare UI limits/history with API | Fix enabled CTA after configured limit; repeat exact boundary. |
| UC16 | DO_003/004/005, QA30-WORD50, QA30-PDF | Confirm draft contract and configured word/file limits; add DOCX and size-boundary live run. |
| UC17 | DO_006/007/008; four-skill upload | Agree recorder-only versus imported audio/draft; physical microphone if required. |
| UC18 | DO_009/010/015/018, QA30-READING-MCQ, QA30-HIGHLIGHT | Fix missing confirmation; agree save-draft, Highlight, TFNG/Matching scope. |
| UC19 | DO_011/012, QA30-LISTENING-MCQ; four-skill and player component tests | Preserve unlimited replay; agree draft semantics and test retry on live audio failures. |
| UC20–23 | DO_013–023 excluding DO_017; QA30-FOUR-SKILL | Reconcile review/confirmation and sequential lock, intermediate state mapping. |

Qase run 29 uses existing IDs resolved by current case titles/steps, not legacy numeric offsets. Full case definitions not executed remain untested or blocked with explicit reasons; partial assertions do not yield a full-case PASS. See `qase-sync.json` for exact published results and coverage limits.

Close QA-30 only after product fixes/scope decisions and corresponding retests establish all agreed acceptance criteria. Existing developer Done cards establish historical delivery, not current full acceptance. No production code was changed, and no commit/push/PR was performed.

## Reproduce and evidence

```powershell
cd D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium
node remake/run.js DO_001 DO_002 DO_003 DO_004 DO_005 DO_006 DO_007 DO_008 DO_009 DO_010 DO_011 DO_012 DO_013 DO_014 DO_015 DO_016 DO_018 DO_019 DO_020 DO_021 DO_022 DO_023
node tools/qa30-ui-acceptance.mjs
```

Configured QA bootstrap credentials must already be available locally; never include credentials/tokens/presigned URLs in shared evidence. Full scripts support their existing local .env loader.

- Main full HTML, screenshots, network and API readbacks: `test/selenium/reports/srs-2026-11-16T12-39-05-110Z/index.html`.
- Supplementary folders listed above contain `index.html`, per-case PNG/JSON, `api-log.json`, fixture journal and cleanup reports.
- `component-tests.json` contains local component results; `source-manifest.json` records source hashes.
- Cleanup soft-deleted run-owned assignments/users and removed memberships. Class resources that the API archives remain retained data, explicitly listed in each cleanup.json; no database purge was performed. Main cleanup has no errors. Supplementary cleanup status is retained in its raw report.

## Existing Qase acceptance definitions (reviewed snapshot)

| Qase ID | Case |
|---|---|
| EAM-4751 | [UC15-STU-001] Học viên xem tổng quan bài tập trước khi bắt đầu làm bài [EP - Valid & API Readback] |
| EAM-4752 | [UC15-STU-002] Học viên xem lịch sử các lần làm bài trước đó và điểm số [EP - Valid & API Readback] |
| EAM-4753 | [UC16-STU-001] Học viên nhập nội dung Essay và kiểm tra đếm từ tự động [EP - Valid] |
| EAM-4754 | [UC16-STU-002] Học viên lưu nháp bài viết, kiểm tra persistence qua F5 Hard Reload & API Readback [State Transition] |
| EAM-4755 | [UC16-STU-003] Cảnh báo số từ bài viết dưới mức tối thiểu minWords [BVA - Warning] |
| EAM-4756 | [UC16-STU-004] Học viên đính kèm tệp PDF/DOCX cho bài viết [EP - Valid & File Upload] |
| EAM-4757 | [UC17-STU-001] Học viên xem chủ đề bài nói Speaking Cue Card và thời gian chuẩn bị [EP - Valid] |
| EAM-4758 | [UC17-STU-002] Học viên ghi âm bài nói, nghe lại audio và lưu nháp [EP - Valid & Audio Mock] |
| EAM-4759 | [UC17-STU-003] Học viên upload file audio bài nói (.mp3/.wav) lên hệ thống [EP - Valid & Upload] |
| EAM-4760 | [UC17-STU-004] Từ chối tải lên tệp bài nói sai định dạng âm thanh [EP - Invalid & Security] |
| EAM-4761 | [UC18-STU-001] Học viên xem đoạn văn Reading Passage và làm câu hỏi trắc nghiệm MCQ [EP - Valid] |
| EAM-4762 | [UC18-STU-002] Học viên lưu nháp đáp án bài Đọc, kiểm tra persistence qua F5 Hard Reload & API Readback [State Transition] |
| EAM-4763 | [UC18-STU-003] Học viên thay đổi lựa chọn đáp án trắc nghiệm trước khi nộp [State Transition] |
| EAM-4764 | [UC19-STU-001] Học viên phát audio bài nghe và trả lời câu hỏi trắc nghiệm [EP - Valid] |
| EAM-4765 | [UC19-STU-002] Học viên lưu nháp đáp án bài nghe, kiểm tra persistence qua F5 Hard Reload [State Transition] |
| EAM-4766 | [UC20-STU-001] Học viên xem bảng tóm tắt tiến độ làm bài trước khi nộp [Decision Table] |
| EAM-4767 | [UC20-STU-002] Cảnh báo xác nhận khi nộp bài mà vẫn còn câu hỏi chưa trả lời [Decision Table & Warning] |
| EAM-4768 | [UC20-STU-003] Học viên nhấp vào câu hỏi chưa làm để điều hướng nhanh [EP - Valid] |
| EAM-4769 | [UC21-STU-001] Học viên nộp bài thành công, chuyển trạng thái sang SUBMITTED [State Transition & Persistence] |
| EAM-4770 | [UC21-STU-002] Nộp bài tự động khi đồng hồ đếm ngược hết giờ (Timer 00:00) [BVA & Auto Submit] |
| EAM-4771 | [UC21-STU-003] Khóa hoàn toàn quyền chỉnh sửa bài làm sau khi đã nộp bài [State Transition & Security] |
| EAM-4772 | [UC21-STU-004] Xác thực API Readback GET /submissions/:id sau khi nộp bài [API Readback] |
| EAM-4773 | [UC22-STU-001] Học viên bắt đầu lần làm bài thứ 2 khi còn lượt làm bài [State Transition] |
| EAM-4774 | [UC22-STU-002] Học viên bị chặn không cho làm lại khi đã hết số lần nộp cho phép [BVA & Decision Table] |
| EAM-4775 | [UC22-STU-003] Hệ thống lưu giữ lịch sử độc lập cho từng lần làm bài [Data Integrity & Persistence] |
| EAM-4776 | [UC23-STU-001] Học viên theo dõi trạng thái bài làm trên Dashboard [EP - Valid] |
| EAM-4777 | [UC23-TEA-001] Giáo viên giám sát danh sách học viên đã nộp bài trong lớp [Decision Table & API Readback] |
| EAM-4778 | [UC23-TEA-002] Giáo viên lọc danh sách bài nộp theo trạng thái 'Chờ chấm' [EP - Valid] |
