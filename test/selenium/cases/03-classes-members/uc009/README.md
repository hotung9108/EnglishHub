# UC009 — Quản lý thành viên lớp học

Suite Qase: 283.

| Case | Nội dung | Vai trò fixture | Source | Qase |
|---|---|---|---|---|
| MEM_001 | Thêm học viên vào lớp | admin | [admin-members.cases.js](admin-members.cases.js) | EAM-4896 |
| MEM_002 | Thêm học viên đã có trong lớp | admin | [admin-members.cases.js](admin-members.cases.js) | EAM-4897 |
| MEM_003_CANCEL | Xóa thành viên: cancel | admin | [admin-members.cases.js](admin-members.cases.js) | EAM-5022 |
| MEM_003_CONFIRM | Xóa thành viên: confirm | admin | [admin-members.cases.js](admin-members.cases.js) | EAM-5023 |
| MEM_004_BELOW | Sĩ số 149 theo max đã chốt 150 | admin | [admin-members.cases.js](admin-members.cases.js) | EAM-5024 |
| MEM_004_AT | Sĩ số 150 theo max đã chốt 150 | admin | [admin-members.cases.js](admin-members.cases.js) | EAM-5025 |
| MEM_004_ABOVE | Sĩ số 151 theo max đã chốt 150 | admin | [admin-members.cases.js](admin-members.cases.js) | EAM-5026 |
| MEM_005 | Giáo viên chỉ quản lý lớp mình phụ trách | teacher | [teacher-members.cases.js](teacher-members.cases.js) | EAM-4900 |
| MEM_009_DUPLICATE_ADD_GUARD | Ngăn thêm trùng học viên đã thuộc danh sách thành viên lớp | admin | [expanded10.cases.js](expanded10.cases.js) | EAM-5619 |
| MEM_010_STUDENT_CANNOT_MUTATE_MEMBERS | Học viên bị từ chối khi gọi API thêm hoặc xóa thành viên lớp học | student | [expanded10.cases.js](expanded10.cases.js) | EAM-5620 |
