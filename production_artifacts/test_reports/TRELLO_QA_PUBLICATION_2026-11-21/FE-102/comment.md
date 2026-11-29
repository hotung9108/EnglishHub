❌ [QA RETEST REPORT - CHƯA ĐẠT TOÀN THẺ]

Trạng thái: PARTIAL / CHƯA NGHIỆM THU
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/389

### 1. Kết quả Expected vs Actual
PASS phần đã triển khai: text19 từ bị chặn,20/21 từ được nhận theo ngưỡng text của PR; tệp nhị phân0 byte bị chặn bằng Toast.
FAIL phần file theo yêu cầu hiện hành: PDF/DOCX chứa0/19/20 từ vẫn nộp được,21 từ được nhận; TXT hợp lệ30 từ bị từ chối định dạng dù giao diện công bố hỗ trợ. PR389 chỉ chặn text-only và0 byte, không trích chữ/đếm từ nội dung file.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-FE-102-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@tinsntrn
Giữ Testing; các phần PASS được ghi riêng ở trên, chưa đóng toàn thẻ.
Bổ sung kiểm tra nội dung PDF/DOCX phải >20 từ và hỗ trợ TXT đúng yêu cầu đã thống nhất; kiểm cả client/API. Tái hiện: chọn từng fixture theo số từ, nộp phần rồi xác nhận nộp toàn bài; file thiếu từ hiện vẫn được chấp nhận. Giữ Testing đến khi các nhánh file đạt.

[qa-retest-20261121-pr-audit-v1]