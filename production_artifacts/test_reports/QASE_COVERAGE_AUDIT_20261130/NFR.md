# Kiểm toán Usability và Maintainability — 30/11/2026

## Kết luận và phạm vi bằng chứng

Chưa có căn cứ tuyên bố phủ toàn trang hoặc nghiệm thu toàn dự án. Có 118 ca `NFR_` trong catalog, gồm 48 ca layout (12 trạng thái × Chrome/Edge × 1366/1920). Báo cáo `docs/core/05.EVIDENCE.md:56` còn ghi 60 ca. Route inventory đếm 65 đường dẫn khai báo tường minh, 56 page routes và 45 nhóm vai trò + component; alias/redirect được ghi riêng trong CSV, không suy ra một route tương đương đã thực thi.

Nguồn chuẩn là final PDF 21/11 và `test/requirements/approved.json`, theo `test/requirements/README.md`. `docs/core/01.SRS.md` còn mô tả USA/MAI phiên bản cũ. MAI-05 cuối chỉ yêu cầu bốn trang chỉ định đạt 80% ở từng chỉ số; coverage toàn src dưới 80% là chẩn đoán bổ sung, không tự thành vi phạm MAI-05.

## Usability: trang, assertion, lần chạy

- Registry Lighthouse có 68 target; lần bổ sung này thêm archive, reset form chưa có token, 403 và 404. Tình trạng thực thi từng target/browser nằm ở `freshAuditedSnapshots` và raw run mới phía dưới. Reset không dùng token giả, không thực hiện reset mật khẩu.
- Có 45/45 nhóm vai trò + component có ít nhất một target; 45/45 nhóm đã có snapshot mới khi thu thập. Đây là độ phủ mẫu trang; không tự bao phủ mọi URL alias, dữ liệu, trạng thái hoặc thao tác trong trang.
- URL canonical chưa target trực tiếp nhưng cùng component đã có target qua URL khác: /admin/accounts/profile → /admin/profile; /teacher/classes/:id → /teacher/classes/:id/progress; /student/assignments/:id/result → /student/submissions/:id; /student/assignments/:id → /student/assignments/writing/:id. Đây là alias/template mapping; đường đi, quyền và redirect từng alias vẫn phải kiểm riêng.
- Màn canonical chưa có case layout theo component: /forgot-password, /reset-password, /404, /403, /admin/dashboard, /admin/accounts/profile, /admin/roles, /admin/classes, /admin/classes/archive, /admin/classes/:id, /admin/teachers, /admin/teachers/create, /admin/teachers/:id, /admin/students, /admin/students/create, /admin/students/:id, /admin/reports, /admin/audit/gradings, /teacher/dashboard, /teacher/classes, /teacher/classes/:id, /teacher/assignments, /teacher/assignments/:id, /teacher/assignments/:id/submissions, /teacher/assignments/:id/edit, /teacher/profile, /student/dashboard, /student/classes, /student/classes/:id, /student/assignments, /student/assignments/:id/overview, /student/feedback, /student/grades, /student/analytics, /student/profile. Trường `layoutCaseIds` ánh xạ theo component; nó không chứng minh mọi route alias hoặc trạng thái trên component đã chạy.
- Đã sửa hai false-positive trong `nfr-expanded10.cases.js`: reset kiểm đúng controls/nhãn và BLOCKED khi thiếu token thật, thay vì body không rỗng; audit bắt buộc search, empty rows và reset khôi phục record gốc, BLOCKED nếu không có baseline fixture. Internal harness check không thay live execution của hai ca mới sửa.
- Nhất quán nhãn/icon/trạng thái mới kiểm mẫu: `nfr.cases.js:150` draft/cancel hai cặp; `:166` icon tại accounts/classes/assignments; `:175` badge locked student list/detail. Không đủ tuyên bố mọi trạng thái trên mọi trang nhất quán.
- Run `staging-live-20261130/summary.json` có 7 snapshot, browser ['chrome'], deployedSha `NOT_VERIFIED`. Raw scope là supporting evidence, không automatic PASS/FAIL. Không lấy trung bình 94 làm điểm Usability toàn hệ thống.
- Run lịch sử `nfr-complete-v2-20261126` có 128 snapshot Chrome/Edge nhưng raw startedAt 21/11 và local SHA ec5f9ca; deployed SHA chưa xác minh. Không kế thừa nghiệm thu cho source hiện tại.
- Run mới `coverage-audit-20261130` đã ghi 136 kết quả: {'AUDITED': 136}; finishedAt `2026-11-30T13:02:54.895Z`. Xem raw `test/reports/lighthouse/runs/coverage-audit-20261130/summary.json`; snapshot AUDITED không có nghĩa USA PASS. `freshAuditedSnapshots` trong matrix ghi browser thực sự đã audit.
- Cleanup run mới: {"errors": [], "remaining": [{"type": "class", "id": 765, "state": "ARCHIVED"}]}. `ARCHIVED` khác `DELETED`; không ghi toàn bộ fixture đã xóa khi vẫn còn lớp lưu trữ.

