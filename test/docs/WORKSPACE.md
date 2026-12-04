# Hướng dẫn workspace kiểm thử EnglishHub

- Thành viên mới: [cài dependency và cấu hình riêng](TEAM_SETUP.md).

- Bộ Selenium chính: [selenium/README.md](../selenium/README.md).
- Mục lục nhóm chức năng → UC → case: [cases/README.md](../selenium/cases/README.md).
- Tra 406 mã hiện hành, giữ 170 mã gốc: [case-index.csv](../selenium/catalog/case-index.csv). Có 402 procedure và 4 mã ngoài phạm vi; cả 35 UC có ít nhất 5 ca Selenium trong phạm vi. Chạy lại 28 ca bổ sung trên staging, sau sửa lỗi mã test và retest: 23 PASS / 3 FAIL / 2 BLOCKED. [Kết quả thực tế](../../production_artifacts/test_reports/LOW_UC_AUTOMATION_2026-11-24/live-rerun.html).
- Nội dung và yêu cầu: [cases.json](../selenium/catalog/cases.json).
- Source cũ: [archive](../archive/selenium-before-layout-20261116/README.md).
- Báo cáo gần nhất trước migration: [R6](../../production_artifacts/test_reports/FULL_RERUN_2026-11-16_R6/BAO_CAO.html).
- Biên bản chuyển thư mục: [migration](../../production_artifacts/test_reports/WORKSPACE_ORGANIZATION_2026-11-16/MIGRATION/README.md).

Mở terminal tại `test/selenium`. Dùng `npm run find -- ASG_009` để tìm file; `npm test -- ASG_009` để thực thi ca.
`npm run list`, `npm run find` và `npm run check` không chạy staging. `npm test` và `npm run test:all` tạo fixture trên staging.
API, performance, manual và các bộ kiểm thử khác giữ nguyên phạm vi của chúng; không coi dữ liệu lịch sử là kết quả chạy mới.

- Kiểm thử thủ công và khám phá UI/UX: [manual/README.md](../manual/README.md). Báo cáo cũ giữ làm lịch sử, cần xác minh lại trước khi kết luận.
- Đề xuất thủ công ngày 24/11: đã chuyển ra `D:/ki7/prj1/tmp/manual-uc-review-2026-11-24/` ngoài dự án để người dùng duyệt; không cộng vào catalog Selenium.

- Kho báo cáo toàn dự án và kế hoạch khôi phục: [test/reports](../reports/README.md).

- Scaffold không kiểm thử thực tế và script dùng một lần đã được backup: [biên bản dọn](../../production_artifacts/test_reports/TEST_CLEANUP_2026-11-17/README.md). Xem [phạm vi bộ chính](testing-scope.md).
