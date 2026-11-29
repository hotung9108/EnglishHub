<!-- manual-recheck-r2-20261116:BUG-11 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Giáo viên chủ lớp → Quản lý thành viên → Thêm học viên vào lớp. Modal gọi GET /admin/users và nhận 403. Đây là kiểm đúng vai trò Giáo viên, khác MEM_001 chạy Admin.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### teacher-add-student: REPRODUCED

Giáo viên chủ lớp gọi /admin/users và nhận 403 khi mở chọn học viên.

1. Giáo viên chủ lớp mở chi tiết lớp của mình.
2. Chọn Thêm học viên/Chọn học viên có sẵn.
3. Đọc network tải danh sách ứng viên và nội dung lỗi trên modal.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-add-student` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-11** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Giáo viên chủ lớp → Quản lý thành viên → Thêm học viên vào lớp. Modal gọi GET /admin/users và nhận 403. Đây là kiểm đúng vai trò Giáo viên, khác MEM_001 chạy Admin.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Đăng nhập Giáo viên chủ lớp, mở /teacher/classes/{classId} của lớp fixture.
2. Chọn tab Quản lý thành viên.
3. Bấm Thêm học viên vào lớp.
4. Quan sát modal và Network: GET /api/v 1/admin/users?page=1&limit=100&role=STUDENT trả 403.

## Kỳ vọng

- [ ] Giáo viên được tra cứu/thêm thành viên theo quyền UC009, không gọi nhầm API chỉ Admin rồi gặp 403.

- [ ] Thiết kế endpoint/quyền phù hợp; không mở rộng /admin/users cho Giáo viên một cách tùy tiện.

- [ ] Giáo viên không quản lý được lớp người khác; không làm lộ dữ liệu ngoài quyền.

## Kết quả thực tế và bằng chứng

Giáo viên chủ lớp → Quản lý thành viên → Thêm học viên vào lớp. Modal gọi GET /admin/users và nhận 403. Đây là kiểm đúng vai trò Giáo viên, khác MEM_001 chạy Admin.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### teacher-add-student

```json
{
  "scenario": "teacher-add-student",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-final-20261116",
  "startedAt": "2026-11-16T09:23:59.945Z",
  "data": {
    "teacherId": 559,
    "classId": 93,
    "requests": [
      {
        "method": "GET",
        "path": "/api/v1/admin/users",
        "query": "?page=1&limit=100&role=STUDENT",
        "status": 403,
        "pagination": null,
        "returnedCount": null
      }
    ]
  },
  "url": "https://staging.hotung9108.me/teacher/classes/93?tab=members"
}
```

## Căn cứ và giới hạn

- UC009: trang PDF **41**, trang in **39**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-final-20261116\teacher-add-student`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-11 -->
<!-- manual-retest-20261116:BUG-11 -->