## Maintainability và số đo cục bộ

Checklist nghiệm thu có **12/12 yêu cầu áp dụng: 0 PASS đã xác minh, 0 FAIL mới được xác minh, 12 NOT_VERIFIED** trên release hiện tại (chưa chốt deployed SHA và thiếu dynamic/regression/setup/CI). Đây là denominator cấp yêu cầu, không phải snapshot hoặc case count. `nfr-requirement-checklist.csv` nêu điều kiện còn thiếu cho từng USA/MAI. Bằng chứng thành phần như 16/16 chỉ số coverage bốn file đạt được báo riêng; không chuyển thành PASS cả nhóm.

Profile mới `frontend/vitest.full-coverage.config.ts` đo toàn bộ `src/**/*.ts,tsx`, loại test/type declaration, ghi `coverage-full`; giữ baseline `vitest.config.ts` nguyên trạng. Dùng cùng component/unit suite hiện có; không coi đó là API/e2e suite hoặc coverage toàn bộ các tầng của dự án.

| Phạm vi | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| Toàn frontend src | 56.29 | 50.33 | 47.98 | 57.5 |
| Login.tsx | 100 | 94.36 | 100 | 100 |
| TeacherCreateAssignment.tsx | 92.33 | 80.64 | 86.76 | 92.53 |
| StudentAssignmentWriting.tsx | 90.17 | 80.6 | 89.36 | 91.12 |
| TeacherSubmissionDetails.tsx | 93.33 | 80.06 | 94.28 | 95.47 |

Chi tiết counts, hash và thời gian artifact: `nfr-metrics.json`. Stdout từng lần: `*-run.log`. Các file FE baseline đọc từ báo cáo toàn src này chỉ là đối chiếu; lệnh acceptance baseline vẫn chạy riêng bằng `npm run test:ui`.

Số test runner không đồng nghĩa số record Qase: tham số hóa, component/unit và các cấp tổng hợp khác nhau. Không so trực tiếp 1.665 FE tests hay 1.730 BE tests với số bản ghi Qase để kết luận đồng bộ.

Profile toàn FE đo 178 file nguồn; 29 file có dòng thực thi nhưng 0 dòng được chạy trong suite này. Các file lớn chưa được suite unit/component chạy gồm: src/pages/TeacherAssignmentDetails.tsx, src/pages/TeacherDashboard.tsx, src/pages/TeacherAssignmentGrading.tsx, src/hooks/useSubmission.ts, src/hooks/useStudentEvaluation.ts, src/pages/StudentAssignments.tsx, src/pages/StudentWorkspace.tsx, src/pages/StudentGrades.tsx, src/pages/Settings.tsx, src/hooks/useAudioRecorder.ts. Điều này không phủ nhận E2E riêng nếu có; hai loại coverage cần chứng cứ riêng.

Phân loại từng failure BE từ XML: {'CONTEXT_FAILURE_THRESHOLD_UNREACHED': 84, 'DB_CONNECTION_REFUSED': 2, 'DOCKER_UNAVAILABLE': 27}. Context failure-threshold là ca chưa đạt tới assertion sau khi context trước đó lỗi; chưa tự xác nhận nguyên nhân gốc cho từng ca. Không ghi các ca này PASS hoặc tự phân loại lỗi sản phẩm. XML directory có thể giữ file cũ; dùng `backendCurrentRunTotals`/stdout để báo tổng run mới. AI skips và lý do được lưu riêng trong `aiJUnit` (FFmpeg/FFprobe thiếu trong PATH nếu có).

