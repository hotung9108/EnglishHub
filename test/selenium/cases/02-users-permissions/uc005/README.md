# UC005 — Phân quyền người dùng

Suite Qase: 279.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| RBAC_001 | Đổi vai trò Học viên → Giáo viên | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4874 |
| RBAC_002 | Quản lý tự tước quyền quản trị của chính mình | shared | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4875 |
| RBAC_003 | Giáo viên truy cập URL quản trị | teacher | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4876 |
| RBAC_004 | Học viên truy cập URL giảng dạy (tạo bài tập) | student | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4877 |
| RBAC_005 | IDOR: Học viên A xem bài làm của Học viên B qua URL/ID | student | [student-attempts.cases.js](student-attempts.cases.js) | EAM-4878 |
| RBAC_006_MISSING | API từ chối token missing | student | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5013 |
| RBAC_006_INVALID | API từ chối token invalid | student | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5014 |
| RBAC_007_TEACHER_ADMIN | Đổi vai trò TEACHER sang ADMIN, kiểm tra phiên tiếp theo | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5166 |
| RBAC_007_ADMIN_STUDENT | Đổi vai trò ADMIN sang STUDENT, kiểm tra phiên tiếp theo | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5168 |
| RBAC_008_TEACHER | TEACHER không có quyền đọc danh sách quản trị qua API | teacher | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5169 |
| RBAC_008_STUDENT | STUDENT không có quyền đọc danh sách quản trị qua API | student | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5170 |
