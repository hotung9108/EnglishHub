❌ [QA RETEST REPORT - CHƯA ĐẠT TOÀN THẺ]

Trạng thái: PARTIAL / CHƯA NGHIỆM THU
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/387

### 1. Kết quả Expected vs Actual
PASS sửa P0 khóa toàn bài: nộp một phần giữ parent IN_PROGRESS/chưa có submittedAt; hoàn thành3 kỹ năng, hủy xác nhận không nộp toàn bài, xác nhận cuối mới SUBMITTED. PASS review Đọc: khôi phục đáp án cũ, sửa apple→banana, lưu lại và về Overview trong khi bài tổng còn mở.
Chưa đạt tiêu chí điều hướng toàn thẻ: lần nộp Đọc đầu tiên vẫn đi thẳng sang Writing thay vì về Overview như mô tả yêu cầu. Hành vi đi kỹ năng kế tiếp đã có từ trước PR387; chỉ review mode mới về Overview.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-FE-97-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@tinsntrn @hvittung
Giữ Testing; các phần PASS được ghi riêng ở trên, chưa đóng toàn thẻ.
Thống nhất điều hướng nộp lần đầu với tiêu chí trên thẻ: sửa về Overview hoặc cập nhật yêu cầu có xác nhận của Lead. Giữ Testing phần chênh lệch này; không ghi lỗi khóa toàn bài vẫn còn.

[qa-retest-20261121-pr-audit-v1]