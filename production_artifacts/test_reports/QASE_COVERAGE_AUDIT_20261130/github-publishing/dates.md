### Phân loại và nguồn
Khoảng trống chức năng so với **UC008: sửa thông tin/thời gian đào tạo lớp**, SRS cuối 21/11. Không phải lỗi bố cục lịch tuần #345; PM ở #345 đã giữ ScheduleBuilder.

### Bước tái hiện
1. Admin tạo lớp qua wizard với ngày bắt đầu/kết thúc hợp lệ.
2. Mở chi tiết → cài đặt/sửa lớp, ghi toàn bộ control.
3. Tìm cách đổi hai ngày; reload và đối chiếu dữ liệu lớp.

### Thực tế
Trang cài đặt có **0/2** điều khiển ngày. Không thể thực hiện sửa khoảng đào tạo qua UI. Source local UpdateClassRequest chỉ thấy endDate; chưa đủ để quy lỗi DB hoặc khẳng định API triển khai không hỗ trợ startDate.

### Kỳ vọng / nghiệm thu lại
- [ ] Có cách sửa thời gian đào tạo theo quyền Admin, hoặc PM làm rõ ràng buộc từng trạng thái.
- [ ] EP/BVA: rỗng, sai định dạng, bắt đầu trước/bằng/sau kết thúc theo quy tắc đã duyệt.
- [ ] UI→payload→readback→reload giữ ngày chính xác, không lệch timezone.
- [ ] Quyền Teacher/Student, lớp đã hoàn thành/lưu trữ và ảnh hưởng lịch/bài tập được kiểm riêng.

### Bằng chứng
[UI_CLASS_002 / EAM-8021](https://app.qase.io/case/EAM-8021) · [ZIP ảnh, request/response đã che bí mật và provenance](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/b5eb8e3a7bb4ac0ae5b795125207e38a288a0368/UI_CLASS_002.zip)

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
