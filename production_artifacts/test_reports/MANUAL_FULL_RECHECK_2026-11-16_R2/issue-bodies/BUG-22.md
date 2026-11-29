<!-- manual-recheck-r2-20261116:BUG-22 -->
## Kiểm tra lại staging – lượt 2, 16/11/2026

**Kết luận mới nhất: Không tái hiện trong ca đã thử.**

Đã ghi và nộp 2 lượt Speaking qua UI, có 2 submission/module riêng; không gặp 403. Dùng âm thanh giả lập để kiểm luồng upload/quyền, không đánh giá chất lượng phát âm.

Kết quả dưới đây thay thế kết luận lượt trước trong các điều kiện tương ứng. Giữ phần cũ để đối chiếu lịch sử.

### speaking-second-attempt: NOT_REPRODUCED

Đã ghi/nộp hai lượt Speaking qua UI với hai lượt thật; không gặp 403 trong điều kiện này.

1. Tạo bài Speaking maxSubmissions=2, học viên bắt đầu lượt1.
2. Ghi âm giả lập trình duyệt ít nhất2 giây, dừng và nộp; đọc lượt1.
3. Mở lại bài, bắt đầu lượt2, ghi/nộp; đối chiếu ID module mới và response upload/submit.

Bằng chứng cục bộ: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\speaking-second-attempt` (ảnh, network và result.json; chưa đính kèm GitHub).


Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

Báo cáo đầy đủ và kết quả 170 ca: `production_artifacts/test_reports/MANUAL_FULL_RECHECK_2026-11-16_R2/`. Không sửa sản phẩm trong lượt kiểm tra này.
<!-- /manual-recheck-r2-20261116 -->

Nguồn: **BUG-22** trong `TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`; đối chiếu PDF Group-04 và các quyết định bổ sung người dùng đã chốt.

**Kết quả kiểm tra staging ngày 16/11/2026: Không tái hiện trong ca đã thử.**

Đã ghi và nộp 2 lượt Speaking qua UI, có 2 submission/module riêng; không gặp 403. Dùng âm thanh giả lập để kiểm luồng upload/quyền, không đánh giá chất lượng phát âm.

Môi trường: https://staging.hotung9108.me · API https://api-staging.hotung9108.me/api/v1. Các dữ liệu bên dưới là fixture riêng; cleanup đã hoàn tất, không có lỗi. Các lớp không xóa được vì lịch sử được đóng và ghi riêng trong nhật ký. Không dùng lại ID đã cleanup; tạo dữ liệu tương đương khi retest.

## Tiền điều kiện

Có quyền Admin/Giáo viên/Học viên phù hợp từng tình huống dưới đây; chỉ thao tác tài khoản/lớp/bài fixture riêng. 

## Các bước tái hiện

1. Tạo bài Speaking maxSubmissions=2, học viên bắt đầu lượt 1.
2. Ghi âm giả lập trình duyệt ít nhất 2 giây, dừng và nộp; đọc lượt 1.
3. Mở lại bài, bắt đầu lượt 2, ghi/nộp; đối chiếu ID module mới và response upload/submit.

## Kỳ vọng

- [ ] Lượt mới dùng đúng submission/submissionModule của lượt đó; ghi âm, upload và nộp được khi đủ quyền.

- [ ] Ghi endpoint trả lỗi trước khi kết luận stale ID; không bỏ kiểm ownership/permission để sửa triệu chứng.

- [ ] Lượt cũ và bài của người khác vẫn được bảo vệ; DO_019 Reading không thay thế test Speaking lần hai.

## Kết quả thực tế và bằng chứng

Đã ghi và nộp 2 lượt Speaking qua UI, có 2 submission/module riêng; không gặp 403. Dùng âm thanh giả lập để kiểm luồng upload/quyền, không đánh giá chất lượng phát âm.

Các mốc và số liệu dưới đây được lấy từ lần chạy mới. HTTP 202 chỉ là nhận xử lý, không được coi là thành công nghiệp vụ. Lỗi chờ phần tử của Selenium được ghi riêng; chỉ kết luận trong phạm vi điều kiện đã thực hiện.

### speaking-second-attempt

```json
{
  "scenario": "speaking-second-attempt",
  "status": "NOT_REPRODUCED",
  "sourceRun": "manual-probes-20261116",
  "startedAt": "2026-11-16T09:18:32.676Z",
  "data": {
    "assignmentId": 312,
    "rows": [
      {
        "attempt": 1,
        "submissionId": 206,
        "status": "SUBMITTED",
        "modules": [
          {
            "id": 216,
            "moduleId": 318,
            "skill": "SPEAKING",
            "status": "SUBMITTED"
          }
        ]
      },
      {
        "attempt": 2,
        "submissionId": 207,
        "status": "SUBMITTED",
        "modules": [
          {
            "id": 217,
            "moduleId": 318,
            "skill": "SPEAKING",
            "status": "SUBMITTED"
          }
        ]
      }
    ]
  },
  "url": "https://staging.hotung9108.me/student/submissions/207"
}
```

## Căn cứ và giới hạn

- UC017: trang PDF **62**, trang in **60**.
- UC022: trang PDF **74**, trang in **72**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/176
- https://github.com/hotung9108/EnglishHub/issues/183

## Artifact và bàn giao QA

Ảnh, JSON network đã che token/mật khẩu, dữ liệu đọc lại và nhật ký cleanup được lưu dưới `test/selenium/reports/`. Đây là đường dẫn artifact local, **không phải tệp đính kèm đã upload GitHub**. Số liệu cần đọc để giao việc đã được trích trực tiếp ở trên.

- `test\selenium\reports\manual-probes-20261116\speaking-second-attempt`

## Tiêu chí hoàn tất và retest

- [ ] Xử lý đúng phần đã tái hiện hoặc ghi rõ quyết định đối với đề xuất/chính sách chưa chốt.
- [ ] Giữ các nhánh đã hoạt động; kiểm tra lại đúng vai trò, trạng thái bài và dữ liệu biên liên quan.
- [ ] Nếu sửa code: liên kết PR vào `develop` và bàn giao QA chạy lại; không coi issue đã được nghiệm thu chỉ vì đã thêm bước tái hiện.

<!-- manual-handoff-20261116:BUG-22 -->
<!-- manual-retest-20261116:BUG-22 -->
