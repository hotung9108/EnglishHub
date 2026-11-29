<!-- manual-recheck-r2-20261116:BUG-09 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Màn Cài đặt lớp đã khảo sát không có thao tác đổi giáo viên; API PUT teacherId đổi được và đọc lại đúng. Đã khôi phục giáo viên ban đầu. Phạm vi xác nhận là đường UI này, không khẳng định mọi route khác đều thiếu.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### change-class-teacher: REPRODUCED

Đã ghi đường UI và kiểm API đổi giáo viên; kết luận thiếu UI chỉ trong màn Cài đặt đã khảo sát.

1. Admin mở lớp fixture đã có giáo viên A.
2. Xem tab Cài đặt và các nút để tìm thao tác đổi giáo viên.
3. Kiểm tra API PUT đổi sang GV B rồi khôi phục A.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\change-class-teacher` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-09** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Màn Cài đặt lớp đã khảo sát không có thao tác đổi giáo viên; API PUT teacherId đổi được và đọc lại đúng. Đã khôi phục giáo viên ban đầu. Phạm vi xác nhận là đường UI này, không khẳng định mọi route khác đều thiếu.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin mở lớp fixture đã có giáo viên A.
2. Xem tab Cài đặt và các nút để tìm thao tác đổi giáo viên.
3. Kiểm tra API PUT đổi sang GV B rồi khôi phục A.

## Kỳ vọng

- [ ] Có đường đổi giáo viên phù hợp UC008 trên lớp đã tạo, không chỉ picker khi tạo mới.

- [ ] Lưu teacherId mới đúng lớp và hiển thị đúng sau tải lại.

- [ ] Kiểm quyền của giáo viên cũ/mới và xử lý lựa chọn không khả dụng.

## Kết quả thực tế và bằng chứng

Màn Cài đặt lớp đã khảo sát không có thao tác đổi giáo viên; API PUT teacherId đổi được và đọc lại đúng. Đã khôi phục giáo viên ban đầu. Phạm vi xác nhận là đường UI này, không khẳng định mọi route khác đều thiếu.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### change-class-teacher

```json
{
  "scenario": "change-class-teacher",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:29.670Z",
  "data": {
    "classId": 88,
    "apiStatus": 200,
    "newTeacherId": 430
  },
  "url": "https://staging.hotung9108.me/admin/classes/88"
}
```

## Căn cứ và giới hạn

- UC008: trang PDF **38**, trang in **36**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\change-class-teacher`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-09 -->
<!-- manual-retest-20261116:BUG-09 -->
