# BẢNG TỔNG HỢP LỖI MANUAL TEST, ĐỐI CHIẾU SRS - CODEBASE VÀ KẾ HOẠCH XỬ LÝ (DEV & TESTER HANDOFF)

**Dự án:** EnglishHub LMS & Automated Assessment Platform  
**Đơn vị thực hiện:** Project Manager / QA Lead  
**Đối tượng tiếp nhận:** Developer (BE, FE) và Tester (QA)  
**Ngày lập báo cáo:** 16/11/2026  
**Nguồn dữ liệu:** Nhật ký kiểm thử thủ công (Manual Testing Log) trực tiếp trên môi trường Staging/Local đối chiếu với Codebase (Spring Boot + React 19) và Tài liệu Đặc tả Yêu cầu (SRS `final_2`).

---

## 1. TỔNG QUAN VÀ THỐNG KÊ LỖI

Từ dữ liệu kiểm thử thực tế, nhóm đã rà soát, bóc tách và phân loại thành **5 nhóm phân hệ nghiệp vụ** với tổng cộng **28 nhóm lỗi / bất cập kỹ thuật chính** (bao gồm 45 phản ánh chi tiết):

| Nhóm phân hệ | Số lượng lỗi | P0 (Blocker) | P1 (Critical) | P2 (Major) | P3 (Minor) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Nhóm 1: Quản trị Tài khoản & Hồ sơ (Admin/User)** | 7 | 1 | 3 | 2 | 1 |
| **Nhóm 2: Quản lý Lớp học & Thành viên (Class & Enrollment)** | 6 | 1 | 3 | 2 | 0 |
| **Nhóm 3: Quản lý Bài tập (Assignment Lifecycle - UC11–15)** | 6 | 1 | 3 | 2 | 0 |
| **Nhóm 4: Luồng Làm bài & Nộp bài Học viên (UC16–23)** | 5 | 2 | 2 | 1 | 0 |
| **Nhóm 5: Chấm điểm, AI, Thống kê & Báo cáo (UC24–35)** | 4 | 0 | 2 | 2 | 0 |
| **TỔNG CỘNG** | **28** | **5** | **13** | **9** | **1** |

---

## 2. MA TRẬN PHÂN LOẠI VÀ GÁN NHIỆM VỤ

