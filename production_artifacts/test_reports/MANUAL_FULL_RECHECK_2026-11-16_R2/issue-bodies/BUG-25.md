<!-- manual-recheck-r2-20261116:BUG-25 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Cần quyết định yêu cầu.**

Đã ghi bảng điểm và các cột hiển thị. Ẩn điểm thô là đề xuất UX, không có điều kiện nghiệm thu cấm cột này. Không dùng sự hiện diện cột để kết luận sai công thức hoặc sai điểm. Đây là đề xuất/chính sách cần thống nhất, chưa phải lỗi đã xác nhận theo đặc tả.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### review-and-raw-score: OBSERVED

Đã lưu trước/sau nộp và cột bảng điểm. BảngUC020 mô tả sau nộp; wireframe trước nộp còn mâu thuẫn. Cột điểm thô tự nó là đề xuất UX.

1. Học viên mở tổng quan một bài Reading, quan sát có Review trước nộp.
2. Nộp một bài Reading fixture có đáp án đúng rồi mở lại kết quả.
3. Mở bảng điểm để ghi các cột Điểm thô/Điểm quy đổi.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\review-and-raw-score` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `SCR_001`: **PASSED**. 

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-25** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Cần quyết định yêu cầu.**

Đã ghi bảng điểm và các cột hiển thị. Ẩn điểm thô là đề xuất UX, không có điều kiện nghiệm thu cấm cột này. Không dùng sự hiện diện cột để kết luận sai công thức hoặc sai điểm.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Học viên mở tổng quan một bài Reading, quan sát có Review trước nộp.
2. Nộp một bài Reading fixture có đáp án đúng rồi mở lại kết quả.
3. Mở bảng điểm để ghi các cột Điểm thô/Điểm quy đổi.
4. SCR_001: Mở Điểm số

## Kỳ vọng

- [ ] Chốt chính sách ẩn/tooltip điểm thô; UC029 không cấm thêm cột này.

- [ ] Điểm hiển thị có thang đo đúng dữ liệu maxScore; nếu có sai mẫu số thì tách bug cụ thể.

- [ ] Không nhầm tối ưu UX với lỗi mất/sai điểm đã được xác nhận.

## Kết quả thực tế và bằng chứng

Đã ghi bảng điểm và các cột hiển thị. Ẩn điểm thô là đề xuất UX, không có điều kiện nghiệm thu cấm cột này. Không dùng sự hiện diện cột để kết luận sai công thức hoặc sai điểm.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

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

### SCR_001

```json
{
  "autoCase": "SCR_001",
  "status": "PASSED",
  "startedAt": "2026-11-16T09:14:19.177Z",
  "failedSteps": [],
  "mutations": []
}
```

## Căn cứ và giới hạn

- UC029: trang PDF **94**, trang in **92**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/178

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\review-and-raw-score`

- `test/selenium/reports/manual-retest-20261116/SCR_001`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-25 -->
<!-- manual-retest-20261116:BUG-25 -->
