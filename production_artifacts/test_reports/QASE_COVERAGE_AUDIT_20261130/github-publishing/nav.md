### Phân loại
Lỗi điều hướng đã tái hiện; chưa sửa sản phẩm.

### Bước tái hiện
1. Đăng nhập Admin, mở Tổng quan.
2. Bấm lối tắt **Quản lý tài khoản**.
3. Ghi URL, nội dung trang, tải lại và thử mở mục quản lý tài khoản từ menu.

### Kỳ vọng và căn cứ
Lối tắt mở được chức năng quản lý tài khoản (UC003/UC004); router có `/admin/accounts`.

### Thực tế
Nút đưa tới `/admin/users`, không có route tương ứng và hiển thị trang không tìm thấy. Không phải chỉ báo lỗi khi refresh của hosting (#159).

### Nghiệm thu lại
- [ ] Bấm từ Dashboard mở đúng URL và nội dung tài khoản.
- [ ] Reload vẫn đúng trang; kiểm các lối tắt còn lại.
- [ ] Kiểm quyền Teacher/Student không truy cập chức năng Admin.

### Bằng chứng
[UI_NAV_001 / EAM-8017](https://app.qase.io/case/EAM-8017) · [ZIP ảnh, request/response đã che bí mật và provenance](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/04194bbef0220a0c441a703bc5fa823d98d3dabf/UI_NAV_001.zip)

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
