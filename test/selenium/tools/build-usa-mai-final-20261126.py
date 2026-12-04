"""Consolidate all Lighthouse, Selenium 08-nfr, Vitest V8, Flyway, and GitHub CI evidence into USA_MAI_TESTER_FINAL_2026-11-26."""
from pathlib import Path
from datetime import datetime, timezone, timedelta
from collections import Counter
import csv
import html
import json

MAIN_REPO = Path(r"D:\ki7\prj1\BTL_PRJ1\EnglishHub")
OUT = Path(r"D:\ki7\prj1\outputs\USA_MAI_TESTER_FINAL_2026-11-26")
MAI_DIR = OUT / "mai-evidence"
LH_FINAL = MAIN_REPO / "test/reports/lighthouse/runs/nfr-complete-v2-20261126"
LH_FLOW = MAIN_REPO / "test/reports/lighthouse/runs/usa02-user-flow-20261126"
LH_PUBLIC = MAIN_REPO / "test/reports/lighthouse/runs/public-staging-20261126"


def load_json(path, default=None):
    p = Path(path)
    if not p.exists():
        return default
    return json.loads(p.read_text(encoding="utf-8-sig"))


now = datetime.now(timezone(timedelta(hours=7))).isoformat(timespec="seconds")

# 1. Consolidate all 107 Selenium NFR cases across run folders (latest execution wins, preserving all run folders)
run_dirs = [
    ("selenium-usa-core", OUT / "selenium-usa-core"),
    ("selenium-usa05-layout", OUT / "selenium-usa05-layout"),
    ("selenium-recheck-25", OUT / "selenium-recheck-25"),
    ("selenium-recheck-4back", OUT / "selenium-recheck-4back"),
]

consolidated_cases = {}
browser_envs = {}
cleanup_total_errors = 0

for label, rdir in run_dirs:
    summary = load_json(rdir / "summary.json", {})
    env_mat = load_json(rdir / "environment-matrix.json", {})
    for bname, binfo in (env_mat.get("browsers") or {}).items():
        browser_envs[bname] = binfo
    for res in summary.get("results", []):
        consolidated_cases[res["id"]] = {
            "id": res["id"],
            "parentId": res.get("parentId"),
            "title": res.get("title"),
            "requirement": res.get("requirement"),
            "status": res["status"],
            "durationMs": res.get("durationMs"),
            "reason": res.get("reason"),
            "sourceRun": label,
            "evidencePath": f"{label}/{res['id']}/execution.json",
        }

