### Bổ sung QA 30/11/2026 — định dạng mã học viên
Đã đối chiếu quyết định PM **mới nhất ngày 24/11**: `STD` + 6 chữ số tự động, duy nhất (ví dụ STD000001), thay quyết định STU theo năm trước đó.

Qua UI Admin tạo học viên mới, reload và đọc GET chi tiết: thực tế `studentCode=STU20261128`, không khớp `^STD\d{6}$`. Đây là sai định dạng đối với bản staging đã quan sát. Form readonly/disabled đã đạt; GET có field mã, local migration/entity có `student_profiles.student_code`, nên **không kết luận mã học viên không tồn tại trong DB**. Chưa kiểm trực tiếp schema vật lý staging.

[EAM-8025](https://app.qase.io/case/EAM-8025) · [bằng chứng ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/9c6a80d9f46c145d189a486b08a79319039f4de2/UI_STDT_001.zip)

Nghiệm thu lại: tạo nhiều tài khoản qua UI/API, đúng STD+6, duy nhất/409 theo contract, bất biến sau reload; kiểm các tài khoản cũ theo chính sách migration được duyệt. Không tự mở lại issue đã đóng; giữ comment này làm bằng chứng runtime với giới hạn deployment.

Bổ sung bằng chứng, không sửa kết quả lịch sử. Kiểm UI tại staging ngày30/11/2026, chưa xác minh SHA deployment.
