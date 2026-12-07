# Kiểm thử EnglishHub — bắt đầu ở đây

Bộ chính ở **test/**. Selenium chia nhóm chức năng → UC → case, hiện có **561 mã trong catalog** (`449` mã thực thi đa thiết bị PC/Tablet/Mobile trên Staging PR `#490`, `4` mã ngoài phạm vi), theo SRS chuẩn 35 Use Cases (`UC001–UC035`) và kiểm kê đồng bộ Qase ngày `07/12/2026`; giữ 170 mã gốc để truy vết. Cả 35 UC đều có $\ge 10$ ca trên Qase. Test Reborn đã chuyển thành archive, không chạy như bộ chính thứ hai. [Bổ sung 28 ca cho 12 UC ít ca](../production_artifacts/test_reports/LOW_UC_AUTOMATION_2026-11-24/summary.json) · [Lượt nghiệm thu 22/11](../production_artifacts/test_reports/ACCEPTANCE_2026-11-22/README.md) · [Báo cáo hồi quy cuối 05/12](../production_artifacts/test_reports/TRELLO_GITHUB_RETEST_20261205/README.md).

## Bạn muốn làm gì?

Thành viên mới bắt đầu ở [hướng dẫn cài và chạy](docs/TEAM_SETUP.md).

| Việc cần làm | Mở ở đâu |
|---|---|
| Tra yêu cầu đã chốt trước khi tạo/sửa case | [Sổ yêu cầu: SRS + issue/PR/Trello](requirements/README.md) · `node requirements/find.mjs <mã case hoặc chủ đề>` |
| Xem các điểm thực sự còn mâu thuẫn | [Danh sách cần chốt sau khi truy lịch sử](requirements/PENDING.md) |
| Tìm case theo UC/chức năng | [Mục lục Selenium](selenium/cases/README.md) |
| Tìm mã case và Qase ID | [Chỉ mục 561 mã](selenium/catalog/case-index.csv) |
| Chạy Selenium và cấu hình staging | [Hướng dẫn chạy](selenium/README.md) |
| Tận dụng tình huống từ bộ cũ | [Danh sách chờ rà](docs/review/README.md) |
| Lighthouse Accessibility, có đăng nhập | [Hướng dẫn Lighthouse](lighthouse/README.md) · [Lịch sử](reports/lighthouse/index.html) |
| Tìm collection API | [Catalog API](api/README.md) |
| Kiểm thử thủ công và khám phá UI/UX | [Manual](manual/README.md) |
| Viết báo cáo lỗi | [Mẫu bug](docs/templates/BUG_REPORT_TEMPLATE.md) |
| Kết quả từng lượt chạy | selenium/reports/<run-id>/ |
| Tìm, lọc và trình bày báo cáo | [Trang báo cáo](selenium/reports/index.html) |
| Tra mọi báo cáo API/manual/Qase/lịch sử | [Kho báo cáo chung](reports/index.html) |
| Báo cáo bàn giao | [production_artifacts/test_reports](../production_artifacts/test_reports/) |
| Source và minh chứng lịch sử | [Archive](archive/README.md) |

## Lệnh tìm kiếm và kiểm tra offline

Mở terminal tại test/:

~~~powershell
npm run find -- ASG_009
npm run find -- UC012
npm run find -- --role=teacher
npm run find -- --scope=api
npm run find -- --scope=legacy "mật khẩu"
npm run find -- --scope=bugs ADM-048
npm run find -- --scope=edges UC12
npm run selenium:check
npm run api:check
npm run reports:build
~~~

Các lệnh trên chỉ đọc/kiểm tra local. API nhập từ bộ cũ là NEEDS_REVIEW; api:check không gửi request và không chứng nhận nghiệp vụ.

## Chạy trên staging

Tại test/selenium, **npm test -- ASG_009** chạy một case; **npm test** chạy toàn bộ. Chạy thật tạo fixture trên staging và cần tài khoản riêng; xem README Selenium trước khi chạy. Đợt hợp nhất ban đầu không chạy staging hoặc ghi Qase. Sau khi tách, đã xác minh đủ 288 mapping Qase; lượt chạy ngày 17/11 nằm trong [báo cáo staging](../production_artifacts/test_reports/QASE_SYNC_FULL_STAGING_2026-11-17/README.md).

## Bản đồ thư mục

~~~text
test/
├── lighthouse/     audit Accessibility desktop theo vai trò, hỗ trợ USA
├── selenium/       cases theo UC, catalog, common, config, fixtures, integrations
├── api/            catalog và collection chờ rà
├── manual/         kịch bản thủ công và khám phá UI
├── reports/        mục lục report, lịch sử và TSR
├── performance/    hướng dẫn công cụ tải, chưa có suite tự động
├── tools/          công cụ NFR cài local
├── config/         cấu hình và kiểm tra môi trường cũ còn dùng
├── docs/           hướng dẫn, review, mẫu bug
├── fixtures/       dữ liệu mẫu dùng chung
├── scripts/        launcher và tìm kiếm
└── archive/        source lịch sử, không phải bộ chạy chính
~~~

Các scaffold `black-box/`, `white-box/`, `e2e/` và helper chỉ phục vụ chúng đã chuyển ra backup ngoài repository. Bộ chính là `selenium/`, API ở `api/`, manual ở `manual/`; dữ liệu bug lịch sử ở `bugs/imports/`. Xem [phạm vi kiểm thử](docs/testing-scope.md).

[Biên bản dọn và cách khôi phục](../production_artifacts/test_reports/TEST_CLEANUP_2026-11-17/README.md). Report lịch sử, fixture và mapping Qase được giữ nguyên.

[Biên bản hợp nhất](../production_artifacts/test_reports/TEST_REBORN_CONSOLIDATION_2026-11-17/README.md).


Bàn giao lịch sử ngày 21/11/2026: [báo cáo và hướng dẫn](../production_artifacts/test_reports/PM_HANDOFF_2026-11-21/index.html). Cập nhật đồng bộ cuối ngày `07/12/2026`: Catalog `561` mã (`449` mã × 3 thiết bị = `1.347` lượt chạy đã đồng bộ lên Qase `Run #67`, kết hợp `Run #66` Unit/Integration `2.319` ca); `16` kịch bản manual tại `test/manual/pm-decisions-2026-11-21/` giữ trạng thái `NOT_RUN` minh bạch.
