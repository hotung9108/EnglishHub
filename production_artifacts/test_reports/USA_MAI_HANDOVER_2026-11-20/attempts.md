# Phân loại các lần chạy và kiểm tra lại

Giữ kết quả gốc, không đổi FAIL lịch sử thành PASS hoặc coi số lần retry là coverage mới.

| Lần chạy | Kết quả/nguồn | Cách diễn giải |
|---|---|---|
| selenium-main | 72 ca: 56 PASS, 15 FAIL, 1 BLOCKED | 13 FAIL do không đặt được native window về CSS viewport mục tiêu, chưa phải lỗi sản phẩm. Một FAIL nhãn tạo bài; một FAIL so chuỗi trạng thái cần review. BLOCKED so icon Delete vì thiếu hai mẫu. |
| lighthouse | Login audit được; các trang cần quyền timeout | Lỗi runner chờ network idle trong app có background requests. Không dùng timeout làm defect UI. Có cleanup, class403 được ARCHIVED. |
| lighthouse-v2 | 14 report/7 màn | Chờ shell/selector thực, kiểm URL cuối, Snapshot có phiên thật. Dùng làm minh chứng hỗ trợ. Class411 ARCHIVED. |
| layout-supplement | 28 BLOCKED | Runner bổ sung chưa truyền ctx.variant cho procedure. Lỗi setup automation, chưa thực hiện tác vụ sản phẩm. |
| layout-supplement-v2 | Có PASS và FAIL mobile | Helper chưa mở mobile drawer trước tìm menu link. Không gọi hidden sidebar là defect responsive. Các desktop login kiểm bằng CSS emulation đã đạt. Class421 ARCHIVED. |
| layout-supplement-v3 | 28 PASS | Đã truyền variant và bấm nút mở drawer trước điều hướng trên mobile. 24 instance mobile form + 4 desktop login. Class423 ARCHIVED. |
| layout-desktop-recheck | 9 PASS, 1 FAIL | Một timeout trước khi thấy #login-email ở Edge1366 grading; không khẳng định lỗi sản phẩm. Class425 ARCHIVED. |
| layout-desktop-single | 1 PASS | Chạy lại đúng Edge1366 grading, có viewport và ảnh. Class429 ARCHIVED. |
| login-matrix | 8 PASS | Chrome/Edge × 4 CSS viewport, native validation và bố cục trang đăng nhập. |

Ma trận `layout-matrix.json` hợp nhất 48 tổ hợp browser/viewport/form, lấy lần chạy mới nhất cho từng tổ hợp, không cộng các lần thử. Đủ 48 probe form không thay thế các màn/tác vụ còn thiếu trong RV-USA05-01 hoặc các yêu cầu USA khác.

Pytest lần đầu 181 PASS/13 SKIP vì FFmpeg chưa nằm trong PATH; đã bổ sung FFmpeg cài sẵn và chạy lại đầy đủ: 194 PASS. Không sửa expected hoặc loại test. Backend có 26 SKIP theo điều kiện suite; chúng vẫn được ghi là SKIP trong báo cáo cuối.

Thử browser local ban đầu chờ chuỗi thông báo cụ thể không đúng với UI local, nên timeout. Đã sửa probe chờ `.login-error-box[role=alert]`, ghi thông báo thực tế, ảnh và request đi đúng API QA. API trả404 cho account mẫu trong README; vấn đề tài liệu vẫn tái hiện.
