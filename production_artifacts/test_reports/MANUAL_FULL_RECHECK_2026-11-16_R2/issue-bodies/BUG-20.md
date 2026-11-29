<!-- manual-recheck-r2-20261116:BUG-20 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Không tái hiện trong ca đã thử.**

Sau nộp Reading, parent vẫn IN_PROGRESS và Writing còn IN_PROGRESS; giao diện chuyển sang Writing. Không tái hiện việc phầnReading đầu tiên làm hoàn tất cả bài hai kỹ năng trong ca này.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### multi-module-reading-writing: NOT_REPRODUCED

Đã nộp Reading trên bài hai kỹ năng và đọc trạng thái thật của parent/các module.

1. Tạo bài Reading+Writing, mở bài, học viên bắt đầu Reading.
2. Trả lời câu Reading rồi bấm Hoàn thành & Nộp.
3. Đọc submission: Reading đã nộp nhưng Writing còn làm được; kiểm parent chưa hoàn tất.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\multi-module-reading-writing` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-20** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Không tái hiện trong ca đã thử.**

Sau nộp Reading, parent vẫn IN_PROGRESS và Writing còn IN_PROGRESS; giao diện chuyển sang Writing. Không tái hiện việc phầnReading đầu tiên làm hoàn tất cả bài hai kỹ năng trong ca này.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Tạo bài Reading+Writing, mở bài, học viên bắt đầu Reading.
2. Trả lời câu Reading rồi bấm Hoàn thành & Nộp.
3. Đọc submission: Reading đã nộp nhưng Writing còn làm được; kiểm parent chưa hoàn tất.

## Kỳ vọng

- [ ] Nộp phần hiện tại không làm mất khả năng hoàn thành phần còn lại.

- [ ] Đối chiếu trạng thái parent/modules và request thật; không kết luận root cause từ mô tả manual.

- [ ] Code local có điều kiện allOthersDone/nextSkill và 299 test hook/utils PASS; nếu lỗi còn thì xác định route/phiên bản và dữ liệu modules.

## Kết quả thực tế và bằng chứng

Sau nộp Reading, parent vẫn IN_PROGRESS và Writing còn IN_PROGRESS; giao diện chuyển sang Writing. Không tái hiện việc phầnReading đầu tiên làm hoàn tất cả bài hai kỹ năng trong ca này.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### multi-module-reading-writing

```json
{
  "scenario": "multi-module-reading-writing",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:58.818Z",
  "data": {
    "assignmentId": 309,
    "submissionId": 203,
    "parentStatus": "IN_PROGRESS",
    "modules": [
      {
        "id": 212,
        "moduleId": 314,
        "skill": "READING",
        "status": "GRADED"
      },
      {
        "id": 213,
        "moduleId": 315,
        "skill": "WRITING",
        "status": "IN_PROGRESS"
      }
    ]
  },
  "url": "https://staging.hotung9108.me/student/assignments/writing/309?submissionId=203"
}
```

## Căn cứ và giới hạn

- UC016: trang PDF **59**, trang in **57**.
- UC017: trang PDF **62**, trang in **60**.
- UC018: trang PDF **65**, trang in **63**.
- UC021: trang PDF **71**, trang in **69**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/184
- https://github.com/hotung9108/EnglishHub/issues/207
- https://github.com/hotung9108/EnglishHub/issues/232

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\multi-module-reading-writing`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-20 -->
<!-- manual-retest-20261116:BUG-20 -->
