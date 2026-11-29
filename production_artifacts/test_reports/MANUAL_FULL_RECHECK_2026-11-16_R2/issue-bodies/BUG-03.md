<!-- manual-recheck-r2-20261116:BUG-03 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Không tìm thấy đường sửa trên hai màn chi tiết hồ sơ đã khảo sát; STDT_003 cũng dừng tại nút sửa. Kiểm API họ tên 1/2/50/51 cho kết quả riêng, không dùng nó để suy UI đã hỗ trợ sửa.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### edit-profile-controls: REPRODUCED

Đã ghi nút ở hai hồ sơ; thiếu đường sửa được xác nhận trong phạm vi màn chi tiết đã mở, chưa khẳng định mọi đường toàn hệ thống.

1. Admin mở đúng hồ sơ học viên và giáo viên fixture.
2. Ghi toàn bộ nút/link thao tác hiển thị để xác định đường chỉnh sửa.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\edit-profile-controls` (ảnh, network và result.json; chưa đính kèm GitHub).

### profile-name-boundaries: NOT_REPRODUCED

Đã kiểm biên tên trực tiếp vớiAPI theo giới hạn2–50; ghi kết quả riêng với việc thiếu nút sửaUI.

1. Admin tạo học viên fixture riêng.
2. PUT họ tên lần lượt dài1,2,50,51 ký tự và GET đọc lại.
3. Đối chiếu quy tắc2–50 ký tự đã chốt; không suy từ API thành validationUI.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\profile-name-boundaries` (ảnh, network và result.json; chưa đính kèm GitHub).

### agreed-profile-validation: NOT_REPRODUCED

Kiểm bổ sung trực tiếp UI hồ sơ cá nhân theo file đã chốt; phân biệt với API Admin sửa hồ sơ. Mỗi đổi mật khẩu được kiểm bằng đăng nhập thật.

1. Dùng tài khoản Admin fixture riêng mở Hồ sơ cá nhân.
2. Nhập tên dài1,2,50,51 ký tự, lưu và đọc API; đối chiếu giới hạn2–50.
3. Đổi mật khẩu:7 ký tự, thiếu chữ hoa, thiếu số, hợp lệ8 ký tự; đối chiếu đăng nhập bằng mật khẩu mới/cũ.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\agreed-extra-recheck-20261116-r2\agreed-profile-validation` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `STDT_003`: **FAILED**. TimeoutError: Missing action /^(Chỉnh sửa|Sửa thông tin|Edit Profile|Edit)$/i
Wait timed out after 10142ms

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-03** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Không tìm thấy đường sửa trên hai màn chi tiết hồ sơ đã khảo sát; STDT_003 cũng dừng tại nút sửa. Kiểm API họ tên 1/2/50/51 cho kết quả riêng, không dùng nó để suy UI đã hỗ trợ sửa.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin mở đúng hồ sơ học viên và giáo viên fixture.
2. Ghi toàn bộ nút/link thao tác hiển thị để xác định đường chỉnh sửa.
3. Admin tạo học viên fixture riêng.
4. PUT họ tên lần lượt dài 1,2,50,51 ký tự và GET đọc lại.
5. Đối chiếu quy tắc 2–50 ký tự đã chốt; không suy từ API thành validation UI.
6. STDT_003: Chọn HV, sửa, lưu

## Kỳ vọng

- [ ] Có đường chỉnh sửa thông tin phù hợp UC006/UC007 cho Admin; xác nhận các đường hiện có trước khi thêm màn mới.

- [ ] Lưu đúng tài khoản được chọn, reload/API đọc lại khớp; hủy không làm thay đổi dữ liệu.

- [ ] Tách checklist thực hiện cho hồ sơ Giáo viên và Học viên khi giao task.

## Kết quả thực tế và bằng chứng

Không tìm thấy đường sửa trên hai màn chi tiết hồ sơ đã khảo sát; STDT_003 cũng dừng tại nút sửa. Kiểm API họ tên 1/2/50/51 cho kết quả riêng, không dùng nó để suy UI đã hỗ trợ sửa.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### edit-profile-controls

```json
{
  "scenario": "edit-profile-controls",
  "status": "REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:07.441Z",
  "data": [
    {
      "type": "students",
      "id": 429,
      "editActions": []
    },
    {
      "type": "teachers",
      "id": 428,
      "editActions": []
    }
  ],
  "url": "https://staging.hotung9108.me/admin/teachers/428"
}
```

### profile-name-boundaries

```json
{
  "scenario": "profile-name-boundaries",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-extra-20261116",
  "startedAt": "2026-11-16T09:26:47.458Z",
  "data": {
    "rows": [
      {
        "inputLength": 1,
        "status": 400,
        "savedLength": 32,
        "error": {
          "error": "Họ và tên phải có ít nhất 2 ký tự."
        }
      },
      {
        "inputLength": 2,
        "status": 200,
        "savedLength": 2
      },
      {
        "inputLength": 50,
        "status": 200,
        "savedLength": 50
      },
      {
        "inputLength": 51,
        "status": 400,
        "savedLength": 50,
        "error": {
          "error": "Họ và tên không được vượt quá 50 ký tự."
        }
      }
    ],
    "userId": 663
  },
  "checkType": "API; không dùng URL trình duyệt còn từ ca trước làm route kiểm tra",
  "requests": [
    {
      "role": "admin",
      "method": "POST",
      "path": "/admin/users",
      "status": 201,
      "count": 1
    },
    {
      "role": "admin",
      "method": "PUT",
      "path": "/admin/users/663",
      "status": 400,
      "count": 2
    },
    {
      "role": "admin",
      "method": "GET",
      "path": "/admin/users/663",
      "status": 200,
      "count": 4
    },
    {
      "role": "admin",
      "method": "PUT",
      "path": "/admin/users/663",
      "status": 200,
      "count": 2
    }
  ]
}
```

### STDT_003

```json
{
  "autoCase": "STDT_003",
  "status": "FAILED",
  "startedAt": "2026-11-16T09:10:54.044Z",
  "failedSteps": [
    {
      "step": "Mở hồ sơ học viên và sửa tên qua UI",
      "error": "TimeoutError: Missing action /^(Chỉnh sửa|Sửa thông tin|Edit Profile|Edit)$/i\nWait timed out after 10231ms"
    }
  ],
  "mutations": []
}
```

## Căn cứ và giới hạn

- UC006: trang PDF **33**, trang in **31**.
- UC007: trang PDF **36**, trang in **34**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Họ tên tối thiểu **2**, tối đa **50 ký tự**; kiểm tra và lưu nhất quán ở hồ sơ giáo viên/học viên. Các giá trị biên cần kiểm: 1, 2, 50, 51 ký tự.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\edit-profile-controls`
- `test\selenium\reports\manual-extra-20261116\profile-name-boundaries`

- `test/selenium/reports/manual-retest-20261116/STDT_003`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-03 -->
<!-- manual-retest-20261116:BUG-03 -->