- MAI-01: có cấu trúc FE/BE/AI và review lịch sử; chưa thực hiện review trách nhiệm toàn bộ diff release hiện tại. Không suy PASS từ cấu trúc thư mục đơn thuần.
- MAI-02: lần BE mới không hoàn thành kiểm migration vì PostgreSQL/Flyway không kết nối và Docker không có; giữ kết quả môi trường riêng với bug sản phẩm.
- MAI-03: Git/PR review cần đúng release SHA; collector không ghi remote và không kế thừa verdict lịch sử.
- MAI-04: chưa lặp fresh-member setup end-to-end; account/bootstrap trong source có thể đã thay so báo cáo 26/11, nên không giữ FAIL cũ khi chưa retest.
- MAI-05: lưu frontend full-source, bốn file chỉ định, Jacoco partial và AI nếu công cụ chạy được. Bộ hồi quy chưa PASS đầy đủ vì run BE thiếu dịch vụ; TODO/SKIP không tính PASS.
- MAI-06: local coverage test không thay CI đúng SHA và build; chưa xác minh deployed SHA hoặc CI nghiệm thu.
- Sonar `http://localhost:9000`: `UNAVAILABLE`; <urlopen error [WinError 10061] No connection could be made because the target machine actively refused it>. Không suy số đo Sonar từ Lighthouse hoặc độ phủ test.

Số đo BE từ partial execution: {'INSTRUCTION': {'missed': 18999, 'covered': 22294, 'pct': 53.99}, 'BRANCH': {'missed': 1671, 'covered': 1724, 'pct': 50.78}, 'LINE': {'missed': 3832, 'covered': 4627, 'pct': 54.7}, 'COMPLEXITY': {'missed': 1805, 'covered': 1748, 'pct': 49.2}, 'METHOD': {'missed': 758, 'covered': 1089, 'pct': 58.96}, 'CLASS': {'missed': 127, 'covered': 349, 'pct': 73.32}}. Số đo AI app: {'covered_lines': 1011, 'num_statements': 1353, 'percent_covered': 72.14161346488683, 'percent_covered_display': '72', 'missing_lines': 342, 'excluded_lines': 0, 'percent_statements_covered': 74.72283813747228, 'percent_statements_covered_display': '75', 'num_branches': 370, 'num_partial_branches': 52, 'covered_branches': 232, 'missing_branches': 138, 'percent_branches_covered': 62.7027027027027, 'percent_branches_covered_display': '63'}. Tỷ lệ coverage sử dụng số dòng/nhánh được instrument, không phải tỷ lệ record Qase hoặc tỷ lệ use case.

## Tái lập

1. `cd frontend; npx vitest run --coverage --config vitest.full-coverage.config.ts` (report `frontend/coverage-full`).
2. `cd backend; ./gradlew.bat test jacocoTestReport`; khi DB/Docker thiếu, báo partial/blocker. `./gradlew.bat jacocoTestReport -x test` chỉ dựng báo cáo từ execution đã có, không chạy lại test.
3. AI cần Python + dependencies trong requirements và coverage. `python -m coverage run --branch --source=app -m pytest --junitxml=<output>/ai-junit.xml`, sau đó `python -m coverage json -o <output>/ai-coverage.json`. Lần này công cụ cài riêng tại `D:/tmp/englishhub-nfr-coverage-tools` qua PYTHONPATH; không sửa dependency repo.
4. Tại root: `python test/scripts/audit-nfr-coverage.py`; `node --test test/lighthouse/tests/config.test.mjs` xác minh registry. Collector không gọi staging hoặc ghi Qase.

Giới hạn: matrix tạo từ Route khai báo trong App.tsx và registry hiện có, không phải browser crawl. Component chung không đồng nghĩa dữ liệu/permission/alias giống nhau. Chỉ khẳng định đã chạy khi có log/raw result gắn đúng commit và môi trường.

Fingerprint source hiện tại (cả file chưa commit) là `d6daa22626a9f57a03c602fe43d85bc7ea37593f70762b082a58b113117354a1`, 1113 file; xem `nfr-source-manifest.json`. Fingerprint thu lúc collect, không hồi tố chứng minh các assertion Selenium mới sửa đã chạy. Lighthouse dùng snapshot runner riêng, không load file case Selenium vừa chỉnh.
