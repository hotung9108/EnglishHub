<!-- manual-recheck-r2-20261116:BUG-12 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được.**

Đã dùng fixture ngoài trang đầu 100, API tìm chính xác vẫn có người đó. Modal chỉ tải 100 bản ghi rồi không tìm thấy email mục tiêu. Các lần thử trước bị vướng thời điểm input đang tải được giữ riêng; kết luận dùng lượt cuối có kiểm chờ dữ liệu.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### picker-beyond-first-100: REPRODUCED

API tìm chính xác có học viên; modal không tìm thấy vì chỉ tải/lọc100 bản ghi đầu.

1. Tạo đủ tài khoản fixture để tổng ứng viên vượt100 và một học viên fixture không thuộc trang đầu100.
2. Admin mở modal chọn học viên, tìm đúng email mục tiêu; so sánh request/tổng số và kết quả UI.
3. Đọc API tìm chính xác email làm đối chứng; chỉ cleanup tài khoản do lượt chạy tạo.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\picker-beyond-first-100` (ảnh, network và result.json; chưa đính kèm GitHub).

### student-picker-pagination: PARTIAL

Đã kiểm request/pagination và tìm fixture trên UI. Chỉ kết luận không tìm được ngoài 100 nếu total>100 và xác minh mục tiêu nằm ngoài trang; giới hạn lớp150 không phải tổng tài khoản.

1. Admin mở chọn học viên trong lớp fixture.
2. Đọc request tải ứng viên, pagination và ô tìm kiếm; tìm email fixture chưa có trong lớp.
3. Khảo sát đường chuyển lớp và sức chứa; không tạo hàng trăm tài khoản để giả lập.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\student-picker-pagination` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-12** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Đã dùng fixture ngoài trang đầu 100, API tìm chính xác vẫn có người đó. Modal chỉ tải 100 bản ghi rồi không tìm thấy email mục tiêu. Các lần thử trước bị vướng thời điểm input đang tải được giữ riêng; kết luận dùng lượt cuối có kiểm chờ dữ liệu.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. Để kiểm ngoài trang đầu, tổng ứng viên phải lớn hơn100 và API tìm chính xác phải xác nhận mục tiêu còn tồn tại.

## Các bước tái hiện

1. Tạo đủ tài khoản fixture để tổng ứng viên vượt 100 và một học viên fixture không thuộc trang đầu 100.
2. Admin mở modal chọn học viên, tìm đúng email mục tiêu; so sánh request/tổng số và kết quả UI.
3. Đọc API tìm chính xác email làm đối chứng; chỉ cleanup tài khoản do lượt chạy tạo.

## Kỳ vọng

- [ ] Tìm/chọn được học viên hợp lệ ngoài 100 bản ghi đầu bằng phân trang hoặc tìm kiếm server.

- [ ] Kiểm tra đúng modal này; không lấy phân trang bảng Admin làm bằng chứng thay thế.

- [ ] Backend hiện có page/limit: chỉ sửa thiếu sót đã xác minh, không mặc định BE không hỗ trợ pagination.

## Kết quả thực tế và bằng chứng

Đã dùng fixture ngoài trang đầu 100, API tìm chính xác vẫn có người đó. Modal chỉ tải 100 bản ghi rồi không tìm thấy email mục tiêu. Các lần thử trước bị vướng thời điểm input đang tải được giữ riêng; kết luận dùng lượt cuối có kiểm chờ dữ liệu.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### picker-beyond-first-100

```json
{
  "scenario": "picker-beyond-first-100",
  "status": "REPRODUCED",
  "sourceRun": "manual-pagination-final-20261116",
  "startedAt": "2026-11-16T09:27:49.317Z",
  "data": {
    "targetId": 746,
    "email": "sel179482126007992b515-page74-3fbd0c540f@example.invalid",
    "created": 80,
    "pagination": {
      "page": 1,
      "limit": 100,
      "total": 106
    },
    "inFirst100": false,
    "uiFound": false,
    "requests": [
      {
        "method": "GET",
        "path": "/api/v1/admin/users",
        "query": "?page=1&limit=100&role=STUDENT",
        "status": 200,
        "pagination": {
          "limit": 100,
          "page": 1,
          "total": 106
        },
        "returnedCount": 100
      }
    ]
  },
  "url": "https://staging.hotung9108.me/admin/classes/99"
}
```

### student-picker-pagination

```json
{
  "scenario": "student-picker-pagination",
  "status": "PARTIAL",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:47.883Z",
  "data": {
    "requests": [
      {
        "method": "GET",
        "path": "/api/v1/admin/users",
        "query": "?page=1&limit=100&role=STUDENT",
        "status": 200,
        "pagination": {
          "limit": 100,
          "page": 1,
          "total": 31
        },
        "returnedCount": 31
      }
    ]
  },
  "url": "https://staging.hotung9108.me/admin/classes/88"
}
```

## Căn cứ và giới hạn

- UC004: trang PDF **27**, trang in **25**.
- UC009: trang PDF **41**, trang in **39**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Sĩ số tối đa một lớp là **150**. Việc modal chỉ tìm trong 100 học viên đầu có thể ảnh hưởng việc chọn người cho lớp hợp lệ chưa đủ 150; vẫn cần dữ liệu và bằng chứng đúng modal.
- Giới hạn 150 áp dụng **mỗi lớp**, không phải giới hạn tổng số tài khoản học viên của hệ thống.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/190
- https://github.com/hotung9108/EnglishHub/issues/229

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-pagination-final-20261116\picker-beyond-first-100`
- `test\selenium\reports\manual-probes-20261116\student-picker-pagination`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-12 -->
<!-- manual-retest-20261116:BUG-12 -->
