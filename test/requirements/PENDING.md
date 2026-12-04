# Điểm cần chốt

Không còn câu hỏi nghiệp vụ trong 5 điểm đã tổng hợp trước đó. Người dùng đã chốt ngày 20/11/2026; xem [quyết định](CONFIRMED-2026-11-20.md).

Không đồng nghĩa mọi test đều chạy được: còn việc sửa procedure/fixture và xác minh staging. Kết quả BLOCKED lịch sử được giữ nguyên.

## Chênh lệch thẻ và bản triển khai được phát hiện ngày24/11/2026

- **FE-83 — định dạng xuất danh sách bài nộp:** thẻ [5lLwWPCV](https://trello.com/c/5lLwWPCV) ghi `.xlsx`; [PR418](https://github.com/hotung9108/EnglishHub/pull/418), đã được Lead duyệt, triển khai fallback CSV. Runtime tải được CSV có BOM và dữ liệu đúng trong dưới5giây. Chưa có quyết định diễn đạt rõ CSV thay thế hoàn toàn tiêu chí XLSX; đây là chênh lệch phạm vi, không phải tình trạng nút xuất không hoạt động.
- **BE-90 — multipart và presigned storage:** thẻ [dFQtgh3Y](https://trello.com/c/dFQtgh3Y) yêu cầu Spring multipart/413; [PR399](https://github.com/hotung9108/EnglishHub/pull/399) triển khai ký Content-Length và chặn kích thước object khi nộp. Runtime đã kiểm biên10MiB, khai báo size sai và bỏ khai báo size. Không thấy đường xử lý MultipartFile/RequestPart trong source Backend Staging; không tạo request tới endpoint tự đoán để kết luận lỗi multipart. Cần xác nhận tiêu chí nghiệm thu phản ánh kiến trúc upload thực tế hay thực sự cần bổ sung một luồng multipart.

Bằng chứng và giới hạn: [lượt đầu](../../production_artifacts/test_reports/TESTING_NEW_RETEST_2026-11-24/README.md) và [lượt xác minh sâu](../../production_artifacts/test_reports/TESTING_DEEP_RETEST_2026-11-24/README.md). Không thay các quyết định đã chốt trước đó.
