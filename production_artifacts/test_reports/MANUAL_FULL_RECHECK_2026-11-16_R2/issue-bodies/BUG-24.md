<!-- manual-recheck-r2-20261116:BUG-24 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Không tái hiện trong ca đã thử.**

Staging có nút Xem lại trước khi nộp và đã mở được khi parent còn IN_PROGRESS; xem lại sau nộp DO_022 cũng PASS. Không tái hiện nhận định thiếu hẳn mànReview. Chưa hoàn tất nộp cuối từ mànReview; mâu thuẫn bảng/wireframe PDF vẫn là vấn đề tài liệu.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### pre-submit-review: NOT_REPRODUCED

Có thao tác Xem lại trước khi nộp và đã mở được trên staging; parent còn IN_PROGRESS. Chưa nộp cuối từ màn này.

1. Tạo bài Reading+Writing và bắt đầu phần Reading.
2. Nhập đáp án nhưng chưa nộp; bấm Xem lại trước khi nộp.
3. Ghi trạng thái từng phần và kiểm submission còn IN_PROGRESS; thử quay lại chỉnh sửa nếu có nút.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\pre-submit-review` (ảnh, network và result.json; chưa đính kèm GitHub).

### review-and-raw-score: OBSERVED

Đã lưu trước/sau nộp và cột bảng điểm. BảngUC020 mô tả sau nộp; wireframe trước nộp còn mâu thuẫn. Cột điểm thô tự nó là đề xuất UX.

1. Học viên mở tổng quan một bài Reading, quan sát có Review trước nộp.
2. Nộp một bài Reading fixture có đáp án đúng rồi mở lại kết quả.
3. Mở bảng điểm để ghi các cột Điểm thô/Điểm quy đổi.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\review-and-raw-score` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `DO_022`: **PASSED**. 

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-24** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Không tái hiện trong ca đã thử.**

Staging có nút Xem lại trước khi nộp và đã mở được khi parent còn IN_PROGRESS; xem lại sau nộp DO_022 cũng PASS. Không tái hiện nhận định thiếu hẳn mànReview. Chưa hoàn tất nộp cuối từ mànReview; mâu thuẫn bảng/wireframe PDF vẫn là vấn đề tài liệu.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Tạo bài Reading+Writing và bắt đầu phần Reading.
2. Nhập đáp án nhưng chưa nộp; bấm Xem lại trước khi nộp.
3. Ghi trạng thái từng phần và kiểm submission còn IN_PROGRESS; thử quay lại chỉnh sửa nếu có nút.
4. Học viên mở tổng quan một bài Reading, quan sát có Review trước nộp.
5. Nộp một bài Reading fixture có đáp án đúng rồi mở lại kết quả.
6. Mở bảng điểm để ghi các cột Điểm thô/Điểm quy đổi.
7. DO_022: Chọn Xem lại bài làm

## Kỳ vọng

- [ ] PM chốt mâu thuẫn bảng/wireframe và final_2 trước khi coi thiếu review trước nộp là bug theo PDF.

- [ ] Giữ khả năng xem lại sau nộp đã được DO_022 kiểm tra lịch sử; không thay bằng luồng trước nộp rồi mất chức năng cũ.

- [ ] Nếu duyệt review trước nộp: hỗ trợ xem tổng thể và quay lại chỉnh sửa trước xác nhận cuối.

## Kết quả thực tế và bằng chứng

Staging có nút Xem lại trước khi nộp và đã mở được khi parent còn IN_PROGRESS; xem lại sau nộp DO_022 cũng PASS. Không tái hiện nhận định thiếu hẳn mànReview. Chưa hoàn tất nộp cuối từ mànReview; mâu thuẫn bảng/wireframe PDF vẫn là vấn đề tài liệu.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### pre-submit-review

```json
{
  "scenario": "pre-submit-review",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-extra-20261116",
  "startedAt": "2026-11-16T09:26:49.781Z",
  "data": {
    "assignmentId": 321,
    "submissionId": 218,
    "parentStatus": "IN_PROGRESS"
  },
  "url": "https://staging.hotung9108.me/student/assignments/321/overview"
}
```

### review-and-raw-score

```json
{
  "scenario": "review-and-raw-score",
  "status": "OBSERVED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:18:56.096Z",
  "data": {
    "assignmentId": 313
  },
  "url": "https://staging.hotung9108.me/student/grades"
}
```

### DO_022

```json
{
  "autoCase": "DO_022",
  "status": "PASSED",
  "startedAt": "2026-11-16T09:13:39.232Z",
  "failedSteps": [],
  "mutations": [
    {
      "method": "POST",
      "path": "/api/v1/assignments/305/submissions",
      "status": 201
    },
    {
      "method": "POST",
      "path": "/api/v1/submission-modules/209/submit",
      "status": 200
    },
    {
      "method": "POST",
      "path": "/api/v1/submissions/200/submit",
      "status": 200
    }
  ]
}
```

## Căn cứ và giới hạn

- UC020: trang PDF **69**, trang in **67**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-extra-20261116\pre-submit-review`
- `test\selenium\reports\manual-probes-20261116\review-and-raw-score`

- `test/selenium/reports/manual-retest-20261116/DO_022`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-24 -->
<!-- manual-retest-20261116:BUG-24 -->