| Mã Lỗi | Phân hệ | Tên Lỗi / Vấn đề | Đối tượng sửa | Mức độ | Trạng thái SRS |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **BUG-01** | Admin / User | Admin: Cấp lại mật khẩu học viên/giáo viên không hoạt động (FE gửi `{}`) | BE + FE | **P1** | Đúng UC004 |
| **BUG-02** | Admin / User | Chuyên môn giáo viên bị hardcode mock ('TESOL', 'IELTS 8.0+'); GV & Admin không sửa được | BE + FE | **P1** | Lệch UC006 |
| **BUG-03** | Admin / User | Thiếu giao diện chỉnh sửa thông tin giáo viên, học viên trong trang chi tiết | FE | **P1** | Cần theo UC006, 007 |
| **BUG-04** | Admin / User | Trùng lặp tài khoản: backend chỉ check trùng email, vẫn bị trùng username | BE | **P0** | Lệch NFR Auth |
| **BUG-05** | Admin / User | Mã học viên tự sinh nhưng vẫn cho nhập tay tùy ý không chuẩn hóa | BE + FE | **P2** | Cần chốt format |
| **BUG-06** | Admin / User | Khóa giáo viên hiển thị nhầm thành "Nghỉ phép" (`On Leave`) thay vì `Locked` | FE | **P2** | Lệch enum |
| **BUG-07** | Admin / User | Giáo viên đang bị khóa tài khoản vẫn gán được vào lớp học | BE | **P0** | Lỗ hổng nghiệp vụ |
| **BUG-08** | Class | Mã lớp học: không được cho nhập tùy ý, hệ thống phải tự sinh | BE + FE | **P2** | Chuẩn hóa UC008 |
| **BUG-09** | Class | Không thay đổi được giáo viên phụ trách lớp học ở Frontend | FE | **P1** | Lệch UC008 |
| **BUG-10** | Class | Bỏ tính năng thiết lập TKB tùy ý, dẹp bỏ lỗi FE ScheduleBuilder | FE | **P2** | Rút gọn phạm vi |
| **BUG-11** | Class | Giáo viên bị lỗi 403 Forbidden khi mở modal thêm học viên vào lớp (do gọi nhầm `/api/v1/admin/users`) | BE + FE | **P0** | Lỗi phân quyền RBAC |
| **BUG-12** | Class | Endpoint lấy học viên bị hardcode `limit=100`, thiếu pagination thực tế | FE + BE | **P1** | Lệch RESTful |
| **BUG-13** | Class | Sửa lại giao diện chuyển lớp học viên cho trực quan, có tìm kiếm và xác nhận | FE | **P2** | Cải thiện UX UC009 |
| **BUG-14** | Assignment | Thiếu nút Mở bài tập (UC013) và Khóa bài tập (UC014) ở Frontend | FE | **P0** | Thiếu UC013, 014 |
| **BUG-15** | Assignment | Bài tập trạng thái CLOSED không thể mở lại (reopen) sang PUBLISHED hoặc DRAFT | BE + FE | **P1** | Cần hỗ trợ mở lại |
| **BUG-16** | Assignment | Thêm nút Xóa bài tập (Soft delete) vào Frontend & cập nhật sự kiện phụ trong báo cáo | FE + Doc | **P1** | Bổ sung UC011 |
| **BUG-17** | Assignment | Cho phép sửa số lần nộp bài (`maxSubmissions`) khi cập nhật bài tập | BE + FE | **P2** | Cập nhật API |
| **BUG-18** | Assignment | Xuất báo cáo nộp bài CSV: đặt ngay trong trang quản lý bài tập & format đẹp | FE | **P2** | Tinh chỉnh UX |
| **BUG-19** | Assignment | Chưa validate giới hạn số từ (`wordCountLimit`) và dung lượng tệp ở Frontend | FE | **P1** | Lệch UC012 |
| **BUG-20** | Submission | Nộp 1 module thì bị nộp cả bài (tự ý finalize submit toàn bộ bài) | FE | **P0** | Blocker học viên |
| **BUG-21** | Submission | Nộp bài trống không có cảnh báo; Reading làm 1 câu đã cho submit cả bài | FE | **P1** | Thiếu validation |
| **BUG-22** | Submission | Học viên làm lại bài Nói lần 2 bị báo lỗi "không có quyền" (permission denied) | BE + FE | **P0** | Lỗi attempt ID |
| **BUG-23** | Submission | Edge case: Sửa giảm số lần nộp từ 3 xuống 1 sau khi đã nộp 1 module gây lỗi logic | BE | **P1** | Lỗi toàn vẹn lần nộp |
| **BUG-24** | Submission | Bổ sung trang/bước xem lại bài làm trước khi bấm nộp bài chính thức (UC020) | FE | **P1** | Thiếu UC020 |
| **BUG-25** | Grading & AI | Bỏ hiển thị cột "Điểm thô" (Raw Score), chỉ hiển thị điểm quy đổi chuẩn | FE | **P2** | Tối ưu hiển thị |
| **BUG-26** | Grading & AI | Chấm AI (UC025): Báo lỗi từ chối chấm nếu bài viết dưới 20 từ | AI + BE | **P1** | Ràng buộc AI |
| **BUG-27** | Grading & AI | Sửa lại công thức tính điểm trung bình 4 kỹ năng | BE | **P1** | Chuẩn hóa CEFR |
| **BUG-28** | Reports/Docs | Đồng bộ báo cáo SRS & Sơ đồ: Sửa AD11, AD31; Bỏ biểu đồ phát triển kỹ năng UC33 | Doc + FE | **P2** | Đồng bộ báo cáo |

---

## 3. PHÂN TÍCH CHI TIẾT VÀ HƯỚNG DẪN KỸ THUẬT

### NHÓM 1: QUẢN TRỊ TÀI KHOẢN & HỒ SƠ NGƯỜI DÙNG

#### [BUG-01] Admin cấp lại mật khẩu không hoạt động
- **Hiện trạng:** Trong trang chi tiết học viên (`StudentDetails.tsx`) và giáo viên (`TeacherDetails.tsx`), Admin nhấn nút "Cấp lại mật khẩu", nhập mật khẩu mới và bấm xác nhận, hệ thống báo thành công nhưng mật khẩu tài khoản không hề thay đổi.
- **Root Cause trong Codebase:**
  - File `frontend/src/hooks/useStudentDetails.ts` (dòng 200):
    ```typescript
    await userService.updateUser(studentUser.id, {}); // Gửi payload rỗng {}!
    ```
  - Phía Backend: Controller `AdminUserController.java` chỉ có `@PutMapping("/{id}")` nhận `UpdateUserRequest` (chỉ gồm `fullName, phone, role, specialization, studentCode, dateOfBirth, parentPhone`), hoàn toàn **không có trường `password`** và **không có endpoint Admin Reset Password**.
