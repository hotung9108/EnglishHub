<!-- manual-recheck-r2-20261116:BUG-26 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Kiểm tra được một phần.**

Không dùng HTTP 202 để kết luận AI đã chấm. Cần xem trạng thái cuối 19/20/21 từ và lý do lỗi dưới đây; lỗi AI chung không chứng minh đã chặn đúng ngưỡng 20 từ.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### ai-writing-word-threshold: NOT_REPRODUCED

Đã ghi trạng thái cuối và kết quả AI19/20/21 từ. Trigger202 là nhận job, không đồng nghĩa chấm thành công; chỉ kết luận theo trạng thái/kết quả sau xử lý.

1. Tạo bài Viết và ba bài nộp tổng hợp có19,20,21 từ.
2. Giáo viên yêu cầu AI phân tích từng bài qua API đúng endpoint UI.
3. Đọc phản hồi và theo dõi dữ liệu grading; phân biệt nhận job với AI đã chấm.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\ai-writing-word-threshold` (ảnh, network và result.json; chưa đính kèm GitHub).


```json
[
  {
    "words": 19,
    "triggerStatus": 202,
    "gradingStatus": "FAILED",
    "suggestionStatus": 200
  },
  {
    "words": 20,
    "triggerStatus": 202,
    "gradingStatus": "AI_GRADED",
    "suggestionStatus": 200
  },
  {
    "words": 21,
    "triggerStatus": 202,
    "gradingStatus": "AI_GRADED",
    "suggestionStatus": 200
  }
]
```


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-26** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Kiểm tra được một phần.**

19/20/21 từ đều nhận job 202. Kết quả 19 từ FAILED với thông báo lỗi/timeout chung;20 và 21 từ AI_GRADED, cógợi ý điểm. Chưa chứng minh 19 từ bị chặn vì độ dài hay lỗi AI khác; không khẳng định server đã chấm bài dưới 20 hoặc điều kiện ngưỡng đã đúng hoàn toàn.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Tạo bài Viết và ba bài nộp tổng hợp có 19,20,21 từ.
2. Giáo viên yêu cầu AI phân tích từng bài qua API đúng endpoint UI.
3. Đọc phản hồi và theo dõi dữ liệu grading; phân biệt nhận job với AI đã chấm.

## Kỳ vọng

- [ ] Điều kiện đủ độ dài để AI chấm là **ít nhất 20 từ**, không phải 20 ký tự.
- [ ] Dưới 20 từ: không thực hiện chấm AI; hiển thị lý do rõ ràng rằng bài chưa đủ tối thiểu 20 từ.
- [ ] Đủ 20 từ trở lên: không bị từ chối chỉ vì ngưỡng độ dài này; vẫn áp dụng các điều kiện hợp lệ khác của luồng AI.
- [ ] Điều kiện này dành cho **AI chấm**, không tự cấm lưu nháp, nộp bài hoặc chấm thủ công chỉ vì dưới 20 từ.
- [ ] Giáo viên giữ quyền chấm thủ công/chấp nhận/điều chỉnh gợi ý theo UC025.
- [ ] Không tự ghi điểm chính thức bằng 0 hoặc thêm API status `REJECTED_TOO_SHORT` bắt buộc khi chưa thống nhất contract; đó là phương án manual đề xuất, không nằm trong câu đã chốt.

## Kết quả thực tế và bằng chứng

19/20/21 từ đều nhận job 202. Kết quả 19 từ FAILED với thông báo lỗi/timeout chung;20 và 21 từ AI_GRADED, cógợi ý điểm. Chưa chứng minh 19 từ bị chặn vì độ dài hay lỗi AI khác; không khẳng định server đã chấm bài dưới 20 hoặc điều kiện ngưỡng đã đúng hoàn toàn.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### ai-writing-word-threshold

```json
{
  "scenario": "ai-writing-word-threshold",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-final-20261116",
  "startedAt": "2026-11-16T09:24:05.172Z",
  "data": [
    {
      "wordCount": 19,
      "submissionId": 214,
      "submissionModuleId": 227,
      "triggerStatus": 202,
      "gradingStatus": "FAILED",
      "suggestedScore": null,
      "provider": null,
      "fallbackMessage": "AI phân tích gặp lỗi hoặc quá thời gian chờ (timeout). Giáo viên có thể thử lại bằng nút 'Phân tích lại' hoặc thực hiện chấm thủ công theo cơ chế dự phòng PP R6 (gọi PUT /api/v1/gradings/227)."
    },
    {
      "wordCount": 20,
      "submissionId": 215,
      "submissionModuleId": 228,
      "triggerStatus": 202,
      "gradingStatus": "AI_GRADED",
      "suggestedScore": 5,
      "provider": "gemini",
      "fallbackMessage": "AI đã hoàn tất gợi ý chấm điểm. Giáo viên có thể duyệt gợi ý hoặc chỉnh sửa lại điểm số và nhận xét trước khi lưu chính thức."
    },
    {
      "wordCount": 21,
      "submissionId": 216,
      "submissionModuleId": 229,
      "triggerStatus": 202,
      "gradingStatus": "AI_GRADED",
      "suggestedScore": 4.5,
      "provider": "gemini",
      "fallbackMessage": "AI đã hoàn tất gợi ý chấm điểm. Giáo viên có thể duyệt gợi ý hoặc chỉnh sửa lại điểm số và nhận xét trước khi lưu chính thức."
    }
  ],
  "checkType": "API; không dùng URL trình duyệt còn từ ca trước làm route kiểm tra",
  "requests": [
    {
      "role": "teacher",
      "method": "POST",
      "path": "/classes/93/assignments",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/assignments/318/modules",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PATCH",
      "path": "/assignments/318/status",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/assignments/318/submissions",
      "status": 201,
      "count": 3
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/227/document-upload-url",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/227/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submissions/214/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/submission-modules/227/grading/ai-analyze",
      "status": 202,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/227/grading",
      "status": 200,
      "count": 2
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/227/grading/ai-suggestion",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/228/document-upload-url",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/228/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submissions/215/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/submission-modules/228/grading/ai-analyze",
      "status": 202,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/228/grading",
      "status": 200,
      "count": 4
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/228/grading/ai-suggestion",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/229/document-upload-url",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/229/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submissions/216/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/submission-modules/229/grading/ai-analyze",
      "status": 202,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/229/grading",
      "status": 200,
      "count": 4
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/229/grading/ai-suggestion",
      "status": 200,
      "count": 1
    }
  ]
}
```

## Căn cứ và giới hạn

Các quyết định về chức năng/UX cần được xác nhận theo phạm vi ở phần kết quả; không tự suy từ code local thành yêu cầu.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-final-20261116\ai-writing-word-threshold`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-26 -->
<!-- manual-retest-20261116:BUG-26 -->
