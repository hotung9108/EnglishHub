# AI AGENT HANDOFF: KNOWLEDGE BASE & AUDITED STATE
> **Tiếp quản kiểm thử hiện tại (04/12/2026): đọc [HANDOFF_TESTING_CURRENT.md](HANDOFF_TESTING_CURRENT.md) trước.** Tài liệu đó tổng hợp quyết định mới, kết quả, giới hạn, Qase/GitHub và hàng đợi chạy tiếp. Số lượng và kết luận ngày30/11 phía dưới là lịch sử, cần đối chiếu bản tổng hợp trước khi sử dụng.

> **Target Audience**: AI Agents (Antigravity, Claude Code, GitHub Copilot, Codex, etc.) resuming work on the **EnglishHub** repository.  
> **Repository**: `D:/ki7/prj1/BTL_PRJ1/EnglishHub`  
> **Active Git Branch**: `feat/QA-31-complete-suite-and-docs`  
> **Last Audited & Updated**: 07/12/2026 (UTC+7) — Synced with Qase `EAM` (`4,529` total / `3,701` active / `828` deprecated / `41` runs / `37` defects) & Overleaf `version_3`.  
> **Author Agent**: Antigravity (Google DeepMind)

---

## 1. EXECUTIVE CONTEXT & CURRENT REPOSITORY STATE

### 1.1. Core Mission & Topic
- **Course**: Dự án 1 (Project 1) - Software Engineering Department, University of Transport and Communications (UTC).
- **Topic**: EnglishHub — Web-based online English learning platform supporting 4 skills (Listening, Speaking, Reading, Writing) with AI-assisted grading (Google Gemini API).
- **Advisor**: TS. Nguyễn Trọng Phúc.
- **Team**: Nhóm 4 (Hồ Việt Tùng [231230949] - PM/DevOps, Đoàn Thái Sơn [231220886] - Backend Primary, Trần Tiến Sơn [231210892] - Frontend Lead, Nguyễn Văn Tú [231230941] - QA Lead, Phạm Minh Tuấn [231230946] - Backend Secondary/DevOps).

### 1.2. Non-Negotiable Ground Truth Rules
1. **Strictly 35 Use Cases (`UC001` to `UC035`)**:
   - Any reference to `UC036` was an earlier hallucination / phantom artifact and has been completely eradicated from the code, test catalog, and documentation.
   - All 35 Use Cases have $\ge 10$ test cases each.
2. **Qase TMS Cloud Project `EAM` Metrics (Synced 07/12/2026)**:
   - **4,529 Total Records** across **193 Suites** (**3,701 active `Actual` cases** + **828 legacy `[ARCHIVE]` / out-of-scope cases marked `Deprecated`**) and **41 Test Runs** (including `Run #66` Unit/Integration & `Run #67` 3-Device Selenium + Black-Box).
   - **Suite 320**: `[DEEP] 6 Kỹ Thuật Kiểm Thử Hộp Đen & Chuỗi Đa Vai Trò` contains 16 deep cases (`8001`–`8016`), executed and synced honestly in Qase `Run #67` (reflecting actual PC/Tablet/Mobile and Vitest outcomes — never artificially forced to 16/16 PASSED).
3. **Live Staging Environment**:
   - Frontend: `https://staging.hotung9108.me` (Vercel CDN Edge Network).
   - Backend REST API: `https://api-staging.hotung9108.me/api/v1` (Cloudflare Proxy, Spring Boot 4.1.1, Java 21).
   - Auth Credentials: managed via local `.env` / `docs/setup/SEED_ACCOUNTS.md` (do not hardcode production secrets).
4. **Transparent Qase Defects Lifecycle (`37` Total: `30` Resolved, `5` Invalid, `2` Open as of 07/12/2026)**:
   - Defect #34 (`EAM-5554` / Issue `#438`): **RESOLVED** (normalized 10.0 scale verified on Staging).
   - Defect #35 (`EAM-4985` / Issue `#440`): **RESOLVED** (account locked badge standardized).
   - Defect #36 (`CLS_013` / Issue `#441`): **OPEN** — Auto-generated/preview class code not persisted in Backend DB (`#583 [BE-93]` in Product Backlog v1.1).
   - Defect #37 (`CLS_014_CODE_CUSTOM` / Issue `#441`): **OPEN** — Admin custom class code overwritten on `POST /api/v1/classes` (`#583 [BE-93]`).

---

## 2. FILE SYSTEM & REPOSITORY MAP

