### Bổ sung phạm vi QA và yêu cầu retest
Đã đọc comment thông báo sửa Frontend FE-110 trong PR #446. Bằng chứng classCode mất trước đó không đủ để kết luận bản sau PR446 còn lỗi khi chưa xác minh SHA triển khai.

Các kiểm tra UI bổ sung có mở form mã lớp ([EAM-8028](https://app.qase.io/case/EAM-8028) · [bằng chứng ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/686ecd2edb2c0e3c05082e6a29eaf5c72977ce71/UI_IDENT_001.zip)), nhưng **chưa phải retest đầy đủ persistence mã tùy chỉnh trên bản PR446**.

Cần tạo mới hai biến thể nhập mã/để trống qua UI, ghi POST payload → GET detail → reload → danh sách/chi tiết, kiểm mã trùng/409 và không đổi mã ngoài ý muốn khi sửa lớp. Gắn SHA FE/BE, timestamp, ảnh và response đã che bí mật. Không đóng issue từ số unit test hoặc sự hiện diện control.

Bổ sung bằng chứng, không sửa kết quả lịch sử. Kiểm UI tại staging ngày30/11/2026, chưa xác minh SHA deployment.
