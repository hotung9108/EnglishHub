# Xác minh tách ca Selenium — 17/11/2026

Đã đồng bộ source vào `test/selenium` của workspace chính. Chưa commit/push thay đổi tách ca lên PR #382.

## Kết quả thay đổi

- 170 mục tiêu gốc còn đầy đủ; 36 ca gộp → 154 ca con, tổng 288 mã (286 procedure, 2 ngoài phạm vi).
- 35 kiểm tra offline PASS trên cả worktree và workspace chính. Có kiểm chứng chủ động gây FAIL/BLOCKED rồi chạy ca sau, cleanup và phiên trình duyệt độc lập.
- 134 định nghĩa không tách được giữ nguyên metadata; expected gốc và nguồn SRS vẫn giữ trong từng ca con.
- 154 ca con chưa đồng bộ Qase; 170 mapping gốc được giữ nguyên.
- Tài khoản/lớp nền của pool vẫn dùng chung trong một lượt; ca ghi dữ liệu trong các nhánh đã tách dùng tài nguyên riêng khi cần. Không khẳng định cách ly toàn bộ DB.

[Ma trận cha–con dễ đọc](../../../test/selenium/catalog/SPLIT-REVIEW.html) · [Chi tiết source](../../../test/selenium/catalog/SPLIT-REVIEW.md) · [Dữ liệu xác minh](verification.json)

## Các lượt staging chọn lọc

| Lượt UTC | Số ca | PASS | FAIL | BLOCKED | Lớp ARCHIVED còn lưu |
|---|---:|---:|---:|---:|---:|
| [2026-11-17T13-38-41-391Z](../../../test/selenium/reports/srs-2026-11-17T13-38-41-391Z/index.html) | 20 | 17 | 0 | 3 | 1 |
| [2026-11-17T13-43-02-867Z](../../../test/selenium/reports/srs-2026-11-17T13-43-02-867Z/index.html) | 24 | 17 | 7 | 0 | 1 |
| [2026-11-17T13-49-04-484Z](../../../test/selenium/reports/srs-2026-11-17T13-49-04-484Z/index.html) | 3 | 1 | 2 | 0 | 0 |
| [2026-11-17T13-51-38-462Z](../../../test/selenium/reports/srs-2026-11-17T13-51-38-462Z/index.html) | 1 | 1 | 0 | 0 | 0 |

Có 48 lượt thực thi, tương ứng 44 mã khác nhau; kết quả quan sát mới nhất: 36 PASS, 5 FAIL, 3 BLOCKED. Đây là các lượt chọn lọc qua nhiều phiên bản sửa test, không phải một lượt nghiệm thu đủ 288 mã. Không cộng các lượt chạy lại thành số ca duy nhất.

## Các FAIL còn quan sát được

| Case | Ghi nhận |
|---|---|
| [TCHR_003_EMAIL](../../../test/selenium/reports/srs-2026-11-17T13-49-04-484Z/index.html) | TimeoutError: Expected visible text /Vui lòng nhập.*email\|email.*bắt buộc\|email.*required\|email.*hợp lệ\|valid.*email/i Wait timed out after 10146ms |
| [CLS_007_CLOSE](../../../test/selenium/reports/srs-2026-11-17T13-43-02-867Z/index.html) | TimeoutError: Missing action /^(Đóng lớp\|Kết thúc lớp\|Close Class\|Complete Class)$/i Wait timed out after 10106ms |
| [ASG_003_CANCEL](../../../test/selenium/reports/srs-2026-11-17T13-43-02-867Z/index.html) | TimeoutError: Missing action /^(Xóa bài tập\|Delete Assignment)$/i Wait timed out after 10213ms |
| [ASG_003_CONFIRM](../../../test/selenium/reports/srs-2026-11-17T13-43-02-867Z/index.html) | TimeoutError: Missing action /^(Xóa bài tập\|Delete Assignment)$/i Wait timed out after 10003ms |
| [NFR_001_LOGIN](../../../test/selenium/reports/srs-2026-11-17T13-43-02-867Z/index.html) | AssertionError: login: required indicator missing |

Các FAIL này là ghi nhận thực thi cần đối chiếu thêm với đặc tả/issue cũ trước khi kết luận lỗi sản phẩm hoặc đăng issue. Trong đợt này không tạo issue mới.

## Những điểm đã kiểm lại

- `CLS_007_REOPEN`: bản cũ tìm thao tác trong chi tiết lớp; UI thực tế mở lại từ kho lưu trữ. Đã sửa đường đi qua nút Kho Lưu Trữ & Lịch Sử Lớp Học, tìm đúng lớp riêng và xác nhận. Lượt cuối PASS; các FAIL trước vẫn giữ nguyên.
- `USER_013_SIZE`: lần đầu trang tài khoản chỉ hiện sidebar, thiếu nội dung chính; lần kiểm lại PASS. Chưa kết luận lỗi ảo hoặc đã hết lỗi tải trang, không thêm retry để che FAIL.
- `TCHR_003_EMAIL`: lặp lại vẫn không quan sát được thông báo lỗi hiển thị. Input có `valueMissing` và validationMessage, nhưng chưa thấy invalid event hoặc thông báo sau thao tác. Giữ FAIL, không hạ expected thành chỉ kiểm tra nút disabled.
- Các nhánh xóa bài Hủy/Xác nhận đều được thử độc lập, không còn bị nhánh Hủy chặn việc chạy nhánh Xác nhận.
- Đọc 0/5/10 điểm, lượt làm đầu/cuối/hết lượt, khóa/mở khóa giáo viên, xóa thành viên Hủy/Xác nhận, điều chỉnh điểm sai khoảng/thiếu lý do đã có kết quả riêng.

## Giới hạn và dữ liệu còn lưu

- Ba biên audio BLOCKED do chưa có ngưỡng byte được phê duyệt; chưa upload và kiểm chứng thực tế ba biên đó.
- Chưa chạy hồi quy toàn bộ 288 mã. Không khẳng định mọi tình huống nghiệp vụ đều được bao phủ hoặc mọi FAIL là bug sản phẩm.
- Các lượt đều không có cleanup.errors; lớp ARCHIVED vẫn tồn tại, không coi là DELETED. Chi tiết tài nguyên lưu trong cleanup.json/fixture-journal.json của từng lượt. Không tự xóa DB hoặc dữ liệu lịch sử.
- Backup source trước tách và các preimage workspace chính: `D:/ki7/prj1-archive/selenium-split-20261117/`. Không đưa credential, .env hoặc cache vào source.
