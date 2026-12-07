### Bổ sung độ phủ QA 30/11
Đã chạy retry xuyên vai trò ở bốn kỹ năng với cap cố định 2, kiểm dữ liệu độc lập và chặn lượt mới khi hết lượt/bài đóng. [EAM-8032](https://app.qase.io/case/EAM-8032) · [bằng chứng ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/6604e1784c6a9a14152660bfe06f2887a6d91c47/UI_E2E_WRITING.zip)

Chưa kiểm **sửa cấu trúc module sau khi đã có bài nộp**, giảm cap khi có IN_PROGRESS và migration dữ liệu liên quan trên cùng phiên bản. Những khoảng trống nêu ở comment PM 24/11 vẫn cần thực hiện; không xem E2E cố định là nghiệm thu toàn bộ issue. Lịch sử FAIL được giữ, enum cha sau chấm cần đối chiếu contract #185.

Bổ sung bằng chứng, không sửa kết quả lịch sử. Kiểm UI tại staging ngày30/11/2026, chưa xác minh SHA deployment.
