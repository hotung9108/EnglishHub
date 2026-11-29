✅ [TESTER ACCEPTANCE] ĐÃ KIỂM THỬ LẠI & NGHIỆM THU ĐẠT

Trạng thái: PASSED (phạm vi chức năng nêu dưới)
Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.
Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).
Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.
PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/380

### 1. Kết quả Expected vs Actual
PASS phần sửa403/phân trang/tìm kiếm: Giáo viên dùng endpoint candidates đúng quyền; các trang1/2/3 limit50 trả200 trên tổng109; tìm email chính xác trả1 kết quả. UI tìm được học viên ngoài100 bản ghi đầu; API phân trang trả các phần tử khác nhau.
Lỗi sản phẩm liên quan còn tồn tại: bấm trực tiếp checkbox không giữ lựa chọn; bấm dòng thì chọn và thêm học viên thành công. So mã trước PR380 đã có row onClick và checkbox onChange cùng toggle, nên đây là lỗi cũ, không phải regression do PR380. Nghiệm thu PASS giới hạn ở403/phân trang/tìm kiếm của thẻ.

### 2. Minh chứng kỹ thuật
Gói đính kèm QA-BE-86-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.
Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.

### 3. Kết luận & người phụ trách
@tunnguyn601
Nghiệm thu ĐẠT phần chức năng đã kiểm; chuyển Done (Sprint 9) theo yêu cầu.
Nhờ @tunnguyn601 xem riêng lỗi checkbox (hai sự kiện toggle); bằng chứng tái hiện và workaround nằm trong gói đính kèm. Việc chuyển Done không có nghĩa lỗi checkbox đã được sửa.

[qa-retest-20261121-pr-audit-v1]