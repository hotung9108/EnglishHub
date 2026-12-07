# Trạng thái sau lượt đầy đủ theo SRS cuối — 21/11/2026

Đã ghi đủ **361/361 mã**, 357 ca đang trong phạm vi và 4 ca ngoài phạm vi có căn cứ. Kết quả: **301 PASSED, 53 FAILED, 3 BLOCKED, 4 SKIPPED**. Lượt đầy đủ dùng cùng một phiên bản procedure; SCR_002 được chạy lại riêng sau sửa bước chọn lớp thừa. Không sửa kết quả lịch sử.

[Báo cáo và bằng chứng](../../production_artifacts/test_reports/FINAL_SRS_STAGING_2026-11-21/index.html). [SRS cuối và thay đổi](FINAL-SRS-2026-11-21.md).

## 3 ca BLOCKED

- **LOGOUT_004:** chưa có phiên hết hạn thật đồng thời refresh không còn dùng được để kiểm chuyển hướng đúng; không giả lập bằng sửa JWT/xóa localStorage.
- **GRD_015:** API tạo/sửa câu hỏi chặn thiếu đáp án chuẩn bằng400; chưa có dữ liệu legacy hợp lệ cho nhánh chấm bài thiếu đáp án. Đây không phải yêu cầu chưa chốt hoặc bằng chứng API validation sai.
- **NFR_005_DELETE:** chưa có hai lần xuất hiện tương đương của hành động Xóa để so sánh biểu tượng; không đòi mọi màn hình đều phải có nút Xóa.

## 4 ca SKIPPED

- **DO_017:** bản PDF cuối UC021/trang71 đã bỏ tự nộp khi hết giờ; sơ đồ AD21/trang70 cũng không có nhánh này. Có căn cứ loại khỏi phạm vi hiện hành.
- **DO_004_MAX_AT, DO_004_MAX_ABOVE:** không có giới hạn số từ tối đa chung được yêu cầu. Ngưỡng20 là tối thiểu, không phải tối đa.
- **GRD_010_OTHER_LANGUAGE:** không có chính sách buộc từ chối mọi bài khác ngôn ngữ.

CLS_003/CLS_004 và DO_023 đã PASSED. GRD_012 có yêu cầu trong PDF cuối và đã chạy: FAILED do chưa thấy cảnh báo giảm độ chính xác với audio nhiễu; không còn bị loại khỏi phạm vi. AI Writing ngắn đã thực thi, không còn BLOCKED vì đối chứng trong lượt này.

16ca manual PM chưa chạy vẫn NOT_RUN, không tính vào số PASS của Selenium. Qase chưa được đồng bộ thêm; GRD_012 cần chuyển suite theo pendingSuiteMove local.

Cleanup:1203 tài nguyên DELETED qua API,4lớp ARCHIVED còn tồn tại,0cleanup.errors. Không tuyên bố ARCHIVED là đã xóa. Chưa xác minh commit đang deploy staging.
