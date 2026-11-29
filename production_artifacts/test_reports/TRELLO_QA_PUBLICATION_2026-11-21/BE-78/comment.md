❌ [QA RETEST REPORT - CHƯA ĐẠT TOÀN THẺ]

Trạng thái: PARTIAL / CHƯA NGHIỆM THU
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/335

### 1. Kết quả Expected vs Actual
PASS API reset: mật khẩu mới đăng nhập 200; mật khẩu cũ và refresh token cũ trả401; Giáo viên/Học viên bị403. Biên kiểm thêm: chưa đăng nhập401, tự reset400, ID không có404, ID sai400; tài khoản LOCKED không bị tự mở và response có no-store.
Chưa đủ nghiệm thu toàn thẻ: phạm vi thẻ yêu cầu ghi vào bảng Audit Trail, trong khi PR335 công khai chỉ ghi sự kiện/log sau commit và không có migration bảng audit. BCrypt được thấy trong mã/test PR; chưa xác minh trực tiếp DB/log Staging, chưa đo coverage >80%. UI nối API thuộc FE-92, không tính vào PR này.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-BE-78-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@thaisndoan @hvittung
Giữ Testing; các phần PASS được ghi riêng ở trên, chưa đóng toàn thẻ.
Xác nhận và xử lý chênh lệch Audit Trail (bảng DB hay log được duyệt), bổ sung chứng cứ audit/coverage còn thiếu rồi gửi QA kiểm lại. Giữ Testing, không phủ nhận phần API đã PASS.

[qa-retest-20261121-pr-audit-v1]