# Selenium EnglishHub — bộ chính 170 ca

Source chia theo vai trò/chức năng, không chia theo batch. Mã test giữ nguyên.

```text
selenium/
├── admin/              Tài khoản, giáo viên, học viên, lớp, báo cáo
├── teacher/            Bài tập, chấm điểm, thành viên, tiến độ
├── student/            Lớp, làm bài, tự chấm, kết quả
├── common/             Auth/profile/NFR và helper dùng chung
│   ├── runner/         CLI, registry, batch, báo cáo, mã băm
│   ├── ui/             Thao tác Selenium
│   ├── fixtures/       Tạo dữ liệu, journal, cleanup
│   └── flows/          Helper luồng lớp và chấm bài
├── catalog/            Nội dung ca và bảng tra cứu
├── config/             Bộ nạp môi trường
├── fixtures/           Audio và tài liệu mẫu
├── integrations/qase/  Mapping dự kiến; chưa đồng bộ ghi
├── tools/              Tra cứu, kiểm chứng và xem báo cáo
├── tests/              Kiểm thử offline của bộ chạy
├── reports/            Kết quả runtime, không commit
└── run.js              Launcher chính
```

Một file `.cases.js` chứa các ca của một chức năng. `.test.js` kiểm tra chính bộ chạy, dùng offline. Registry từ chối mã ca trùng.

## Cách chạy

Node.js 22+, Chrome/Edge và WebDriver tương thích. Fixture giọng nói dùng Microsoft David Desktop trên Windows. Cài dependency bằng `npm ci` tại `test/selenium`.

```powershell
# Chỉ tra cứu/kiểm tra, không gọi staging
npm run list
npm run find -- ASG_009
npm run find -- --role=teacher --requirement=UC012
npm run check

# Thực thi trên staging: cần credential admin bootstrap qua .env hoặc biến môi trường
npm test -- ASG_009
npm run test:admin
npm run test:teacher
npm run test:student
npm test

# Chia toàn bộ thành 7 batch, tối đa 25 ca/batch
npm run test:all
node common/runner/run-batches.js --list
node common/runner/run-batches.js --resume=reports/batch-session-<timestamp>
```

`SELENIUM_ADMIN_EMAIL`, `SELENIUM_ADMIN_PASSWORD` lấy từ môi trường local, không ghi vào Git. Dùng `SELENIUM_HEADLESS=false` để quan sát trình duyệt, `SELENIUM_BROWSER=edge` để chọn Edge. Giữ nguyên credential riêng của từng vai trò; không tự hợp nhất các `.env` cũ.

`npm test` không có ID chạy đủ danh mục; không dùng nó để chỉ kiểm tra cài đặt. Lệnh chưa hỗ trợ bị từ chối trước khi tạo fixture. `test:admin/teacher/student` lọc theo vai trò fixture ban đầu; ca liên vai trò có thể đăng nhập vai trò khác trong các bước sau. Các ca chung không có fixture-role cụ thể tra trong catalog và chạy theo ID.

## Tìm lại một ca

- [case-index.csv](catalog/case-index.csv): mã, tên, yêu cầu, vai trò, file source, phạm vi, Qase ID.
- [cases.json](catalog/cases.json): nội dung gốc, expected đã rà, nguồn SRS và scope exclusion.
- `npm run find -- "tiêu đề"`: tìm theo nội dung, ID hoặc mã yêu cầu.
- Kết quả thực thi: `reports/<run-id>/<case-id>/execution.json`, ảnh PNG và evidence JSON.
- Index được sinh lại bằng `node tools/build-case-index.js`; không sửa CSV/JSON index bằng tay.

## Trạng thái và lịch sử

Giữ đủ 170 ID: 168 ca có procedure, 2 ca được loại khỏi phạm vi. FAIL có thể là lỗi sản phẩm, locator, runtime hoặc dữ liệu test; đọc minh chứng trước khi tạo bug. BLOCKED không phải PASS. Không thay expected theo hành vi đang lỗi để tăng tỷ lệ PASS.

Migration chỉ đổi tổ chức source và đường dẫn, không sửa yêu cầu/test logic còn tồn đọng. Kết quả 170 ca trước migration là 116 PASS, 33 FAIL, 19 BLOCKED, 2 SKIPPED. Đây là kết quả lịch sử, không được gọi là lượt chạy mới theo mã băm sau migration.

Các thư mục `.env`, `.cache`, báo cáo lồng dưới Admin/Teacher/Student hoặc batch cũ được giữ tại chỗ để bảo toàn state và liên kết. Chúng không phải source hiện hành. Không tự xóa journal còn liên quan tài nguyên staging.

## Bộ cũ và Qase

- [Source trước migration](../archive/selenium-before-layout-20261116/README.md).
- [Biên bản và bản đồ đường dẫn](../../production_artifacts/test_reports/WORKSPACE_ORGANIZATION_2026-11-16/MIGRATION/README.md).
- [Hướng dẫn workspace](../docs/WORKSPACE.md).
- [Qase](integrations/qase/README.md): mới chuẩn bị mapping, chưa ghi ca/kết quả. ID trống chưa có nghĩa đã đồng bộ.

Không đưa `.env`, backup private, node_modules hay toàn bộ reports vào Git. Giữ bản báo cáo bàn giao chọn lọc trong `production_artifacts/test_reports/`.