- **Giải pháp cho Developer:**
  - **BE:** Bổ sung endpoint trong `AdminUserController`:
    `POST /api/v1/admin/users/{id}/reset-password` nhận body `{ "newPassword": "..." }`. Mã hóa bằng `BCryptPasswordEncoder` và cập nhật trực tiếp vào bảng `users`.
  - **FE:** Cập nhật hàm `resetPassword` trong `useStudentDetails.ts` và `useTeacherDetails.ts` gọi đúng endpoint mới kèm mật khẩu mới.
- **Tiêu chuẩn kiểm thử (QA):**
  - Đăng nhập quyền Admin -> Mở chi tiết học viên/giáo viên -> Đổi mật khẩu thành `Test@123456`.
  - Đăng xuất -> Dùng mật khẩu mới đăng nhập thành công.

---

#### [BUG-02 & BUG-03] Chuyên môn giáo viên bị hardcode mock; Thiếu chức năng chỉnh sửa
- **Hiện trạng:**
  - Bảng danh sách giáo viên của Admin (`Teachers.tsx` dòng 90) luôn hiển thị: `qualifications: ['TESOL', 'IELTS 8.0+']` (bị hardcode).
  - Trang cá nhân của giáo viên (`Profile.tsx` dòng 436): Trường "Chuyên môn giảng dạy" bị đặt thuộc tính `readOnly`. Giáo viên không thể tự cập nhật chuyên môn của mình.
  - Trang Admin: Không có form chỉnh sửa thông tin giáo viên và học viên.
- **Root Cause trong Codebase:**
  - `Teachers.tsx` không đọc trường `specialization` từ API trả về mà map cứng mock array.
  - `Profile.tsx` khóa cứng input `readOnly`.
- **Giải pháp cho Developer:**
  - **BE:** Đảm bảo `UserResponse` và `AdminUserListResponse` trả về trường `specialization` của giáo viên từ bảng `teacher_profiles`.
  - **FE:**
    - Trong `Teachers.tsx`: Đọc trực tiếp `tc.specialization` để hiển thị badge.
    - Trong `Profile.tsx`: Mở khóa trường `specialization` khi ở chế độ Edit Mode (`isEditing`), gửi `specialization` trong payload `updateProfile`.
    - Thêm Drawer/Modal chỉnh sửa thông tin giáo viên và học viên tại trang Admin (`TeacherDetails.tsx`, `StudentDetails.tsx`).

---

#### [BUG-04] Trùng lặp username tài khoản người dùng
- **Hiện trạng:** Khi tạo tài khoản mới hoặc cập nhật, hệ thống báo lỗi nếu trùng email nhưng vẫn cho phép lưu nếu trùng `username` (hoặc gây lỗi sập 500 DB Integrity).
- **Root Cause trong Codebase:**
  - `AdminUserService.java` (dòng 88): Chỉ kiểm tra `userRepository.existsByEmail(email)`. Thiếu hoàn toàn kiểm tra `userRepository.existsByUsername(username)`.
- **Giải pháp cho Developer (BE):**
  - Thêm phương thức `boolean existsByUsername(String username);` vào `UserRepository`.
  - Trước khi `User.create()`, nếu `username` được truyền vào, kiểm tra:
    ```java
    if (hasText(username) && userRepository.existsByUsername(username)) {
        throw ApiException.conflict("Tên đăng nhập (username) đã được sử dụng.");
    }
    ```

---

#### [BUG-06 & BUG-07] Khóa giáo viên hiển thị "On Leave" và vẫn gán được vào lớp học
- **Hiện trạng:**
  - Khi Admin khóa tài khoản giáo viên (`status = LOCKED`), bảng danh sách lại hiển thị trạng thái là "Nghỉ phép" (`On Leave`).
  - Khi tạo hoặc sửa lớp học, giáo viên đang bị khóa tài khoản vẫn hiển thị trong dropdown và vẫn gán phụ trách lớp được.
- **Root Cause trong Codebase:**
  - FE `Teachers.tsx` dòng 87: `status: (tc.status === 'ACTIVE' ? 'Active' : 'On Leave')` -> Ép mọi trạng thái không phải ACTIVE thành On Leave!
  - BE `ClassJpaAdapter.java` dòng 141:
    ```java
    public boolean teacherExists(Long teacherId) {
        return teacherProfileRepository.existsById(teacherId); // Chỉ check tồn tại ID, không check trạng thái UserStatus.ACTIVE!
    }
    ```
- **Giải pháp cho Developer:**
  - **FE:** Sửa mapping trạng thái: `ACTIVE` -> "Hoạt động", `LOCKED` -> "Đã khóa", hiển thị badge đỏ cảnh báo.
  - **BE:** Trong `ClassJpaAdapter.java`, sửa `teacherExists`:
    ```java
    return userJpaRepository.findById(teacherId)
        .map(u -> u.getStatus() == UserStatus.ACTIVE && u.getRole() == UserRole.TEACHER)
        .orElse(false);
    ```
    Từ chối gán lớp và ném lỗi 400 Bad Request nếu giáo viên bị khóa.

