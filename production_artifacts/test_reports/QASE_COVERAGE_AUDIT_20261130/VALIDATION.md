# Kiểm tra bản bàn giao

Ngày 30/11/2026, thực hiện trong working tree hiện tại; chưa commit/push.

| Kiểm tra | Kết quả |
|---|---|
| npm --prefix test/selenium run check | 53 PASS, 0 FAIL |
| Vitest AddClassCapacityBoundary.test.tsx | 4 PASS |
| node --test test/lighthouse/tests/config.test.mjs | 5 PASS |
| python -m unittest discover -s test/scripts/tests -p test_sonar_metrics.py | 3 PASS |
| node test/api/catalog.js --check | JSON/counts hợp lệ, executionEnabled=false |
| git diff --check | Không có whitespace error |
| Toàn bộ Qase snapshot | 4.488 ID duy nhất; tổng các nhóm phân loại khớp4.488 |
| Mapping Selenium | 561/561 ID và mã trong title khớp |
| Ma trận UC | Đủ35UC và175facet; semantic verdict tách runtime |
| Lighthouse mới | 136/136 AUDITED;68target×2browser |
| Latest deep execution | 12ca:3PASS/9FAIL;12/12 source case khớp hash ở run tương ứng |
| Bằng chứng portable | 87file được đối chiếu SHA-256 |
| Liên kết Markdown trong báo cáo mới | 0 link nội bộ hỏng |
| Cleanup các lượt Selenium | 0 lỗi; lớp ARCHIVED ghi riêng, không được gọi là đã xóa |

Ba test mới cho bộ đọc Sonar xác nhận: server không kết nối không sinh số đo; chỉ yêu cầu metric mà server hỗ trợ và không quy rating thành%; URL không được nhúng credential. Các test này dùng stub API, không chứng minh Sonar server thật đang hoạt động.

Ba test mới cho exactStudentResult chứng minh: sai điểm, thiếu feedback hoặc lifecycle còn SUBMITTED đều không được PASS. Đây là bảo vệ chống false positive, không phải mô phỏng kết quả sản phẩm thành công.

Số đo FE/BE/AI, baseline16chỉ số và lý do môi trường có trong NFR.md/raw logs. Các ca chấm điểm và lớp đầy vẫn FAIL thật trên bản staging quan sát; không sửa kết quả lịch sử hoặc cloud results.

Các file trong evidence/ là bản sao của latest từng case; toàn bộ run cũ vẫn giữ tại test/selenium/reports. execution-evidence.json giữ thời điểm, hash, đường dẫn raw và cleanup từng lượt.
