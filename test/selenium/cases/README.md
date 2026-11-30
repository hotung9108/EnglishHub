# Mục lục Selenium theo chức năng và UC

549 mã hiện hành: bộ tách từ 170 mã gốc và 224 ca bổ sung; 4 ca đang bị loại khỏi lượt chạy; xem căn cứ và đính chính trong test/requirements/. Case nhiều UC chỉ đặt ở UC đầu tiên; các tham chiếu khác giữ trong catalog. Vai trò được lọc bằng `npm run find -- --role=teacher`; tra UC bằng `npm run find -- --requirement=UC012`.

## Xác thực và hồ sơ

- [UC001 — Đăng nhập](01-auth-profile/uc001/README.md): 33 ca Selenium.
- [UC002 — Đăng xuất](01-auth-profile/uc002/README.md): 10 ca Selenium.
- [UC003 — Quản lý tài khoản cá nhân](01-auth-profile/uc003/README.md): 23 ca Selenium.
## Tài khoản và phân quyền

- [UC004 — Quản lý tài khoản người dùng](02-users-permissions/uc004/README.md): 23 ca Selenium.
- [UC005 — Phân quyền người dùng](02-users-permissions/uc005/README.md): 11 ca Selenium.
- [UC006 — Quản lý giáo viên](02-users-permissions/uc006/README.md): 10 ca Selenium.
- [UC007 — Quản lý học viên](02-users-permissions/uc007/README.md): 10 ca Selenium.
## Lớp học và thành viên

- [UC008 — Quản lý lớp học](03-classes-members/uc008/README.md): 11 ca Selenium.
- [UC009 — Quản lý thành viên lớp học](03-classes-members/uc009/README.md): 10 ca Selenium.
- [UC010 — Xem danh sách lớp học](03-classes-members/uc010/README.md): 10 ca Selenium.
## Quản lý bài tập

- [UC011 — Quản lý bài tập](04-assignments/uc011/README.md): 10 ca Selenium.
- [UC012 — Tạo bài tập](04-assignments/uc012/README.md): 26 ca Selenium.
- [UC013 — Mởbài tập](04-assignments/uc013/README.md): 11 ca Selenium.
- [UC014 — Khóa bài tập](04-assignments/uc014/README.md): 10 ca Selenium.
## Làm bài và nộp bài

- [UC015 — Xem bài tập](05-attempts-submissions/uc015/README.md): 10 ca Selenium.
- [UC016 — Làm bài tập viết](05-attempts-submissions/uc016/README.md): 17 ca Selenium.
- [UC017 — Làm bài tập nói](05-attempts-submissions/uc017/README.md): 10 ca Selenium.
- [UC018 — Làm bài tập đọc](05-attempts-submissions/uc018/README.md): 11 ca Selenium.
- [UC019 — Làm bài tập nghe](05-attempts-submissions/uc019/README.md): 10 ca Selenium.
- [UC020 — Xem lại bài làm](05-attempts-submissions/uc020/README.md): 10 ca Selenium.
- [UC021 — Nộp bài tập](05-attempts-submissions/uc021/README.md): 10 ca Selenium.
- [UC022 — Quản lý lần làm và làm lại bài](05-attempts-submissions/uc022/README.md): 10 ca Selenium.
- [UC023 — Xem trạng thái bài làm](05-attempts-submissions/uc023/README.md): 10 ca Selenium.
## Chấm bài và điểm số

- [UC024 — Chấm bài thủcông](06-grading-scores/uc024/README.md): 10 ca Selenium.
- [UC025 — Hỗtrợchấm chữa bài viết bằng AI](06-grading-scores/uc025/README.md): 10 ca Selenium.
- [UC026 — Hỗtrợchấm chữa bài nói bằng AI](06-grading-scores/uc026/README.md): 10 ca Selenium.
- [UC027 — Chấm bài đọc](06-grading-scores/uc027/README.md): 11 ca Selenium.
- [UC028 — Chấm bài nghe](06-grading-scores/uc028/README.md): 10 ca Selenium.
- [UC029 — Xem điểm số](06-grading-scores/uc029/README.md): 10 ca Selenium.
- [UC030 — Quản lý điểm số](06-grading-scores/uc030/README.md): 10 ca Selenium.
## Kết quả và báo cáo

- [UC031 — Xem kết quảhọc tập](07-results-reports/uc031/README.md): 10 ca Selenium.
- [UC032 — Xem bài chữa](07-results-reports/uc032/README.md): 10 ca Selenium.
- [UC033 — Xem và đánh giá kết quảhọc viên](07-results-reports/uc033/README.md): 10 ca Selenium.
- [UC034 — Theo dõi tiến độhọc tập](07-results-reports/uc034/README.md): 10 ca Selenium.
- [UC035 — Xem báo cáo và thống kê học tập](07-results-reports/uc035/README.md): 10 ca Selenium.

## NFR

118 ca tại [08-nfr/nfr.cases.js](08-nfr/nfr.cases.js).

## Ngoài phạm vi

DO_004_MAX_AT, DO_004_MAX_ABOVE, DO_017, GRD_010_OTHER_LANGUAGE giữ trong catalog với scope exclusion. GRD_012 đã được phục hồi theo SRS cuối, không còn bị loại.

## Dữ liệu và code dùng chung

`common/flows/`, `common/ui/`, `common/fixtures/` và `common/runner/`. `catalog/source-migration.json` ghi đường dẫn cũ → mới. Các ca thủ công mới không được tính là procedure Selenium hay kết quả PASS.
