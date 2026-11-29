<!-- manual-recheck-r2-20261116:BUG-05 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Không tái hiện trong ca đã thử.**

Hai học viên khác email được gán cùng studentCode: lần đầu 200, lần hai 409; đã có chống trùng. Cho nhập mã tay tự nó chưa vi phạm PDF; chính sách tự sinh/format vẫn cần quyết định.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### student-code: NOT_REPRODUCED

Mã nhập tay chưa tự là lỗi. Gán mã trùng: lần đầu HTTP 200, lần hai HTTP 409; đối chiếu dữ liệu đọc lại trước kết luận.

1. Admin mở form thêm học viên, xem mã có cho nhập tay.
2. Đặt cùng studentCode cho hai học viên fixture khác email; đọc lại dữ liệu.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\student-code` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-05** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Không tái hiện trong ca đã thử.**

Hai học viên khác email được gán cùng studentCode: lần đầu 200, lần hai 409; đã có chống trùng. Cho nhập mã tay tự nó chưa vi phạm PDF; chính sách tự sinh/format vẫn cần quyết định.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin mở form thêm học viên, xem mã có cho nhập tay.
2. Đặt cùng studentCode cho hai học viên fixture khác email; đọc lại dữ liệu.

## Kỳ vọng

- [ ] PM chốt tự sinh hay nhập tay, format và phạm vi duy nhất; SRS hiện chưa chỉ định format.

- [ ] Chặn mã học viên/email trùng theo UC007; không lấy PASS test email trùng làm bằng chứng mã trùng đã được kiểm.

- [ ] FE/BE đồng bộ quy tắc sau khi được chốt.

## Kết quả thực tế và bằng chứng

Hai học viên khác email được gán cùng studentCode: lần đầu 200, lần hai 409; đã có chống trùng. Cho nhập mã tay tự nó chưa vi phạm PDF; chính sách tự sinh/format vẫn cần quyết định.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### student-code

```json
{
  "scenario": "student-code",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-followup-20261116",
  "startedAt": "2026-11-16T09:21:37.543Z",
  "data": {
    "code": "QA1794820900786",
    "firstStatus": 200,
    "secondStatus": 409
  },
  "url": "https://staging.hotung9108.me/admin/students/create"
}
```

## Căn cứ và giới hạn

- UC007: trang PDF **36**, trang in **34**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-followup-20261116\student-code`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-05 -->
<!-- manual-retest-20261116:BUG-05 -->
