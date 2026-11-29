import {writeFile,copyFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'../../..');
await copyFile(resolve(root,'test/README.md'),'D:/ki7/prj1/backups/test-reborn-before-consolidation-20261117/test-README-before.md');
await writeFile(resolve(root,'test/README.md'),`# Kiểm thử EnglishHub — bắt đầu ở đây

Bộ chính ở **test/**. Selenium chia nhóm chức năng → UC → case, giữ 170 mã và mapping Qase. Test Reborn đã chuyển thành archive, không chạy như bộ chính thứ hai.

## Bạn muốn làm gì?

| Việc cần làm | Mở ở đâu |
|---|---|
| Tìm case theo UC/chức năng | [Mục lục Selenium](selenium/cases/README.md) |
| Tìm mã case và Qase ID | [Chỉ mục 170 ca](selenium/catalog/case-index.csv) |
| Chạy Selenium và cấu hình staging | [Hướng dẫn chạy](selenium/README.md) |
| Tận dụng tình huống từ bộ cũ | [Danh sách chờ rà](docs/review/README.md) |
| Tìm collection API | [Catalog API](api/README.md) |
| Viết báo cáo lỗi | [Mẫu bug](docs/templates/BUG_REPORT_TEMPLATE.md) |
| Kết quả từng lượt chạy | selenium/reports/<run-id>/ |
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
~~~

Các lệnh trên chỉ đọc/kiểm tra local. API nhập từ bộ cũ là NEEDS_REVIEW; api:check không gửi request và không chứng nhận nghiệp vụ.

## Chạy trên staging

Tại test/selenium, **npm test -- ASG_009** chạy một case; **npm test** chạy toàn bộ. Chạy thật tạo fixture trên staging và cần tài khoản riêng; xem README Selenium trước khi chạy. Đợt hợp nhất này không chạy staging hoặc ghi Qase.

## Bản đồ thư mục

~~~text
test/
├── selenium/       cases theo UC, catalog, common, config, fixtures, integrations
├── api/            catalog và collection chờ rà
├── performance/    kịch bản tải và hướng dẫn
├── docs/           hướng dẫn, review, mẫu bug
├── fixtures/       dữ liệu mẫu dùng chung
├── scripts/        launcher và tìm kiếm
└── archive/        source lịch sử, không phải bộ chạy chính
~~~

Các thư mục black-box/, white-box/, e2e/, bugs/ còn từ cấu trúc trước chưa tự động gom vào runner chính. Không tính file placeholder là test đã triển khai. Unit/integration test thật nên nằm cùng backend/frontend/AI tương ứng.

[Biên bản hợp nhất](../production_artifacts/test_reports/TEST_REBORN_CONSOLIDATION_2026-11-17/README.md).
`);
await writeFile(resolve(root,'test/api/README.md'),`# Catalog API EnglishHub

Đã nhận 8 collection từ Test Reborn vào review/<suite-id>/collection.json, tổng 623 request (đếm đệ quy). Đây không phải 623 test case được duyệt.

Tất cả đang **NEEDS_REVIEW**. Chưa bật chạy collection hoặc ghi Qase. Environment cũ và runner có credential mặc định không được nhập vào bộ hiện hành; nguyên gốc vẫn trong archive riêng.

Từ test/: **npm run api:list**, **npm run api:check**, **npm run find -- --scope=api**. Lọc suite: **node api/catalog.js --check --suite=teacher-assignment**. Không nạp .env hay gửi request.

Trước khi duyệt: kiểm UC theo Group-04, request/expected/assertion, dữ liệu và cleanup riêng, so với API test có sẵn, cập nhật mapping Qase thật. Không tái dùng suite ID cũ mặc định.

dev/auth-api.test.js, các test ở ../black-box/api/ và collection local ngoài catalog chưa được kết luận trùng/thiếu trong đợt này; không tự chạy qua catalog mới.
`);
console.log('Updated main navigation and API guide; previous main README backed up.');