---

### NHÓM 2: QUẢN LÝ LỚP HỌC & THÀNH VIÊN (CLASS ENROLLMENT)

#### [BUG-08] Không cho nhập mã lớp học (Mã lớp tự sinh)
- **Hiện trạng:** Giao diện `AddClass.tsx` (dòng 221) có ô nhập `Mã lớp học (code)`. Người dùng có thể nhập tùy tiện, dễ dẫn tới trùng lặp hoặc sai quy chuẩn.
- **Giải pháp cho Developer:**
  - **FE:** Vô hiệu hóa trường nhập `code` hoặc ẩn đi. Hiển thị dạng tự động sinh gợi ý (ví dụ: `Tự động tạo: ENG-[NĂM]-[SỐ]`).
  - **BE:** Nếu `code` gửi lên rỗng hoặc null, tự sinh mã lớp duy nhất trong `ClassService.java` theo quy tắc `ENG-` + timestamp hoặc sequence.

---

#### [BUG-09] Không thay đổi được giáo viên phụ trách ở Frontend
- **Hiện trạng:** Sau khi lớp học được tạo, trong trang `ClassDetails.tsx`, giáo viên chỉ hiển thị dạng text tĩnh. Không có nút hoặc modal cho phép Admin thay đổi giáo viên phụ trách lớp.
- **Giải pháp cho Developer (FE):**
  - Thêm nút "Đổi giáo viên" (Change Instructor) bên cạnh tên giáo viên trong `ClassDetails.tsx` (chỉ hiển thị với Admin).
  - Mở modal danh sách giáo viên có trạng thái `ACTIVE` để chọn và gọi API `PUT /api/v1/classes/{id}` với `teacherId` mới.

---

#### [BUG-10] Bỏ "Thiết lập thời khóa biểu tùy ý" (ScheduleBuilder bị lỗi FE)
- **Hiện trạng:** Bước 2 của tạo lớp học (`AddClass.tsx`) có component `ScheduleBuilder` cấu hình lịch học phức tạp nhưng Backend không lưu lịch học thành bảng riêng mà chỉ nhét vào chuỗi text `description`. Component này thường xuyên phát sinh lỗi giao diện.
- **Giải pháp cho Developer:**
  - Bỏ component `ScheduleBuilder`. Thay bằng trường thông tin đơn giản: chọn ngày bắt đầu, ngày kết thúc và lịch học dạng text gợi ý. Tập trung quản lý hạn nộp bài tập thay vì quản lý lịch phòng học chi tiết.

---

#### [BUG-11 & BUG-12] Giáo viên bị lỗi 403 khi thêm học viên vào lớp; Endpoint pagination bị fixed `limit=100`
- **Hiện trạng:**
  - Giáo viên phụ trách lớp muốn thêm học viên vào lớp của mình nhưng khi mở modal tìm học viên thì bị lỗi `403 Forbidden` do Frontend gọi vào endpoint của Admin:
    `https://api-staging.hotung9108.me/api/v1/admin/users?page=1&limit=100&role=STUDENT`
  - Tham số `limit=100` bị gán cứng, nếu trung tâm có trên 100 học viên thì không thể tìm thấy học viên thứ 101 trở đi.
- **Root Cause trong Codebase:**
  - Endpoint `/api/v1/admin/users` được bảo vệ bởi `currentUserProvider.requireAdmin()`. Giáo viên không có quyền truy cập.
- **Giải pháp cho Developer:**
  - **BE:** Cung cấp endpoint dùng chung cho cả Giáo viên và Admin để tra cứu học viên:
    `GET /api/v1/students?q={query}&page={page}&limit={limit}` (cho phép role `TEACHER` và `ADMIN`).
  - **FE:** Thay thế URL gọi API trong modal thêm học viên; bổ sung ô tìm kiếm theo tên/mã học viên kèm phân trang hoặc infinite scroll.

---

#### [BUG-13] Sửa lại giao diện chuyển lớp học viên
- **Hiện trạng:** Modal chuyển lớp (`TransferStudentModal.tsx`) thao tác còn bất tiện, chưa hiển thị rõ thông tin lớp nguồn, lớp đích, sĩ số lớp đích (đã đầy hay chưa) trước khi xác nhận.
- **Giải pháp cho Developer (FE):**
  - Cải tiến giao diện modal: Hiển thị rõ: "Chuyển học viên [A] từ lớp [X] sang lớp [Y]".
  - Kiểm tra sĩ số lớp đích: nếu đã đạt `maxStudents`, hiển thị cảnh báo đỏ và vô hiệu hóa nút Chuyển lớp.

