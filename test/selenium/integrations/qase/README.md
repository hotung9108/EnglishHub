# Qase

## Đồng bộ QA-29 ngày 22/11/2026

Hiện có **406 định nghĩa: 402 procedure Selenium và 4 ngoài phạm vi**. Ngày 24/11 thêm 17 ca cho UC020/UC023/UC034, sau đó thêm 28 ca cho 12 UC dưới 5 ca; cả 35 UC hiện có ít nhất 5 ca trong phạm vi. Đã đọc lại 28 ca mới (5476–5503), đúng suite UC và automation=2; [run 32](https://app.qase.io/run/EAM/dashboard/32) có 28 BLOCKED, 0 Untested do API staging HTTP 530. 243 đề xuất manual chưa duyệt vẫn ở TMP suite 313, không cộng vào catalog Selenium.

Lần chạy lại khi staging đã hoạt động: [run 33](https://app.qase.io/run/EAM/dashboard/33) ghi nhận **23 PASS / 3 FAIL / 2 BLOCKED**, đủ 28 ca, 0 Untested; đã đọc lại thống kê. Đây là kết quả mới nhất từng ca sau sửa lỗi mã test và retest, giữ nguyên các báo cáo gốc. [Báo cáo và minh chứng](../../../../production_artifacts/test_reports/LOW_UC_AUTOMATION_2026-11-24/live-rerun.html).

Mốc trước đó: đã cập nhật và đọc lại **361/361 định nghĩa** trong suite 243, giữ 334 ID cũ và tạo 27 ID mới (5189–5215). Mapping và vị trí UC đã được xác minh; GRD_012 đã trở lại UC026 theo SRS cuối, DO_017 giữ ngoài phạm vi.

49/53 ca FAILED có liên kết issue liên quan, ghi rõ giới hạn phạm vi và các issue CLOSED. Bốn ca cần triage: GRD_012, RES_007, STDT_005_INVALID_EMAIL, WRT_FILE_FORMAT_TXT.

Đã kiểm chứng lịch sử ngày 21/11: **301 PASS / 53 FAILED / 3 BLOCKED / 4 SKIPPED**, đủ 361 kết quả và tệp bằng chứng tham chiếu. SCR_002 dùng retest riêng; commit deploy chưa xác minh. Đây là đồng bộ lịch sử, không phải chạy mới trên Staging. 16 manual PM chưa chạy nằm ngoài tổng.

Đã hoàn tất run 29 QA-30 theo chỉ định người dùng, giữ nguyên 4 Untested. Đã đồng bộ và hoàn tất [run 30 QA-29](https://app.qase.io/run/EAM/dashboard/30): 301 PASS / 53 FAILED / 3 BLOCKED / 4 SKIPPED, 0 Untested. Đã đọc lại đủ 361 case và đối chiếu từng kết quả, comment, thời gian và attachment. Không tự đổi kết quả theo trạng thái đóng/mở issue.

Gửi bulk xử lý chậm và lần gửi lại tạo 363 sự kiện nhập lặp giống nhau; thống kê case vẫn đúng 361. Đã sao lưu 724 sự kiện và lập danh sách 363 hash trùng cần xóa, đang chờ xác nhận theo yêu cầu của công cụ xóa Qase. Xem `production_artifacts/test_reports/QA29_QASE_SYNC_2026-11-22/run-sync-completed.json`. Gói bằng chứng đính kèm từng kết quả và case EAM-4819.


Cập nhật 18/11/2026: **334 mapping đã đọc lại**, gồm46 ca mới so với bộ288. Các ca mới là Draft, chưa được coi PASS staging. Xem [checkpoint35 UC](../../catalog/reviews/progress.json). Tiến trình Selenium nền chỉ lưu kết quả local; không tự đóng Test Run cũ.

## Lịch sử nhập ban đầu và tách ca

Cấu trúc Qase và source: nhóm chức năng → UC → case. Xem [mục lục UC](UC-NAVIGATION.md) và `uc-layout.json`. Vai trò chuyển thành nhãn; source thực tế ở `cases/<nhóm>/<uc>/`. 170 cập nhật đã được Qase xác nhận; lượt đọc lại toàn bộ chưa hoàn tất do phản hồi chậm.

Đã nhập 170 định nghĩa ca vào dự án EAM ngày 17/11/2026, suite 243.
`mapping.json` lưu ánh xạ localCaseId → Qase case ID đã đọc lại và xác minh. Dùng ID này để cập nhật; không nhập lại thành ca mới.
168 ca ở Draft để duyệt nội dung; DO_017 và GRD_012 ở Deprecated vì ngoài phạm vi. Nhãn `needs-review` đánh dấu 40 ca cần ưu tiên rà soát, không phải kết luận lỗi sản phẩm.
536 ca UI cũ nằm trong suite lưu trữ 267, giữ nguyên ID và lịch sử chạy. Backup riêng tại `D:/ki7/prj1/backups/qase-ui-before-replacement-20261117/`; không đưa backup chứa dữ liệu cũ lên Git.
Tra ca bằng `npm run find -- ASG_009`; xem `catalog/case-index.csv`.
Nội dung ca do `catalog/cases.json` quản lý; kết quả thực thi thuộc từng run riêng.
Chạy `node tools/build-case-index.js` từ thư mục selenium để cập nhật chỉ mục kèm Qase ID. Lệnh này không ghi lên Qase.
Chưa bật tự động đồng bộ hoặc gửi kết quả CI. Bản nhập này không tạo Test Run hay chuyển kết quả lịch sử thành kết quả mới.

## Đồng bộ sau khi tách — 17/11/2026

Đã đọc lại và xác minh đủ **288 mapping duy nhất** trong bộ chính suite 243: 286 Draft có procedure và 2 Deprecated ngoài phạm vi. 154 ca con có ID Qase riêng; `parentCases` giữ toàn bộ 170 ID ban đầu và `retiredParentCases` giữ 36 ca gộp tại suite archive 312. Không xóa lịch sử và không gán kết quả ca gộp cho ca con.

`mapping.json` ghi mã băm catalog và thời điểm xác minh. `catalog/case-index.csv` tra mã thực thi, source, UC, Qase ID mới và Qase ID cha. Các Test Run mới sử dụng đúng 288 ID hiện hành. Draft là trạng thái duyệt định nghĩa, không phải PASS/FAIL.
