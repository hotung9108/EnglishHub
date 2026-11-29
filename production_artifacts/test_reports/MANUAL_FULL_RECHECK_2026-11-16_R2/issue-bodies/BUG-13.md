<!-- manual-recheck-r2-20261116:BUG-13 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Tái hiện được một phần: vượt giới hạn sĩ số.**

Modal chuyển lớp mở được trên staging; chưa xác nhận thao tác chuyển thật. Phát hiện riêng khi kiểm ràng buộc đã chốt (không phải bằng chứng nhận xét UX trong manual): Đã kiểm biên sức chứa bằng API trên lớp riêng: chấp nhận 151 học viên; không suy thành kết quả UI chuyển lớp. Lượt thêm thứ151 trả201, đọc lại memberCount=151, trái giới hạn150.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### transfer-modal: OBSERVED

Đã mở được modal Chuyển lớp trên staging; mô tả không có luồng chuyển lớp trong khảo sát source local không phản ánh đầy đủ bản deploy. Chưa kiểm sức chứa150 hoặc xác nhận chuyển.

1. Admin mở lớp nguồn fixture và chọn Chuyển lớp trên đúng hàng học viên fixture.
2. Quan sát thông tin lớp nguồn/đích, ô tìm kiếm và xác nhận; không chuyển vào lớp có dữ liệu thật.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\transfer-modal` (ảnh, network và result.json; chưa đính kèm GitHub).

### student-picker-pagination: PARTIAL

Đã kiểm request/pagination và tìm fixture trên UI. Chỉ kết luận không tìm được ngoài 100 nếu total>100 và xác minh mục tiêu nằm ngoài trang; giới hạn lớp150 không phải tổng tài khoản.

1. Admin mở chọn học viên trong lớp fixture.
2. Đọc request tải ứng viên, pagination và ô tìm kiếm; tìm email fixture chưa có trong lớp.
3. Khảo sát đường chuyển lớp và sức chứa; không tạo hàng trăm tài khoản để giả lập.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\student-picker-pagination` (ảnh, network và result.json; chưa đính kèm GitHub).

### agreed-class-capacity: REPRODUCED

Đã kiểm biên sức chứa bằng API trên lớp riêng: chấp nhận 151 học viên; không suy thành kết quả UI chuyển lớp.

1. Tạo lớp fixture riêng, thêm lần lượt học viên fixture duy nhất.
2. Đối chiếu thêm học viên thứ149,150,151 với giới hạn150 đã chốt; đọc lại danh sách.
3. Chỉ cleanup tài khoản và lớp do lượt này tạo.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\agreed-extra-recheck-20261116-r2\agreed-class-capacity` (ảnh, network và result.json; chưa đính kèm GitHub).

- Auto `MEM_004`: **BLOCKED**. Blocked: Excel ghi nếu có giới hạn; UC009 không quy định giá trị max hoặc quan hệ với metadata Sĩ số. Cần xác nhận giới hạn trước khi sinh dữ liệu biên.

```json
{
  "classId": 117,
  "accepted": 151,
  "boundary": [
    {
      "ordinal": 149,
      "status": 201,
      "response": {
        "message": "Đã thêm học viên vào lớp.",
        "memberId": 299
      }
    },
    {
      "ordinal": 150,
      "status": 201,
      "response": {
        "message": "Đã thêm học viên vào lớp.",
        "memberId": 300
      }
    },
    {
      "ordinal": 151,
      "status": 201,
      "response": {
        "message": "Đã thêm học viên vào lớp.",
        "memberId": 301
      }
    }
  ],
  "readbackClass": {
    "id": 117,
    "name": "SEL179482266762159c665-Capacity150-6c7213",
    "level": "B1",
    "description": null,
    "startDate": "2026-11-09",
    "endDate": "2027-11-16",
    "status": "ACTIVE",
    "teacher": {
      "id": 882,
      "fullName": "Selenium teacher aehdbacfjc"
    },
    "memberCount": 151
  }
}
```


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-13** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Kiểm tra được một phần.**

Đã mở được modal Chuyển lớp trên staging. Việc cho rằng không có component từ source local không đại diện bản deploy. Chưa xác nhận chuyển thật hay thử biên 149/150/151; UX chưa có tiêu chí đủ cụ thể để gọi là lỗi.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Admin mở lớp nguồn fixture và chọn Chuyển lớp trên đúng hàng học viên fixture.
2. Quan sát thông tin lớp nguồn/đích, ô tìm kiếm và xác nhận; không chuyển vào lớp có dữ liệu thật.
3. Admin mở chọn học viên trong lớp fixture.
4. Đọc request tải ứng viên, pagination và ô tìm kiếm; tìm email fixture chưa có trong lớp.
5. Khảo sát đường chuyển lớp và sức chứa; không tạo hàng trăm tài khoản để giả lập.

## Kỳ vọng

- [ ] Chốt chuyển lớp thuộc phạm vi được duyệt và chỉ ra luồng thực tế trước khi sửa.

- [ ] Nếu duyệt: hiển thị rõ học viên, lớp nguồn/đích, tìm kiếm và xác nhận; giữ dữ liệu nhất quán.

- [ ] Áp dụng giới hạn đã chốt 150 học viên/lớp khi kiểm tra sức chứa lớp đích; luồng chuyển lớp cần được xác định phạm vi riêng.

## Kết quả thực tế và bằng chứng

Đã mở được modal Chuyển lớp trên staging. Việc cho rằng không có component từ source local không đại diện bản deploy. Chưa xác nhận chuyển thật hay thử biên 149/150/151; UX chưa có tiêu chí đủ cụ thể để gọi là lỗi.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### transfer-modal

```json
{
  "scenario": "transfer-modal",
  "status": "OBSERVED",
  "sourceRun": "manual-probes-followup-20261116",
  "startedAt": "2026-11-16T09:23:05.553Z",
  "data": {
    "classId": 91
  },
  "url": "https://staging.hotung9108.me/admin/classes/91"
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

- UC009: trang PDF **41**, trang in **39**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Sĩ số tối đa một lớp là **150**, đã chốt. Nếu luồng chuyển lớp được duyệt: không cho lớp đích vượt 150; lớp đích đang 149 có thể nhận 1 học viên hợp lệ, lớp 150 phải từ chối nhận thêm.
- Phạm vi/chính sách chuyển lớp vẫn cần xác định theo phiên bản yêu cầu; tài liệu bổ sung chốt sĩ số, không tự bổ sung toàn bộ luồng chuyển lớp.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-followup-20261116\transfer-modal`
- `test\selenium\reports\manual-probes-20261116\student-picker-pagination`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-13 -->
<!-- manual-retest-20261116:BUG-13 -->
