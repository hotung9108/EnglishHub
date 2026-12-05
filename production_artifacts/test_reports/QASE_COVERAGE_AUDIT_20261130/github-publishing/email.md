### Phân loại
Thiếu thông tin UI/Usability theo phản ánh người dùng đã tái hiện. Chưa xác định lỗi thuộc DTO, mapping hay cell; không khẳng định mọi cột đều được SRS quy định chi tiết.

### Bước tái hiện
1. Admin tạo/gán một học viên QA có email biết trước vào lớp do Teacher QA phụ trách.
2. Đăng nhập Teacher bằng phiên độc lập, mở lớp → Thành viên.
3. Định vị **đúng hàng học viên**, đối chiếu email với tài khoản vừa tạo; reload.

### Thực tế
Hàng đúng học viên hiển thị **—**, không có email của người đó. Không dùng email từ hàng khác để PASS.

### Kỳ vọng / nghiệm thu lại
- [ ] Nếu giữ cột email, hiển thị đúng email thành viên đã lưu; không nhầm người giữa các trang/tìm kiếm.
- [ ] Lần theo response thành viên → mapping → cell, kiểm quyền Teacher đúng lớp/ngoài lớp.
- [ ] Nếu chủ đích không cung cấp email, PM chốt chính sách và UX không để cột rỗng gây hiểu nhầm.

### Bằng chứng
[UI_MEMBER_001 / EAM-8026](https://app.qase.io/case/EAM-8026) · [ZIP ảnh, request/response đã che bí mật và provenance](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/8bb3ced74083256854d0293c24b5206023b5bf29/UI_MEMBER_001.zip)

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