```text
BTL_PRJ1/EnglishHub/
├── docs/core/                               # Official project documentation (Ground Truth)
│   ├── 01.PI.md                             # Project Initiation Document
│   ├── 02.SRS.md                            # Software Requirements Specification (Strict 35 UCs)
│   ├── 03.PP.md                             # Project Plan & Sprint Backlog
│   ├── 04.RP.md                             # Final Project Report & Traceability Matrix
│   ├── 05.EVIDENCE.md                       # Comprehensive Technical Evidence & Test Proofs
│   ├── HD_SU_DUNG_CHO_THANH_VIEN.md         # Quick Defense & Presentation Guide for team members
│   └── images/                              # Diagrams, Qase TMS screenshots, UTC logo
├── frontend/                                # React 19 + TypeScript + Vite + TailwindCSS
│   ├── src/pages/AddClass.tsx               # Enforces capacity boundary: 1 <= maxStudents <= 150
│   └── src/__tests__/components/
│       └── AddClassCapacityBoundary.test.tsx# Vitest unit & boundary tests (EP & BVA)
├── backend/                                 # Spring Boot 4.1.1 + Java 21 + JPA + PostgreSQL
│   ├── src/main/java/com/english_hub/core/modules/classroom/application/service/ClassService.java
│   └── src/test/java/com/english_hub/core/modules/classroom/ClassServiceTest.java
├── test/
│   ├── selenium/                            # Selenium WebDriver E2E Automation Engine
│   │   ├── cases/                           # Strict layout: files MUST match /<uc>/ (e.g. uc008/)
│   │   │   ├── 03-classes-members/uc008/deep.cases.js   # EP_CLS_001, EP_CLS_002, BVA_CLS_001
│   │   │   ├── 03-classes-members/uc009/deep.cases.js   # DT_CLS_001 (Over-enrollment defense)
│   │   │   ├── 05-attempts-submissions/uc021/deep.cases.js # ST_SUB_001, BVA_UPL_001
│   │   │   ├── 06-grading-scores/uc024/deep.cases.js       # CEG_JRN_001, CEG_JRN_002, BVA_GRD_001, 002
│   │   │   └── 06-grading-scores/uc030/deep.cases.js       # JOURNEY_004, DT_GRD_001
│   │   ├── common/fixtures/pool.js          # FixturePool: auto-spawns test users on Staging
│   │   └── tools/
│   │       ├── live-staging-deep-test.mjs   # Executes live E2E scenarios against Staging server
│   │       ├── package-final-bundle.mjs     # Builds the official 4.55MB release ZIP archive
│   │       └── package-staging-zip.mjs
│   ├── lighthouse/                          # Google Lighthouse NFR Audit Suite
│   │   ├── run.mjs                          # Headless Chrome Desktop 1366x768 audit runner
│   │   └── runs/staging-live-20261130/      # Audited Staging run (Score: 94.0/100 Accessibility)
│   │       ├── index.html                   # Interactive HTML report
│   │       └── summary.json                 # Machine-readable audit results
│   └── reports/
│       └── STAGING_LIVE_RUN_20261130/       # Real Staging Live execution artifacts
│           ├── retest_results.json          # Live test execution logs
│           ├── api-log.json                 # Real backend API calls
│           └── screenshots/                 # Captured live screenshots
├── production_artifacts/                    # Handoff artifacts directory
│   ├── Testcases - Group-04_10Sprints_aligned.xlsx  # Official 10-Sprint Qase Test Report
│   ├── pm_handoff/                          # PM Transparency & Fake-DoD Audit Handoff (07/12/2026)
│   └── test_reports/TRELLO_GITHUB_RETEST_20261205/  # Final Staging Retest Evidence
├── AGENTS.md                                # General project guidelines & DoD
└── AI_AGENT_HANDOFF.md                      # THIS FILE
```

---

## 3. IMPLEMENTATION OF THE 6 BLACK-BOX TEST TECHNIQUES (ISTQB)

The test suite applies all 6 formal black-box test design techniques:

