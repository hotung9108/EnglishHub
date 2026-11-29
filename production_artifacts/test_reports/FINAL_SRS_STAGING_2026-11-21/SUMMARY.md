# Kết quả staging theo SRS cuối — 21/11/2026

Đã chạy đủ 361/361 mã; {'PASSED': 301, 'BLOCKED': 3, 'FAILED': 53, 'SKIPPED': 4}. Lượt đầy đủ4nhóm dùng cùng procedure SHA-256: 2fc213b30dff7e449c7780a1d7f939d6517045007c95bc81aa1464e1efff978f.

PDF cuối SHA-256: 7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2.

- Đối chiếu117trang,112tranggiống,5trangđổi.
- DO_017 ngoài phạm vi vì PDF mới bỏ tự nộp hết giờ.
- GRD_012 có yêu cầu cảnh báo tạp âm, đã khôi phục.
- RES_001 đối chiếu bảng/điểm đã chấm, không bắt biểu đồ.
- Giữ quyết định bổ sung PM và người dùng.
- 41/41 kiểm tra nội bộ đạt. 16ca manual PM chưa chạy; không tính PASS. SCR_002 đã chạy lại riêng sau sửa locator; chỉ một file procedure thay đổi, chi tiết trong summary.json.
- Cleanup {'DELETED': 1203, 'ARCHIVED': 4}; 0 lỗi; ARCHIVED còn dữ liệu.
- Chưa xác minh commit deploy; không thay source sản phẩm, issue hoặc Qase.

[HTML và bằng chứng](index.html). [Kết quả cần phân tích](nonpassed.json). FAILED không đồng nghĩa bug thật; đọc ảnh/network trước khi tạo issue.