---

### NHÓM 3: QUẢN LÝ BÀI TẬP (ASSIGNMENT LIFECYCLE - UC11–15)

#### [BUG-14] Thiếu chức năng Mở bài tập (UC013) và Khóa bài tập (UC014) trên Frontend
- **Hiện trạng:**
  - SRS đặc tả riêng hai Use Case then chốt: **UC013 (Mở bài tập / Phát hành)** và **UC014 (Khóa bài tập)**.
  - Backend đã có API `PATCH /api/v1/assignments/{id}/status`.
  - Nhưng trên Frontend trang `TeacherAssignments.tsx`, danh sách bài tập chỉ có xem chi tiết và xóa; **hoàn toàn thiếu các nút thao tác nhanh: [Xuất bản / Mở] và [Khóa bài tập]**.
- **Giải pháp cho Developer (FE):**
  - Tại mỗi hàng / card bài tập trong `TeacherAssignments.tsx`, bổ sung nút hành động tương ứng với trạng thái:
    - Nếu trạng thái là `DRAFT`: Hiển thị nút **[Mở bài tập]** (Publish).
    - Nếu trạng thái là `PUBLISHED`: Hiển thị nút **[Khóa bài]** (Close).
    - Có pop-up modal xác nhận trước khi thực hiện.

---

#### [BUG-15 & BUG-17] Cho phép Mở lại bài tập đã đóng (Reopen) & Sửa số lần làm bài
- **Hiện trạng:**
  - Khi bài tập đã chuyển sang trạng thái `CLOSED`, hệ thống khóa cứng: *"Không thể sửa bài tập đã đóng"*. Giáo viên không thể gia hạn, không thể mở lại cho học viên nộp bù, và không thể điều chỉnh số lần nộp bài (`maxSubmissions`).
- **Root Cause trong Codebase:**
  - `Assignment.java` (dòng 84):
    ```java
    public boolean canTransitionTo(AssignmentStatus nextStatus) {
        return (status == AssignmentStatus.DRAFT && nextStatus == AssignmentStatus.PUBLISHED)
                || (status == AssignmentStatus.PUBLISHED && nextStatus == AssignmentStatus.CLOSED);
    }
    ```
    Chỉ cho phép 1 chiều: `DRAFT -> PUBLISHED -> CLOSED`. Không có chiều ngược lại.
  - `AssignmentService.java` (dòng 128): Chặn cứng sửa bài tập khi status là `CLOSED`.
- **Giải pháp cho Developer:**
  - **BE:** Sửa `canTransitionTo` trong `Assignment.java`:
    ```java
    public boolean canTransitionTo(AssignmentStatus nextStatus) {
        if (status == AssignmentStatus.DRAFT) return nextStatus == AssignmentStatus.PUBLISHED;
        if (status == AssignmentStatus.PUBLISHED) return nextStatus == AssignmentStatus.CLOSED;
        if (status == AssignmentStatus.CLOSED) return nextStatus == AssignmentStatus.PUBLISHED || nextStatus == AssignmentStatus.DRAFT;
        return false;
    }
    ```
  - Cho phép sửa hạn nộp (`closeAt`) và `maxSubmissions` khi giáo viên mở lại bài tập.
  - **FE:** Hiển thị nút **[Mở lại bài tập]** khi bài tập đang ở trạng thái `CLOSED`.

---

#### [BUG-16] Bổ sung chức năng Xóa bài tập vào Frontend & Cập nhật SRS
- **Hiện trạng:** Backend đã có hàm `softDelete()` trong `Assignment.java`, nhưng Frontend chưa có nút "Xóa bài tập" (kèm xác nhận). Báo cáo SRS thiếu dòng sự kiện phụ về việc xóa bài tập khi đã có học viên nộp bài.
- **Giải pháp:**
  - **FE:** Bổ sung nút [Xóa bài tập] (icon thùng rác). Nếu bài tập đã có học viên nộp bài, hiển thị cảnh báo: *"Bài tập đã có X bài nộp. Việc xóa bài tập sẽ ẩn toàn bộ bài nộp liên quan. Bạn có chắc chắn muốn xóa?"*.
  - **Doc/SRS:** Cập nhật luồng sự kiện phụ trong UC011: Xóa bài tập khi chưa có bài nộp vs khi đã có bài nộp.

---

