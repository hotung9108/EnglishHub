<!-- manual-recheck-r2-20261116:BUG-27 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Cần đối chiếu công thức đã thống nhất.**

Đã tạo bộ điểm độc lập: 18/20, 8/10, 6/10, 4/10; trung bình đều sau quy đổi là 6,75, cộng điểm theo tổng điểm tối đa là 7,2. Xem scoreTimeline đúng assignmentId trong bằng chứng. Công thức trung bình đều lấy từ đề xuất manual; PDF và file đã chốt không quy định rõ phép tổng hợp này, nên chênh lệch chưa đủ tự kết luận trái SRS.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### overall-score-calculation: OBSERVED

Đã tạo bộ điểm biết trước. Cần lọc đúng bài/lượt trong API; báo cáo gộp nhiều bài không được coi là điểm tổng riêng của bài này.

1. Tạo bài bốn kỹ năng có maxScore lần lượt20,10,10,10.
2. Tạo/nộp đủ4 module với dữ liệu tổng hợp; giáo viên chấm lần lượt18,8,6,4.
3. Tính độc lập điểm thang10:9,8,6,4; trung bình6.75. Đối chiếu API báo cáo.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\overall-score-calculation` (ảnh, network và result.json; chưa đính kèm GitHub).


```json
{
  "assignmentId": 333,
  "submissionId": 231,
  "modules": [
    {
      "id": 348,
      "skill": "WRITING",
      "score": 18,
      "max": 20
    },
    {
      "id": 349,
      "skill": "SPEAKING",
      "score": 8,
      "max": 10
    },
    {
      "id": 350,
      "skill": "READING",
      "score": 6,
      "max": 10,
      "question": {
        "message": "Tạo câu hỏi thành công.",
        "id": 138
      }
    },
    {
      "id": 351,
      "skill": "LISTENING",
      "score": 4,
      "max": 10,
      "question": {
        "message": "Tạo câu hỏi thành công.",
        "id": 139
      }
    }
  ],
  "equalSkillMean": 6.75,
  "weightedTotal": 7.2,
  "exactAssignmentTimeline": [
    {
      "assignmentId": 333,
      "title": "SEL17948222549150562fb-WRITING-280c59887c",
      "submittedAt": "2026-11-16T09:48:03.794729Z",
      "scorePercent": 72
    }
  ]
}
```

**Điều chỉnh kết luận trước:** chênh lệch với công thức đề xuất manual đã được đo, nhưng chưa có căn cứ quy định trung bình đều trong hai nguồn đã chọn. Không dùng phần “Kỳ vọng” cũ bên dưới như yêu cầu SRS đã được duyệt.


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-27** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Tái hiện được.**

Bộ điểm đã lưu: Writing 18/20, Speaking 8/10, Reading 6/10, Listening 4/10. Quy về thang 10 là 9,8,6,4; trung bình đều 6.75. API skillAverages 90/80/60/40 nhưng scoreTimeline của đúng bài là 72%=7.2. Đã tái hiện chênh lệch với công thức manual; API đang khớp tổng 36/50, không dùng kết quả API làm đáp án chuẩn.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Giáo viên tạo bài có Writing tối đa 20 điểm; Speaking, Reading và Listening mỗi phần tối đa 10 điểm.
2. Học viên hoàn thành và nộp đủ cả 4 phần bằng dữ liệu tổng hợp.
3. Giáo viên lưu điểm Writing 18/20, Speaking 8/10, Reading 6/10, Listening 4/10.
4. Gọi GET /reports/students/{studentId}/progress?classId={classId}; lấy đúng entry assignmentId trong scoreTimeline.
5. Đối chiếu: điểm quy về thang 10 là 9,8,6,4, trung bình 6.75; API trả 72% tương đương 7.2.

## Kỳ vọng

- [ ] Quy đổi từng kỹ năng về thang 10 và tính **(Nghe + Nói + Đọc + Viết) / 4** theo công thức manual.
- [ ] Với bộ điểm 9,8,6,4: trung bình trước làm tròn là **6.75**, không phải 7.2. Hiển thị rõ cách làm tròn.
- [ ] Không làm đổi điểm thành phần khi sửa tổng hợp; xử lý riêng trường hợp thiếu kỹ năng hoặc nhiều lượt làm theo quy tắc chung của hệ thống.

## Kết quả thực tế và bằng chứng

Bộ điểm đã lưu: Writing 18/20, Speaking 8/10, Reading 6/10, Listening 4/10. Quy về thang 10 là 9,8,6,4; trung bình đều 6.75. API skillAverages 90/80/60/40 nhưng scoreTimeline của đúng bài là 72%=7.2. Đã tái hiện chênh lệch với công thức manual; API đang khớp tổng 36/50, không dùng kết quả API làm đáp án chuẩn.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### overall-score-calculation

```json
{
  "scenario": "overall-score-calculation",
  "status": "OBSERVED",
  "sourceRun": "manual-probes-final-20261116",
  "startedAt": "2026-11-16T09:24:31.343Z",
  "data": {
    "assignmentId": 319,
    "submissionId": 217,
    "equalSkillMean": 6.75,
    "weightedTotal": 7.2,
    "modules": [
      {
        "id": 328,
        "skill": "WRITING",
        "score": 18,
        "max": 20
      },
      {
        "id": 329,
        "skill": "SPEAKING",
        "score": 8,
        "max": 10
      },
      {
        "id": 330,
        "skill": "READING",
        "score": 6,
        "max": 10
      },
      {
        "id": 331,
        "skill": "LISTENING",
        "score": 4,
        "max": 10
      }
    ],
    "report": {
      "studentId": 560,
      "studentName": "Selenium student cdedfjbhdi",
      "classId": 93,
      "skillAverages": [
        {
          "skill": "READING",
          "averageScorePercent": 60
        },
        {
          "skill": "LISTENING",
          "averageScorePercent": 40
        },
        {
          "skill": "WRITING",
          "averageScorePercent": 90
        },
        {
          "skill": "SPEAKING",
          "averageScorePercent": 80
        }
      ],
      "scoreTimeline": [
        {
          "assignmentId": 319,
          "title": "SEL1794821030961722626-WRITING-db4c74957f",
          "submittedAt": "2026-11-16T09:24:41.22582Z",
          "scorePercent": 72
        }
      ]
    }
  },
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
      "path": "/assignments/319/modules",
      "status": 201,
      "count": 4
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/modules/328",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/modules/330/questions",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "POST",
      "path": "/modules/331/questions",
      "status": 201,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PATCH",
      "path": "/assignments/319/status",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/assignments/319/submissions",
      "status": 201,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/230/document-upload-url",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/230/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/231/audio-upload-url",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/231/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/232/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submission-modules/233/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "student",
      "method": "POST",
      "path": "/submissions/217/submit",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/230/grading",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/gradings/230",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/231/grading",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/gradings/231",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/232/grading",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/gradings/232",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/submission-modules/233/grading",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "PUT",
      "path": "/gradings/233",
      "status": 200,
      "count": 1
    },
    {
      "role": "teacher",
      "method": "GET",
      "path": "/reports/students/560/progress?classId=93",
      "status": 200,
      "count": 1
    }
  ]
}
```

## Căn cứ và giới hạn

- UC029: trang PDF **94**, trang in **92**.
- UC031: trang PDF **100**, trang in **98**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/215
- https://github.com/hotung9108/EnglishHub/issues/178

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-final-20261116\overall-score-calculation`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-27 -->
<!-- manual-retest-20261116:BUG-27 -->
