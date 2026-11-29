## Bổ sung bằng chứng 21/11/2026 — PDF/DOCX không đủ nội dung vẫn nộp hoàn tất
**Quyết định mới ngày 20/11:** `test/requirements/CONFIRMED-2026-11-20.md` — tệp PDF/DOCX học viên phải có chữ trích xuất được **trên 20 từ**. Quyết định này bổ sung quy tắc tài liệu; không nhầm với điều kiện AI chấm text >=20 từ trong #361.

**Tái hiện:** tạo Writing fixture còn hạn → học viên mở lượt mới → chọn từng tệp PDF/DOCX có 0, 19 hoặc 20 từ → Nộp bài và xác nhận nộp toàn bộ nếu có → đọc lại submission. Mỗi tổ hợp chạy riêng.

**Actual:** cả sáu ca `WRT_PDF_WORDS_0/19/20`, `WRT_DOCX_WORDS_0/19/20` đều có submission final, trái quy tắc nội dung. Ví dụ PDF 0 từ: submission 1015, `SUBMITTED`, submittedAt `2026-11-21T08:54:41.473417Z`; DOCX 20 từ: submission 1023, `SUBMITTED`, submittedAt `2026-11-21T08:55:58.446495Z`. Các ID là fixture lịch sử đã cleanup.

**Expected:** từ chối tệp không có chữ trích xuất hoặc <=20 từ với giải thích rõ; không hoàn tất nộp bằng tệp trái quy tắc. Tệp 21 từ phải có kiểm chứng dương nếu đáp ứng điều kiện khác.

**Bằng chứng:** mỗi ca có `student/{caseId}/writing-invalid-file.json`, ảnh và network trong raw report. JSON chứa spec, finalized, submittedAt và request.

Không thêm hai ca dung lượng vào kết luận bug này: cần loại trừ cách quy đổi MB/1024 trước. TXT timeout cũng chưa đủ căn cứ; không gộp vào lỗi nội dung PDF/DOCX.


## Môi trường và giới hạn bằng chứng
- Staging: https://staging.hotung9108.me ; API: https://api-staging.hotung9108.me/api/v1.
- Lượt Selenium ngày 21/11/2026; đây là bổ sung báo cáo đã chạy, không phải retest trực tiếp tại thời điểm đăng issue.
- Báo cáo: `production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/`; raw: `test/selenium/reports/final-srs-full-20261121/`. Artifact là đường dẫn trong workspace, chưa upload thành attachment GitHub.
- Chưa xác định commit đang deploy; không suy diễn bản staging giống source local. Fixture đã cleanup; khi tái hiện cần tạo dữ liệu tương đương mới. Không dùng tài khoản thật hay ghi mật khẩu/token trong bằng chứng.
