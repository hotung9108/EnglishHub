❌ [QA RETEST REPORT - CHƯA ĐẠT TOÀN THẺ]

Trạng thái: PARTIAL / CHƯA NGHIỆM THU
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/326

### 1. Kết quả Expected vs Actual
FAIL chức năng Excel: vào chi tiết bài tập bằng Giáo viên sở hữu lớp, không có nút xuất danh sách bài nộp Excel; chưa thể kiểm tệp .xlsx, loading hoặc thời gian tải <5 giây.
Đính chính liên kết: PR326 thực tế là FE-87 quản lý thành viên, không phải bản sửa xuất Excel. Đã kiểm đúng luồng thêm → xóa → chuyển học viên của PR326 và đều PASS; thẻ liên quan: https://trello.com/c/y5oEbJu7 . Không quy việc thiếu Excel cho tác giả PR326.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-FE-83-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@tunnguyn601 @hvittung
Giữ Testing; các phần PASS được ghi riêng ở trên, chưa đóng toàn thẻ.
Đối soát lại PR gắn nhầm trên thẻ; bổ sung/triển khai đúng chức năng xuất Excel và gửi PR tương ứng để retest.

[qa-retest-20261121-pr-audit-v1]