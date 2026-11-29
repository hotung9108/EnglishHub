❌ [QA RETEST REPORT - CHƯA ĐẠT TOÀN THẺ]

Trạng thái: PARTIAL / CHƯA NGHIỆM THU
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/390

### 1. Kết quả Expected vs Actual
PASS Reading Option A: tạo/lưu phương án và correctAnswer đạt.
FAIL AI tự cập nhật: backend đã AI_GRADED và có suggestedScore3/4 nhưng giao diện vẫn chưa hiện gợi ý, khiến hai luồng duyệt/từ chối không thể tiếp tục. Tái hiện: mở chi tiết bài nộp Writing, chờ AI hoàn tất, đối chiếu API với UI trước khi tải lại thủ công.
Đối chiếu lịch sử PR390: commit đầu thêm polling, commit68a153f thay lại thành tải một lần sau3500ms; diff cuối merge của TeacherSubmissionDetails.tsx không còn thay đổi so với nền. Mô tả “controlled polling” không phản ánh mã cuối.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-FE-103-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@tinsntrn
Giữ Testing; các phần PASS được ghi riêng ở trên, chưa đóng toàn thẻ.
Khôi phục cơ chế cập nhật đến trạng thái kết thúc có timeout/cleanup phù hợp; kiểm AI mất >3,5 giây và nhánh lỗi/thiếu nội dung. Giữ Testing mục realtime AI; không phủ nhận phần Option A đã đạt.

[qa-retest-20261121-pr-audit-v1]