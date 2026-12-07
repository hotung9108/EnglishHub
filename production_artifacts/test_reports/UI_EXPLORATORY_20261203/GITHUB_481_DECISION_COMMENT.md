### Quyết định bổ sung ngày 03/12/2026 — hiển thị đáp án khi còn lượt làm lại

Người dùng đã xác nhận trong phiên kiểm thử: **chấp nhận xử lý riêng frontend để ẩn đáp án trên giao diện**, đồng thời chấp nhận giới hạn API vẫn có thể trả đáp án và người biết dùng DevTools có thể đọc response. Đây là quyết định về UX, không phải cam kết chống truy xuất đáp án ở server.

Phạm vi đã thống nhất:
- Vẫn hiển thị điểm và lời phê sau chấm.
- Khi học viên còn được làm lại, không hiển thị đáp án chuẩn; rà cả giải thích chứa đáp án và đánh dấu phương án đúng trên các màn hình kết quả/Reading/Listening, không chỉ ẩn một dòng chữ bằng CSS.
- Cho hiển thị đáp án khi hết lượt hoặc bài đã đóng/hết hạn theo chính sách đã thảo luận.
- Không yêu cầu sửa backend trong phạm vi quyết định này. Giới hạn response API phải được công bố trong báo cáo.

Bằng chứng tái hiện mới bằng Selenium điều khiển Chrome trên staging ngày 03/12:
- Teacher tạo Reading bằng UI: assignment 2270, module 2348, tối đa 2 lượt, thang 10.
- Student lượt 1 (submission 1677) trả lời banana, nhận 0/10; trang kết quả hiện đáp án chuẩn apple và nút Làm lại bài vẫn bật, kể cả sau reload.
- Local artifacts: production_artifacts/test_reports/UI_EXPLORATORY_20261203/2026-12-03T07-10-56-447Z/review-extra-16.json và .png; checkpoint UI_E2E_READING-review-017.
- FE asset /assets/index-0EoMi4FA.js; chưa xác minh SHA triển khai. Artifact mới chưa upload công khai; không thay thế bằng chứng run 38.

Tiêu chí retest bổ sung: còn lượt + bài mở thì không hiện đáp án chuẩn trên mọi bề mặt UI; hết lượt/đóng/hết hạn thì hiện theo chính sách; kiểm reload, chuyển lượt, Reading/Listening và lịch sử lượt độc lập. Không dùng việc frontend ẩn thành công để kết luận API đã bảo vệ đáp án.

**Chưa sửa sản phẩm, chưa retest bản sửa, chưa cập nhật kết quả Qase.** Lịch sử FAIL/BLOCKED giữ nguyên. Tiếp tục E2E để kiểm lượt 2, giới hạn lượt và đóng bài.
