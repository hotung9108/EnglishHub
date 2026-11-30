# Kiểm thử thủ công và khám phá UI/UX

Giữ các tình huống cần người quan sát, kiểm tra giao diện và phát hiện vấn đề ngoài kịch bản tự động tại đây. Bộ Selenium hiện hành có 378 mã ở [selenium](../selenium/README.md); số lượng này không bao gồm checklist PM manual riêng hoặc bộ đề xuất đã chuyển ra tmp.

| Thư mục | Nội dung |
|---|---|
| `qase/manual_test_cases.json` | Danh sách case cũ, cần rà lại theo đặc tả đã chốt trước khi sử dụng |
| `scenarios/` | Script hỗ trợ khám phá theo vai trò: khách, học viên, giáo viên, quản trị |
| `config/`, `lib/` | Cấu hình và thư viện của công cụ audit |
| `reports/` | Báo cáo lịch sử, giữ nguyên nội dung gốc |
| `screenshots/` | Ảnh minh chứng lịch sử |
| `qase/` | Dữ liệu và cấu hình Qase cũ để tham khảo |

Các script audit dùng Selenium hỗ trợ quan sát; chúng không thay thế toàn bộ kiểm thử thủ công. Những nhận định PASS, lỗi và liên kết Qase trong báo cáo cũ chưa được xác minh lại trong lần chuyển thư mục này. Liên kết đường dẫn cũ trong báo cáo lịch sử có thể cần mở theo vị trí mới ở bảng trên.

## Sử dụng

Bộ 259 đề xuất thủ công ngày 24/11 đã chuyển ra [tmp ngoài dự án](../../../../tmp/manual-uc-review-2026-11-24/index.html) để người dùng duyệt. Bộ này không thuộc catalog hoặc số lượng Selenium hiện hành. `move-manifest.json` tại đó lưu đường dẫn cũ/mới và SHA-256.

Tại `test/manual/`, chạy `npm install` khi thiết lập máy mới. Máy hiện tại dùng junction `node_modules` tới `../selenium/node_modules` (cùng phiên bản Selenium đã khai báo). Không đưa junction lên Git.

`npm run audit` mở trình duyệt và chạy tương tác thật; các lệnh `audit:auth`, `audit:student`, `audit:teacher`, `audit:admin` giới hạn vai trò. Đọc kịch bản trước khi chạy, cấu hình tài khoản thử riêng qua biến môi trường trong `config/manual_config.js` và ghi nhận dữ liệu cần dọn sau chạy. Không dùng kết quả lịch sử để khẳng định staging hiện tại còn lỗi.

## Lịch sử chuyển thư mục

Ngày 2026-11-17: chuyển toàn bộ `test_manual/` về `test/manual/`; giữ 51 tệp nguồn, dữ liệu và minh chứng. Bản sao trước thay đổi cùng SHA-256 từng tệp nằm tại `D:/ki7/prj1-archive/manual-before-move-20261117/`. Đã sửa launcher và đường dẫn cho báo cáo sinh trong tương lai; báo cáo lịch sử giữ nguyên. Không chạy staging hoặc đồng bộ Qase trong đợt chuyển này.

## Bổ sung quyết định PM 21/11/2026

[16 tình huống độc lập](pm-decisions-2026-11-21/README.md) bổ sung cho 10 ca Selenium mới; trạng thái NOT_RUN cho đến khi có bằng chứng thực thi.
