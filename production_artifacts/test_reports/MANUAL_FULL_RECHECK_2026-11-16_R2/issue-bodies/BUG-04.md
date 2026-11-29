<!-- manual-recheck-r2-20261116:BUG-04 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Cần quyết định yêu cầu.**

Hai email khác nhau với cùng trường username bổ sung đều được tạo, nhưng dữ liệu đọc lại không có username độc lập. Chưa chứng minh lưu trùng username hoặc 500. Cần xác định trường định danh được hệ thống hỗ trợ.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### username-contract: NEEDS_SPEC

Kiểm hợp đồng username riêng: nếu response không lưu username thì hai POST 2xx không chứng minh có hai username trùng. Cần chốt định danh độc lập.

1. Admin tạo hai tài khoản fixture có email khác nhau và cùng trường username bổ sung.
2. Đọc lại tài khoản, kiểm trường username có thực sự được hỗ trợ/lưu hay không.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\username-contract` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-04** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Cần quyết định yêu cầu.**

Hai email khác nhau với cùng trường username bổ sung đều được tạo, nhưng dữ liệu đọc lại không có username độc lập. Chưa chứng minh lưu trùng username hoặc 500. Cần xác định trường định danh được hệ thống hỗ trợ.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin tạo hai tài khoản fixture có email khác nhau và cùng trường username bổ sung.
2. Đọc lại tài khoản, kiểm trường username có thực sự được hỗ trợ/lưu hay không.

## Kỳ vọng

- [ ] Chốt username là trường độc lập hay đồng nghĩa email; chỉ ra trường đầu vào thực sự được hỗ trợ.

- [ ] Nếu có username độc lập: dữ liệu trùng phải bị từ chối rõ ràng, không ghi trùng hoặc trả 500 ngoài kiểm soát.

- [ ] Không kết luận có lỗi chỉ từ việc thiếu hàm existsByUsername; cần đối chiếu DTO và dữ liệu thực tế.

## Kết quả thực tế và bằng chứng

Hai email khác nhau với cùng trường username bổ sung đều được tạo, nhưng dữ liệu đọc lại không có username độc lập. Chưa chứng minh lưu trùng username hoặc 500. Cần xác định trường định danh được hệ thống hỗ trợ.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### username-contract

```json
{
  "scenario": "username-contract",
  "status": "NEEDS_SPEC",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:12.696Z",
  "data": {
    "username": "qa1794820632697",
    "results": [
      {
        "status": 201,
        "id": 438,
        "readbackHasUsername": false
      },
      {
        "status": 201,
        "id": 439,
        "readbackHasUsername": false
      }
    ]
  },
  "checkType": "API; không dùng URL trình duyệt còn từ ca trước làm route kiểm tra",
  "requests": [
    {
      "role": "admin",
      "method": "POST",
      "path": "/admin/users",
      "status": 201,
      "count": 2
    },
    {
      "role": "admin",
      "method": "GET",
      "path": "/admin/users/438",
      "status": 200,
      "count": 1
    },
    {
      "role": "admin",
      "method": "GET",
      "path": "/admin/users/439",
      "status": 200,
      "count": 1
    }
  ]
}
```

## Căn cứ và giới hạn

- UC004: trang PDF **27**, trang in **25**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\username-contract`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-04 -->
<!-- manual-retest-20261116:BUG-04 -->
