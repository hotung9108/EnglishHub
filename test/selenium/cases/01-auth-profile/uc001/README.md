# UC001 — Đăng nhập

Suite Qase: 275.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| LOGIN_001 | Đăng nhập thành công (email đúng, mật khẩu đúng, tài khoản hoạt động) | admin | [auth.cases.js](auth.cases.js) | EAM-4819 |
| LOGIN_002 | Email đúng, mật khẩu sai | shared | [auth.cases.js](auth.cases.js) | EAM-4820 |
| LOGIN_003 | Email chưa đăng ký | shared | [auth.cases.js](auth.cases.js) | EAM-4821 |
| LOGIN_004 | Tài khoản bị khóa | shared | [auth.cases.js](auth.cases.js) | EAM-4822 |
| LOGIN_005 | Để trống cả hai trường | shared | [auth.cases.js](auth.cases.js) | EAM-4823 |
| LOGIN_006 | Chỉ trống email | shared | [auth.cases.js](auth.cases.js) | EAM-4824 |
| LOGIN_007 | Chỉ trống mật khẩu | shared | [auth.cases.js](auth.cases.js) | EAM-4825 |
| LOGIN_008 | Email sai định dạng - thiếu @ | shared | [auth.cases.js](auth.cases.js) | EAM-4826 |
| LOGIN_009 | Email sai định dạng - thiếu tên miền | shared | [auth.cases.js](auth.cases.js) | EAM-4827 |
| LOGIN_010_LEADING | Email có khoảng trắng: LEADING | admin | [auth.cases.js](auth.cases.js) | EAM-4989 |
| LOGIN_010_TRAILING | Email có khoảng trắng: TRAILING | admin | [auth.cases.js](auth.cases.js) | EAM-4990 |
| LOGIN_010_BOTH | Email có khoảng trắng: BOTH | admin | [auth.cases.js](auth.cases.js) | EAM-4991 |
| LOGIN_011 | Email viết hoa/thường khác nhau | shared | [auth.cases.js](auth.cases.js) | EAM-4829 |
| LOGIN_012 | Mật khẩu phân biệt hoa/thường | shared | [auth.cases.js](auth.cases.js) | EAM-4830 |
| LOGIN_013 | Mật khẩu rất dài (256 ký tự) | shared | [auth.cases.js](auth.cases.js) | EAM-4831 |
| LOGIN_014 | Mật khẩu 1 ký tự | shared | [auth.cases.js](auth.cases.js) | EAM-4832 |
| LOGIN_015 | Trình duyệt chặn email sai định dạng chứa payload SQL injection | shared | [auth.cases.js](auth.cases.js) | EAM-4833 |
| LOGIN_016 | Validation email và script không thực thi với payload XSS nhập vào form | shared | [auth.cases.js](auth.cases.js) | EAM-4834 |
| LOGIN_017 | Nhấn Enter để đăng nhập | admin | [auth.cases.js](auth.cases.js) | EAM-4835 |
| LOGIN_018 | Mật khẩu được che; nút hiện/ẩn mật khẩu (nếu có) | shared | [auth.cases.js](auth.cases.js) | EAM-4836 |
| LOGIN_019 | Nút đăng nhập bị vô hiệu hóa khi đang xử lý | admin | [auth.cases.js](auth.cases.js) | EAM-4837 |
| LOGIN_020_EMAIL | Nhãn và thuộc tính bắt buộc: email | shared | [auth.cases.js](auth.cases.js) | EAM-4992 |
| LOGIN_020_PASSWORD | Nhãn và thuộc tính bắt buộc: password | shared | [auth.cases.js](auth.cases.js) | EAM-4993 |
| LOGIN_021_ADMIN | Chưa đăng nhập truy cập dashboard admin | shared | [auth.cases.js](auth.cases.js) | EAM-4994 |
| LOGIN_021_TEACHER | Chưa đăng nhập truy cập dashboard teacher | shared | [auth.cases.js](auth.cases.js) | EAM-4995 |
| LOGIN_021_STUDENT | Chưa đăng nhập truy cập dashboard student | shared | [auth.cases.js](auth.cases.js) | EAM-4996 |
| LOGIN_022 | Duy trì phiên sau khi tải lại trang | admin | [auth.cases.js](auth.cases.js) | EAM-4840 |
| LOGIN_023 | Đăng nhập Giáo viên điều hướng đúng không gian | teacher | [auth.cases.js](auth.cases.js) | EAM-4841 |
| LOGIN_024 | Đăng nhập Học viên điều hướng đúng không gian | student | [auth.cases.js](auth.cases.js) | EAM-4842 |
| LOGIN_025 | Đăng nhập Quản lý điều hướng đúng không gian | admin | [auth.cases.js](auth.cases.js) | EAM-4843 |
| LOGIN_026_STUDENT | Học viên nhập sai mật khẩu rồi sửa đúng trên cùng form | student | [auth.cases.js](auth.cases.js) | EAM-5145 |
| LOGIN_028_LOCKED_TEACHER | Từ chối đăng nhập giáo viên bị khóa với mật khẩu đúng | teacher | [auth.cases.js](auth.cases.js) | EAM-5146 |
| LOGIN_028_LOCKED_ADMIN | Từ chối đăng nhập admin thử nghiệm bị khóa với mật khẩu đúng | admin | [auth.cases.js](auth.cases.js) | EAM-5147 |
