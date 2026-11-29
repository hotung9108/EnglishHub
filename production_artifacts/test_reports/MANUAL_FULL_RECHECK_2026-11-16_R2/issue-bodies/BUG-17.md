<!-- manual-recheck-r2-20261116:BUG-17 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Không tái hiện trong ca đã thử.**

API cập nhật maxSubmissions của bài DRAFT3→4 được; PUBLISHED cũng cập nhật được. Không tái hiện nhận định thiếu hỗ trợ cập nhật nói chung. Chưa kiểm thao tác cập nhật trường này qua UI.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### assignment-update-attempts: NOT_REPRODUCED

Kiểm chứng riêng khả năng sửa max và tình huống giảm sau một lượt; việc còn0 lượt khi max=1 chưa tự là lỗi.

1. Tạo bài DRAFT maxSubmissions=3.
2. PUT cập nhật thành 4, GET đọc lại; sau xuất bản cập nhật lại 3.
3. Cho học viên nộp một lượt rồi giảm max xuống1; đọc số lượt và bài cũ.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\assignment-update-attempts` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-17** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Không tái hiện trong ca đã thử.**

API cập nhật maxSubmissions của bài DRAFT3→4 được; PUBLISHED cũng cập nhật được. Không tái hiện nhận định thiếu hỗ trợ cập nhật nói chung. Chưa kiểm thao tác cập nhật trường này qua UI.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Tạo bài DRAFT maxSubmissions=3.
2. PUT cập nhật thành 4, GET đọc lại; sau xuất bản cập nhật lại 3.
3. Cho học viên nộp một lượt rồi giảm max xuống 1; đọc số lượt và bài cũ.

## Kỳ vọng

- [ ] Kiểm tra khả năng cập nhật và đọc lại maxSubmissions đã có ở FE/BE; chỉ sửa khi chứng minh sai.

- [ ] Giao diện, API và số lượt học viên thấy cùng một giá trị sau cập nhật.

- [ ] Chốt chính sách giảm giới hạn sau có bài nộp ở BUG-23; không coi mọi bài đều chưa hỗ trợ update.

## Kết quả thực tế và bằng chứng

API cập nhật maxSubmissions của bài DRAFT3→4 được; PUBLISHED cũng cập nhật được. Không tái hiện nhận định thiếu hỗ trợ cập nhật nói chung. Chưa kiểm thao tác cập nhật trường này qua UI.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### assignment-update-attempts

```json
{
  "scenario": "assignment-update-attempts",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:52.099Z",
  "data": {
    "assignmentId": 307,
    "draftStatus": 200,
    "publishedStatus": 200,
    "decreaseStatus": 200,
    "draftMax": 4,
    "finalMax": 1,
    "historyCount": 1
  },
  "checkType": "API; không dùng URL trình duyệt còn từ ca trước làm route kiểm tra",
  "requests": [
    {
      "role": "teacher",
      "method": "POST",
      "path": "/classes/88/assignments",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/assignments/307/modules",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/modules/312/questions",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/assignments/307",
      "status": 200,
      "count": 3
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/assignments/307",
      "status": 200,
      "count": 2
    },
    {
      "role": "teacher",
      "method": "PATCH",
      "path": "/assignments/307/status",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/assignments/307/submissions",
      "status": 201,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/211/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submissions/202/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "GET",
      "path": "/submissions?assignmentId=307&limit=100",
      "status": 200,
      "count": 1
    }
  ]
}
```

## Căn cứ và giới hạn

- UC012: trang PDF **50**, trang in **48**.
- UC022: trang PDF **74**, trang in **72**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Số lần làm tối đa lấy theo **cài đặt lúc tạo bài tập**. Không hardcode 3 lượt hoặc tự đặt trần 1000 nếu chưa có yêu cầu khác.
- Quy tắc sửa/giảm giới hạn sau khi có bài nộp chưa được câu trên quyết định; tiếp tục xử lý riêng tại BUG-23.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/76
- https://github.com/hotung9108/EnglishHub/issues/173

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\assignment-update-attempts`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-17 -->
<!-- manual-retest-20261116:BUG-17 -->
