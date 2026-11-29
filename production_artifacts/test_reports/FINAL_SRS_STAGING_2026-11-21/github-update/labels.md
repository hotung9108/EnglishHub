## Căn cứ
SRS cuối người dùng chỉ định ngày 21/11/2026, USA-01, trang PDF 114/trang in 112: trường nhập có nhãn nhìn thấy; placeholder không thay thế nhãn. Không yêu cầu bắt buộc dùng thẻ HTML label.

## Tái hiện
1. Giáo viên vào Lớp học của tôi → Giao bài tập mới.
2. Quan sát ô tiêu đề bài ở đầu trang, có placeholder “Nhập tiêu đề bài tập mới...”.
3. Ở phần module, quan sát ô placeholder “Tên gợi nhớ (VD: Passage 1, Task 1...)”.
4. Nhập nội dung vào hai ô; kiểm tra có nhãn riêng giúp nhận biết trường sau khi placeholder mất hay không.

## Expected / Actual
- Expected: hai trường có nhãn nhìn thấy thường trực, độc lập với placeholder.
- Actual quan sát ảnh: hai trường chỉ dùng placeholder, thiếu nhãn riêng.

## Phạm vi bằng chứng
Ca `NFR_001_ASSIGNMENT` phát hiện bằng audit; ảnh `nfr/NFR_001_ASSIGNMENT/003-final.png`. Chỉ ghi nhận hai trường trên từ quan sát màn hình. Không đưa cả 6 trường Selenium báo vào bug: Thang điểm/chọn lớp có chữ mô tả thực tế, heuristic tìm thẻ label đang cần sửa. Không yêu cầu thay markup nếu nhãn nhìn thấy đã đáp ứng.

## Retest
- [ ] Có nhãn nhìn thấy khi trường rỗng và khi đã có nội dung.
- [ ] Kiểm tra thủ công cùng audit đã sửa, không dùng thiếu thẻ label làm bằng chứng duy nhất.


## Môi trường và giới hạn bằng chứng
- Staging: https://staging.hotung9108.me ; API: https://api-staging.hotung9108.me/api/v1.
- Lượt Selenium ngày 21/11/2026; đây là bổ sung báo cáo đã chạy, không phải retest trực tiếp tại thời điểm đăng issue.
- Báo cáo: `production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/`; raw: `test/selenium/reports/final-srs-full-20261121/`. Artifact là đường dẫn trong workspace, chưa upload thành attachment GitHub.
- Chưa xác định commit đang deploy; không suy diễn bản staging giống source local. Fixture đã cleanup; khi tái hiện cần tạo dữ liệu tương đương mới. Không dùng tài khoản thật hay ghi mật khẩu/token trong bằng chứng.
