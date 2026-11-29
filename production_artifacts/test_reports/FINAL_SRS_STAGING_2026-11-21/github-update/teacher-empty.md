## Bổ sung retest 21/11/2026 — vai trò Giáo viên
Ca `CLV_004_EMPTY_TEACHER` cũng gặp thiếu gợi ý liên hệ; bổ sung vào issue hiện có để tránh trùng tình huống trạng thái rỗng UC010.

**Căn cứ:** SRS cuối UC010, PDF 44/trang in 42; tác nhân Giáo viên và Học viên; dòng phụ yêu cầu thông báo chưa có lớp và gợi ý liên hệ người phụ trách.

**Tái hiện:** tạo giáo viên fixture ACTIVE chưa phụ trách lớp → đăng nhập → API xác minh danh sách lớp rỗng → mở Lớp học của tôi, không nhập từ khóa hoặc bộ lọc hạn chế.

**Actual:** có “Không tìm thấy lớp học nào”, bên dưới “Vui lòng thay đổi từ khóa tìm kiếm hoặc chọn bộ lọc khác.” Không có hướng dẫn liên hệ.

**Expected:** khi thực sự chưa được giao lớp, thêm gợi ý liên hệ người phụ trách. Không bắt buộc có nút/email/số điện thoại. Giữ phân biệt chưa được giao lớp với tìm kiếm không có kết quả.

**Bằng chứng:** `teacher/CLV_004_EMPTY_TEACHER/002-final.png`, `api-responses.json` trong raw report. Retest cần kiểm cả hai vai trò; không coi chỉ sửa màn học viên là hoàn tất phạm vi này.


## Môi trường và giới hạn bằng chứng
- Staging: https://staging.hotung9108.me ; API: https://api-staging.hotung9108.me/api/v1.
- Lượt Selenium ngày 21/11/2026; đây là bổ sung báo cáo đã chạy, không phải retest trực tiếp tại thời điểm đăng issue.
- Báo cáo: `production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/`; raw: `test/selenium/reports/final-srs-full-20261121/`. Artifact là đường dẫn trong workspace, chưa upload thành attachment GitHub.
- Chưa xác định commit đang deploy; không suy diễn bản staging giống source local. Fixture đã cleanup; khi tái hiện cần tạo dữ liệu tương đương mới. Không dùng tài khoản thật hay ghi mật khẩu/token trong bằng chứng.
