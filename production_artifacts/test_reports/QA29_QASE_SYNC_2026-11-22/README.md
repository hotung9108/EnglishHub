# Đồng bộ QA-29 — 22/11/2026

Đã đồng bộ và đọc lại 361/361 case Qase EAM trong suite 243. Giữ 334 ID cũ; bổ sung 27 case (5189–5215). Mapping và vị trí UC trong source đã cập nhật. GRD_012 về UC026 theo SRS cuối; DO_017 giữ ngoài phạm vi.

Đã đối chiếu 361 kết quả với raw summary và toàn bộ tệp bằng chứng được tham chiếu: 301 PASS, 53 FAILED, 3 BLOCKED, 4 SKIPPED. Ngày thực thi là 21/11/2026; đây không phải lượt chạy mới ngày đồng bộ. SCR_002 dùng retest riêng. Chưa xác minh commit deploy. 16 manual PM chưa chạy nằm ngoài tổng.

Đã đọc lịch sử 24 issue GitHub liên quan và tạo bảng đối soát cho cả 361 case. 49/53 ca FAILED có liên kết issue cùng phạm vi; liên kết không tự xác nhận nguyên nhân. Bốn ca cần triage: GRD_012, RES_007, STDT_005_INVALID_EMAIL, WRT_FILE_FORMAT_TXT.

Lưu ý: #157 CLOSED xác nhận xóa phiên frontend, không xác nhận blacklist token backend. #348 CLOSED cho luồng chuyển lớp; bằng chứng sức chứa 151 được giữ riêng. #356 CLOSED nhưng DO_010 vẫn FAILED trong lượt 21/11, cần kiểm đúng điều kiện/deploy. Hai ca dung lượng liên quan #354 chưa được bình luận 21/11 xác nhận là bug; cần loại trừ MB/1024.

Đã lập chỉ mục 4.144 quan sát từ 242 báo cáo trong history-timeline.json; mỗi quan sát giữ nguồn và mã băm riêng. Không cộng các lượt khác nhau thành một lần chạy.

Kiểm tra nội bộ sau cập nhật: npm run check — 41 PASS, 0 FAIL. Đây là kiểm tra framework/catalog, không phải nghiệm thu toàn bộ sản phẩm hoặc /doctor toàn repo.

Đã hoàn tất run 29 QA-30 theo chỉ định người dùng; giữ nguyên 8 PASS, 4 FAILED, 11 BLOCKED, 1 SKIPPED và 4 Untested. Đã tạo và hoàn tất [run 30 QA-29](https://app.qase.io/run/EAM/dashboard/30): 301 PASS, 53 FAILED, 3 BLOCKED, 4 SKIPPED, 0 Untested. Đã đọc lại đủ 361 case và đối chiếu trạng thái, nội dung, thời gian, attachment với payload gốc. Run có trạng thái FAILED đúng kết quả thực tế; không đổi task QA-29 sang Done.

Sự cố nhập: đường gửi bulk xử lý chậm; gửi lại quá sớm làm phát sinh 363 sự kiện nhập lặp. Đã xác minh các bản lặp cùng nội dung, không có trạng thái mâu thuẫn; bộ đếm case đúng 361. Toàn bộ 724 sự kiện và kế hoạch giữ 361/xóa 363 hash đã sao lưu. Công cụ qase_result_delete yêu cầu xác nhận trước khi xóa; đang chờ lựa chọn người dùng. Chưa xóa bản ghi nào. Xem run-sync-completed.json và run30-dedupe-plan.json.

Các tệp chính: history-audit.json, reconciliation.csv, reconciliation.json, history-timeline.json, case-write-receipts.json, final-case-verification.json và QA29-history-evidence.zip. Ảnh/network gốc giữ tại test/selenium/reports/; gói ZIP chứa kết quả, mapping và bảng đối soát, không bao gồm toàn bộ ảnh/network.

Chưa commit hoặc push thay đổi.
