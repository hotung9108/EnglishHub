<!-- verified-r5-20261116:ai-result-refresh -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 82, 85; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Giáo viên mở bài Writing đã nộp của học viên trong lớp mình; bài có nội dung trên 20 từ và lỗi ngữ pháp.

2. Bấm yêu cầu AI phân tích. Theo dõi thông báo hoàn tất và đọc GET grading / ai-suggestion đến khi có kết quả.

3. Giữ nguyên trang thêm 30 giây sau khi API đã có kết quả; quan sát Điểm AI đề xuất.

4. Tải lại trang: đối chiếu điểm vừa xuất hiện với kết quả API của cùng bài nộp.

5. Lặp lại với bài Speaking có bản ghi âm hợp lệ; đối chiếu thêm vùng bản chép lời trước và sau tải lại.

### Kết quả mong đợi

UC025/UC026: giáo viên xem được điểm gợi ý và kết quả AI sau phân tích; màn hình cập nhật đúng kết quả, thông báo hoàn tất phản ánh trạng thái thật.

### Kết quả thực tế

API đã có aiFeedback và điểm gợi ý. Sau 30 giây: Writing vẫn hiện điểm --; Speaking báo chưa có nhận xét AI và chưa có bản chép lời dù API đã có. Tải lại cùng trang thì điểm Writing 4/10, điểm Speaking 7.9/10 và bản chép lời xuất hiện. 30 giây là thời gian quan sát, không phải SLA tự đặt để xác định lỗi.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/ai-result-refresh.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `ee59c79d7620160ee9e9198ac6311fcbe6a229889f51339cda4a0ddf76e9b66d`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng ai-result-refresh](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/ai-result-refresh-1.png)

![Minh chứng ai-result-refresh](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/ai-result-refresh-2.png)

![Minh chứng ai-result-refresh](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/ai-result-refresh-3.png)

![Minh chứng ai-result-refresh](https://github.com/hotung9108/EnglishHub/releases/download/qa-verified-bugs-20261116-r5/ai-result-refresh-4.png)

### Tiêu chí kiểm tra lại

- [ ] UC025/UC026: giáo viên xem được điểm gợi ý và kết quả AI sau phân tích; màn hình cập nhật đúng kết quả, thông báo hoàn tất phản ánh trạng thái thật.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Xác nhận lỗi cập nhật giao diện sau tác vụ AI. Không kết luận thiếu chức năng duyệt annotation hay thiếu phiên âm IPA; các chức năng này có sau tải lại. Chưa kết luận nguyên nhân trên bản triển khai từ source local.

Đã rà issue mở và đóng: #214 nói về bổ sung duyệt annotation, #153 là lỗi 403 đọc AI suggestion; hai triệu chứng này khác việc API đã có dữ liệu nhưng giao diện không cập nhật. Không tạo lại các issue đó.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
