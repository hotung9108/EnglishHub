# Chạy thử USA kết hợp Lighthouse — 20/11/2026

Môi trường: https://staging.hotung9108.me. Đây là lượt chạy mẫu, không kết luận nghiệm thu toàn nhóm USA.
Source runner local: ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a. Chưa xác minh commit đang deploy trên staging.

## Selenium

Lượt chính: srs-2026-11-20T14-21-31-662Z; 1 PASSED, 2 FAILED, 0 BLOCKED.

| Case | Kết quả | Minh chứng |
|---|---|---|
| NFR_001_LOGIN | FAILED | Hai trường Email và Mật khẩu có nhãn, required=true nhưng nhãn không có dấu * hoặc chữ bắt buộc/required theo assertion hiện hành. |
| NFR_001_CLASS_STEP1 | PASSED | Kiểm tra nhãn và nhận diện trường bắt buộc tại bước 1 tạo lớp đạt. |
| NFR_001_ASSIGNMENT | FAILED | Helper báo thiếu nhãn hiển thị tại 7 trường: tiêu đề, select, tên gợi nhớ module, trường placeholder 10, URL ảnh, hai trường number. Cần đối chiếu DOM và ảnh từng trường trước khi lập bug, đặc biệt trường tùy chọn. |

[Báo cáo Selenium và ảnh](../../../test/selenium/reports/srs-2026-11-20T14-21-31-662Z/index.html)

Đã dọn toàn bộ 13 tài nguyên fixture; không có lỗi cleanup hoặc tài nguyên còn giữ.
Lần thử trước với --no-fixtures bị BLOCKED do helper yêu cầu admin fixture; lượt chính đã chạy lại với fixture đầy đủ. Không cộng lần bị chặn vào số kết quả trên.

## Lighthouse Accessibility

Lighthouse 13.6.0, Chrome headless, trang /login, trạng thái ban đầu chưa đăng nhập.

| Viewport | Điểm | Audit thất bại |
|---|---:|---|
| Desktop 1366 × 768 | 95/100 | color-contrast |
| Mobile mô phỏng 360 × 800 | 95/100 | color-contrast |

- [Báo cáo desktop](login-desktop.report.html) — [JSON](login-desktop.report.json)
- [Báo cáo mobile](login-mobile.report.html) — [JSON](login-mobile.report.json)

Dòng “Đăng nhập vào tài khoản của bạn” (.login-form-subtitle) có tương phản 3.46:1; audit yêu cầu 4.5:1. Màu chữ #7f8d87 trên nền #ffffff.

## Diễn giải và giới hạn

Selenium phát hiện vấn đề dấu hiệu bắt buộc mà điểm Lighthouse không đại diện. Lighthouse bổ sung phát hiện tương phản trên màn đăng nhập, liên quan accessibility và hỗ trợ USA-04; không chứng minh tính nhất quán giữa màn hình.

Chỉ lấy mẫu kiểm tra nhãn thuộc USA-01 và audit accessibility trang đăng nhập. Chưa chạy đầy đủ validation của USA-01, USA-02..06, Edge hoặc toàn bộ ma trận viewport. Không dùng 95/100 để kết luận USA PASS. Chưa chạy Lighthouse trên màn tạo lớp/tạo bài tập sau đăng nhập. Không sửa sản phẩm, không gửi Qase/Trello hay tạo issue trong lượt này.

## Chạy lại

Từ test/selenium: node run.js NFR_001_LOGIN NFR_001_CLASS_STEP1 NFR_001_ASSIGNMENT

Lighthouse được cài riêng tại test/tools/lighthouse-runner; không sửa dependency frontend. Từ gốc EnglishHub:

    node test/tools/lighthouse-runner/node_modules/lighthouse/cli/index.js https://staging.hotung9108.me/login --only-categories=accessibility --chrome-flags="--headless=new" --preset=desktop --screenEmulation.width=1366 --screenEmulation.height=768 --output=html --output=json --output-path=production_artifacts/test_reports/USA_LIGHTHOUSE_2026-11-20/login-desktop --quiet

Mobile: bỏ --preset=desktop và đổi screenEmulation thành 360 × 800, output-path thành login-mobile.

## Đính chính sau kiểm tra trực tiếp form đăng nhập

Đã kiểm tra lại DOM và thao tác gửi form trên staging. Email và Mật khẩu đều có label liên kết đúng qua id/htmlFor và required=true. Gửi rỗng bị validation native chặn với thông báo “Vui lòng điền vào trường này.”; sau khi nhập email hợp lệ, gửi tiếp đưa focus vào trường Mật khẩu còn thiếu. Minh chứng: login-validation-recheck.json và login-validation-recheck.png.

Kết quả FAILED của NFR_001_LOGIN chỉ xuất phát từ assertion yêu cầu nội dung label phải khớp /\*|bắt buộc|required/i. Assertion không xét thông báo validation native hoặc cách chỉ dẫn khác. Không được diễn giải là form thiếu label hay không kiểm tra dữ liệu bắt buộc. USA-01 yêu cầu nhận diện bắt buộc nhưng không quy định duy nhất dấu * hoặc chữ trong label; TP chấp nhận validation native khi đáp ứng tiêu chí. Vì vậy cần rà lại assertion trước khi phân loại đây là lỗi sản phẩm. Giữ nguyên kết quả lịch sử FAILED, chưa tự chuyển toàn bộ USA-01 thành PASS. Lỗi tương phản Lighthouse là phát hiện riêng.
