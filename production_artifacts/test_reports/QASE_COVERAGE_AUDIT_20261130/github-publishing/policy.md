### Mục đích
Tách đề xuất nghiệp vụ khỏi lỗi sản phẩm. Các mục dưới chưa tự động trở thành yêu cầu xóa hoặc lỗi bảo mật.

| Nội dung | Quan sát đã kiểm | Căn cứ / việc cần chốt |
|---|---|---|
| Mã giáo viên | Nhập AUDIT-GV-CODE nhưng POST create không có field mã và GET detail không trả mã | Chọn bỏ control/ghi rõ chỉ preview hoặc quy định hợp đồng lưu; chưa có căn cứ bắt buộc DB phải có teacherCode |
| Mật khẩu trống khi tạo giáo viên | Tạo được và đăng nhập đúng tài khoản; bản kiểm dùng mật khẩu mặc định đã ghi ở placeholder, chưa chứng minh random | Chốt cơ chế cấp/thông báo, yêu cầu đổi lần đầu; không đăng mật khẩu lên issue. Khác reset mật khẩu #336/DEC-ADMIN-RESET |
| Mã học viên | Có studentCode ở GET detail và local migration/entity; readonly | Không kết luận không có DB. Định dạng STD+6 đã chốt tại #340; sai định dạng theo dõi ở đó |
| Mã lớp | #343 cho nhập tay hoặc để tự sinh | Đề xuất xóa cần quyết định mới; lưu classCode theo dõi #441/PR446 |
| Kho lớp, Hủy, Hoàn thành | Close→COMPLETED→reopen→ACTIVE chạy đạt sau reload | #367 có yêu cầu đóng/mở; cần định nghĩa trạng thái/retention và ảnh hưởng lịch sử trước khi bỏ mục |
| Khoảng thời gian nộp | Có control mở/đóng; bài đóng chặn lượt mới | UC022/DEC-ASSIGN-REOPEN có điều kiện bài đang mở; chưa chấp thuận bỏ hai control |
| Xem đáp án rồi làm lại | Quiz lần1 trả lời banana đạt0; sau chấm nhìn thấy apple; lần2 trả lời apple đạt10 | UC032 cho xem đáp án sau chấm; UC022 cho làm lại còn lượt và đang mở. Nếu muốn giấu tới hết lượt/hết hạn cần chốt thay đổi, không tự gọi là lộ đáp án trái phép |

### Nghiệm thu sau khi chốt
- [ ] Mỗi quyết định ghi nguồn, ngày hiệu lực và phạm vi SRS/mở rộng.
- [ ] Cập nhật case/Qase/code cùng hợp đồng; kiểm cả form→payload→readback→reload.
- [ ] Retry: ID/lưu bài độc lập, không tự sao đáp án, giữ lịch sử và quy tắc chọn điểm theo yêu cầu.
- [ ] Chính sách xem đáp án: DT theo trạng thái chấm, công bố, thành viên lớp, lượt còn lại, cửa sổ nộp.

### Bằng chứng
[EAM-8023](https://app.qase.io/case/EAM-8023) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/557c1a88a27fe9933779390a2bd70a79864ee5e4/UI_TCHR_001.zip)

[EAM-8024](https://app.qase.io/case/EAM-8024) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/1e1f31c6960f5e971ad245e4aa2b8d83807d6784/UI_TCHR_002.zip)

[EAM-8022](https://app.qase.io/case/EAM-8022) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/75b59e9068e1148b92227e92d9378c7e3d94a5de/UI_CLASS_003.zip)

[EAM-8029](https://app.qase.io/case/EAM-8029) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/1c084107e7477b7747f2d5581b7df0db5ba54582/UI_WINDOW_001.zip)

[EAM-8030](https://app.qase.io/case/EAM-8030) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/03b329e47e9fa823bededc8dfb5b17db1a263096/UI_E2E_READING.zip)

UI_TCHR_001 PASS chỉ chứng minh tạo với mật khẩu nhập tay và đăng nhập đúng identity; không có nghĩa teacherCode được lưu. Hai case mật khẩu trống và đề xuất bỏ thời gian nộp vẫn BLOCKED về tiêu chí nghiệm thu.

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
