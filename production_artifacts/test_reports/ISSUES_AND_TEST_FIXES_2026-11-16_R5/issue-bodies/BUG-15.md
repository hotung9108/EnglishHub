<!-- verified-r5-20261116:BUG-15 -->

## QA xác nhận lỗi — 16/11/2026

**Môi trường:** https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1.

**Nguồn:** rà độc lập R4 và đối chứng SRS; chức năng được kiểm trên staging, không dùng timeout tìm phần tử làm bằng chứng duy nhất. Hash bundle frontend `52bbdc95343cc6469d2e3b18c8cf3385e1f897f4cdf9e6acbe66b1f759e6bb0d`; chưa ánh xạ chắc chắn sang commit triển khai.

### Căn cứ và tiền điều kiện

- SRS Group-04: trang PDF 53; trang in trừ 2. SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`.

- Vai trò/tài khoản có quyền đúng với từng bước; lớp, bài, học viên là fixture riêng. Mật khẩu/token không đăng lên issue.

- Dữ liệu ID trong JSON là của lượt đã chạy; đã cleanup. Tạo dữ liệu tương đương khi retest, không coi URL ID cũ còn truy cập được.

### Các bước tái hiện

1. Tạo bài riêng còn hạn → PUBLISHED → CLOSED

2. thử gia hạn bằng PUT và mở lại PUBLISHED bằng PATCH

3. GET đọc trạng thái/hạn.


**Chi tiết đã chạy: reopen-assignment-api**

1. Giáo viên tạo và xuất bản bài fixture có hạn ở tương lai.

2. PATCH status=CLOSED rồi thử PUT gia hạn và PATCH status=PUBLISHED.

3. GET đọc trạng thái/hạn thực tế sau mỗi thao tác.

### Kết quả mong đợi

Cho mở lại bài đang đóng theo UC013 khi đáp ứng điều kiện.

### Kết quả thực tế

PUT gia hạn400, PATCH mở lại400; bài vẫn CLOSED.

### Minh chứng và cách đối chiếu

- [JSON request/response, dữ liệu đọc lại và quan sát](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/b7b346bb41ed8c4c7dfaf5e7f4e97c86da3774d2/BUG-15.json).

- [Gói đầy đủ minh chứng các lỗi xác nhận](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/f6ba2efa5cce341768ac4c48c5b45daadab9c0e6/verified-bugs-evidence-20261116-r5.zip).

- SHA256 JSON: `5ad6108153a78e7005806841ee4bc18038bde67a45693f365dc4fc0b492bdc6f`. Các mốc thời gian UTC, ID và dữ liệu thực tế nằm trong JSON.

![Minh chứng BUG-15](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/8743952107655b7d8bfc7f6e9bc685b6b467f0bd/BUG-15-1.png)

### Tiêu chí kiểm tra lại

- [ ] Cho mở lại bài đang đóng theo UC013 khi đáp ứng điều kiện.

- [ ] Kiểm lại đúng vai trò, điều kiện ban đầu và dữ liệu tương đương; kèm ảnh/log/API đọc lại.

- [ ] Không hiển thị thành công khi thao tác chưa hoàn tất; bảo toàn dữ liệu ngoài phạm vi thay đổi.

### Phạm vi, đối chiếu issue và cleanup

Chỉ xác nhận triệu chứng nêu trên, không áp dụng mọi nhận định/nguyên nhân trong manual.

Dùng lại issue manual #350; đã rà các issue mở/đóng, không tạo task trùng.

Các lớp fixture API từ chối xóa do lịch sử được chuyển ARCHIVED và vẫn tồn tại; không gọi là đã xóa sạch. Không sửa database để cleanup. Chi tiết nằm trong gói bằng chứng.
