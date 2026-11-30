# UC002 — Đăng xuất

Suite Qase: 276.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| LOGOUT_001 | Đăng xuất thành công | admin | [auth.cases.js](auth.cases.js) | EAM-4844 |
| LOGOUT_002 | Xóa thông tin xác thực trên trình duyệt sau đăng xuất | admin | [auth.cases.js](auth.cases.js) | EAM-4845 |
| LOGOUT_003 | Nút Back sau đăng xuất không vào lại được trang nội bộ | admin | [auth.cases.js](auth.cases.js) | EAM-4846 |
| LOGOUT_004 | Phiên hết hạn tự chuyển về đăng nhập | admin | [auth.cases.js](auth.cases.js) | EAM-4847 |
| LOGOUT_005 | Đăng xuất ở tab này, tab kia gọi API | admin | [auth.cases.js](auth.cases.js) | EAM-4848 |
| LOGOUT_006_TEACHER | Đăng xuất giáo viên, kết thúc phiên và chặn dashboard | teacher | [auth.cases.js](auth.cases.js) | EAM-5148 |
| LOGOUT_006_STUDENT | Đăng xuất học viên, kết thúc phiên và chặn dashboard | student | [auth.cases.js](auth.cases.js) | EAM-5149 |
| LOGOUT_007_ADMIN | Phiên admin đã đăng xuất thu hồi refresh token, không cấp lại phiên mới | admin | [auth.cases.js](auth.cases.js) | EAM-5150 |
| LOGOUT_008_STUDENT_MULTI_TAB_GUARD | Đăng xuất Student ở tab 1 vô hiệu hóa phiên trên tab 2 | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5616 |
| LOGOUT_009_RELOGIN_DIFFERENT_ROLE | Đăng xuất Teacher và đăng nhập lại bằng vai trò Student không bị lẫn phiên | teacher | [expanded10.cases.js](expanded10.cases.js) | EAM-5617 |
