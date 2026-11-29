<!-- manual-recheck-r2-20261116:BUG-07 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Khi giáo viên LOCKED, tạo lớp trả 201 và cập nhật teacherId trả 200; đọc lại lớp xác nhận lưu giáo viên bị khóa. CLS_006 PASS chỉ xét picker, không phủ nhận kết quả API này.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### assign-locked-teacher: REPRODUCED

Giáo viên LOCKED: tạo lớp HTTP 201, đổi phụ trách HTTP 200; có dữ liệu đọc lại.

1. Admin khóa giáo viên fixture.
2. Gửi POST tạo lớp với teacherId giáo viên LOCKED; đọc lại lớp nếu được tạo.
3. Gửi PUT đổi teacherId của lớp fixture sang giáo viên LOCKED; đọc lại rồi khôi phục.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\assign-locked-teacher` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `CLS_006`: **PASSED**. 

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-07** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Khi giáo viên LOCKED, tạo lớp trả 201 và cập nhật teacherId trả 200; đọc lại lớp xác nhận lưu giáo viên bị khóa. CLS_006 PASS chỉ xét picker, không phủ nhận kết quả API này.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin khóa giáo viên fixture.
2. Gửi POST tạo lớp với teacherId giáo viên LOCKED; đọc lại lớp nếu được tạo.
3. Gửi PUT đổi teacherId của lớp fixture sang giáo viên LOCKED; đọc lại rồi khôi phục.
4. CLS_006: Chọn GV đang bị khóa

## Kỳ vọng

- [ ] Tạo/cập nhật lớp từ chối giáo viên không hợp lệ/không khả dụng theo UC008 và không lưu teacherId sai.

- [ ] Backend kiểm điều kiện thực tế, không chỉ dựa vào picker FE.

- [ ] Giáo viên ACTIVE hợp lệ vẫn được phân công; kiểm cả tạo mới và đổi giáo viên.

## Kết quả thực tế và bằng chứng

Khi giáo viên LOCKED, tạo lớp trả 201 và cập nhật teacherId trả 200; đọc lại lớp xác nhận lưu giáo viên bị khóa. CLS_006 PASS chỉ xét picker, không phủ nhận kết quả API này.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### assign-locked-teacher

```json
{
  "scenario": "assign-locked-teacher",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:23.475Z",
  "data": {
    "teacherId": 430,
    "created": {
      "id": 90,
      "name": "SEL17948205808021965c1-LockedClass",
      "level": "B1",
      "description": null,
      "startDate": "2026-11-16",
      "endDate": "2027-11-16",
      "status": "ACTIVE",
      "teacher": {
        "id": 430,
        "fullName": "Selenium outsider ihecbiidee"
      },
      "memberCount": 0
    },
    "lockedStatus": "LOCKED",
    "createStatus": 201,
    "updateStatus": 200,
    "createdTeacher": 430,
    "updatedTeacher": 430
  },
  "checkType": "API; không dùng URL trình duyệt còn từ ca trước làm route kiểm tra",
  "requests": [
    {
      "role": "admin",
      "method": "PATCH",
      "path": "/admin/users/430/status",
      "status": 200,
      "count": 2
    },
    {
      "role": "admin",
      "method": "POST",
      "path": "/classes",
      "status": 201,
      "count": 1
    },
    {
      "role": "admin",
      "method": "GET",
      "path": "/classes/90",
      "status": 200,
      "count": 1
    },
    {
      "role": "admin",
      "method": "PUT",
      "path": "/classes/88",
      "status": 200,
      "count": 2
    },
    {
      "role": "admin",
      "method": "GET",
      "path": "/classes/88",
      "status": 200,
      "count": 1
    },
    {
      "role": "admin",
      "method": "GET",
      "path": "/admin/users/430",
      "status": 200,
      "count": 1
    }
  ]
}
```

### CLS_006

```json
{
  "autoCase": "CLS_006",
  "status": "PASSED",
  "startedAt": "2026-11-16T09:11:15.793Z",
  "failedSteps": [],
  "mutations": []
}
```

## Căn cứ và giới hạn

- UC008: trang PDF **38**, trang in **36**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\assign-locked-teacher`

- `test/selenium/reports/manual-retest-20261116/CLS_006`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-07 -->
<!-- manual-retest-20261116:BUG-07 -->
