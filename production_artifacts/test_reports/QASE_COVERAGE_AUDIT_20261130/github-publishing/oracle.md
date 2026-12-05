### Phát hiện khi đọc lịch sử GitHub
#185 ghi rõ **parent SUBMITTED không tự chứng minh bài chưa chấm khi grading COMPLETED**, và không yêu cầu đổi parent nếu contract không quy định. #186 cũng xử lý việc suy ra trạng thái kết quả trên UI. DEC-STUDENT-GRADE-IDENTITY yêu cầu đúng lượt/điểm/trạng thái hiển thị, chưa đủ để buộc enum cha phải GRADED trong mọi luồng.

### Dữ liệu đã chạy
Bốn E2E Reading/Listening/Writing/Speaking đã chạy các checkpoint UI xuyên vai trò, đọc được điểm/nhận xét chính xác sau reload, nhưng assertion cuối FAIL vì actual parent=SUBMITTED, expected=GRADED. Những ca deep BVA_GRD_001, CEG_JRN_001/002, DT_GRD_001, JOURNEY_004, ST_SUB_001 cũng cần rà lại expected cùng nhóm. **Không chuyển thành PASS và không sửa kết quả lịch sử. Chưa đủ căn cứ đăng đây là lỗi sản phẩm đã xác nhận.**

### Công việc cần hoàn tất
- [ ] Chỉ ra SRS/contract/quyết định PM cụ thể quy định parent status, khác với module.status và grading.status; xác định bản triển khai.
- [ ] Kiểm ảnh hưởng thực tế tới tab kết quả, thống kê, chọn điểm, trạng thái pending, quyền và dữ liệu sau reload.
- [ ] Nếu contract cho phép parent SUBMITTED, sửa procedure/mô hình ST cho đúng và tạo lượt chạy mới; vẫn giữ FAIL cũ với giải thích sai expected.
- [ ] Nếu bắt buộc parent GRADED, tách issue sản phẩm với contract và readback có chứng cứ; không suy từ tên enum.

### Bằng chứng
[EAM-8030](https://app.qase.io/case/EAM-8030) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/03b329e47e9fa823bededc8dfb5b17db1a263096/UI_E2E_READING.zip)

[EAM-8031](https://app.qase.io/case/EAM-8031) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/3cc8aa6499e59ac4001294bbcee502c9c6d5946e/UI_E2E_LISTENING.zip)

[EAM-8032](https://app.qase.io/case/EAM-8032) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/6604e1784c6a9a14152660bfe06f2887a6d91c47/UI_E2E_WRITING.zip)

[EAM-8033](https://app.qase.io/case/EAM-8033) · [ZIP bằng chứng](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/462e914fd0a5594e61f2a17c92cec05c72165dc1/UI_E2E_SPEAKING.zip)

Không mở lại #185/#186 chỉ dựa trên enum cha. Không dùng bốn assertion FAIL này để nói bốn kỹ năng đều hỏng toàn bộ.

### Môi trường và giới hạn bằng chứng
Đo ngày 30/11/2026 trên https://staging.hotung9108.me; API https://api-staging.hotung9108.me/api/v1. Selenium điều khiển Chrome 158.0.8127.38, cửa sổ cấu hình 1366×768. API chỉ chuẩn bị/dọn fixture và đối chiếu dữ liệu, không thay hành động UI. Đã đối chiếu sau tải lại/phiên độc lập ở checkpoint liên quan.

Local HEAD `fb6c719d27aebb1607a098c497bd2de9cf845123` có thay đổi chưa commit; FE asset `/assets/index-0EoMi4FA.js`, Last-Modified 29/11/2026 13:56:10 UTC. **Chưa xác minh SHA triển khai**; không coi đây là nghiệm thu bản sau mọi PR. Bằng chứng thuộc [Qase run 38](https://app.qase.io/run/EAM/dashboard/38), kết quả lịch sử giữ nguyên. Fixture có thể đã được cleanup/lưu trữ, cần tạo lại dữ liệu tương đương; không dùng dữ liệu người học thật.
