# Review bộ API trước nghiệm thu

Đã kiểm kê đệ quy 8 collection, 623 mục request, đối chiếu `test/api/catalog.json` và kiểm tra JSON/số lượng bằng bộ catalog hiện có. Không đổi trạng thái NEEDS_REVIEW và không chạy các collection này.

## Những điều đã xác minh

- Mỗi mục có test script trực tiếp hoặc được kế thừa. `api-request-review.csv` ghi rõ script, dấu hiệu assertion, prerequest, cleanup và số lời gọi request nhúng. Các chỉ số này là kiểm tra tĩnh, không phải độ phủ thực thi.
- Một mục có thể chạy nhiều request bằng `pm.sendRequest`, dùng hàm `call`, rẽ nhánh theo Qase ID và tự tạo/dọn fixture. Vì vậy 623 mục không tương đương 623 HTTP request, 623 test được duyệt hoặc 623 kết quả PASS.
- Collection Authentication có cơ chế kết quả riêng `QA19_RESULT`, `apiStatus`, BLOCKED/PARTIAL và cleanup ledger. Có nhánh dùng `pm.test.skip` cho TTL hoặc bằng chứng DB. Tổng assertion thành công của Postman không đủ để chứng nhận toàn case PASS.
- Kiểm tra trực tiếp script Authentication cho thấy cleanup theo session/user, giữ ledger nếu xóa thất bại. Cần đọc cả `cleanupErrors` và đối chiếu tài nguyên thật sau chạy; sự tồn tại của code cleanup chưa chứng minh đã dọn thành công.
- Metadata Authentication vẫn ghi bản regression bỏ cleanup logout, trong khi phần `finally` được đọc lại có gọi logout. Đây là mâu thuẫn tài liệu/code cần sửa trước khi người khác dựa vào mô tả để chạy.
- Các collection mang mã Qase lịch sử (ví dụ 278), trong khi mapping Selenium hiện hành bắt đầu bằng các ID khác (LOGIN_001 → 4819). Không tự gửi kết quả các collection vào mapping mới.

## Quyết định

Chưa đưa collection import vào lượt nghiệm thu. Cần duyệt ngữ nghĩa từng nhánh đang được chọn: yêu cầu hiện hành, endpoint/payload, expected status và nội dung, assertion thực sự chạy, ownership fixture, timeout, cleanup và mapping Qase. Không đánh dấu case có assert bằng phương pháp dò chuỗi là đã được duyệt.

Các API được gọi trong smoke/regression Selenium và supplement PM có bằng chứng riêng trong `api-log.json`/`api-responses.json` của từng lượt. Chúng chỉ chứng minh các nhánh đã thực thi, không thay cho việc duyệt toàn bộ catalog API.
