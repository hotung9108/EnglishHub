# Thay bộ UI cũ bằng 170 ca Selenium trên Qase

Ngày: 17/11/2026 (Asia/Saigon). Dự án: [EAM](https://app.qase.io/project/EAM).

Đã tạo suite 243: **[UI] Selenium — 170 ca theo SRS Group-04**, phân theo Dùng chung / Quản trị viên / Giáo viên / Học viên và chức năng. Mã Selenium nằm ở đầu tiêu đề, ví dụ [ASG_009]; ID Qase tương ứng được lưu trong mapping.json và case-index.json/CSV.

- 170 định nghĩa đã nhập và đọc lại: **168 Draft, 2 Deprecated** (DO_017 và GRD_012 ngoài phạm vi đã xác nhận).
- 536 ca UI cũ, thuộc 33 suite, giữ nguyên ID, nội dung và lịch sử chạy; 7 nhánh gốc đã chuyển vào suite 267: **[ARCHIVE] UI cũ trước bộ Selenium 170 — 17/11/2026**. Đây là chuyển vào thư mục lưu trữ, không phải tính năng archive riêng của Qase và không phải xóa vĩnh viễn.
- 754 ca API/NFR/khác giữ nguyên. Đối chiếu toàn bộ 1.290 object case cũ trước/sau: không có thay đổi nội dung case.
- Tổng số case hiện tại: 1.460. Không tạo Test Run hoặc nhập kết quả PASS/FAIL từ báo cáo cũ.
- Đọc lại xác minh tiêu đề, suite, trạng thái, action/data/expected của đủ 170 ca. Qase trim khoảng trắng cuối data của GRD_014; khoảng trắng có ý nghĩa bên trong giá trị 'apple ' vẫn còn.
- Kiểm tra offline sau khi cập nhật bộ chỉ mục: **26/26 đạt**. Đợt này không chạy lại Selenium trên staging.

## Backup và khôi phục

Backup riêng ngoài Git: `D:/ki7/prj1/backups/qase-ui-before-replacement-20261117/`.

ZIP: `qase-cases-before-replacement.zip`; có 13 trang JSON chứa đủ 1.290 ca, context cây suite, bản riêng 536 ca UI / 33 suite và SHA256. Đã kiểm tra hash nội dung ZIP. Không xuất dữ liệu mở rộng external_issues vì gói Qase từ chối trường này. Không xuất toàn bộ lịch sử từng lần thực thi; lịch sử vẫn được giữ trên Qase nhờ không xóa case.

Khôi phục cấu trúc cũ bằng cách chuyển suite 192–197 về cha 191 và suite 236 về cấp gốc. Không cần tạo lại case. Dùng project-context.json trong backup để đối chiếu tiêu đề và parent_id cũ. Backup có dữ liệu test cũ, không đưa lên kho công khai.

## Điều kiện trước khi duyệt bộ mới

Việc dùng Selenium làm nguồn quản lý chung là hợp lý, nhưng không đồng nghĩa cả 170 ca đã đúng đặc tả. Tất cả ca còn trong phạm vi được để Draft; 40 ca có nhãn needs-review cần ưu tiên rà. Metadata PASS trong lịch sử R6 không được dùng để tự duyệt case.

Các chỗ đã biết cần rà theo đặc tả đã chốt: PROF_004 (tên 2–50 ký tự); PROF_009/010 (mật khẩu tối thiểu 8 ký tự, có chữ hoa và số); MEM_004 (150 thành viên/lớp); DO_012 (không giới hạn lượt nghe). Bản nhập giữ nguồn và ghi chú mâu thuẫn, chưa sửa kỳ vọng một cách ngầm định.

SRS nguồn: PDF Group-04 SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`; tài liệu đặc tả đã chốt SHA256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`.

### 40 ca ưu tiên rà

- PROF_004: Cờ đang rà: Name max 100 is an Excel assumption Đặc tả bổ sung đã có: Tên đã chốt 2–50 ký tự; ca/code còn biên 100 cần cập nhật trước nghiệm thu.
- PROF_005: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- PROF_009: Cờ đang rà: Minimum password length/strength assumption Đặc tả bổ sung đã có: Mật khẩu đã chốt tối thiểu 8 ký tự, có chữ hoa và số.
- PROF_010: Cờ đang rà: Minimum password length/strength assumption Đặc tả bổ sung đã có: Mật khẩu đã chốt tối thiểu 8 ký tự, có chữ hoa và số.
- PROF_012: Cờ đang rà: Password reuse convention unspecified
- USER_004: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- STDT_003: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- CLS_002: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- CLS_003: Cờ đang rà: Workbook explicitly marks date ordering as unconfirmed. UC008 PDF38 and agreed supplement do not specify the exact comparison rule. Expected còn giả định/cần xác nhận, chưa được dùng làm nghiệm thu.
- CLS_007: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- MEM_004: Cờ đang rà: Class capacity limit unspecified Đặc tả bổ sung đã có: Sĩ số đã chốt tối đa 150 học viên/lớp.
- CLV_003: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_002: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_003: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_007: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_008: Cờ đang rà: Audio byte limit is not specified in approved PDF Group-04 or agreed supplement; cannot run limit-1/limit/limit+1.
- ASG_014: Cờ đang rà: Upper attempt limit unspecified Expected còn giả định/cần xác nhận, chưa được dùng làm nghiệm thu.
- ASG_015: Cờ đang rà: Valid maximum-score range unspecified
- ASG_016: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_017: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_018: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_019: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- ASG_021: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- DO_004: Cờ đang rà: Word-count min/max configuration not approved
- DO_010: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- DO_012: Cờ đang rà: Optional listening replay limit unspecified Đặc tả bổ sung đã có: Đã chốt không giới hạn số lần nghe.
- DO_013: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- DO_014: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- DO_016: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- GRD_007: Cờ đang rà: Empty feedback acceptance convention unspecified
- GRD_008: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- GRD_010: Cờ đang rà: Reasonable AI response lacks an objective oracle
- GRD_011: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- GRD_014: Cờ đang rà: Case/whitespace matching convention unspecified
- RES_002: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- RES_006: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- RES_007: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- RES_008: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- RES_009: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.
- NFR_009: Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.

## Tệp quản lý

- `test/selenium/integrations/qase/mapping.json`: đủ 170 ánh xạ ID, suite 243, hash catalog tại thời điểm nhập.
- `test/selenium/catalog/case-index.json` và `case-index.csv`: chỉ mục có Qase ID.
- `import-plan.json`: nội dung chuẩn bị nhập; `migration-ledger.json`: ID thực tế và kết quả đối chiếu.

Chưa bật tự động gửi kết quả CI hoặc đồng bộ hai chiều. Khi cập nhật nội dung phải dùng Qase ID có sẵn, tránh tạo lại 170 ca thành bản trùng.

