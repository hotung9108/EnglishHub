<!-- manual-recheck-r2-20261116:BUG-01 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Reset học viên và giáo viên đều gửi PUT /admin/users/{id} và nhận 400. Mật khẩu mới đăng nhập 401, mật khẩu cũ 200. Hiện tại UI báo “Không có dữ liệu để cập nhật”, khác chi tiết manual cũ nói báo thành công.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### reset-student: REPRODUCED

Đã bấm reset và ghi phản hồi UI/API; đăng nhập mật khẩu mới HTTP 401, mật khẩu cũ HTTP 200. Không mặc định UI báo thành công.

1. Admin mở hồ sơ học viên fixture → Bảo mật → Đặt lại mật khẩu.
2. Nhập mật khẩu mới hợp lệ, bấm Xác nhận.
3. Đọc request cập nhật; thử đăng nhập API bằng mật khẩu mới và mật khẩu cũ.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\reset-student` (ảnh, network và result.json; chưa đính kèm GitHub).

### reset-teacher: REPRODUCED

Mật khẩu mới HTTP 401; cũ HTTP 200.

1. Admin mở hồ sơ giáo viên fixture → Bảo mật.
2. Nhập mật khẩu mới hợp lệ, bấm Lưu mật khẩu mới.
3. Thử đăng nhập bằng mật khẩu mới và cũ.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\reset-teacher` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-01** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Reset học viên và giáo viên đều gửi PUT /admin/users/{id} và nhận 400. Mật khẩu mới đăng nhập 401, mật khẩu cũ 200. Hiện tại UI báo “Không có dữ liệu để cập nhật”, khác chi tiết manual cũ nói báo thành công.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin mở hồ sơ học viên fixture → Bảo mật → Đặt lại mật khẩu.
2. Nhập mật khẩu mới hợp lệ, bấm Xác nhận.
3. Đọc request cập nhật; thử đăng nhập API bằng mật khẩu mới và mật khẩu cũ.
4. Admin mở hồ sơ giáo viên fixture → Bảo mật.
5. Nhập mật khẩu mới hợp lệ, bấm Lưu mật khẩu mới.
6. Thử đăng nhập bằng mật khẩu mới và cũ.

## Kỳ vọng

- [ ] Mật khẩu mới được gửi/lưu đúng contract và dùng đăng nhập được; giao diện chỉ báo thành công khi server xác nhận.

- [ ] Không tiếp tục dùng PUT payload rỗng để mô phỏng reset; nếu chưa có contract reset, FE/BE thống nhất trước khi triển khai.

- [ ] Kiểm tra riêng học viên và giáo viên; không nhầm reset Admin với đổi mật khẩu cá nhân.

## Kết quả thực tế và bằng chứng

Reset học viên và giáo viên đều gửi PUT /admin/users/{id} và nhận 400. Mật khẩu mới đăng nhập 401, mật khẩu cũ 200. Hiện tại UI báo “Không có dữ liệu để cập nhật”, khác chi tiết manual cũ nói báo thành công.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### reset-student

```json
{
  "scenario": "reset-student",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-followup-20261116",
  "startedAt": "2026-11-16T09:21:25.531Z",
  "data": {
    "targetId": 450,
    "email": "sel17948208775870af88a-resettarget-a1c03ab9ae@example.invalid",
    "newCredentialStatus": 401,
    "oldCredentialStatus": 200
  },
  "url": "https://staging.hotung9108.me/admin/students/450"
}
```

### reset-teacher

```json
{
  "scenario": "reset-teacher",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-followup-20261116",
  "startedAt": "2026-11-16T09:21:31.884Z",
  "data": {
    "targetId": 451,
    "email": "sel17948208775870af88a-resetteacher-87e7ceaccd@example.invalid",
    "newCredentialStatus": 401,
    "oldCredentialStatus": 200
  },
  "url": "https://staging.hotung9108.me/admin/teachers/451"
}
```

## Căn cứ và giới hạn

- UC003: trang PDF **24**, trang in **22**.
- UC004: trang PDF **27**, trang in **25**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Khi tạo hoặc đổi lại mật khẩu: tối thiểu **8 ký tự**, có **chữ hoa và số**. Không tự thêm điều kiện bắt buộc chữ thường/ký tự đặc biệt từ tài liệu này.
- Câu “mật khẩu nhập lại không được trùng” đang được hỏi lại để xác định đối tượng so sánh; chưa dùng làm quy tắc kiểm tra cho ô xác nhận.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-followup-20261116\reset-student`
- `test\selenium\reports\manual-probes-followup-20261116\reset-teacher`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-01 -->
<!-- manual-retest-20261116:BUG-01 -->
