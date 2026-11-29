# Bàn giao bộ test sau quyết định PM — 21/11/2026

## Phạm vi và kết quả

- Đọc 126 issue / 161 bình luận. 10 bình luận của PM hotung9108: 1 đóng tracker cũ và 9 comment mới, gộp 8 nhóm quyết định. Nguồn và bản sao: test/requirements/PM-DECISIONS-2026-11-21.md.
- Selenium hiện **361 ca**, giữ đủ170 mã gốc, thêm10 ca độc lập từ PM. Không gộp các biên cap vào một ca.
- Chạy có mục tiêu **17 ca**, tổng30 lượt thực thi qua4 nhóm phiên bản procedure. Kết quả mới nhất cho17 ca: **{'PASSED': 7, 'FAILED': 10}**. Không phải cả361 ca vừa chạy lại.
- Kiểm tra nội bộ41/41 PASS. 16 tình huống manual mới **NOT_RUN**; không được tính nghiệm thu PASS.
- 27 ca chưa mapping Qase; không có thao tác đồng bộ Qase, đăng comment/issue, commit, push hoặc sửa sản phẩm.

## Quyết định đã đưa vào test

1. Email/userCode là định danh, không username riêng (#339).
2. Mã học viên STU+năm+4–6 chữ số tự sinh và không nhập/sửa tay (#340).
3. Mã lớp ENG-năm-4 ký tự được gợi ý; được tùy chỉnh nhưng duy nhất toàn trường (#343).
4. Picker >100 học viên: tìm server theo tên/email/mã, debounce300ms, pagination/infinite scroll (#347).
5. Xóa mềm bài có bài nộp, cảnh báo đủ ảnh hưởng và bảo lưu điểm/lịch sử (#351).
6. Cho giảm cap dưới số lượt đã làm; khóa làm tiếp nếu used>=cap, giữ điểm/bài cũ (#352/#358). Đánh dấu DEC-ATTEMPT-UPDATE-CAP cũ SUPERSEDED.
7. Điểm chính thang10; điểm thô chỉ phụ, không tự yêu cầu xóa hết raw score (#360).
8. Sổ điểm có lọc ngày/reset; chấp nhận hai mặc định PM cho phép (#372).

## Các khác biệt còn trên staging

- #340: form tạo còn cho sửa mã; form sửa tài khoản chưa có trường mã theo quyết định PM; profile mới chưa có mã STU đúng định dạng. Không suy từ API summary hoặc /users/me thiếu field: ca cuối đã tạo hai học viên riêng, thêm vào lớp fixture và đọc roster; cả hai có studentCode:null.
- #343: mã gợi ý trên form tạo đang trống. Ca cho nhập mã tùy chỉnh PASS chỉ chứng minh control cho nhập; lưu/duy nhất/giáo viên nằm trong checklist manual, chưa được kết luận PASS.
- #351: chưa tìm thấy đường Xóa trên card bài riêng hoặc trang chi tiết. Đã lưu danh sách actions card và controls chi tiết. Ca bảo lưu lịch sử **chưa tới được bước xác nhận xóa**, không được gọi là lỗi mất điểm/lịch sử.
- #352/#358: giảm4→1 khi đã làm2 lượt vẫn trả400 với lý do cap thấp hơn số lượt đã làm. Giảm4→2 và4→3 PASS; đã đọc lại điểm7/10 và lịch sử, kiểm quyền tạo lượt theo cap mới.
- #372: sổ điểm không có2input lọc ngày trong lượt chạy. Nội dung lọc dữ liệu thật/reset chưa đi tới; manual chưa thực thi.
- CLS_003/CLS_004 đã PASS theo quy tắc ngày kết thúc>=bắt đầu; DO_023 tiếp tục PASS theo quyết định Chờ chấm/Đang chấm chung trạng thái.

Các kết quả FAILED là chênh lệch của ca kiểm thử, không phải 10 bug độc lập mới. Ưu tiên theo dõi các issue PM đã có và phiên bản FE-106/BE-84; không mở issue trùng. Comment PM xác nhận yêu cầu không chứng minh staging đã deploy bản sửa.

## Hướng dẫn tester nhận bàn giao

- Tra ca: `node test/selenium/tools/find-cases.js <ID/UC/từ khóa>`.
- Tra quyết định: `node test/requirements/find.mjs <ID/UC/từ khóa>`; hỗ trợ cả PM_MAN_001–016.
- Chạy nhóm PM: `npm --prefix test/selenium run test:pm-decisions` (cần Node, Chrome, credential bootstrap trong .env local theo .env.example; không chia sẻ .env).
- Kiểm bộ chạy: `npm --prefix test/selenium run check`.
- Báo cáo17 ca và bằng chứng nằm ở4folder test/selenium/reports/pm-*20261121*. summary.json ở đây ghi nguồn từng kết quả.
- Manual: test/manual/pm-decisions-2026-11-21/README.md và cases.json, mỗi tình huống độc lập, có bước/expected/căn cứ; tất cả NOT_RUN.
- Report FULL_CONFIRMED_2026-11-20 là lịch sử, đọc cùng các đính chính. Không thay số cũ bằng số đợt chạy nhỏ này.

## Giới hạn bàn giao

Đủ nguồn, mã test và checklist để tiếp tục retest; **chưa phải biên bản nghiệm thu toàn bộ361 ca hoặc toàn bộ yêu cầu mới**. Các tình huống manual NOT_RUN cần thực thi trước khi xác nhận bao phủ đầy đủ. Catalog vẫn còn ngoại lệ DO_017/GRD_012 chưa có quyết định loại bỏ được kiểm chứng; xem SKIP-BLOCKED-REAUDIT-2026-11-20.md. Không được xem chúng là yêu cầu SRS đã bị hủy. Các BLOCKED khác ngoài nhóm17 ca chưa được chạy lại trong đợt này.

Cleanup tổng4 lượt: {'DELETED': 77, 'ARCHIVED': 3}; không có cleanup.errors. ARCHIVED còn tồn tại, không đồng nghĩa DELETED. Commit thực tế đang chạy staging chưa xác minh được.
