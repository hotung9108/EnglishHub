<!-- manual-recheck-r2-20261116:BUG-19 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Kiểm tra được một phần.**

API chấp nhận tiêu đề 199/200, từ chối 201 theo giới hạn đã chốt. Chưa kiểm toàn bộ UI/file upload. Điều kiện 20 từ là dành cho AI, được kiểm riêng ở BUG-26; không áp thành giới hạn nộp mọi bài Viết.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### assignment-title-boundary: NOT_REPRODUCED

Đối chiếu giới hạn tiêu đề200 đã chốt bằng API, không suy ra UI cũng giống API.

1. Tạo bài fixture nháp.
2. Cập nhật tiêu đề có đúng199,200,201 ký tự qua API và đọc lại.
3. Khôi phục tiêu đề fixture sau kiểm tra để cleanup đúng danh tính.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\assignment-title-boundary` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-19** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Kiểm tra được một phần.**

API chấp nhận tiêu đề 199/200, từ chối 201 theo giới hạn đã chốt. Chưa kiểm toàn bộ UI/file upload. Điều kiện 20 từ là dành cho AI, được kiểm riêng ở BUG-26; không áp thành giới hạn nộp mọi bài Viết.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Tạo bài fixture nháp.
2. Cập nhật tiêu đề có đúng 199,200,201 ký tự qua API và đọc lại.
3. Khôi phục tiêu đề fixture sau kiểm tra để cleanup đúng danh tính.

## Kỳ vọng

- [ ] Áp giới hạn tiêu đề 200 ký tự và điều kiện AI Writing tối thiểu 20 từ; phân biệt điều kiện AI với min/max của bài làm và dung lượng tệp.

- [ ] Giới hạn được duyệt phải hiển thị và kiểm tra nhất quán; xử lý vượt giới hạn đúng nghiệp vụ.

- [ ] Giữ validation định dạng/dung lượng đã hoạt động; ASG_007/008 lịch sử PASS không đồng nghĩa mọi upload đều đúng.

## Kết quả thực tế và bằng chứng

API chấp nhận tiêu đề 199/200, từ chối 201 theo giới hạn đã chốt. Chưa kiểm toàn bộ UI/file upload. Điều kiện 20 từ là dành cho AI, được kiểm riêng ở BUG-26; không áp thành giới hạn nộp mọi bài Viết.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### assignment-title-boundary

```json
{
  "scenario": "assignment-title-boundary",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:17:56.479Z",
  "data": {
    "assignmentId": 308,
    "rows": [
      {
        "length": 199,
        "status": 200,
        "savedLength": 199
      },
      {
        "length": 200,
        "status": 200,
        "savedLength": 200
      },
      {
        "length": 201,
        "status": 400,
        "savedLength": 200
      }
    ]
  },
  "checkType": "API; không dùng URL trình duyệt còn từ ca trước làm route kiểm tra",
  "requests": [
    {
      "role": "teacher",
      "method": "POST",
      "path": "/classes/88/assignments",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/assignments/308/modules",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/assignments/308",
      "status": 200,
      "count": 3
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/assignments/308",
      "status": 200,
      "count": 3
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/assignments/308",
      "status": 400,
      "count": 1
    }
  ]
}
```

## Căn cứ và giới hạn

- UC012: trang PDF **50**, trang in **48**.
- UC016: trang PDF **59**, trang in **57**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Tiêu đề tối đa **200 ký tự**; kiểm tra biên 199, 200, 201. Yêu cầu tiêu đề bắt buộc vẫn theo SRS.
- Writing cần tối thiểu **20 từ nếu muốn AI chấm**. Đây là **số từ**, không phải 20 ký tự, và là điều kiện chấm AI; không tự áp thành điều kiện cấm lưu/nộp mọi bài Viết.
- Không giới hạn số lần nghe bài Nghe. Không thêm validation khóa nghe sau N lượt hoặc dùng DO_012 với ngưỡng tự đặt để kết luận lỗi.
- Tài liệu này chưa chốt dung lượng tệp hoặc giới hạn từ tối đa của bài Writing; các phần đó vẫn theo cấu hình/contract đã được xác minh.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\assignment-title-boundary`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-19 -->
<!-- manual-retest-20261116:BUG-19 -->