#### [BUG-18] Xuất báo cáo nộp bài CSV ngay trong trang Quản lý bài tập
- **Hiện trạng:** Giáo viên phải vào sâu từng bài tập mới có chỗ xuất kết quả, định dạng CSV tải về còn bị lỗi font UTF-8 tiếng Việt hoặc thiếu header rõ ràng.
- **Giải pháp cho Developer (FE):**
  - Tại trang danh sách bài tập của lớp, bổ sung nút xuất nhanh: **[Xuất báo cáo nộp bài]**.
  - Tệp CSV xuất ra phải có BOM UTF-8 (`\uFEFF`) để mở trên Microsoft Excel không bị lỗi font chữ tiếng Việt; bao gồm đầy đủ cột: Mã HV, Họ tên, Trạng thái nộp, Số lần nộp, Điểm 4 kỹ năng, Điểm TB.

---

#### [BUG-19] Validate số lượng từ tối đa/tối thiểu và dung lượng file khi tạo đề
- **Hiện trạng:** Khi giáo viên tạo bài viết hoặc bài nói, không có ràng buộc về số từ yêu cầu (`wordCountLimit`) hoặc dung lượng ghi âm cho phép.
- **Giải pháp cho Developer (FE):**
  - Trong `TeacherCreateAssignment.tsx`: Bổ sung trường cấu hình số từ tối thiểu và tối đa cho bài Writing (mặc định: 150–250 từ).
  - Hiển thị thông báo hướng dẫn rõ ràng cho giáo viên ngay trên giao diện tạo bài.

---

### NHÓM 4: LUỒNG LÀM BÀI, NỘP BÀI HỌC VIÊN (UC16–23)

#### [BUG-20] Học viên nộp 1 module thì bị nộp toàn bộ bài tập
- **Hiện trạng (RẤT NGHIÊM TRỌNG - BLOCKER):**
  - Một bài tập gồm nhiều kỹ năng (ví dụ Reading + Writing). Học viên vừa làm xong phần Reading và bấm "Nộp phần này" thì hệ thống tự động khóa luôn cả bài tập và nộp bài chính thức, khiến học viên không thể tiếp tục làm phần Writing!
- **Root Cause trong Codebase:**
  - Frontend sau khi gọi API `submitModule()` đã vô tình kích hoạt luôn hàm `submit(submissionId)` (Final Submit) của toàn bộ bài làm, thay vì chỉ cập nhật trạng thái của module đó và đưa học viên quay về màn hình danh sách các module để làm tiếp kỹ năng khác.
- **Giải pháp cho Developer (FE):**
  - Tách bạch rõ 2 hành động:
    1. **Nộp module đơn lẻ:** Chỉ gọi API `POST /api/v1/submissions/modules/{moduleId}/submit`. Cập nhật trạng thái module thành `COMPLETED`. Quay về trang `StudentAssignmentOverview.tsx`.
    2. **Nộp toàn bộ bài tập:** Chỉ được gọi khi học viên chủ động nhấn nút **[Nộp toàn bộ bài thi]** tại trang tổng quan sau khi đã hoàn thành các module.

---

#### [BUG-21] Nộp bài trống không cảnh báo; Reading làm 1 câu đã cho submit
- **Hiện trạng:**
  - Học viên không nhập chữ nào trong bài Writing hoặc không ghi âm bài Speaking vẫn bấm nộp được.
  - Bài Reading có 10 câu hỏi, học viên mới chọn 1 câu đã bấm nộp được mà không có hộp thoại cảnh báo "Bạn còn 9 câu chưa hoàn thành".
- **Giải pháp cho Developer (FE):**
  - Thêm validation chặn nộp bài hoàn toàn trống (hiển thị toast lỗi: *"Vui lòng nhập nội dung bài làm trước khi nộp"*).
  - Đối với bài Reading/Listening: Khi bấm Nộp, đếm số câu chưa làm:
    - Nếu còn câu chưa làm: Bật modal cảnh báo: *"Bạn còn X câu chưa trả lời. Bạn có chắc chắn muốn nộp bài ngay bây giờ?"*.

---

#### [BUG-22] Học viên làm lại bài Nói lần 2 bị báo lỗi "không có quyền"
- **Hiện trạng (BLOCKER):**
  - Khi học viên làm bài tập Nói lần 2 (trong số lần nộp cho phép), bấm ghi âm và nộp thì bị báo lỗi: *"Không có quyền thực hiện"* hoặc 403 Forbidden.
