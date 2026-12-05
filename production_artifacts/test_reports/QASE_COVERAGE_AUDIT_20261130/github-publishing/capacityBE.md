### Phạm vi và căn cứ
Sai lệch giới hạn sĩ số từ DT_CLS_001, ngày 30/11/2026; giới hạn 150 theo sổ yêu cầu đã duyệt. Đây là kiểm tra API/đối chiếu roster, không giả là hành động UI.

### Tái hiện
1. Tạo lớp QA và đủ 150 thành viên hợp lệ, đọc toàn bộ trang roster, khử trùng ID để xác nhận đúng 150 người.
2. Gửi thao tác thêm một học viên hợp lệ chưa có trong lớp.
3. Đọc lại roster toàn bộ trang để kiểm số thành viên thực sự lưu.

### Kỳ vọng / thực tế
Với 150 người, thao tác thêm phải bị từ chối, roster vẫn 150. Ca có expected HTTP409; cần duy trì mã lỗi theo contract đã duyệt. **Actual HTTP201 và roster 151**. Không kết luận từ HTTP201 đơn lẻ; procedure đã sửa lỗi đếm roster lặp ở lượt cũ trước khi retest.

### Bằng chứng
[DT_CLS_001 / EAM-8008](https://app.qase.io/case/EAM-8008). Artifact local: `production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/evidence/DT_CLS_001/execution.json`, lịch sử ở `EXECUTION.md`; chưa phải attachment công khai GitHub. Không thuộc run UI38.

### Nghiệm thu
- [ ] DT: chưa là thành viên/còn chỗ → thêm; đã là thành viên → không nhân bản; đủ150 → từ chối thành viên mới.
- [ ] BVA 149→150 thành công, 150→151 bị chặn; kiểm batch và request đồng thời để tránh vượt giới hạn.
- [ ] Readback toàn bộ trang không trùng ID; UI hiển thị lỗi nghiệp vụ rõ ràng.

Chưa xác minh SHA deployment; không tự xác định root cause hoặc tuyên bố đã sửa.
