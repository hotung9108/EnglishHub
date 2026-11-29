<!-- verified-r5-20261116:reading-option-loss -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 50; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Giáo viên tạo bài tập riêng chỉ gồm một module Reading.

2. Nhập đoạn văn, thêm câu Trắc nghiệm và nhập câu hỏi ‘Which fruit is mentioned?’.

3. Gõ lần lượt A=apple, B=banana, C=orange, D=pear bằng bàn phím; quan sát giá trị từng ô.

4. Chọn A làm đáp án đúng, bấm Lưu bản nháp rồi mở lại bài; đọc API danh sách câu hỏi để đối chiếu.

### Kết quả mong đợi

Bảo toàn nội dung apple trong lựa chọn A ngay sau nhập, sau lưu và khi mở lại.

### Kết quả thực tế

Lựa chọn A hiển thị pple; API đọc lại cũng lưu pple với isCorrect=true. Các lựa chọn B, C, D giữ đúng nội dung đã nhập.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/2279beecd4cd60defea297eebb3a9e52ead63866/reading-option-loss.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `1248f62fb8ca211569db06150fafdf3243b2a1eef01706f384e3d2a321e35c2b`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng reading-option-loss](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/78bcde5fbf13466a36090b0d44dea74e7c533817/reading-option-loss-1.png)

![Minh chứng reading-option-loss](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/1a1587b9365a63bb270b19fdfa0d2d8e15d83939/reading-option-loss-2.png)

### Tiêu chí kiểm tra lại

- [ ] Bảo toàn nội dung apple trong lựa chọn A ngay sau nhập, sau lưu và khi mở lại.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Bằng chứng xác nhận trong điều kiện dưới đây; không suy nguyên nhân từ source local hoặc biến triệu chứng này thành lỗi khác.

Không trùng #177 đã đóng: #177 là Student Quiz hiển thị thiếu nội dung lựa chọn. Lỗi này nằm ở Teacher Editor, làm mất ký tự trước khi lưu.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
