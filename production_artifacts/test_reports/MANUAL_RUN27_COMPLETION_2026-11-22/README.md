# Hoàn tất Manual UI Run 27 — 22/11/2026

Đã chạy trực tiếp trên Staging 8 ca trước đó Untested và kiểm lại ca 4663 đang Skipped. Dùng trình duyệt Chrome Selenium, tài khoản/lớp/bài nộp QA riêng; đã xem ảnh kết quả. Không dùng lại tài khoản cá nhân hoặc ID lớp 171 trong case cũ.

| Case Qase | Phần kiểm tra | Kết quả cuối lượt này |
|---|---|---|
| EAM-4652 | Email có khoảng trắng biên | FAILED theo kỳ vọng UI hiện có |
| EAM-4690 | Giáo viên xuất sổ điểm CSV | PASSED |
| EAM-4691 | Học viên xem điểm và nhận xét | PASSED |
| EAM-4692 | Học viên gọi API sửa điểm | PASSED — HTTP 403, điểm/nhận xét giữ nguyên |
| EAM-4693 | Học viên vào URL Admin | PASSED — trang 403 |
| EAM-4694 | Học viên vào URL Teacher | PASSED — trang 403 |
| EAM-4695 | Khách mở trang Teacher | PASSED — chuyển /login |
| EAM-4696 | URL không tồn tại | PASSED — trang 404 có nút quay về |
| EAM-4663 | Admin xem lịch sử sửa điểm | PASSED — đúng giáo viên, 7.5 → 8, lý do và thời điểm |

Ca 4652: đã nhập email có ba khoảng trắng mỗi biên, nhưng giá trị đọc lại từ input đã mất khoảng trắng; UI đăng nhập thành công. Gửi API trực tiếp với chuỗi chưa loại khoảng trắng trả HTTP 400, thông báo “Email không được chứa khoảng trắng ở đầu hoặc cuối.” Do đó không kết luận backend bỏ kiểm tra khoảng trắng; cần đối soát hành vi chuẩn hóa ở UI với kỳ vọng case. Giữ FAILED cho kỳ vọng UI được ghi trong Qase, không tự đổi case hoặc mở lại issue #262.

CSV tải trong 479 ms, có đúng tên học viên fixture và điểm 7.5 khớp UI/API. Nhận xét giáo viên được xác minh qua nút “Xem lời giải” từ bảng điểm. Nhật ký sửa điểm được xác minh qua “Xem lịch sử sửa điểm” trên đúng hàng GR của fixture, không yêu cầu lý do nằm ngay bảng danh sách.

Kết quả lưu ở summary.json, followup/summary.json và audit-final/summary.json. Hai kết luận FAILED trung gian của 4691/4663 là do chưa đi hết luồng chi tiết; đã kiểm lại đúng thao tác, giữ nguyên bằng chứng trung gian để truy vết. Chỉ kết quả cuối được gửi Qase.

Cleanup cả ba lượt không có lỗi, không còn fixture ở trạng thái chờ dọn. Có 3 lớp được ARCHIVED do có lịch sử, vẫn tồn tại; không coi là đã xóa sạch. Không sửa source sản phẩm, commit hay push.

Phạm vi là hoàn tất phần chưa thực thi của run cũ. 8 ca FAILED từ tháng 11 trước đó được giữ nguyên, không tuyên bố đã retest hoặc đã sửa.

Đã ghi và đọc lại 9 kết quả mới trên [Qase run 27](https://app.qase.io/run/EAM/dashboard/27), xác minh trạng thái/comment/attachment và giữ đủ 60 sự kiện kết quả cũ. Run đã đóng với trạng thái FAILED: **53 PASS, 9 FAILED, 0 BLOCKED, 0 SKIPPED, 0 Untested**, tổng 62 case. Gói ảnh, CSV và dữ liệu fixture đối chiếu đã đính kèm từng kết quả mới. Xem qase-completion.json để kiểm tra mã bản ghi và trạng thái cuối.
