<!-- manual-recheck-r2-20261116:BUG-21 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Kiểm tra được một phần.**

Writing rỗng có chặn/cảnh báo; Speaking chưa ghi thì nútNộp disabled. Reading còn 3 câu trống vẫn submit-module 200 và final-submit 200, không thấy cảnh báo theo ca DO_010. Phải tách 3 tình huống, không ghi mọi bài trống đều không có kiểm tra.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### empty-writing-speaking: NOT_REPRODUCED

Writing/Speaking rỗng đã có guard/cảnh báo hoặc nút disabled trong ca thử; giữ bằng chứng để phân biệt với Reading còn câu trống.

1. Tạo bài Writing và Speaking riêng; học viên bắt đầu, không nhập/ghi âm.
2. Bấm Nộp, ghi cảnh báo/modal và network; không xác nhận nộp rỗng nếu đã có cảnh báo.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\empty-writing-speaking` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `DO_010`: **FAILED**. TimeoutError: Expected visible text /3\s*(câu|questions)|(?:còn trống|unanswered).*3/i
Wait timed out after 10202ms

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-21** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Kiểm tra được một phần.**

Writing rỗng có chặn/cảnh báo; Speaking chưa ghi thì nútNộp disabled. Reading còn 3 câu trống vẫn submit-module 200 và final-submit 200, không thấy cảnh báo theo ca DO_010. Phải tách 3 tình huống, không ghi mọi bài trống đều không có kiểm tra.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Writing: bắt đầu bài, để trắng và bấm Nộp; ghi thông báo và request.
2. Speaking: bắt đầu bài nhưng chưa ghi âm; kiểm tra nút Nộp disabled/enabled, không ép click nút disabled.
3. Reading: tạo 4 câu, trả lời 1 câu, bấm Hoàn thành & Nộp; kiểm cảnh báo số câu chưa làm và request submit-module/final-submit.

## Kỳ vọng

- [ ] Kiểm tra guard/modal đã có ở Writing/Speaking trước khi thêm validation mới; không coi nút enabled là server nhận bài trống.

- [ ] Xác định cảnh báo câu chưa trả lời theo SRS/contract, không bắt nguyên văn regex chưa được chốt.

- [ ] Thống nhất chặn tuyệt đối hay cho xác nhận nộp trống; không đánh dấu lỗi đã tái hiện khi chưa có bước/evidence.

## Kết quả thực tế và bằng chứng

Writing rỗng có chặn/cảnh báo; Speaking chưa ghi thì nútNộp disabled. Reading còn 3 câu trống vẫn submit-module 200 và final-submit 200, không thấy cảnh báo theo ca DO_010. Phải tách 3 tình huống, không ghi mọi bài trống đều không có kiểm tra.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### empty-writing-speaking

```json
{
  "scenario": "empty-writing-speaking",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-followup-20261116",
  "startedAt": "2026-11-16T09:21:57.583Z",
  "data": [
    {
      "skill": "WRITING",
      "assignmentId": 316,
      "submitEnabled": true,
      "submitRequestCount": 0,
      "visibleGuardText": "Vui lòng nhập nội dung"
    },
    {
      "skill": "SPEAKING",
      "assignmentId": 317,
      "submitEnabled": false,
      "submitRequestCount": 0,
      "visibleGuardText": "Không trích thông báo; xem ảnh"
    }
  ],
  "url": "https://staging.hotung9108.me/student/assignments/speaking/317?submissionId=213&moduleId=326"
}
```

### DO_010

```json
{
  "autoCase": "DO_010",
  "status": "FAILED",
  "startedAt": "2026-11-16T09:12:54.842Z",
  "failedSteps": [
    {
      "step": "Bỏ trống ba trong bốn câu; cảnh báo phải nêu đúng 3 câu",
      "error": "TimeoutError: Expected visible text /3\\s*(câu|questions)|(?:còn trống|unanswered).*3/i\nWait timed out after 10123ms"
    }
  ],
  "mutations": [
    {
      "method": "POST",
      "path": "/api/v1/assignments/303/submissions",
      "status": 201
    },
    {
      "method": "POST",
      "path": "/api/v1/submission-modules/206/submit",
      "status": 200
    },
    {
      "method": "POST",
      "path": "/api/v1/submissions/197/submit",
      "status": 200
    }
  ]
}
```

## Căn cứ và giới hạn

- UC016: trang PDF **59**, trang in **57**.
- UC017: trang PDF **62**, trang in **60**.
- UC020: trang PDF **69**, trang in **67**.
- UC021: trang PDF **71**, trang in **69**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/183
- https://github.com/hotung9108/EnglishHub/issues/232

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-followup-20261116\empty-writing-speaking`

- `test/selenium/reports/manual-retest-20261116/DO_010`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-21 -->
<!-- manual-retest-20261116:BUG-21 -->