- **Root Cause trong Codebase:**
  - Khi học viên bắt đầu lượt làm bài mới (`startAttempt`), Backend sinh ra một `submissionId` và các `submissionModuleId` mới.
  - Tuy nhiên, Frontend trang `StudentAssignmentSpeaking.tsx` vẫn giữ `submissionModuleId` của lần làm thứ nhất trong State hoặc URL param. Khi gọi API xin presigned URL tải audio `generateSubmissionAudioUploadUrl`, Backend phát hiện module ID này thuộc về bài nộp đã hoàn thành trước đó nên từ chối cấp quyền.
- **Giải pháp cho Developer (FE + BE):**
  - **FE:** Đảm bảo khi bấm "Làm lại", toàn bộ State và URL param phải được cập nhật sang `submissionModuleId` mới của attempt hiện tại.
  - **BE:** Trong `SubmissionService.java`, ghi log chi tiết khi kiểm tra quyền sở hữu module để hỗ trợ truy vết.

---

#### [BUG-23] Edge case: Giảm số lần nộp bài sau khi học viên đã nộp 1 module
- **Hiện trạng:** Bài tập ban đầu cho nộp 3 lần. Học viên đã nộp bài lần 1. Sau đó giáo viên sửa bài tập giảm `maxSubmissions` xuống 1 và thêm module mới. Hệ thống bị xung đột logic về số lần làm còn lại.
- **Giải pháp cho Developer (BE):**
  - Ràng buộc toàn vẹn: Không cho phép giáo viên giảm `maxSubmissions` nhỏ hơn số lần nộp cao nhất mà một học viên trong lớp đã thực hiện.
  - Hoặc nếu giáo viên giảm xuống 1, học viên đã nộp 1 lần sẽ chuyển sang trạng thái đã hết lượt làm (`attemptsLeft = 0`).

---

#### [BUG-24] Bổ sung trang xem lại bài làm trước khi nộp (UC020)
- **Hiện trạng:** Học viên bấm nộp là bài nộp ngay, thiếu bước tổng duyệt, xem lại câu trả lời và số lượng từ như đặc tả trong **UC020 (Kiểm tra và xem lại bài làm)**.
- **Giải pháp cho Developer (FE):**
  - Kích hoạt màn hình Pre-Submit Review Dashboard (đã scaffold trong FE-96).
  - Trước khi gọi Final Submit, hiển thị bảng tóm tắt:
    - Kỹ năng Reading: Đã làm X/Y câu.
    - Kỹ năng Writing: Đã viết Z từ.
    - Kỹ năng Speaking: Đã ghi âm tệp âm thanh.
    - Nút [Xem lại / Chỉnh sửa] và nút [Xác nhận nộp bài cuối cùng].

---

### NHÓM 5: CHẤM ĐIỂM, AI, THỐNG KÊ & BÁO CÁO (UC24–35)

#### [BUG-25] Bỏ hiển thị cột "Điểm thô" (Raw Score)
- **Hiện trạng:** Trên giao diện bảng điểm học viên và danh sách bài nộp, có cột "Điểm thô" (ví dụ: 18/20 câu) bên cạnh cột Điểm hệ 10 hoặc Band score gây rối mắt người dùng.
- **Giải pháp cho Developer (FE):**
  - Ẩn cột điểm thô trên giao diện mặc định. Chỉ hiển thị điểm quy đổi chuẩn (thang điểm 10 hoặc IELTS Band Score). Điểm thô chỉ hiển thị dưới dạng tooltip khi rê chuột vào số điểm.

---

#### [BUG-26] Ràng buộc bài Writing dưới 20 từ khi chấm AI (UC025)
- **Hiện trạng:** Học viên nộp bài Writing chỉ có 5–10 từ linh tinh, hệ thống vẫn gửi tới API LLM, gây lãng phí token và nhận về nhận xét không chuẩn xác.
- **Giải pháp cho Developer (AI Service & BE):**
  - Tại AI Microservice (`ai_service`) và Backend validator:
    - Đếm số từ (Word Count) của bài viết:
      ```python
      words = text.strip().split()
      if len(words) < 20:
          return {
              "score": 0.0,
              "feedback": "Bài viết quá ngắn (dưới 20 từ), không đủ dữ liệu để phân tích và đánh giá học thuật.",
              "status": "REJECTED_TOO_SHORT"
          }
      ```
    - Hiển thị thông báo rõ ràng cho giáo viên và học viên: bài viết dưới 20 từ không đủ điều kiện chấm AI.

---

#### [BUG-27] Chuẩn hóa công thức nội suy Điểm trung bình 4 kỹ năng
- **Hiện trạng:** Khi học viên hoàn thành cả 4 kỹ năng, công thức tính điểm tổng kết (`Overall Score`) giữa các kỹ năng chưa đồng nhất (Reading/Listening tính theo số câu đúng, Writing/Speaking tính theo rubric AI).
- **Giải pháp cho Developer (BE):**
  - Chuẩn hóa: Toàn bộ điểm từng kỹ năng quy về thang 10.0 (làm tròn đến 1 chữ số thập phân).
  - Điểm trung bình = `(Điểm Nghe + Điểm Nói + Điểm Đọc + Điểm Viết) / 4`.

