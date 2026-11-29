✅ [TESTER ACCEPTANCE] ĐÃ KIỂM THỬ LẠI & NGHIỆM THU ĐẠT

Trạng thái: PASSED (phạm vi chức năng nêu dưới)
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/381

### 1. Kết quả Expected vs Actual
PASS chặn giáo viên LOCKED: tạo/cập nhật lớp với giáo viên khóa trả400; lần cập nhật thất bại giữ nguyên giáo viên cũ. Giáo viên ACTIVE được gán và lưu thành công200. Đã đối chiếu kiểm tra trạng thái/tài khoản xóa mềm trong adapter cùng test của PR381.
Kết quả API/UI liên quan đạt; các giới hạn race/seed PR nêu ngoài phạm vi không được dùng làm kết luận lỗi mới.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-BE-83-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@thaisndoan
Nghiệm thu ĐẠT phần chức năng đã kiểm; chuyển Done (Sprint 9) theo yêu cầu.


[qa-retest-20261121-pr-audit-v1]