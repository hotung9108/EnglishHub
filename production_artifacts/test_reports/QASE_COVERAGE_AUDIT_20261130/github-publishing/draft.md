### Phân loại
Lỗi biểu diễn trạng thái đã tái hiện; khác #349 về xác nhận công bố/đóng và #369 về thiếu bộ lọc.

### Bước tái hiện
1. Teacher tạo bài tập **Bản nháp**, không công bố.
2. Mở lớp chứa bài → tab Danh sách Bài tập.
3. Định vị card bằng đúng tiêu đề/ID; đối chiếu API status=DRAFT.
4. Reload và so với danh sách bài tập chung.

### Thực tế
Card DRAFT trong danh sách của lớp hiển thị **Đã đóng**. Lượt procedure cũ từng lấy chữ Bản nháp ở dropdown làm PASS sai; đã sửa selector theo card và giữ lịch sử cũ, không lấy nhãn filter làm bằng chứng.

### Kỳ vọng / nghiệm thu lại
- [ ] DRAFT hiển thị Bản nháp; PUBLISHED/CLOSED đúng trạng thái tương ứng ở cả hai danh sách.
- [ ] Chuyển trạng thái/reload không để nhãn cũ; màu, nút và quyền nhất quán.
- [ ] Student không thấy/không đọc trực tiếp bài nháp (UC011–UC014, quyết định vòng đời bài).

### Bằng chứng
[UI_DRAFT_001 / EAM-8027](https://app.qase.io/case/EAM-8027) · [ZIP ảnh, request/response đã che bí mật và provenance](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/c68eda8623ed9d107e43c350e9a6764161a000d9/UI_DRAFT_001.zip)

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