---

#### [BUG-28] Đồng bộ tài liệu SRS, Sơ đồ hoạt động với Codebase thực tế
- **Các điểm cần sửa trong Báo cáo & Tài liệu:**
  1. **Activity Diagram 11 (Quản lý bài tập):** Cập nhật đúng các bước thực tế của giáo viên (Lọc lớp -> Chọn trạng thái -> Thao tác Mở/Khóa/Xóa/Xuất CSV).
  2. **Activity Diagram 31 (Xem kết quả học tập):** Cắt bỏ các bước nghiệp vụ ảo không có trong code (như xuất PDF bảng điểm cá nhân hay gửi email kết quả).
  3. **UC033 (Đánh giá học viên):** Bỏ mô tả "Biểu đồ phát triển kỹ năng (Radar chart)" trong SRS do hệ thống thực tế dùng biểu đồ cột và bảng ma trận tiến độ.
  4. **Test Case 21:** Xóa bỏ ca kiểm thử *"Hết giờ làm bài trong lúc đang làm"* vì hệ thống không thiết lập cơ chế nộp bài cưỡng chế tự động khi đang thao tác.

---

## 4. KẾ HOẠCH HÀNH ĐỘNG VÀ PHÂN CÔNG THỰC HIỆN (ACTION PLAN)

```mermaid
flowchart TD
    subgraph Sprint_Fixes ["Đợt Khắc Phục Lỗi Toàn Diện"]
        BE_P0["Backend Dev: Sửa BUG-04 (Username), BUG-07 (Lock Teacher), BUG-11 (Perm), BUG-15 (Reopen)"]
        FE_P0["Frontend Dev: Sửa BUG-14 (Nút Mở/Khóa), BUG-20 (Submit Module), BUG-22 (Attempt Speaking)"]
        FE_P1["Frontend Dev: Sửa BUG-01 (Reset Pass), BUG-02 (Spec), BUG-09 (Change GV), BUG-21 (Cảnh báo rỗng)"]
        QA_TEST["Tester: Soạn Test Case kiểm thử lại 28 bugs, xác nhận Pass trên Qase"]
        DOC_SYNC["PM / Doc: Cập nhật SRS & Activity Diagrams 11, 31, 33"]
    end
    BE_P0 --> QA_TEST
    FE_P0 --> QA_TEST
    FE_P1 --> QA_TEST
    QA_TEST --> DOC_SYNC
```

### Phân công chi tiết:
1. **Backend Developers (`@be-primary`, `@be-secondary`):**
   - Ưu tiên 1 (P0): Sửa lỗi phân quyền lấy danh sách học viên (`BUG-11`), chặn gán giáo viên bị khóa vào lớp (`BUG-07`), check trùng username (`BUG-04`), sửa lỗi token/attempt khi làm lại bài nói (`BUG-22`).
   - Ưu tiên 2 (P1): Thêm API Admin Reset Password (`BUG-01`), mở lại bài tập CLOSED (`BUG-15`), ràng buộc bài viết < 20 từ (`BUG-26`).

2. **Frontend Developers (`@fe-primary`, `@fe-secondary`):**
   - Ưu tiên 1 (P0): Sửa dứt điểm lỗi nộp 1 module bị nộp cả bài (`BUG-20`), bổ sung nút Mở/Khóa bài tập (`BUG-14`).
   - Ưu tiên 2 (P1): Sửa form cấp lại mật khẩu (`BUG-01`), mở khóa trường chuyên môn giáo viên (`BUG-02`), thêm đổi giáo viên phụ trách (`BUG-09`), cảnh báo nộp bài trống / chưa hoàn thành (`BUG-21`).

3. **Tester (`@tester`):**
   - Cập nhật 28 bug lên Qase và GitHub Issues tương ứng.
   - Chuẩn bị dữ liệu kiểm thử (học viên mới, bài nộp nhiều lần, giáo viên bị khóa) để thực thi kiểm thử hồi quy ngay sau khi Dev đẩy bản vá.

4. **Project Manager (`@pm`):**
   - Rà soát lại SRS Chương 3 và Chương 4 để cập nhật các Use Case UC013, UC014, UC020 và các sơ đồ hoạt động đồng bộ với code thật.

---
*Báo cáo được lưu trữ tại `production_artifacts/pm_to_dev/TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md` và `docs/reports/TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md`.*
