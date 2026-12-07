# Bàn giao bổ sung GitHub — 30/11/2026

Đã đăng bằng tiếng Việt lên repository hotung9108/EnglishHub: **11 issue mới và 8 bình luận bổ sung**. Đã đọc lại GitHub API, xác nhận toàn bộ 19 nội dung khớp file đã gửi; trạng thái của 8 issue cũ giữ nguyên. Biên bản máy đọc: [publication-verification.json](github-publishing/publication-verification.json).

Điểm bắt đầu: [issue tổng hợp #482](https://github.com/hotung9108/EnglishHub/issues/482). Nội dung gồm 17 case UI với case Qase/ZIP, 12 case deep, E2E bốn kỹ năng, đối soát 35 UC, sáu kỹ thuật, số đo và việc còn thiếu của Usability/Maintainability, điều kiện nghiệm thu và giới hạn SHA deployment.

## Issue mới

| Issue | Nội dung |
|---|---|
| [#472](https://github.com/hotung9108/EnglishHub/issues/472) | Dashboard dẫn /admin/users không tồn tại |
| [#473](https://github.com/hotung9108/EnglishHub/issues/473) | Badge đếm theo trang hiện tại |
| [#474](https://github.com/hotung9108/EnglishHub/issues/474) | Filter trạng thái bỏ sót ngoài trang đầu |
| [#475](https://github.com/hotung9108/EnglishHub/issues/475) | Thiếu sửa ngày đào tạo lớp |
| [#476](https://github.com/hotung9108/EnglishHub/issues/476) | Email thành viên Teacher hiển thị — |
| [#477](https://github.com/hotung9108/EnglishHub/issues/477) | DRAFT hiển thị Đã đóng trong lớp |
| [#478](https://github.com/hotung9108/EnglishHub/issues/478) | Validation inline sĩ số 0/151 |
| [#479](https://github.com/hotung9108/EnglishHub/issues/479) | Lưu được học viên thứ151 |
| [#480](https://github.com/hotung9108/EnglishHub/issues/480) | Rà expected parent GRADED sau chấm |
| [#481](https://github.com/hotung9108/EnglishHub/issues/481) | Đề xuất nghiệp vụ/UX cần chốt |
| [#482](https://github.com/hotung9108/EnglishHub/issues/482) | Chỉ mục báo cáo và test plan đầy đủ |

Mỗi lỗi có bước tái hiện, expected/nguồn, actual, phạm vi bằng chứng và checklist retest. Bằng chứng deep của #478/#479 hiện là path local và link case Qase, đã công bố giới hạn không có attachment GitHub công khai; không giả path local thành URL tải được.

## Bổ sung vào issue hiện có

| Issue | Bình luận đã đăng | Trạng thái giữ nguyên |
|---|---|---|
| #340 | [Sai định dạng studentCode so với PM24/11](https://github.com/hotung9108/EnglishHub/issues/340#issuecomment-7282831524) | CLOSED |
| #343 | [Giữ quyết định nhập/tự sinh mã lớp](https://github.com/hotung9108/EnglishHub/issues/343#issuecomment-7282832228) | CLOSED |
| #441 | [Có PR446; cần retest persistence đúng deployment](https://github.com/hotung9108/EnglishHub/issues/441#issuecomment-7282832925) | OPEN |
| #367 | [PASS đóng/mở lớp có giới hạn](https://github.com/hotung9108/EnglishHub/issues/367#issuecomment-7282833704) | CLOSED |
| #352 | [Cap cố định đã kiểm, chưa thay đổi cap sau nộp](https://github.com/hotung9108/EnglishHub/issues/352#issuecomment-7282834558) | OPEN |
| #358 | [Retry đã kiểm, thay module sau nộp còn thiếu](https://github.com/hotung9108/EnglishHub/issues/358#issuecomment-7282835341) | OPEN |
| #415 | [Thiếu release SHA/final manifest](https://github.com/hotung9108/EnglishHub/issues/415#issuecomment-7282836053) | OPEN |
| #416 | [Coverage/harness không thay CI candidate](https://github.com/hotung9108/EnglishHub/issues/416#issuecomment-7282836921) | OPEN |

## Đính chính từ lịch sử yêu cầu

#185 ghi rõ parent SUBMITTED không tự chứng minh chưa chấm khi grading COMPLETED và không buộc parent đổi nếu contract không quy định. Vì vậy bốn FAIL E2E cuối và sáu FAIL deep cùng expected này là **assertion FAIL cần kiểm lại nguồn expected**, chưa đủ kết luận lỗi sản phẩm. Giữ nguyên raw/Qase, không chuyển PASS; #480 theo dõi contract và retest mới. Các checkpoint UI điểm/lời phê/reload đã đạt không có nghĩa toàn case đã PASS.

Quyết định PM24/11 ở #340 chốt STD+6 thay STU theo năm. #343 cho nhập mã lớp hoặc tự sinh; không coi trường mã có mặt là lỗi cần xóa. #441 có thông báo PR446 sửa FE; chưa retest được phiên bản triển khai xác định nên không khẳng định còn lỗi sau PR đó. Xem #481 cho các đề xuất chưa duyệt.

## Cách đăng và bảo toàn lịch sử

GitHub MCP đọc được nhưng tạo issue trả403 Resource not accessible by integration; không có mutation thành công qua MCP. Dùng GitHub CLI đã đăng nhập, có quyền WRITE; gửi nội dung từ file UTF-8 bằng --body-file, đọc lại API để kiểm chứng. Không commit/push, không sửa sản phẩm, không đóng/mở lại issue cũ và không viết lại kết quả chạy lịch sử.

Bản nháp đã gửi và biên nhận nằm trong [github-publishing](github-publishing/); aggregate-final.md là nội dung issue #482 đã đăng, aggregate.md giữ bản nháp trước chỉnh cách trình bày.