| # | Technique | Test Case ID | Target Feature / Boundary | Qase ID | Source Implementation | Status |
| :-: | :--- | :--- | :--- | :-: | :--- | :-: |
| **1** | **Phân lớp tương đương (EP)** | `EP_CLS_001` | Sĩ số âm ($-5$) và bằng $0$ bị từ chối inline | `8005` | [`uc008/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/03-classes-members/uc008/deep.cases.js) | **FAILED** (Qase Run #67 — 3-device Staging) |
| | | `EP_CLS_002` | Sĩ số vượt trần ($>150$) bị từ chối inline | `8006` | [`uc008/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/03-classes-members/uc008/deep.cases.js) | **FAILED** (Qase Run #67 — 3-device Staging) |
| | | `UNIT_EP_001` | Vitest: Rejects capacity $\le 0$ | `8015` | [`AddClassCapacityBoundary.test.tsx`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/frontend/src/__tests__/components/AddClassCapacityBoundary.test.tsx) | **PASSED** |
| | | `UNIT_EP_002` | Vitest: Rejects capacity $> 150$ | `8016` | [`AddClassCapacityBoundary.test.tsx`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/frontend/src/__tests__/components/AddClassCapacityBoundary.test.tsx) | **PASSED** |
| **2** | **Phân tích giá trị biên (BVA)** | `BVA_CLS_001` | Sĩ số biên hợp lệ: $1$ (min) và $150$ (max) | `8007` | [`uc008/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/03-classes-members/uc008/deep.cases.js) | **PASSED** |
| | | `BVA_GRD_001` | Chấm điểm biên sàn $0.0$ và biên trần $10.0$ | `8009` | [`uc024/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/06-grading-scores/uc024/deep.cases.js) | **PASSED** |
| | | `BVA_GRD_002` | Điểm âm ($-0.1$) và quá trần ($10.1$) bị từ chối | `8010` | [`uc024/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/06-grading-scores/uc024/deep.cases.js) | **PASSED** |
| | | `BVA_UPL_001` | Tệp đúng $10\text{MB}$ được nhận; vượt 1 byte bị chặn | `8012` | [`uc021/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/05-attempts-submissions/uc021/deep.cases.js) | **PASSED** |
| | | `UNIT_BVA_001` | Vitest: Accepts valid boundary capacity = 1 | `8013` | [`AddClassCapacityBoundary.test.tsx`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/frontend/src/__tests__/components/AddClassCapacityBoundary.test.tsx) | **PASSED** |
| | | `UNIT_BVA_002` | Vitest: Accepts valid boundary capacity = 150 | `8014` | [`AddClassCapacityBoundary.test.tsx`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/frontend/src/__tests__/components/AddClassCapacityBoundary.test.tsx) | **PASSED** |
| **3** | **Kết hợp EP + BVA** | Phối hợp | Kết hợp kiểm tra dung lượng tệp & form fields | `8007,8012` | Cả 2 tầng UI và Backend Service | **PASSED** |
| **4** | **Bảng quyết định (DT)** | `DT_CLS_001` | Lớp học đầy ($2/2$): Modal chặn chọn thêm học viên, API trả `409 Conflict` | `8008` | [`uc009/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/03-classes-members/uc009/deep.cases.js) | **FAILED** (Qase Run #67 — 3-device Staging) |
| | | `DT_GRD_001` | Sửa điểm phúc khảo bắt buộc nhập lý do | `8011` | [`uc030/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/06-grading-scores/uc030/deep.cases.js) | **PASSED** |
| **5** | **Bảng chuyển trạng thái (ST)** | `ST_SUB_001` | Vòng đời bài nộp: `NOT_STARTED` $\rightarrow$ `IN_PROGRESS` $\rightarrow$ `SUBMITTED` $\rightarrow$ `GRADED` | `8003` | [`uc021/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/05-attempts-submissions/uc021/deep.cases.js) | **PASSED** |
| **6** | **Lược đồ nhân quả (CEG)** | `CEG_JRN_001` | Chuỗi liên hoàn: Học viên nộp Voice $\rightarrow$ GV nghe audio $\rightarrow$ Chấm 8.5 $\rightarrow$ HV đối soát | `8001` | [`uc024/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/06-grading-scores/uc024/deep.cases.js) | **PASSED** (Qase Run #67) |
| | | `CEG_JRN_002` | Chuỗi liên hoàn: Học viên nộp PDF $\rightarrow$ GV tải file $\rightarrow$ Chấm bài $\rightarrow$ HV xem | `8002` | [`uc024/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/06-grading-scores/uc024/deep.cases.js) | **PASSED** (Qase Run #67) |
| | | `JOURNEY_004` | Sửa điểm phúc khảo: GV sửa có lý do $\rightarrow$ Học viên & Admin đồng bộ | `8004` | [`uc030/deep.cases.js`](file:///D:/ki7/prj1/BTL_PRJ1/EnglishHub/test/selenium/cases/06-grading-scores/uc030/deep.cases.js) | **PASSED** (Qase Run #67) |

---

## 4. LIVE STAGING RUN AUDIT EVIDENCE (30/11/2026)

### 4.1. Execution Metrics
- **Timestamp**: `2026-11-30T08:22:29.934Z` (15:22:30 UTC+7)
- **Target URL**: `https://staging.hotung9108.me`
- **Dynamic Fixture Accounts Spawned**:
  - Admin: `sel1796026949934ddcc0a-uiadmin-fa7df482c8@example.invalid`
  - Teacher: `sel1796026949934ddcc0a-teacher-12c9ef4c4a@example.invalid`
  - Student: `sel1796026949934ddcc0a-student-6ae1012b20@example.invalid`
- **Recorded Data**:
  - `submissionId`: `1622`
  - `audioStorageKey`: `submissions/1622/module-1702/audio.wav`
  - `finalScore`: `8.5`
  - `finalFeedback`: `"Phát âm rõ ràng, ngữ điệu tự nhiên và trôi chảy."`

### 4.2. Captured Screenshots
All stored in `test/reports/STAGING_LIVE_RUN_20261130/screenshots/`:
1. `LIVE-JRN01-teacher-grading-view.png`: Teacher grading Studio with audio wave player and 8.5 input.
2. `LIVE-JRN01-student-score-feedback.png`: Student inspection view displaying exact 8.5 score and teacher feedback.
3. `LIVE-BND01-capacity-zero-invalid.png`: Form rejecting 0 with inline red warning.
4. `LIVE-BND02-capacity-151-invalid.png`: Form rejecting 151 with inline red warning.
5. `LIVE-BND03-capacity-50-valid.png`: Form accepting 50 with green enabled submit button.
6. `LIVE-FE102-short-text-warning.png`: Writing module displaying warning when text < 20 words.
7. `LIVE-DEF01-scale-10-20-inspection.png`: Inspection of Defect #34 scale 10/20 box.
8. `LIVE-DEF02-teachers-status-badge.png`: Inspection of Defect #35 status badge.

### 4.3. Google Lighthouse NFR Accessibility Scores on Staging
- **Audit ID**: `staging-live-20261130`
- **Report**: Local gitignored Lighthouse archive (`test/reports/lighthouse/runs/staging-live-20261130/index.html`); tracked metrics in `production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/nfr-metrics.json` (136 snapshots, avg **94.02 / 100** Accessibility).
- **Detailed Scores**:
  - `/login`: **95 / 100**
  - `/admin/dashboard`: **95 / 100**
  - `/admin/classes/create`: **79 / 100**
  - `/teacher/dashboard`: **98 / 100**
  - `/teacher/assignments/.../grade`: **95 / 100**
  - `/student/dashboard`: **100 / 100 (Perfect Score)**
  - `/student/results/...`: **96 / 100**
  - **Overall Average**: **94.0 / 100 (Exceeds > 90% SRS requirement)**

---

## 5. ESSENTIAL COMMANDS CHEAT SHEET FOR AGENTS

Execute all commands from `D:/ki7/prj1/BTL_PRJ1/EnglishHub`:

```bash
# 1. Run Vitest boundary unit tests
npx vitest run src/__tests__/components/AddClassCapacityBoundary.test.tsx

# 2. Run Selenium catalog & layout integrity check (50/50 suites must pass)
cd test/selenium
npm run check
cd ../..

# 3. Execute live Selenium scenarios against real Staging server
node test/selenium/tools/live-staging-deep-test.mjs

# 4. Run Google Lighthouse audit against Staging server
node test/lighthouse/run.mjs --pages=login,admin-dashboard,create-class,teacher-dashboard,grading,student-dashboard,student-result --browser=chrome --run-id=staging-live-YYYYMMDD

# 5. Package the complete handoff bundle ZIP
node test/selenium/tools/package-final-bundle.mjs

# 6. Check Git status & branch
git status
git log -3 --oneline
```

---

## 6. CRITICAL GOTCHAS & ARCHITECTURAL INVARIANTS

1. **Selenium Layout Rule (`layout.test.js`)**:
   - Every test case registered for requirement `UCxxx` **MUST** have its source file located in a path containing `/${uc.toLowerCase()}/` (e.g. `cases/03-classes-members/uc008/deep.cases.js`). Placing deep tests in a shared folder like `cases/09-deep/` will trigger a fatal check error in `layout.test.js`.
2. **Qase Layout Rule (`layout.cases[id]`)**:
   - `uc-layout.json` does not have a top-level `suites` map; it uses `layout.ucSuites[uc]` and `layout.cases[id].pendingSuiteMove`.
3. **Backend `ClassServiceTest` Mockito Contract**:
   - `ClassServiceTest` strictly verifies mock invocations (e.g. `verify(classRepository, never()).findById(anyLong())` when role is ADMIN).
   - If adding backend validation to `ClassService.java`, do not introduce unexpected queries before permission checks, or existing unit tests will fail. Boundary validation is currently enforced on Frontend UI form and API controllers.
4. **Staging Class Route**:
   - The route for creating classes on Staging is `/admin/classes/create` (defined in `App.tsx`), NOT `/admin/classes/add`. The element ID for class title is `#class-name`.

---
*End of AI Agent Handoff Document. All data verified against live git HEAD and staging server.*