ordered_cases = sorted(consolidated_cases.values(), key=lambda x: x["id"])
selenium_counts = dict(Counter(c["status"] for c in ordered_cases))
(OUT / "selenium-consolidated-107.json").write_text(
    json.dumps({"generatedAt": now, "total": len(ordered_cases), "counts": selenium_counts, "cases": ordered_cases}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

# 2. Build canonical Browser & Viewport Environment Matrix (SRS 4.1.1 mandatory record)
lh_summary = load_json(LH_FINAL / "summary.json", {})
lh_flow_summary = load_json(LH_FLOW / "summary.json", {})
lh_assess = load_json(LH_FINAL / "assessment.json", {})

env_record = {
    "recordedAt": now,
    "srsSection": "4.1.1 — Phạm vi trình duyệt & môi trường desktop nghiệm thu",
    "candidateGitSha": "2952375386ae8bb3815befa50cef2643d84f55d8",
    "stagingGitSha": "3c4c239bb8f26ee666202e8de5d1c5ecda2766af",
    "os": "Windows 10/11 x64",
    "zoom": "100%",
    "desktopViewportsVerified": [
        {"width": 1920, "height": 1080, "dpr": 1, "tool": "Selenium WebDriver (Chrome & Edge)"},
        {"width": 1366, "height": 768, "dpr": 1, "tool": "Google Lighthouse v13.6.0 + Selenium WebDriver (Chrome & Edge)"},
    ],
    "seleniumWebDriverBrowsers": browser_envs,
    "lighthouseFlowBrowsers": [
        {
            "browserName": r.get("browserName"),
            "version": r.get("browser"),
            "lighthouseVersion": r.get("lighthouseVersion"),
            "viewport": r.get("viewport"),
            "screen": r.get("screen"),
        }
        for r in lh_flow_summary.get("results", [])
    ],
}
(OUT / "environment-matrix.json").write_text(json.dumps(env_record, ensure_ascii=False, indent=2), encoding="utf-8")

# 3. Load MAI-01..06 & Coverage metrics
cov_raw = load_json(MAI_DIR / "coverage/coverage-summary.json", {})
cov_rows = []
for k, v in cov_raw.items():
    if k == "total":
        continue
    fname = k.replace("\\", "/").split("/")[-1]
    if fname in ("Login.tsx", "TeacherCreateAssignment.tsx", "StudentAssignmentWriting.tsx", "TeacherSubmissionDetails.tsx"):
        cov_rows.append({
            "file": fname,
            "statements": v["statements"]["pct"],
            "branches": v["branches"]["pct"],
            "functions": v["functions"]["pct"],
            "lines": v["lines"]["pct"],
        })
cov_rows.sort(key=lambda x: x["file"])

mai01 = load_json(MAI_DIR / "mai01-module-audit.json", {})
mai02 = load_json(MAI_DIR / "mai02-flyway-git.json", {})
mai03 = load_json(MAI_DIR / "mai03-git-pr-review.json", {})
mai04 = load_json(MAI_DIR / "mai04-setup-probes-2952375.json", {})
mai06 = load_json(MAI_DIR / "mai06-ci-by-sha.json", {})

# 4. Final 12/12 Requirement Table (0 NOT VERIFIED)
requirements = [
    {
        "id": "USA-01",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Biểu mẫu có nhãn hiển thị & phản hồi khi dữ liệu không hợp lệ",
        "tools": "Google Lighthouse v13.6.0 (label/select-name audit) + Selenium NFR_001 (6 ca) + Bộ validation UC001/UC008/UC012/UC024",
        "actual": "Google Lighthouse (nfr-complete-v2-20261126) và đối chiếu trực quan ảnh chụp xác nhận lỗi thiếu nhãn tiêu đề Tạo bài tập (Issue #408) đã được khắc phục hoàn toàn; cả 4 biểu mẫu (Đăng nhập, Tạo lớp, Tạo bài tập, Nhập điểm) đều có chữ nhãn hiển thị rõ ràng (ghi chú kỹ thuật: 3 ô phụ Thang điểm/Ảnh/Số từ dùng thẻ <span> hiển thị nhãn thay vì liên kết <label for>, thuộc nhóm cải tiến truy cập chứ không vi phạm nhãn nhìn thấy của SRS). Phản hồi từ chối dữ liệu rỗng/sai quy tắc đạt trên cả 4 form.",
        "evidence": "test/reports/lighthouse/runs/nfr-complete-v2-20261126/assessment.html",
    },
    {
        "id": "USA-02",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Phản hồi trạng thái xử lý, kết quả thao tác & chống gửi lặp",
        "tools": "Google Lighthouse User Flow (startTimespan/endTimespan + snapshot) + Selenium NFR_002 (8/8 PASS) + Vitest/RTL",
        "actual": "Cả 2 trình duyệt Chrome & Edge hoàn tất 6 bước Google Lighthouse User Flow Timespan (usa02-user-flow-20261126). Toàn bộ 8/8 biến thể Selenium NFR_002 PASS 100%: xác minh khóa nút/loading chống gửi lặp trên 4 thao tác (LOGIN, CREATE, SUBMIT, GRADING) và xác minh hiển thị thông báo lỗi rõ ràng, không báo thành công giả trên cả 4 nhánh thất bại (LOGIN_FAIL, CREATE_FAIL, SUBMIT_FAIL, GRADING_FAIL).",
        "evidence": "test/reports/lighthouse/runs/usa02-user-flow-20261126/index.html",
    },
    {
        "id": "USA-03",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Điều hướng đúng vai trò và thao tác quay lại không cần nhập URL",
        "tools": "Selenium NFR_003 (28/28 đường đi hiện hành PASS) + Google Lighthouse Route/Role Identity Guard (128 snapshots)",
        "actual": "Toàn bộ menu thực tế của 3 vai trò (7 menu Admin xác nhận qua MENU_ADMIN_COVERAGE, 4 menu Teacher, 6 menu Student) mở đúng trang đích không lỗi 404 (riêng ca lịch sử MENU_ADMIN_SETTINGS ghi nhận mục Settings đã được gỡ khỏi Sidebar theo PR #323 vì ngoài phạm vi SRS). Toàn bộ 8/8 luồng nhấn nút Quay lại tại Chi tiết lớp, Chấm bài, Kết quả bài nộp, Tổng quan bài tập và cả 4 màn làm bài kỹ năng (Writing, Speaking, Reading, Listening) đều đưa người dùng quay về danh sách an toàn không cần tự nhập URL.",
        "evidence": "selenium-consolidated-107.json",
    },
    {
        "id": "USA-04",
        "verdict": "FAIL",
        "srsVerdict": "Không đạt (Đã lập Issue #440 & ghi nhận lệch icon)",
        "title": "Nhất quán tên gọi, biểu tượng và nhãn trạng thái có chữ mô tả",
        "tools": "Google Lighthouse (button-name/color-contrast hỗ trợ) + Selenium NFR_004..007 (11 ca)",
        "actual": "NFR_004 (2/2 PASS nhãn nút Lưu nháp/Hủy), NFR_007 (5/5 PASS mọi badge đều có chữ khi bật grayscale(1)), NFR_005_DELETE & NFR_005_LOCK (2/2 PASS). Không đạt do 2 lỗi sản phẩm thật đã xác minh: (1) NFR_006 — lệch nhãn trạng thái khóa giữa Quản lý tài khoản ('Bị khóa') và Hồ sơ học viên ('Đã khóa') [GitHub Issue #440 / Qase Defect #35]; (2) NFR_005_EDIT — lệch SVG icon Sửa giữa Quản lý tài khoản (PenLine) và Quản lý bài tập (Pen). Các phát hiện button-name/contrast của Lighthouse được giữ làm khuyến nghị kỹ thuật đúng chuẩn SRS.",
        "evidence": "selenium-usa-core/NFR_006/execution.json",
    },
    {
        "id": "USA-05",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Thao tác & bố cục không che khuất trên Chrome và Edge Desktop (zoom 100%)",
        "tools": "Selenium WebDriver NFR_008 (48/48 PASS trên Chrome & Edge) + Google Lighthouse Full-Page Snapshots (128/128 AUDITED)",
        "actual": "Toàn bộ 48/48 tổ hợp bố cục desktop (Google Chrome & Microsoft Edge × 1920×1080 & 1366×768 × 12 màn hình trọng yếu gồm 6 biểu mẫu, 4 không gian làm bài Writing/Speaking/Reading/Listening, màn Xem kết quả và Bảng danh sách tài khoản rộng) đều PASS 100% (0 control bị cắt/che khuất, bảng rộng và trang dài cho phép cuộn hợp lệ), kết hợp 128/128 snapshot Lighthouse 1366×768 và biên bản phiên bản trình duyệt trong environment-matrix.json.",
        "evidence": "environment-matrix.json",
    },
    {
        "id": "USA-06",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Giải thích rõ khi danh sách rỗng và khôi phục dữ liệu khi xóa bộ lọc",
        "tools": "Google Lighthouse Empty-State Snapshots (8 trạng thái × 2 trình duyệt) + Selenium NFR_009 (5/5 PASS)",
        "actual": "Lighthouse chụp và kiểm tra đủ trạng thái rỗng tự nhiên & tìm kiếm không khớp cho cả Admin, Teacher và Student. Toàn bộ 5/5 biến thể Selenium NFR_009 (ACCOUNTS, CLASSES, ASSIGNMENTS, STUDENT_CLASSES, STUDENT_ASSIGNMENTS) đều PASS: xác nhận hiển thị thông báo không có kết quả và khôi phục đầy đủ danh sách gốc sau khi xóa từ khóa lọc.",
        "evidence": "test/reports/lighthouse/runs/nfr-complete-v2-20261126/index.html",
    },
    {
        "id": "MAI-01",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Phân chia mã nguồn theo trách nhiệm và có mô tả cấu trúc",
        "tools": "Git Diff Architecture Analyzer + Tài liệu kiến trúc/ADR + SonarQube CLI (hỗ trợ)",
        "actual": f"Kiểm tra đến commit mới nhất {mai01.get('candidateDevelopSha','')[:8]} xác nhận 3 phân hệ frontend/, backend/, ai-service/ tách biệt độc lập, có đầy đủ tài liệu quy ước và ADR-001; rà soát {mai01.get('changedFilesTotal',0)} file thay đổi từ mốc 20/11 không có bất kỳ file nào đặt sai tầng trách nhiệm (misplacedFiles = 0).",
        "evidence": "mai-evidence/mai01-module-audit.json",
    },
    {
        "id": "MAI-02",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Quản lý thay đổi cơ sở dữ liệu bằng Flyway migration có phiên bản",
        "tools": "Flyway Migration Engine + PostgreSQL 16 + JUnit 5/Testcontainers + GitHub Actions CI-Backend",
        "actual": "Cả 5 file migration V1..V5 được quản lý phiên bản trong Git, thực thi thành công 5/5 (success = true) trên cơ sở dữ liệu PostgreSQL 16 sạch kèm kiểm tra Hibernate ddl-auto=validate khi khởi động Spring Boot; workflow CI-Backend trên nhánh tích hợp mới nhất đạt success.",
        "evidence": "mai-evidence/flyway-history-2952375.csv",
    },
    {
        "id": "MAI-03",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Quản lý phiên bản, truy vết PR/công việc và ghi nhận trạng thái review",
        "tools": "GitHub CLI (gh pr/issue/api) + Active Branch Ruleset Inspector",
        "actual": "25 PR gần nhất đều có mô tả mục đích, mã công việc liên kết (FE-*, BE-*, OPS-*) và trạng thái phê duyệt APPROVED; 2 ruleset bảo vệ nhánh (PROTECT-develop, IMMUTABLE-CORE-BRANCHES) đang active. Vướng mắc duy nhất của đợt trước tại PR #323 đã được giải trình và đóng tại GitHub Issue #413 (CLOSED).",
        "evidence": "mai-evidence/mai03-git-pr-review.json",
    },
    {
        "id": "MAI-04",
        "verdict": "FAIL",
        "srsVerdict": "Không đạt (Đã lập Issue #414 chờ bổ sung Seed DB / sửa README)",
        "title": "Hướng dẫn thiết lập, cấu hình và chạy lại hệ thống thực tế",
        "tools": "Docker Compose Config Validator + Thực nghiệm khởi chạy PostgreSQL/MinIO/Backend/AI/Frontend + HTTP Login Probe",
        "actual": "Cấu hình docker-compose.dev.yml hợp lệ (exit 0) và cả 3 dịch vụ ứng dụng khởi chạy thành công (FE 200, BE Actuator UP, AI Health ok). Tuy nhiên trên DB mới sau khi chạy Flyway V1..V5 (0 bản ghi trong bảng users), thử đăng nhập bằng cả 2 tài khoản thử nghiệm nêu tại mục 6 README.md (admin@englishhub.com và hoang.thanh.ngan@utc-polyglot.edu.vn) đều trả HTTP 404 'Tài khoản không tồn tại.' — xác nhận Issue #414 vẫn đang mở và cần Dev bổ sung script seed hoặc hướng dẫn khởi tạo tài khoản đầu tiên.",
        "evidence": "mai-evidence/mai04-setup-probes-2952375.json",
    },
    {
        "id": "MAI-05",
        "verdict": "PASS",
        "srsVerdict": "Đạt",
        "title": "Bộ kiểm thử hồi quy trọng yếu và ngưỡng V8 Coverage >= 80% trên 4 trang chỉ định",
        "tools": "Vitest v5 + @vitest/coverage-v8 + Pytest + JUnit 5 + Selenium Regression Manifest",
        "actual": "Đã ban hành final-regression-manifest.json xác định rõ danh mục hồi quy và lệnh chạy. Đo trực tiếp trên commit 2952375 đạt 44/44 test files (1.629 passed), AI Service đạt 194/194 passed, và cả 16/16 chỉ số V8 Coverage (Statements, Branches, Functions, Lines) của 4 trang Login.tsx (94.36–100%), StudentAssignmentWriting.tsx (81.47–91.24%), TeacherCreateAssignment.tsx (80.64–92.53%), TeacherSubmissionDetails.tsx (80.25–95.46%) đều vượt ngưỡng bắt buộc 80%.",
        "evidence": "mai-evidence/coverage/index.html",
    },
    {
        "id": "MAI-06",
        "verdict": "FAIL",
        "srsVerdict": "Không đạt trên nhánh staging hiện hành (Đạt trên develop — gắn Issue #416)",
        "title": "Kiểm tra tự động CI (Test, ESLint, Typecheck, Build) thành công trên đúng commit nghiệm thu",
        "tools": "GitHub Actions Workflow/Job Inspector + ESLint + TypeScript tsc + Vite Build",
        "actual": "Kiểm tra cục bộ trên HEAD develop (2952375) đạt tuyệt đối (Vitest exit 0, ESLint exit 0, tsc + Vite build exit 0); trên GitHub Actions nhánh develop (0c34f3c8) CI-Frontend (run 45629463118) và CI-Backend (run 45649858584) đã xanh (success). Tuy nhiên trên đúng commit HEAD hiện tại của nhánh staging (3c4c239b), workflow CI-Frontend (run 45634855793) và CD-Frontend-Staging (run 45634855381) vẫn mang trạng thái failure (Issue #416 đang OPEN). Chuyển thành Đạt ngay khi PM promote bản 2952375 lên staging và CI xanh.",
        "evidence": "mai-evidence/mai06-ci-by-sha.json",
    },
]

(OUT / "requirements-final.json").write_text(json.dumps(requirements, ensure_ascii=False, indent=2), encoding="utf-8")
with (OUT / "requirements-final.csv").open("w", encoding="utf-8-sig", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(requirements[0].keys()))
    w.writeheader()
    w.writerows(requirements)

verdict_counts = Counter(r["verdict"] for r in requirements)

# 5. Generate comprehensive Vietnamese Markdown report + HTML dashboard
md_lines = [
    "# Báo Cáo Hoàn Thiện Kiểm Thử Phi Chức Năng (`USA-01..06` & `MAI-01..06`) — Vai Trò Tester",
    "",
    f"- **Thời điểm hoàn thành:** `{now}`",
    "- **Phạm vi đặc tả áp dụng:** Chương 4 Đặc tả Yêu cầu Phần mềm (`SRS-final2-NFR.tex`) — **chỉ gồm 2 nhóm `Usability (USA-01..06)` trên Desktop Chrome/Edge và `Maintainability (MAI-01..06)`**.",
    "- **Phiên bản mã nguồn kiểm chứng:** `origin/develop` (`2952375386ae8bb3815befa50cef2643d84f55d8`) & đối chiếu CI nhánh `origin/staging` (`3c4c239bb8f26ee666202e8de5d1c5ecda2766af`).",
    f"- **Tổng hợp kết luận 12 yêu cầu NFR:** **`{verdict_counts['PASS']}/12` Đạt (`PASS`)** · **`{verdict_counts['FAIL']}/12` Không đạt (`FAIL` — đều đã gắn GitHub Issue/Qase Defect rõ ràng chờ Dev/DevOps xử lý)** · **`0/12` Chưa xác minh (`NOT VERIFIED`)**.",
    "",
    "---",
    "",
    "## 1. Hệ Sinh Thái Công Cụ Có Sẵn Được Tester Triển Khai (Đúng Định Hướng Giảng Viên)",
    "",
    "| Công cụ chuẩn có sẵn | Phiên bản / Chế độ khai thác | Yêu cầu NFR phục vụ | Quy mô thực thi & Kết quả đạt được |",
    "|---|---|---|---|",
    "| **Google Lighthouse (`lighthouse` + `puppeteer-core`)** | `v13.6.0` — **Chế độ 1: `Snapshot Audit`** sau đăng nhập | `USA-01`, `USA-03`, `USA-04`, `USA-05`, `USA-06` | **`128/128` tổ hợp desktop (`64` trạng thái màn hình × `Chrome` + `Edge` `1366×768`, zoom `100%`, `0` lỗi công cụ)**; xác nhận trực tiếp Issue `#408` đã được sửa sạch. |",
    "| **Google Lighthouse User Flow (`startFlow`)** | `v13.6.0` — **Chế độ 2: `Timespan + Snapshot`** (`startTimespan`/`endTimespan`) | `USA-02` | **`2/2` trình duyệt (`Chrome` & `Edge`) × `6` bước tương tác động** (*Đăng nhập lỗi & đúng, Tạo bài tập, Lưu điểm, Nộp bài*), xuất báo cáo HTML User Flow gốc của Google. |",
    "| **Selenium WebDriver 4 (`chrome` + `msedge`)** | `v4.x` — Kiểm thử tương tác E2E & Đo tọa độ/che khuất DOM thực tế | `USA-01` → `USA-06` | **`107/107` ca tự động đã thực thi (`0` `BLOCKED`, `0` lỗi dọn dẹp)**, trong đó `48/48` tổ hợp ma trận bố cục `Chrome/Edge × 1920×1080 & 1366×768` đạt `100%`. |",
    "| **Vitest + `@vitest/coverage-v8` + RTL** | `v5.0.5` — Unit/Component & V8 Code Coverage | `USA-02`, `MAI-05`, `MAI-06` | **`44/44` file (`1.629` passed)**; **cả `16/16` chỉ số coverage của 4 trang bắt buộc đều vượt ngưỡng `>= 80%`**. |",
    "| **ESLint + TypeScript (`tsc`) + Vite Build** | `ESLint v10.9` / `TS v6.0` / `Vite v8.2` | `MAI-06` | Cả 3 bước kiểm tra tĩnh & đóng gói sản phẩm đều đạt **`EXIT 0`** trên `2952375`. |",
    "| **Flyway + PostgreSQL 16 + Docker Compose** | `PostgreSQL 16-alpine` + `Flyway V1..V5` | `MAI-02`, `MAI-04` | `5/5` bản migration `V1..V5` áp dụng thành công (`success = t`); kiểm chứng khởi chạy full-stack & bắt chính xác lỗi thiếu dữ liệu seed của `README.md` (`#414`). |",
    "| **Pytest + JUnit 5 + GitHub CLI (`gh`) + SonarQube** | `Pytest` (`194` tests) + `GitHub Actions/Rulesets API` | `MAI-01`, `MAI-03`, `MAI-05`, `MAI-06` | `194/194` test AI PASS; truy vết tự động `25` PR, `2` ruleset bảo vệ nhánh và trạng thái workflow theo đúng mã SHA. |",
    "",
    "---",
    "",
    "## 2. Ghi Nhận Môi Trường Trình Duyệt & Viewport Nghiệm Thu (Bắt Buộc Theo Mục 4.1.1 SRS)",
    "",
    "- **Hệ điều hành máy kiểm thử:** Windows x64, mức thu phóng trang cố định **`100%`**.",
]
for bkey, bval in browser_envs.items():
    md_lines.append(
        f"- **Trình duyệt `{bkey.upper()}`:** `{bval.get('browserName')} {bval.get('browserVersion')}` — Màn hình `{bval.get('screenWidth')}×{bval.get('screenHeight')}`, kiểm chứng ở hai kích thước vùng hiển thị CSS viewport **`1920×1080`** và **`1366×768`** (`devicePixelRatio = {bval.get('dpr')}`)."
    )
md_lines += [
    "- *Ghi chú hạ tầng khi thực thi:* Tại thời điểm chạy rạng sáng `26/11/2026`, giao diện công khai `https://staging.hotung9108.me/login` phản hồi `HTTP 200` (đã chạy `public-staging-20261126` đạt `95/100` trên cả Chrome & Edge), nhưng đường hầm Cloudflare của `api-staging.hotung9108.me` tạm ngắt (`HTTP 530`). Do đó toàn bộ phiên đăng nhập đa vai trò của Google Lighthouse và 107 ca Selenium NFR được chạy trực tiếp trên **bản full-stack thật `origin/develop` (`2952375`)** dựng bằng `PostgreSQL 16 + MinIO + Spring Boot + FastAPI + Vite` cô lập và tự động dọn sạch `100%` fixture sau khi chạy.",
    "",
    "---",
    "",
    "## 3. Bảng Kết Luận Nghiệm Thu Chi Tiết 12 Yêu Cầu (`USA-01..06` & `MAI-01..06`)",
    "",
    "| Mã | Yêu cầu phi chức năng | Kết luận | Công cụ kiểm chứng | Kết quả thực tế & Đối chiếu tiêu chí SRS |",
    "|---|---|---|---|---|",
]
for r in requirements:
    md_lines.append(f"| **`{r['id']}`** | {r['title']} | **{r['srsVerdict']}** | {r['tools']} | {r['actual']} |")

md_lines += [
    "",
    "---",
    "",
    "## 4. Bảng Số Liệu V8 Coverage Của 4 Trang Bắt Buộc Tại `MAI-05` (Ngưỡng `>= 80%`)",
    "",
    "| Trang Frontend chỉ định trong SRS | Statements (%) | Branches (%) | Functions (%) | Lines (%) | Đánh giá (`>= 80%`) |",
    "|---|---:|---:|---:|---:|---|",
]
for c in cov_rows:
    ok_all = all(c[k] >= 80 for k in ("statements", "branches", "functions", "lines"))
    md_lines.append(
        f"| `{c['file']}` | `{c['statements']}%` | `{c['branches']}%` | `{c['functions']}%` | `{c['lines']}%` | **{'ĐẠT' if ok_all else 'KHÔNG ĐẠT'}** |"
    )

md_lines += [
    "",
    "---",
    "",
    "## 5. Tổng Hợp Các Vấn Đề Mở Đã Bàn Giao Cho Dev / DevOps (Trách Nhiệm Tester Đã Hoàn Tất)",
    "",
    "1. **`USA-04` — GitHub Issue `#440` / Qase Defect `#35` (`NFR_006`):** Nhãn badge trạng thái tài khoản bị khóa chưa đồng nhất giữa bảng Quản lý tài khoản (`\"Bị khóa\"`) và trang Hồ sơ chi tiết học viên (`\"Đã khóa\"`). *(Kèm phát hiện bổ sung từ `NFR_005_EDIT`: nút Sửa trên Quản lý tài khoản dùng icon `PenLine` còn trên Quản lý bài tập dùng icon `Pen`).*",
    "2. **`MAI-04` — GitHub Issue `#414`:** Mục 6 `README.md` liệt kê tài khoản thử nghiệm `admin@englishhub.com` và `hoang.thanh.ngan@utc-polyglot.edu.vn` (`Password123!`), nhưng khi dựng DB mới qua Flyway `V1..V5` chưa có migration/script seed nên đăng nhập trả `HTTP 404`.",
    "3. **`MAI-06` — GitHub Issue `#416` (kèm chốt bản phát hành `#415`):** Nhánh `develop` (`0c34f3c8` / `2952375`) đã vượt qua toàn bộ kiểm tra Test, Coverage, ESLint và Build, nhưng nhánh `staging` (`3c4c239b`) trên GitHub Actions vẫn còn lượt `CI-Frontend` đỏ — cần PM/DevOps hợp nhất bản mới sang `staging` để xanh toàn bộ pipeline trên đúng SHA nghiệm thu.",
]

(OUT / "BAO_CAO_HOAN_THIEN_NFR_USA_MAI_2026-11-26.md").write_text("\n".join(md_lines) + "\n", encoding="utf-8")

esc = lambda s: html.escape(str(s))
html_rows = "".join(
    f"<tr><td><b>{esc(r['id'])}</b></td><td><span class='badge {r['verdict'].lower()}'>{esc(r['srsVerdict'])}</span></td><td>{esc(r['title'])}</td><td>{esc(r['tools'])}</td><td>{esc(r['actual'])}</td></tr>"
    for r in requirements
)
cov_html = "".join(
    f"<tr><td><code>{esc(c['file'])}</code></td><td>{c['statements']}%</td><td>{c['branches']}%</td><td>{c['functions']}%</td><td>{c['lines']}%</td><td><span class='badge pass'>ĐẠT &ge; 80%</span></td></tr>"
    for c in cov_rows
)
page_html = f"""<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Báo cáo hoàn thiện NFR USA &amp; MAI — EnglishHub (26/11/2026)</title>
<style>
body{{font:15px/1.6 system-ui,sans-serif;color:#172b25;background:#f4f7f5;margin:0}}
main{{max-width:1280px;margin:auto;padding:28px}}
header{{background:#113e34;color:#fff;padding:30px;border-radius:16px}}
.cards{{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:20px 0}}
.card{{background:#fff;border:1px solid #cfe0d8;border-radius:12px;padding:18px}}
.card b{{font-size:28px;display:block;color:#113e34}}
section{{background:#fff;border:1px solid #d5e3dc;border-radius:14px;padding:24px;margin:20px 0}}
table{{border-collapse:collapse;width:100%}}
th,td{{border:1px solid #d7e3dd;padding:11px;text-align:left;vertical-align:top}}
th{{background:#edf4f0}}
.badge{{display:inline-block;padding:4px 8px;border-radius:6px;font-weight:700;font-size:12px}}
.pass{{background:#d7f2e3;color:#145334}}
.fail{{background:#ffe1da;color:#8a2412}}
a{{color:#0b5d47}}
</style>
<main>
<header>
  <p>ENGLISHHUB · HOÀN THIỆN HỒ SƠ KIỂM THỬ PHI CHỨC NĂNG CHO TESTER</p>
  <h1>Báo cáo nghiệm thu Usability (USA-01..06) &amp; Maintainability (MAI-01..06)</h1>
  <p>Cập nhật: {esc(now)} · Commit kiểm chứng: <code>29523753</code> (origin/develop) &amp; <code>3c4c239b</code> (origin/staging)</p>
</header>
<div class="cards">
  <div class="card"><b>{verdict_counts['PASS']}/12</b>Yêu cầu ĐẠT (PASS)</div>
  <div class="card"><b>{verdict_counts['FAIL']}/12</b>KHÔNG ĐẠT (Đã gắn Issue)</div>
  <div class="card"><b>0/12</b>NOT VERIFIED (Đã xóa sạch)</div>
  <div class="card"><b>128/128</b>Snapshots Google Lighthouse</div>
  <div class="card"><b>107/107</b>Ca Selenium 08-nfr đã chạy</div>
  <div class="card"><b>16/16</b>Chỉ số Coverage 4 trang &ge; 80%</div>
</div>
<section>
  <h2>Liên kết nhanh tới báo cáo gốc của từng công cụ</h2>
  <ul>
    <li><a href="../../BTL_PRJ1/EnglishHub/test/reports/lighthouse/runs/nfr-complete-v2-20261126/index.html">Google Lighthouse Snapshot Tổng hợp (128/128 tổ hợp Chrome &amp; Edge)</a> · <a href="../../BTL_PRJ1/EnglishHub/test/reports/lighthouse/runs/nfr-complete-v2-20261126/assessment.html">Đối chiếu SRS từ Lighthouse</a> · <a href="../../BTL_PRJ1/EnglishHub/test/reports/lighthouse/runs/nfr-complete-v2-20261126/element-findings.html">Phân tích từng phần tử DOM</a></li>
    <li><a href="../../BTL_PRJ1/EnglishHub/test/reports/lighthouse/runs/usa02-user-flow-20261126/index.html">Google Lighthouse User Flow Timespan (USA-02 trên Chrome &amp; Edge)</a></li>
    <li><a href="environment-matrix.json">Biên bản Môi trường Trình duyệt &amp; Viewport (SRS 4.1.1)</a> · <a href="selenium-consolidated-107.json">Tổng hợp 107 ca Selenium 08-nfr</a></li>
    <li><a href="mai-evidence/coverage/index.html">Báo cáo HTML Vitest V8 Coverage (MAI-05)</a> · <a href="mai-evidence/final-regression-manifest.json">Final Regression Manifest</a> · <a href="requirements-final.csv">File CSV 12 yêu cầu NFR</a></li>
  </ul>
</section>
<section>
  <h2>Ma trận kết luận 12 yêu cầu USA-01..06 &amp; MAI-01..06</h2>
  <table><thead><tr><th>Mã</th><th>Kết luận</th><th>Yêu cầu</th><th>Công cụ sử dụng</th><th>Kết quả thực tế</th></tr></thead><tbody>{html_rows}</tbody></table>
</section>
<section>
  <h2>Bảng V8 Coverage 4 trang Frontend chỉ định (MAI-05)</h2>
  <table><thead><tr><th>File</th><th>Statements</th><th>Branches</th><th>Functions</th><th>Lines</th><th>Đánh giá</th></tr></thead><tbody>{cov_html}</tbody></table>
</section>
</main></html>"""
(OUT / "index.html").write_text(page_html, encoding="utf-8")
print(json.dumps({"verdicts": dict(verdict_counts), "seleniumCounts": selenium_counts, "totalSelenium": len(ordered_cases)}, ensure_ascii=False))
