### Phạm vi
Lỗi validation/Usability từ lượt deep test ngày 30/11/2026. Nguồn quy tắc: giới hạn sĩ số 1–150 đã duyệt trong sổ yêu cầu; không tự đặt ngưỡng.

### Tái hiện
Admin mở tạo lớp, điền các trường hợp lệ; lần lượt nhập sĩ số 0 và 151, rời ô/bấm tiếp tục hoặc tạo. Đối chiếu thông báo tại trường và khả năng tiếp tục.

### Kỳ vọng / thực tế
Giá trị ngoài miền 1–150 cần bị ngăn và có phản hồi rõ ngay trên form. EP_CLS_001 và EP_CLS_002 FAIL vì thiếu thông báo inline cho dữ liệu 0/151; không suy ra backend đã lưu lớp sai. BVA_CLS_001 PASS cho miền biên hợp lệ 1/150 trong phạm vi assertion đã chạy.

### Case và bằng chứng
[EAM-8005](https://app.qase.io/case/EAM-8005), [EAM-8006](https://app.qase.io/case/EAM-8006), [EAM-8007](https://app.qase.io/case/EAM-8007).
Artifacts local chưa phải link GitHub công khai: `production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/evidence/{EP_CLS_001,EP_CLS_002,BVA_CLS_001}/execution.json` và `EXECUTION.md`.

### Nghiệm thu
- [ ] EP: âm, 0, giữa miền, >150; BVA: 0/1/150/151.
- [ ] Thông báo sát trường, không mất dữ liệu khác, thao tác bàn phím được.
- [ ] Đối chiếu payload/persistence và server validation riêng; ghi rõ từng trạng thái thiết kế/code/chạy/đạt.

Đây là bằng chứng deep-run riêng, **không thuộc 17 kết quả run 38**. Chưa xác minh SHA triển khai; không tự coi đây là bản sau sửa mới nhất.
