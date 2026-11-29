# UC003 — Quản lý tài khoản cá nhân

Suite Qase: 277.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| PROF_001_NAME | Đọc đúng thông tin hồ sơ: name | admin | [profile.cases.js](profile.cases.js) | EAM-4997 |
| PROF_001_EMAIL | Đọc đúng thông tin hồ sơ: email | admin | [profile.cases.js](profile.cases.js) | EAM-4998 |
| PROF_001_PHONE | Đọc đúng thông tin hồ sơ: phone | admin | [profile.cases.js](profile.cases.js) | EAM-4999 |
| PROF_002 | Cập nhật họ tên hợp lệ | admin | [profile.cases.js](profile.cases.js) | EAM-4850 |
| PROF_003 | Họ tên để trống | admin | [profile.cases.js](profile.cases.js) | EAM-4851 |
| PROF_004_BELOW | Họ tên 49 ký tự theo max đã chốt 50 | admin | [profile.cases.js](profile.cases.js) | EAM-5000 |
| PROF_004_AT | Họ tên 50 ký tự theo max đã chốt 50 | admin | [profile.cases.js](profile.cases.js) | EAM-5001 |
| PROF_004_ABOVE | Họ tên 51 ký tự theo max đã chốt 50 | admin | [profile.cases.js](profile.cases.js) | EAM-5002 |
| PROF_005 | Số điện thoại sai định dạng | admin | [profile.cases.js](profile.cases.js) | EAM-4853 |
| PROF_006 | XSS trong họ tên | admin | [profile.cases.js](profile.cases.js) | EAM-4854 |
| PROF_007 | Đổi mật khẩu hợp lệ | admin | [profile.cases.js](profile.cases.js) | EAM-4855 |
| PROF_008 | Mật khẩu cũ sai | admin | [profile.cases.js](profile.cases.js) | EAM-4856 |
| PROF_009 | Mật khẩu mới 7 ký tự dưới ngưỡng đã chốt 8 | admin | [profile.cases.js](profile.cases.js) | EAM-4857 |
| PROF_010 | Mật khẩu mới 8 ký tự có chữ hoa và số | admin | [profile.cases.js](profile.cases.js) | EAM-4858 |
| PROF_011 | Mật khẩu mới không khớp xác nhận | admin | [profile.cases.js](profile.cases.js) | EAM-4859 |
| PROF_012 | Mật khẩu mới trùng mật khẩu cũ | admin | [profile.cases.js](profile.cases.js) | EAM-4860 |
| PROF_013_MIN_BELOW | Họ tên 1 ký tự, biên tối thiểu đã chốt 2 | admin | [profile.cases.js](profile.cases.js) | EAM-5153 |
| PROF_013_MIN_AT | Họ tên 2 ký tự, biên tối thiểu đã chốt 2 | admin | [profile.cases.js](profile.cases.js) | EAM-5154 |
| PROF_013_MIN_ABOVE | Họ tên 3 ký tự, biên tối thiểu đã chốt 2 | admin | [profile.cases.js](profile.cases.js) | EAM-5155 |
| PROF_014_NO_UPPERCASE | Mật khẩu mới 8 ký tự thiếu chữ hoa | admin | [profile.cases.js](profile.cases.js) | EAM-5156 |
| PROF_014_NO_DIGIT | Mật khẩu mới 8 ký tự thiếu số | admin | [profile.cases.js](profile.cases.js) | EAM-5157 |
| PROF_015_TEACHER | Giáo viên đọc và cập nhật hồ sơ của mình | teacher | [profile.cases.js](profile.cases.js) | EAM-5158 |
| PROF_015_STUDENT | Học viên đọc và cập nhật hồ sơ của mình | student | [profile.cases.js](profile.cases.js) | EAM-5159 |
