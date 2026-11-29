## Vấn đề
Hai ca `ASG_015_MAXIMUMSCORE_1000` và `ASG_015_QUESTIONSCORE_1000` gặp cùng triệu chứng HTTP 500 khi nhận điểm 1000. Ghi chung triệu chứng, chưa khẳng định chung nguyên nhân.

## Tái hiện
Dùng giáo viên sở hữu lớp/bài fixture riêng.
1. Tạo bài nháp, gọi POST `/assignments/{assignmentId}/modules` với `{"skill":"WRITING","taskType":"ESSAY","orderIndex":2,"instructions":"Score domain test","maxScore":1000}`.
2. Ở bài khác có module Reading hợp lệ, gọi POST `/modules/{moduleId}/questions` với `{"content":"Score domain question","questionType":"SHORT_ANSWER","correctAnswer":{"correctAnswer":"apple"},"score":1000,"orderIndex":2}`.
3. Kiểm tra riêng từng response, không dừng tình huống thứ hai do tình huống thứ nhất fail.

## Expected / Actual
- Expected: xử lý dữ liệu điểm ngoài miền hỗ trợ bằng lỗi validation rõ ràng, không trả lỗi server 500. Issue này không tự quy định một mức điểm tối đa mới.
- Actual: cả hai trả **500**, `{"error":"Lỗi máy chủ."}`.

## Bằng chứng
`teacher/ASG_015_MAXIMUMSCORE_1000/score-domain.json` và `teacher/ASG_015_QUESTIONSCORE_1000/score-domain.json`. Có payload và response tương ứng.

## Retest
- [ ] Cả hai endpoint xử lý điểm 1000 có kiểm soát, không 500.
- [ ] Điểm trong miền hợp lệ vẫn lưu và đọc lại đúng; bổ sung kiểm tra biên theo contract hiện hành.


## Môi trường và giới hạn bằng chứng
- Staging: https://staging.hotung9108.me ; API: https://api-staging.hotung9108.me/api/v1.
- Lượt Selenium ngày 21/11/2026; đây là bổ sung báo cáo đã chạy, không phải retest trực tiếp tại thời điểm đăng issue.
- Báo cáo: `production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/`; raw: `test/selenium/reports/final-srs-full-20261121/`. Artifact là đường dẫn trong workspace, chưa upload thành attachment GitHub.
- Chưa xác định commit đang deploy; không suy diễn bản staging giống source local. Fixture đã cleanup; khi tái hiện cần tạo dữ liệu tương đương mới. Không dùng tài khoản thật hay ghi mật khẩu/token trong bằng chứng.
