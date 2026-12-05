### Bổ sung kiểm thử xuyên vai trò 30/11
Bốn kỹ năng đã kiểm **cấu hình cố định maxSubmissions=2**: lượt1/lượt2 độc lập, giữ bài cũ, hết lượt UI và API ngăn lượt3, không có bản ghi dư ở checkpoint. Bài đóng cũng ngăn người khác trong cùng lớp bắt đầu lượt mới.

[EAM-8030](https://app.qase.io/case/EAM-8030) · [bằng chứng ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/03b329e47e9fa823bededc8dfb5b17db1a263096/UI_E2E_READING.zip)

Phần này **không kiểm cập nhật giới hạn sau khi đã nộp**, không thay retest hạ cap dưới số lượt đã dùng hoặc edit UI. Chốt PM vẫn giữ bài cũ khi giảm giới hạn. Chưa đề nghị đóng issue. Raw E2E cuối FAIL ở expected enum cha cần đối chiếu với #185; không suy thành lỗi toàn bộ cơ chế lượt nộp.

Bổ sung bằng chứng, không sửa kết quả lịch sử. Kiểm UI tại staging ngày30/11/2026, chưa xác minh SHA deployment.
