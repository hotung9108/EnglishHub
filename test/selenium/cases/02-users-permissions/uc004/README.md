# UC004 — Quản lý tài khoản người dùng

Suite Qase: 278.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| USER_001 | Hiển thị danh sách tài khoản + ô tìm kiếm + bộ lọc | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4861 |
| USER_002 | Tìm kiếm theo email có kết quả | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4862 |
| USER_003 | Tìm kiếm không có kết quả → thông báo + xóa điều kiện | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4863 |
| USER_004_STUDENT | Lọc tài khoản vai trò Student | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5003 |
| USER_004_TEACHER | Lọc tài khoản vai trò Teacher | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5004 |
| USER_004_ADMIN | Lọc tài khoản vai trò Admin | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5005 |
| USER_005 | Tạo tài khoản hợp lệ | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4865 |
| USER_006 | Tạo tài khoản trùng email | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4866 |
| USER_007_NAME | Thiếu họ tên | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5006 |
| USER_007_EMAIL | Thiếu email | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5007 |
| USER_007_ROLE | Vai trò mặc định hợp lệ | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5008 |
| USER_008 | Email sai định dạng khi tạo | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4868 |
| USER_009 | Sửa thông tin tài khoản | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4869 |
| USER_010_CREATE | Hủy thao tác create | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5009 |
| USER_010_EDIT | Hủy thao tác edit | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5010 |
| USER_011 | Khóa tài khoản rồi đăng nhập bằng tài khoản đó | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4871 |
| USER_012 | Mở khóa tài khoản rồi đăng nhập lại | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-4872 |
| USER_013_PAGE | Phân trang: page | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5011 |
| USER_013_SIZE | Phân trang: size | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5012 |
| USER_014_TEACHER | Tạo tài khoản giáo viên từ Quản lý tài khoản | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5160 |
| USER_014_ADMIN | Tạo tài khoản admin thử nghiệm từ Quản lý tài khoản | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5161 |
| USER_015_CANCEL_LOCK | Hủy khóa tài khoản giữ trạng thái ACTIVE | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5162 |
| USER_015_CANCEL_UNLOCK | Hủy mở khóa tài khoản giữ trạng thái LOCKED | admin | [admin-accounts.cases.js](admin-accounts.cases.js) | EAM-5163 |
