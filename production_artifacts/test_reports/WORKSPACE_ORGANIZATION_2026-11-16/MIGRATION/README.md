# Chuyển Selenium sang cấu trúc chính — 16/11/2026

- Bộ mới: [test/selenium/README.md](../../../../test/selenium/README.md).
- [Bản đồ source mới](path-map.json).
- [Source đã lưu trữ và SHA256](archived-paths.json).
- [Tham chiếu bản sao lưu](backup-reference.json); ZIP private không nằm trong Git và có cấu hình local.
- Danh mục vẫn 170 ca, 168 procedure và 2 loại khỏi phạm vi. Không sửa expected hay kết quả lịch sử.
- Báo cáo cũ giữ tại chỗ, đối chiếu bằng `preserved-reports-manifest.json` ở thư mục backup.
- Qase chỉ có cấu trúc mapping, chưa đồng bộ.

Các công cụ build-traceability chỉ xuất `cases.imported.json`; không ghi đè catalog đã được review.
Các launcher/source QA cũ ở archive để tham khảo; muốn chạy nguyên bản cần khôi phục ZIP thành bản riêng và cài dependency.

Kết quả kiểm tra sau migration ghi trong `verification.json`. Đây là kiểm tra tổ chức code/offline và các smoke được liệt kê riêng, không thay thế toàn bộ 170 ca staging sau migration.

## Kết quả bàn giao

- 26/26 kiểm tra offline PASS; 51 module JS được kiểm cú pháp và import, không có đường dẫn thiếu.
- 168 procedure giữ nguyên hàm run/prepare và coverage (chỉ chuẩn hóa xuống dòng khi so sánh). 50 biểu thức ca tách từ management/grading được đối chiếu nguyên văn với trước migration.
- 170 mã ca được giữ, gồm 2 scope exclusion. Catalog mới tương đương hoàn toàn dữ liệu JSON trước migration.
- 6/6 smoke staging PASS: LOGIN_001, USER_003, ASG_009, DO_009, SCR_004, RES_010.
- Cleanup smoke: 17 DELETED, lớp #179 ARCHIVED, không có lỗi cleanup. ARCHIVED vẫn tồn tại, không gọi là đã xóa sạch.
- 50.018 tệp minh chứng cũ được kiểm SHA256 sau migration, không thay đổi. Các lượt mới dùng thư mục riêng.
- Source cũ và launcher QA được archive có manifest; cấu hình local vẫn ở vị trí riêng hoặc private backup, không chuyển credential vào Git.
- Trong kiểm tra ban đầu, launcher cũ không hiểu --list và thực hiện smoke giao diện đăng nhập QA28-SMOKE-001; không đăng nhập hoặc tạo fixture. Báo cáo phụ được giữ tại reports/run-2026-11-16T16-31-30-585Z. Bộ mới từ chối cờ không hỗ trợ trước khi chạy staging.
- Không commit/push, không sửa sản phẩm và không ghi lên Qase.

Các source/launcher đã chuyển được ghi trong archived-paths.json; phần hiển thị “deleted” của Git là đường dẫn cũ trước khi Git nhận diện move, không có nghĩa đã bỏ source. Thư mục rỗng cũ được chuyển vào private backup; không xóa dữ liệu để làm gọn.
