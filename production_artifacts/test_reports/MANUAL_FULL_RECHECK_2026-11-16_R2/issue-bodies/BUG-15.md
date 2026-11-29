<!-- manual-recheck-r2-20261116:BUG-15 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Bài CLOSED còn hạn: gia hạn PUT400, mở lại PATCH400, đọc lại vẫn CLOSED; UI cũng không tìm thấy nút mở lại. Đây là tái hiện đúng reopen về PUBLISHED; không áp yêu cầu CLOSED→DRAFT chưa được chốt.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### reopen-assignment-api: REPRODUCED

Bài CLOSED còn hạn: gia hạn HTTP 400; mở lại HTTP 400; trạng thái đọc lại CLOSED.

1. Giáo viên tạo và xuất bản bài fixture có hạn ở tương lai.
2. PATCH status=CLOSED rồi thử PUT gia hạn và PATCH status=PUBLISHED.
3. GET đọc trạng thái/hạn thực tế sau mỗi thao tác.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\reopen-assignment-api` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `ASG_021`: **FAILED**. TimeoutError: Missing action /^(Mở lại bài tập|Mở bài tập|Reopen Assignment|Open Assignment)$/i
Wait timed out after 10139ms

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-15** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Bài CLOSED còn hạn: gia hạn PUT400, mở lại PATCH400, đọc lại vẫn CLOSED; UI cũng không tìm thấy nút mở lại. Đây là tái hiện đúng reopen về PUBLISHED; không áp yêu cầu CLOSED→DRAFT chưa được chốt.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Giáo viên tạo bài fixture còn hạn, xuất bản rồi đóng thành CLOSED.
2. Thử gia hạn bằng PUT và mở lại bằng PATCH status=PUBLISHED, đọc lại bài.
3. Mở trang chi tiết bài CLOSED, tìm thao tác Mở lại bài tập.

## Kỳ vọng

- [ ] Có luồng CLOSED→PUBLISHED hợp lệ theo UC013; API và UI thống nhất.

- [ ] Khi hạn đã qua phải cập nhật hạn mới trước khi mở; kiểm khả năng gia hạn bài đóng.

- [ ] CLOSED→DRAFT là đề xuất chưa được UC013 yêu cầu, phải chốt riêng thay vì tự triển khai.

## Kết quả thực tế và bằng chứng

Bài CLOSED còn hạn: gia hạn PUT400, mở lại PATCH400, đọc lại vẫn CLOSED; UI cũng không tìm thấy nút mở lại. Đây là tái hiện đúng reopen về PUBLISHED; không áp yêu cầu CLOSED→DRAFT chưa được chốt.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### reopen-assignment-api

```json
{
  "scenario": "reopen-assignment-api",
  "status": "REPRODUCED",
  "sourceRun": "manual-extra-20261116",
  "startedAt": "2026-11-16T09:26:45.600Z",
  "data": {
    "assignmentId": 320,
    "updateStatus": 400,
    "updateError": {
      "error": "Không thể sửa bài tập đã đóng."
    },
    "reopenStatus": 400,
    "reopenError": {
      "error": "Không thể chuyển sang trạng thái này."
    },
    "readStatus": "CLOSED"
  },
  "checkType": "API; không dùng URL trình duyệt còn từ ca trước làm route kiểm tra",
  "requests": [
    {
      "role": "teacher",
      "method": "POST",
      "path": "/classes/97/assignments",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/assignments/320/modules",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PATCH",
      "path": "/assignments/320/status",
      "status": 200,
      "count": 2
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/assignments/320",
      "status": 400,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PATCH",
      "path": "/assignments/320/status",
      "status": 400,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/assignments/320",
      "status": 200,
      "count": 1
    }
  ]
}
```

### ASG_021

```json
{
  "autoCase": "ASG_021",
  "status": "FAILED",
  "startedAt": "2026-11-16T09:12:39.925Z",
  "failedSteps": [
    {
      "step": "Mở lại bài đã khóa qua UI; phải cho học viên tiếp tục",
      "error": "TimeoutError: Missing action /^(Mở lại bài tập|Mở bài tập|Reopen Assignment|Open Assignment)$/i\nWait timed out after 10030ms"
    }
  ],
  "mutations": []
}
```

## Căn cứ và giới hạn

- UC013: trang PDF **53**, trang in **51**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-extra-20261116\reopen-assignment-api`

- `test/selenium/reports/manual-retest-20261116/ASG_021`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-15 -->
<!-- manual-retest-20261116:BUG-15 -->
