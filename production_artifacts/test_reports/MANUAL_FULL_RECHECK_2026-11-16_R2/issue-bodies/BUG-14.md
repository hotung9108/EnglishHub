<!-- manual-recheck-r2-20261116:BUG-14 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Chức năng mở và khóa đã tồn tại. Publish đã gửi PATCH200 nhưng không có hộp xác nhận; bài quá hạn cũng được publish 200 mà thiếu yêu cầu cập nhật hạn. Khóa bài và Hủy khóa đều PASS. Không còn mô tả “thiếu hẳn UC013/014”.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

- Auto `ASG_017`: **FAILED**. TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay
Wait timed out after 10042ms
- Auto `ASG_018`: **FAILED**. TimeoutError: Missing validation error /hạn|deadline|past|quá hạn/i
Wait timed out after 10160ms
- Auto `ASG_019`: **PASSED**. 
- Auto `ASG_020`: **PASSED**. 

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-14** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Chức năng mở và khóa đã tồn tại. Publish đã gửi PATCH200 nhưng không có hộp xác nhận; bài quá hạn cũng được publish 200 mà thiếu yêu cầu cập nhật hạn. Khóa bài và Hủy khóa đều PASS. Không còn mô tả “thiếu hẳn UC013/014”.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Giáo viên chủ bài mở bài DRAFT, vào Chỉnh sửa → Xuất bản; quan sát có hộp xác nhận hay không và PATCH status.
2. Lặp lại với bài có closeAt trong quá khứ; ghi thông báo và phản hồi publish.
3. Với bài PUBLISHED, bấm Đóng bài tập → Xác nhận; thử Hủy ở bài khác để đối chứng.

## Kỳ vọng

- [ ] Mở bài theo UC013 có xác nhận và kiểm tra hạn nộp; không phát hành ngoài ý muốn.

- [ ] Khóa bài theo UC014 có xác nhận/Hủy và cập nhật trạng thái chính xác.

- [ ] Xác nhận thao tác hiện có ở chi tiết/chỉnh sửa trước khi thêm nút nhanh; #152 đã đóng và ASG_019/020 lịch sử PASS, không kết luận thiếu hẳn khóa bài.

## Kết quả thực tế và bằng chứng

Chức năng mở và khóa đã tồn tại. Publish đã gửi PATCH200 nhưng không có hộp xác nhận; bài quá hạn cũng được publish 200 mà thiếu yêu cầu cập nhật hạn. Khóa bài và Hủy khóa đều PASS. Không còn mô tả “thiếu hẳn UC013/014”.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### ASG_017

```json
{
  "autoCase": "ASG_017",
  "status": "FAILED",
  "startedAt": "2026-11-16T09:11:47.723Z",
  "failedSteps": [
    {
      "step": "Mở bài Nháp bằng UI; phải có hộp xác nhận",
      "error": "TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay\nWait timed out after 10088ms"
    }
  ],
  "mutations": [
    {
      "method": "PUT",
      "path": "/api/v1/assignments/298",
      "status": 200
    },
    {
      "method": "PATCH",
      "path": "/api/v1/assignments/298/status",
      "status": 200
    },
    {
      "method": "PUT",
      "path": "/api/v1/modules/303",
      "status": 200
    }
  ]
}
```

### ASG_018

```json
{
  "autoCase": "ASG_018",
  "status": "FAILED",
  "startedAt": "2026-11-16T09:12:05.964Z",
  "failedSteps": [
    {
      "step": "Mở bài Nháp có hạn quá khứ; phải yêu cầu cập nhật hạn",
      "error": "TimeoutError: Missing validation error /hạn|deadline|past|quá hạn/i\nWait timed out after 10150ms"
    }
  ],
  "mutations": [
    {
      "method": "PUT",
      "path": "/api/v1/assignments/299",
      "status": 200
    },
    {
      "method": "PATCH",
      "path": "/api/v1/assignments/299/status",
      "status": 200
    },
    {
      "method": "PUT",
      "path": "/api/v1/modules/304",
      "status": 200
    }
  ]
}
```

### ASG_019

```json
{
  "autoCase": "ASG_019",
  "status": "PASSED",
  "startedAt": "2026-11-16T09:12:23.575Z",
  "failedSteps": [],
  "mutations": []
}
```

### ASG_020

```json
{
  "autoCase": "ASG_020",
  "status": "PASSED",
  "startedAt": "2026-11-16T09:12:33.123Z",
  "failedSteps": [],
  "mutations": []
}
```

## Căn cứ và giới hạn

- UC013: trang PDF **53**, trang in **51**.
- UC014: trang PDF **55**, trang in **53**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/152

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test/selenium/reports/manual-retest-20261116/ASG_017`
- `test/selenium/reports/manual-retest-20261116/ASG_018`
- `test/selenium/reports/manual-retest-20261116/ASG_019`
- `test/selenium/reports/manual-retest-20261116/ASG_020`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-14 -->
<!-- manual-retest-20261116:BUG-14 -->
