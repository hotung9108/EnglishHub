# Rà lỗi thật/lỗi ảo — toàn bộ manual và các ca từng FAIL

Ngày 16/11/2026. Đã rà 28 nhómBUG-01–28, tách 56 phát biểu/đối chứng để tránh gộp lỗi thật và đề xuất. Đã rà đủ 40 mã từng FAILED ở R2/R3; một mãASG_011 có kết quả mớiBLOCKED. Thực hiện 62 nhóm quan sát/probe mới trong 5 lượt cô lập. Đây không phải lượt chạy mới 170 ca.

Trong 40 mã: 24 có lỗi xác nhận trong phạm vi ghi; 13FAIL do cách test; 1 vừa có test sai vừa có khoảng thiếu chức năng; 1 chưa đủ căn cứ; 1 chưa đưa được dữ liệu mục tiêu. Không đổi số liệu lịch sử thành PASS mới.

Các FAIL do test: LOGOUT_001, USER_003, MEM_002, DO_009, DO_011, DO_019, GRD_008, GRD_011, SCR_004, SCR_005, RES_010, NFR_004, NFR_009. Mỗi kết luận dưới đây chỉ bác bỏ phần phát biểu ghi rõ; không phải nghiệm thu toàn bộ chức năng.

Nguồn ưu tiên: PDFGroup-04 người dùng cung cấp + “đặc tả đã chốt.md” bổ sung/thay thế phần tương ứng. Manual tự dẫnfinal_2 chỉ là nguồn phản ánh; không dùng đề xuất sửa code/xóa test trong đó làm chỉ thị. SHA256 và bản sao nguồn có trong sources/ và JSON. Chưa ánh xạ được hashbundle staging sangcommit.

Phương pháp: kiểm trình duyệt bằngWebDriver, AI đọc ảnh/nội dung, gõ phím ở các probe độc lập, so API request/response và đọc lại. Một bộ probe manual có tái dùng UI.fill/setter đã có; các tình huống nghi ngờ selector/trình tự được kiểm riêng bằng thao tác khác. Không gọi đây là kiểm tay hoàn toàn, không lấy cùng assertion Selenium làm bằng chứng duy nhất. Không sửa sản phẩm, SRS, kết quả lịch sử, đăng issue hay đổi trạng tháiGitHub.

## Các kết luận cần xử lý trước

- Bác bỏ nhận định “không có Review”: có màn trước nộp, parent vẫn IN_PROGRESS.
- “Không có Mở/Khóa”: sai một phần; có hai chức năng, còn lỗi xác nhận xuất bản, hạn quá khứ và mở lại CLOSED.
- Sửa maxSubmissions qua API ở DRAFT/PUBLISHED được;CLOSED không được là lỗi mở lại riêng.
- CSV giáo viên có BOM/header. Admin cũng cóXuất báo cáo(CSV); test tìm tên nút sai. Chưa nghiệm thu mọi số liệu CSV.
- NgưỡngAI20 từ có trong file chốt. Mặc định Writing 150–250, cấm mã tay, bỏ điểm thô và công thứcchia 4 chưa có căn cứ tương đương.
- Các lỗi thật còn rõ: reset mật khẩu, chuyên môn giả,LOCKED→Nghỉ phép, gán giáo viên LOCKED,403 thêm học viên, picker 100, thiếu đườngđổiGV/xóa bài, lifecyclehạn/mởlại, Reading khôngcảnhbáo và mấtkýtựđápánA.

## Từng nhóm manual

### BUG-01 — Cấp lại mật khẩu: Có lỗi thật, mô tả/test sai một phần

Issue hiện có: [#336](https://github.com/hotung 9108/EnglishHub/issues/336); chưa thay đổi.

- **Lỗi xác nhận — Reset học viên/giáo viên không đổi mật khẩu:** Hai luồng PUT trả 400; mật khẩu mới 401, mật khẩu cũ 200.

- **Nhận định bị bác bỏ — Giao diện báo thành công dù không đổi:** Lượt hiện tại hiển thị lỗi “Không có dữ liệu để cập nhật”; không được giữ mô tả báo thành công.

Đặc tả: PDF trang 24/in 22; textdòng 1070, PDF trang 27/in 25; textdòng 1119.

Bằng chứng: [evidence/manual/reset-student/result.json](evidence/manual/reset-student/result.json).

Bằng chứng: [evidence/manual/reset-teacher/result.json](evidence/manual/reset-teacher/result.json).

### BUG-02 — Chuyên môn giáo viên: Có lỗi thật, mô tả/test sai một phần

Issue hiện có: [#337](https://github.com/hotung 9108/EnglishHub/issues/337); chưa thay đổi.

- **Lỗi xác nhận — Danh sách dùng badge chuyên môn giả:** API lưu chuyên môn riêng, UI vẫn TESOL/IELTS và không hiển thị giá trị thật.

- **Chưa đủ căn cứ — Giáo viên bắt buộc được tự sửa chuyên môn:** UC006 tác nhân Quản lý; UC003 không chốt quyền tự sửa chuyên môn. readOnly không tự chứng minh vi phạm quyền.

Đặc tả: PDF trang 24/in 22; textdòng 1070, PDF trang 33/in 31; textdòng 1223.

Bằng chứng: [evidence/manual/teacher-specialization/result.json](evidence/manual/teacher-specialization/result.json).

### BUG-03 — Chỉnh sửa hồ sơ: Có lỗi thật, mô tả/test sai một phần

Issue hiện có: [#338](https://github.com/hotung 9108/EnglishHub/issues/338); chưa thay đổi.

- **Lỗi xác nhận — Thiếu đường sửa trong chi tiết giáo viên/học viên:** Không tìm thấy thao tác sửa ở hai trang chi tiết đã kiểm.

- **Nhận định bị bác bỏ — Admin không có bất kỳ form sửa tài khoản nào:** Quản lý tài khoản có drawer Sửa đang hoạt động; cần nêu thiếu đường trong trang chi tiết, không phủ định toàn hệ thống.

Đặc tả: PDF trang 27/in 25; textdòng 1119, PDF trang 33/in 31; textdòng 1223, PDF trang 36/in 34; textdòng 1272.

Bằng chứng: [evidence/manual/edit-profile-controls/result.json](evidence/manual/edit-profile-controls/result.json).

Bằng chứng: [evidence/manual/profile-name-boundaries/result.json](evidence/manual/profile-name-boundaries/result.json).

Bằng chứng: [evidence/manual/agreed-profile-validation/result.json](evidence/manual/agreed-profile-validation/result.json).

### BUG-04 — Trùng username: Chưa đủ căn cứ

Issue hiện có: [#339](https://github.com/hotung 9108/EnglishHub/issues/339); chưa thay đổi.

- **Chưa đủ căn cứ — Hai tài khoản lưu cùng username độc lập:** POST cùng thuộc tính bổ sung trả 201 nhưng GET không có username. Hai email khác nhau không chứng minh username được lưu trùng.

- **Chưa tái hiện — Gây 500 DB Integrity:** Hai lần tạo không phát sinh 500. Chưa có request/dữ liệu của lỗi 500 trong manual.

Đặc tả: PDF trang 19/in 17; textdòng 972, PDF trang 27/in 25; textdòng 1119.

Bằng chứng: [evidence/manual/username-contract/result.json](evidence/manual/username-contract/result.json).

### BUG-05 — Mã học viên nhập tay: Đề xuất cải tiến

Issue hiện có: [#340](https://github.com/hotung 9108/EnglishHub/issues/340); chưa thay đổi.

- **Đề xuất cải tiến — Cho nhập mã tay là lỗi:** Không có quy tắc đã duyệt bắt mã chỉ được tự sinh hoặc định dạng ENG/HV cố định.

- **Nhận định bị bác bỏ — Không có bảo vệ trùng mã:** Đối chứng cùng studentCode: lần 1=200, lần 2=409; dữ liệu đọc lại đúng. Đây là đối chứng, không phải nguyên văn triệu chứng chi tiết của manual.

Đặc tả: PDF trang 36/in 34; textdòng 1272.

Bằng chứng: [evidence/manual/student-code/result.json](evidence/manual/student-code/result.json).

### BUG-06 — Khóa hiển thị thành Nghỉ phép: Lỗi xác nhận

Issue hiện có: [#341](https://github.com/hotung 9108/EnglishHub/issues/341); chưa thay đổi.

- **Lỗi xác nhận — LOCKED hiện Nghỉ phép/On Leave:** Đúng tài khoản, GET=LOCKED; danh sách hiện Nghỉ phép.

Đặc tả: PDF trang 33/in 31; textdòng 1223.

Bằng chứng: [evidence/manual/teacher-locked-badge/result.json](evidence/manual/teacher-locked-badge/result.json).

### BUG-07 — Gán giáo viên bị khóa: Lỗi xác nhận

Issue hiện có: [#342](https://github.com/hotung 9108/EnglishHub/issues/342); chưa thay đổi.

- **Lỗi xác nhận — Tạo lớp với giáo viên LOCKED vẫn thành công:** POST 201 và đọc lại giáo viên bị khóa được gán.

- **Lỗi xác nhận — Đổi giáo viên lớp sang tài khoản LOCKED vẫn được:** PUT 200, GET xác nhận. UC008 yêu cầu cảnh báo giáo viên không khả dụng. Đây là kiểm API; không suy rằng mọi dropdown UI cho chọn.

Đặc tả: PDF trang 38/in 36; textdòng 1315.

Bằng chứng: [evidence/manual/assign-locked-teacher/result.json](evidence/manual/assign-locked-teacher/result.json).

### BUG-08 — Mã lớp tự sinh: Đề xuất cải tiến

Issue hiện có: [#343](https://github.com/hotung 9108/EnglishHub/issues/343); chưa thay đổi.

- **Đề xuất cải tiến — Bắt buộc cấm nhập mã lớp:** SRS/đặc tả chốt chưa định nghĩa chính sách chỉ tự sinh; trường nhập tay không tự là bug.

Đặc tả: PDF trang 38/in 36; textdòng 1315.

Bằng chứng: [evidence/manual/class-code-and-schedule/result.json](evidence/manual/class-code-and-schedule/result.json).

### BUG-09 — Đổi giáo viên phụ trách: Lỗi xác nhận

Issue hiện có: [#344](https://github.com/hotung 9108/EnglishHub/issues/344); chưa thay đổi.

- **Lỗi xác nhận — Không có đường đổi tại chi tiết/cài đặt lớp:** UI cài đặt không có chọn giáo viên; API đổi và đọc lại được. Thiếu đường UI, không phải backend không hỗ trợ.

Đặc tả: PDF trang 38/in 36; textdòng 1315.

Bằng chứng: [evidence/manual/change-class-teacher/result.json](evidence/manual/change-class-teacher/result.json).

### BUG-10 — Lịch học/ScheduleBuilder: Chưa đủ căn cứ

Issue hiện có: [#345](https://github.com/hotung 9108/EnglishHub/issues/345); chưa thay đổi.

- **Chưa đủ căn cứ — Component thường xuyên crash:** Manual không ghi bước và lỗi cụ thể; lượt khảo sát không chứng minh được crash.

- **Đề xuất cải tiến — Phải bỏ ScheduleBuilder vì lưu description:** Cách lưu chuỗi không tự trái yêu cầu quản lý lịch; đây là lựa chọn thiết kế/phạm vi.

Đặc tả: PDF trang 38/in 36; textdòng 1315.

Bằng chứng: [evidence/manual/class-code-and-schedule/result.json](evidence/manual/class-code-and-schedule/result.json).

### BUG-11 — Giáo viên thêm học viên bị 403: Lỗi xác nhận

Issue hiện có: [#346](https://github.com/hotung 9108/EnglishHub/issues/346); chưa thay đổi.

- **Lỗi xác nhận — Mở picker ở lớp phụ trách gọi nhầm API Admin:** Network GET /admin/users trả 403 trong phiên giáo viên đúng chủ lớp.

Đặc tả: PDF trang 41/in 39; textdòng 1365.

Bằng chứng: [evidence/manual/teacher-add-student/result.json](evidence/manual/teacher-add-student/result.json).

### BUG-12 — Không tìm học viên ngoài 100 đầu: Lỗi xác nhận

Issue hiện có: [#347](https://github.com/hotung 9108/EnglishHub/issues/347); chưa thay đổi.

- **Lỗi xác nhận — Picker chỉ tải/lọc 100 đầu nên mất mục tiêu:** Tạo mục tiêu ngoài trang đầu; API tìm đúng email có dữ liệu, UI không thấy. Có đối chứng thật, không chỉ đọc limit=100 trong code.

Đặc tả: PDF trang 41/in 39; textdòng 1365.

Bằng chứng: [evidence/manual/picker-beyond-first-100/result.json](evidence/manual/picker-beyond-first-100/result.json).

Bằng chứng: [evidence/manual/student-picker-pagination/result.json](evidence/manual/student-picker-pagination/result.json).

### BUG-13 — Giao diện chuyển lớp: Đề xuất cải tiến

Issue hiện có: [#348](https://github.com/hotung 9108/EnglishHub/issues/348); chưa thay đổi.

- **Có lỗi thật, mô tả/test sai một phần — Không có hoặc không rõ lớp nguồn/đích và xác nhận:** Có tên học viên, lớp nguồn, danh sách lớp đích và Xác nhận chuyển lớp; chưa hiển thị sĩ số đích/ô tìm kiếm. Chưa có tiêu chí UX chốt để coi toàn bộ modal là lỗi.

- **Đề xuất cải tiến — Bổ sung tìm kiếm/hiển thị sức chứa:** Đề xuất UX; không được thay bằng kết luận giao diện không có luồng chuyển lớp.

Đặc tả: PDF trang 41/in 39; textdòng 1365.

Bằng chứng: [evidence/manual/transfer-modal/result.json](evidence/manual/transfer-modal/result.json).

Bằng chứng: [evidence/manual/agreed-class-capacity/result.json](evidence/manual/agreed-class-capacity/result.json).

### BUG-14 — Mở/khóa bài tập: Có lỗi thật, mô tả/test sai một phần

Issue hiện có: [#349](https://github.com/hotung 9108/EnglishHub/issues/349); chưa thay đổi.

- **Nhận định bị bác bỏ — Hoàn toàn thiếu chức năng Mở:** Nháp có Xuất bản trong trang chỉnh sửa; đã chuyển PUBLISHED.

- **Nhận định bị bác bỏ — Hoàn toàn thiếu chức năng Khóa:** Chi tiết có Đóng bài tập và hộp xác nhận; đã đóng được.

- **Lỗi xác nhận — Thiếu xác nhận khi xuất bản nháp:** Đã publish trực tiếp, không có bước xác nhận UC013.

- **Đề xuất cải tiến — Phải có nút nhanh ngay từng card:** Vị trí nút nhanh là đề xuất; SRS cho chọn chức năng mở/khóa, không bắt đúng vị trí card.

Đặc tả: PDF trang 53/in 51; textdòng 1567, PDF trang 55/in 53; textdòng 1610.

Bằng chứng: [evidence/semantic/publish-expired-direct/result.json](evidence/semantic/publish-expired-direct/result.json).

### BUG-15 — Mở lại bài CLOSED: Lỗi xác nhận

Issue hiện có: [#350](https://github.com/hotung 9108/EnglishHub/issues/350); chưa thay đổi.

- **Lỗi xác nhận — CLOSED không mở lại PUBLISHED, không gia hạn:** Bài còn hạn: PUT và PATCH đều 400, vẫn CLOSED. UC013 tiền điều kiện cho Nháp hoặc Đang đóng.

- **Đề xuất cải tiến — Bắt buộc cho quay về DRAFT:** UC013 yêu cầu mở lại; không bắt buộc chiều CLOSED→DRAFT.

Đặc tả: PDF trang 53/in 51; textdòng 1567.

Bằng chứng: [evidence/manual/reopen-assignment-api/result.json](evidence/manual/reopen-assignment-api/result.json).

### BUG-16 — Xóa bài tập và dòng SRS: Có lỗi thật, mô tả/test sai một phần

Issue hiện có: [#351](https://github.com/hotung 9108/EnglishHub/issues/351); chưa thay đổi.

- **Lỗi xác nhận — Thiếu nút xóa bài ở UI:** Đã kiểm danh sách/chi tiết/chỉnh sửa; lần độc lập trước có bài nộp 1/2. Chưa vào được Hủy/Xác nhận xóa.

- **Nhận định bị bác bỏ — PDF UC011 chưa có sự kiện phụ xóa bài đã có bài nộp:** Trang 47 đã ghi rõ cảnh báo ảnh hưởng bài làm và yêu cầu xác nhận kỹ.

Đặc tả: PDF trang 47/in 45; textdòng 1465.

Bằng chứng: [../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md](../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md).

### BUG-17 — Sửa số lần làm bài: Có lỗi thật, mô tả/test sai một phần

Issue hiện có: [#352](https://github.com/hotung 9108/EnglishHub/issues/352); chưa thay đổi.

- **Nhận định bị bác bỏ — API không sửa được maxSubmissions trên bài đã tạo:** DRAFT đổi 3→4 thành công; PUBLISHED đổi và đọc lại 3/1 thành công.

- **Lỗi xác nhận — CLOSED chặn chỉnh sửa:** Đúng, đã xác nhận ở BUG-15; không tạo task trùng.

- **Chưa đủ căn cứ — UI chỉnh số lần ở mọi trạng thái đều đúng:** Đợt này chứng minh API ở DRAFT/PUBLISHED; chưa nghiệm thu thao tác UI mọi trạng thái.

Đặc tả: PDF trang 50/in 48; textdòng 1514, PDF trang 53/in 51; textdòng 1567.

Bằng chứng: [evidence/manual/assignment-update-attempts/result.json](evidence/manual/assignment-update-attempts/result.json).

Bằng chứng: [evidence/manual/reopen-assignment-api/result.json](evidence/manual/reopen-assignment-api/result.json).

### BUG-18 — Xuất CSV: Đề xuất cải tiến

Issue hiện có: [#353](https://github.com/hotung 9108/EnglishHub/issues/353); chưa thay đổi.

- **Nhận định bị bác bỏ — CSV sổ điểm lớp bị lỗi UTF-8/thiếu header:** File tải thật có BOM efbbbf, header và tên học viên đúng. Phạm vi file giáo viên đang kiểm; không đại diện mọi loại CSV.

- **Đề xuất cải tiến — Đặt nút xuất nhanh ngay danh sách bài:** Cải thiện vị trí thao tác; chưa có yêu cầu bắt buộc vị trí đó.

- **Đề xuất cải tiến — Bắt buộc đúng danh sách cột manual đề xuất:** Chưa có danh sách cột đã duyệt tương ứng; không dùng đề xuất làm expected.

Đặc tả: PDF trang 94/in 92; textdòng 2325, PDF trang 109/in 107; textdòng 2574.

Bằng chứng: [evidence/manual/teacher-csv-export/result.json](evidence/manual/teacher-csv-export/result.json).

### BUG-19 — Giới hạn Writing/tiêu đề/file: Chưa đủ căn cứ

Issue hiện có: [#354](https://github.com/hotung 9108/EnglishHub/issues/354); chưa thay đổi.

- **Nhận định bị bác bỏ — Không có cấu hình số từ trên form Writing:** Form hiện Số từ tối thiểu (Minimum Word Count); đã chụp màn hình thật.

- **Đề xuất cải tiến — Bắt buộc 150–250 từ mặc định:** Chưa được chốt. Quy tắc 20 từ là điều kiện chấm AI, không phải tối thiểu mọi bài Writing.

- **Nhận định bị bác bỏ — Giới hạn tiêu đề 200 không được kiểm:** API 199/200 nhận,201 từ chối; không suy kết quả API thành UI.

- **Chưa đủ căn cứ — Thiếu kiểm dung lượng tệp:** SRS yêu cầu chặn quá dung lượng nhưng chưa có ngưỡng byte duyệt để kiểm biên. Không dùng UI 50MB làm đặc tả.

Đặc tả: PDF trang 50/in 48; textdòng 1514, PDF trang 59/in 57; textdòng 1695.

Bằng chứng: [evidence/manual/assignment-title-boundary/result.json](evidence/manual/assignment-title-boundary/result.json).

Bằng chứng: [evidence/auto-independent/action-names/result.json](evidence/auto-independent/action-names/result.json).

### BUG-20 — Nộp một module làm khóa cả bài: Chưa tái hiện

Issue hiện có: [#355](https://github.com/hotung 9108/EnglishHub/issues/355); chưa thay đổi.

- **Chưa tái hiện — Reading nộp xong làm Writing không thể tiếp tục:** Bài Reading+Writing: sau nộp Reading, parent IN_PROGRESS và Writing còn làm được. Không suy từ bài chỉ một module tự finalize sang lỗi này.

Đặc tả: PDF trang 50/in 48; textdòng 1514, PDF trang 65/in 63; textdòng 1795, PDF trang 71/in 69; textdòng 1920.

Bằng chứng: [evidence/manual/multi-module-reading-writing/result.json](evidence/manual/multi-module-reading-writing/result.json).

### BUG-21 — Nộp rỗng/câu chưa trả lời: Có lỗi thật, mô tả/test sai một phần

Issue hiện có: [#356](https://github.com/hotung 9108/EnglishHub/issues/356); chưa thay đổi.

- **Nhận định bị bác bỏ — Writing trống vẫn nộp được:** Đường UI thử có guard/cảnh báo hoặc disabled; không nộp được như phát biểu.

- **Nhận định bị bác bỏ — Speaking chưa ghi âm vẫn nộp được:** Đường UI thử có guard/nút bị chặn.

- **Lỗi xác nhận — Reading thiếu câu không cảnh báo:** Bài 4 câu, trả lời 1, nộp trực tiếp; lưu 1 đáp án, điểm 2.5/10, không cảnh báo 3 câu còn trống.

Đặc tả: PDF trang 59/in 57; textdòng 1695, PDF trang 61/in 59; textdòng 1736, PDF trang 65/in 63; textdòng 1795, PDF trang 67/in 65; textdòng 1837.

Bằng chứng: [evidence/manual/empty-writing-speaking/result.json](evidence/manual/empty-writing-speaking/result.json).

Bằng chứng: [evidence/semantic/unanswered-waited/result.json](evidence/semantic/unanswered-waited/result.json).

### BUG-22 — Nói lượt hai 403: Chưa tái hiện

Issue hiện có: [#357](https://github.com/hotung 9108/EnglishHub/issues/357); chưa thay đổi.

- **Chưa tái hiện — Lượt 2 dùng nhầm ID và bị 403:** Ghi/nộp hai lượt qua UI bằng mic giả lập; hai lượt có ID mới và không 403. Chưa tái hiện không đồng nghĩa đã bác bỏ mọi trình duyệt/điều kiện.

Đặc tả: PDF trang 61/in 59; textdòng 1736, PDF trang 74/in 72; textdòng 1975.

Bằng chứng: [evidence/manual/speaking-second-attempt/result.json](evidence/manual/speaking-second-attempt/result.json).

### BUG-23 — Giảm lượt và thêm module: Chưa tái hiện

Issue hiện có: [#358](https://github.com/hotung 9108/EnglishHub/issues/358); chưa thay đổi.

- **Chưa tái hiện — Giảm 3→1 sau một lượt, thêm module gây xung đột:** Đã giảm 200, thêm Writing 201; bài cũ nguyên, lượt mới bị 400 vì hết 1/1. Đây đúng chính phương án xử lý manual đề xuất. Chưa chốt việc bắt học viên cũ phải làm module mới.

Đặc tả: PDF trang 50/in 48; textdòng 1514, PDF trang 74/in 72; textdòng 1975.

Bằng chứng: [evidence/manual/assignment-update-attempts/result.json](evidence/manual/assignment-update-attempts/result.json).

Bằng chứng: [evidence/auto-independent/reduced-attempts-new-module/result.json](evidence/auto-independent/reduced-attempts-new-module/result.json).

### BUG-24 — Thiếu xem lại trước nộp: Nhận định bị bác bỏ

Issue hiện có: [#359](https://github.com/hotung 9108/EnglishHub/issues/359); chưa thay đổi.

- **Nhận định bị bác bỏ — Không có màn/bước Review trước nộp:** Đã bấm Xem lại trước khi nộp; có tổng quan Reading+Writing và hành động chỉnh/làm tiếp, parent IN_PROGRESS.

- **Chưa đủ căn cứ — PDF tuyệt đối bắt buộc một trình tự Review trước nộp:** Bảng UC020 và wireframe khác nhau; có chức năng Review không chứng minh mọi đường nộp đều bắt qua đó.

Đặc tả: PDF trang 69/in 67; textdòng 1879, PDF trang 70/in 68; textdòng 1913, PDF trang 71/in 69; textdòng 1920.

Bằng chứng: [evidence/manual/pre-submit-review/result.json](evidence/manual/pre-submit-review/result.json).

Bằng chứng: [evidence/manual/review-and-raw-score/result.json](evidence/manual/review-and-raw-score/result.json).

### BUG-25 — Ẩn điểm thô: Đề xuất cải tiến

Issue hiện có: [#360](https://github.com/hotung 9108/EnglishHub/issues/360); chưa thay đổi.

- **Đề xuất cải tiến — Hiển thị điểm thô là lỗi:** SRS không cấm. Đề nghị ẩn/tooltip là UX; không yêu cầu dev xóa chỉ vì manual muốn gọn.

Đặc tả: PDF trang 94/in 92; textdòng 2325.

Bằng chứng: [evidence/manual/review-and-raw-score/result.json](evidence/manual/review-and-raw-score/result.json).

### BUG-26 — Điều kiện 20 từ chấm AI: Chưa đủ căn cứ

Issue hiện có: [#361](https://github.com/hotung 9108/EnglishHub/issues/361); chưa thay đổi.

- **Nhận định bị bác bỏ — Ngưỡng 20 từ hoàn toàn không có căn cứ:** File đặc tả đã chốt do người dùng cung cấp có điều kiện 20 từ để AI chấm.

- **Chưa đủ căn cứ — Dưới 20 từ vẫn được AI chấm và tốn LLM token:** 19 từ nhận job 202 nhưng kết thúc FAILED, không có điểm;20/21 có AI_GRADED. Không có trace AI service/token usage để khẳng định 19 từ đã gọi LLM. FAILED/timeout cũng chưa chứng minh guard đúng.

- **Đề xuất cải tiến — Trả đúng mã REJECTED_TOO_SHORT và công thức điểm 0:** Đây là phương án manual đề xuất, chưa phải định dạng response đã duyệt.

Đặc tả: PDF trang 82/in 80; textdòng 2122.

Bằng chứng: [evidence/manual/ai-writing-word-threshold/result.json](evidence/manual/ai-writing-word-threshold/result.json).

### BUG-27 — Điểm trung bình 4 kỹ năng: Chưa đủ căn cứ

Issue hiện có: [#362](https://github.com/hotung 9108/EnglishHub/issues/362); chưa thay đổi.

- **Chưa đủ căn cứ — Bắt buộc trung bình cộng bốn kỹ năng bằng trọng số:** UC029/031 không định nghĩa cách gộp/trọng số/làm tròn. File đã chốt không bổ sung công thức.

- **Nhận định bị bác bỏ — Quan sát 7.2 thay vì 6.75 chứng minh tính sai:** Bộ điểm 18/20,8/10,6/10,4/10: tổng 36/50=72%=7.2; trung bình các điểm chuẩn hóa=6.75. Hai cách tính khác nhau, chưa đủ căn cứ gọi cách hiện tại sai.

Đặc tả: PDF trang 94/in 92; textdòng 2325, PDF trang 100/in 98; textdòng 2425.

Bằng chứng: [evidence/manual/overall-score-calculation/result.json](evidence/manual/overall-score-calculation/result.json).

### BUG-28 — Đề nghị sửa SRS/sơ đồ: Chỉ rà tài liệu; giữ đóng

Issue hiện có: [#363](https://github.com/hotung 9108/EnglishHub/issues/363); chưa thay đổi.

- **Nhận định bị bác bỏ — Bỏ test hết giờ vì code chưa có timer:** UC021 trang 71 có tự thu bài khi hết giờ. Code chưa làm không phải căn cứ xóa yêu cầu; ngưỡng thời gian chưa chốt có thể làm testBLOCKED.

- **Đề xuất cải tiến — Bỏ biểu đồ phát triển kỹ năng vì code dùng bảng/cột:** UC033 còn yêu cầu biểu đồ phát triển kỹ năng; biểu đồ cột có thể đáp ứng nhưng không tự bỏ yêu cầu. Không mặc định bắt buộc radar nếu bảngUC không nói.

- **Đề xuất cải tiến — Sửa AD11/AD31 cho giống code hiện tại:** Phải đối chiếu yêu cầu đã duyệt; không lấy code thiếu tính năng làm yêu cầu mới. Chưa xác minh đầy đủ nội dung hình ảnh AD31 trong lượt này.

Đặc tả: PDF trang 47/in 45; textdòng 1465, PDF trang 71/in 69; textdòng 1920, PDF trang 100/in 98; textdòng 2425, PDF trang 106/in 104; textdòng 2522.

## Từng ca từngFAIL

### LOGIN_004 — Tài khoản bị khóa: Lỗi xác nhận

Tài khoản đã LOCKED bị chặn nhưng chỉ báo sai tài khoản/mật khẩu; thiếu thông báo tạm khóa theo UC001.

Căn cứ:UC001; tham chiếu{"UC001": {"pdfPage": 19, "printedPage": 17}}. Expected cũ:Thông báo tài khoản đang bị tạm khóa; không cấp quyền truy cập

Bằng chứng: [evidence/auto-independent/locked-login/result.json](evidence/auto-independent/locked-login/result.json).

### LOGOUT_001 — Đăng xuất thành công: FAIL do test

Về/login thành công. File đặc tả đã chốt nói không cần thông báo; test cũ vẫn bắt toast.

Giới hạn: Không dùng toast để đánh giá hủy phiên. Các kiểm tra token/logout khác là phạm vi riêng.

Căn cứ:UC002; tham chiếu{"UC002": {"pdfPage": 22, "printedPage": 20}}. Expected cũ:Về /login, hiển thị thông báo đăng xuất thành công

Bằng chứng: [evidence/auto-independent/logout/result.json](evidence/auto-independent/logout/result.json).

### PROF_005 — Số điện thoại sai định dạng: Lỗi xác nhận

Gõabcxyz vào số điện thoại, UI báo cập nhật thành công; GET/users/me giữphone=abcxyz.

Giới hạn: UC003 yêu cầu hợp lệ dữ liệu; chưa có quy tắc định dạng số theo quốc gia để kiểm biên cụ thể.

Căn cứ:UC003; tham chiếu{"UC003": {"pdfPage": 24, "printedPage": 22}}. Expected cũ:Báo lỗi định dạng liên hệ

Bằng chứng: [evidence/followup/invalid-phone/result.json](evidence/followup/invalid-phone/result.json).

### USER_003 — Tìm kiếm không có kết quả → thông báo + xóa điều kiện: FAIL do test

Test bắt nút tênXóa bộ lọc. Xóa ký tự trong ô tìm kiếm đã khôi phục danh sách, đáp ứng khả năng xóa điều kiện USA06.

Căn cứ:UC004; tham chiếu{"UC004": {"pdfPage": 27, "printedPage": 25}}. Expected cũ:Thông báo rỗng rõ ràng; xóa bộ lọc tải lại toàn bộ (USA06)

Bằng chứng: [evidence/auto-independent/empty-search/result.json](evidence/auto-independent/empty-search/result.json).

### TCHR_003 — Thêm giáo viên thiếu dữ liệu bắt buộc / trùng liên lạc: Lỗi xác nhận

Email trống bị chặn đi tiếp nhưng thiếu đánh dấu/hướng dẫn nhập theo UC006; chỉ nhánh phản hồi.

Giới hạn: Không gọi là tạo được giáo viên thiếuemail; các nhánhduplicate/thiếutên là phép kiểm khác.

Căn cứ:UC006; tham chiếu{"UC006": {"pdfPage": 33, "printedPage": 31}}. Expected cũ:Đánh dấu trường lỗi, yêu cầu bổ sung

Bằng chứng: [../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md](../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md).

### STDT_003 — Sửa thông tin học viên: Lỗi xác nhận

Thiếu thao tác sửa tại trang chi tiết học viên; drawer sửa ở Quản lý tài khoản có tồn tại.

Giới hạn: Phải ghi đúng màn bị thiếu; không gọi toàn bộ chức năng sửa không tồn tại.

Căn cứ:UC007; tham chiếu{"UC007": {"pdfPage": 36, "printedPage": 34}}. Expected cũ:Cập nhật thành công

Bằng chứng: [evidence/manual/edit-profile-controls/result.json](evidence/manual/edit-profile-controls/result.json).

### CLS_002 — Tạo lớp thiếu tên: Lỗi xác nhận

Tên trống làm Next disabled nhưng không có phản hồi bằng chữ trên form sau tương tác; lỗi ở phản hồi USA01, không phải tạo được lớp rỗng.

Giới hạn: validity.validationMessage đọc từ DOM không tự chứng minh bubble đã hiển thị; không dựa property để báoPASS.

Căn cứ:UC008; tham chiếu{"UC008": {"pdfPage": 38, "printedPage": 36}}. Expected cũ:Báo lỗi bắt buộc (USA01)

Bằng chứng: [evidence/auto-independent/class-required-name/result.json](evidence/auto-independent/class-required-name/result.json).

### CLS_007 — Đóng lớp rồi mở lại: Lỗi xác nhận

Danh sách, chi tiết và Cài đặt lớp không có đườngĐóng/Mở lớp theo UC008.

Giới hạn: Không khẳng định API đổi trạng thái hỏng vì chỉ kiểm đường UI.

Căn cứ:UC008; tham chiếu{"UC008": {"pdfPage": 38, "printedPage": 36}}. Expected cũ:Trạng thái Đã kết thúc ↔ Đang mở đúng

Bằng chứng: [evidence/followup/class-close-path/result.json](evidence/followup/class-close-path/result.json).

### MEM_002 — Thêm học viên đã có trong lớp: FAIL do test

Picker loại học viên đã ở lớp; không có lượt thêm trùng được chọn. Gửi trùng qua API trả 409“Học viên đã có trong lớp”; roster không tăng.

Giới hạn: Test đang đòi thông báo ở bước tìm, chưa thực hiện hành động thêm trùng. Chưa nghiệm thu mọi thông báoFE cho 409.

Căn cứ:UC009; tham chiếu{"UC009": {"pdfPage": 41, "printedPage": 39}}. Expected cũ:Thông báo đã tham gia, bỏ qua

Bằng chứng: [evidence/followup/duplicate-member/result.json](evidence/followup/duplicate-member/result.json).

### CLV_003 — Chưa thuộc lớp nào: Lỗi xác nhận

Danh sách trống có giải thích nhưng không gợi ý liên hệ theo UC010.

Căn cứ:UC010; tham chiếu{"UC010": {"pdfPage": 44, "printedPage": 42}}. Expected cũ:Thông báo chưa có lớp + gợi ý liên hệ

Bằng chứng: [evidence/auto-independent/empty-class-guidance/result.json](evidence/auto-independent/empty-class-guidance/result.json).

### ASG_002 — Lọc theo trạng thái mở/đóng + tìm từ khóa: Lỗi xác nhận

Chỉ có lọc lớp/kỹ năng, chưa có lọc trạng thái mở/đóng trên màn đã kiểm.

Giới hạn: Lỗi chính là thiếu lọc trạng thái; không gộp yêu cầu bắt nút tênXóa bộ lọc.

Căn cứ:UC011; tham chiếu{"UC011": {"pdfPage": 47, "printedPage": 45}}. Expected cũ:Kết quả đúng; xóa lọc trả danh sách đầy đủ (USA06)

Bằng chứng: [evidence/auto-independent/assignment-filter/result.json](evidence/auto-independent/assignment-filter/result.json).

### ASG_003 — Xóa bài tập đã có học viên nộp: Lỗi xác nhận

Không thấy đường xóa bài có bài nộp ở 3 màn; chưa tới bước xác nhận.

Căn cứ:UC011; tham chiếu{"UC011": {"pdfPage": 47, "printedPage": 45}}. Expected cũ:Cảnh báo ảnh hưởng dữ liệu, yêu cầu xác nhận

Bằng chứng: [../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md](../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md).

### ASG_005 — Tạo bài tập Đọc trắc nghiệm có đáp án + thang điểm: Lỗi xác nhận

Gõapple→pple ởA, lưu nháp và mở lại vẫn sai. Đã kiểm độc lập bằng phím và API.

Giới hạn: Chưa chạy lại trọn bước xuất bản/học viên trong lượt độc lập này.

Căn cứ:UC012; tham chiếu{"UC012": {"pdfPage": 50, "printedPage": 48}}. Expected cũ:Tạo thành công; hiển thị đúng với HV

Bằng chứng: [../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md](../INDEPENDENT_FAIL_CHECK_2026-11-16/KET_QUA.md).

### ASG_011 — Số lần làm tối đa = 0: Test chưa đưa được dữ liệu mục tiêu

Ô số lần làm chuẩn hóa 0 thành 1. FAIL cũ không chứng minh lưu 0; R3 đãBLOCKED đúng điều kiện chưa đưa được 0 quaLưu.

Căn cứ:UC012; tham chiếu{"UC012": {"pdfPage": 50, "printedPage": 48}}. Expected cũ:Không lưu; thông báo tại trường 'Số lần làm tối đa' nêu phải ≥ 1

Bằng chứng: [../SELENIUM_REVIEW_CORRECTIONS_2026-11-16_R3/DINH_CHINH.md](../SELENIUM_REVIEW_CORRECTIONS_2026-11-16_R3/DINH_CHINH.md).

### ASG_016 — Hạn nộp ở quá khứ: Lỗi xác nhận

Publish khi hạn đã qua vẫn được; thuộc cùng kiểm soát hạn mở bài UC013.

Giới hạn: Đã tái hiện publish nháp hết hạn; chưa chạy lại riêng tạo-mới-với-hạn-quá-khứ trong lượt R4. Bằng chứng đường tạo mới còn thuộc R2, không tuyên bố bước đó chạy mới.

Căn cứ:UC012; tham chiếu{"UC012": {"pdfPage": 50, "printedPage": 48}}. Expected cũ:Cảnh báo/từ chối

Bằng chứng: [evidence/semantic/publish-expired-direct/result.json](evidence/semantic/publish-expired-direct/result.json).

### ASG_017 — Nháp → Mở bài tập (có hộp xác nhận): Lỗi xác nhận

Xuất bản nháp trực tiếp, không hộp xác nhận như UC013.

Căn cứ:UC013; tham chiếu{"UC013": {"pdfPage": 53, "printedPage": 51}}. Expected cũ:Trạng thái Mở; HV thấy bài

Bằng chứng: [evidence/semantic/publish-expired-direct/result.json](evidence/semantic/publish-expired-direct/result.json).

### ASG_018 — Mở bài khi hạn nộp đã qua: Lỗi xác nhận

Nháp hết hạn vẫn PUBLISHED, không buộc cập nhật hạn.

Căn cứ:UC013; tham chiếu{"UC013": {"pdfPage": 53, "printedPage": 51}}. Expected cũ:Yêu cầu cập nhật hạn nộp trước khi mở

Bằng chứng: [evidence/semantic/publish-expired-direct/result.json](evidence/semantic/publish-expired-direct/result.json).

### ASG_021 — Khóa → Mở lại: Lỗi xác nhận

CLOSED không có mở lại; PATCH trả 400. Đối chứng bài CLOSED còn hạn trong probe manual.

Căn cứ:UC013/14; tham chiếu{"UC013": {"pdfPage": 53, "printedPage": 51}, "UC014": {"pdfPage": 55, "printedPage": 53}}. Expected cũ:Trạng thái Mở; HV làm được

Bằng chứng: [evidence/manual/reopen-assignment-api/result.json](evidence/manual/reopen-assignment-api/result.json).

### DO_009 — Bài Đọc: trả lời đủ và lưu: FAIL do test

Nhãn thực làHoàn thành & Nộp phần Đọc. Bấm lưu đượcapple; API có đáp án và điểm 10. Test dừng vì tìm nhãnLưu câu trả lời.

Giới hạn: Chứng minh đáp án được lưu; đường nút này còn tự finalize bài chỉ mộtmodule, thiếu xác nhận là lỗi riêng DO_013.

Căn cứ:UC018; tham chiếu{"UC018": {"pdfPage": 65, "printedPage": 63}}. Expected cũ:Đáp án được ghi nhận

Bằng chứng: [evidence/semantic/module-final-confirm-semantic/result.json](evidence/semantic/module-final-confirm-semantic/result.json).

### DO_010 — Chưa trả lời hết: cảnh báo số câu trống: Lỗi xác nhận

1/4 câu được trả lời vẫn nộp thẳng, không cảnh báo 3 câu trống; API 1 answer,2.5/10.

Căn cứ:UC018/19; tham chiếu{"UC018": {"pdfPage": 65, "printedPage": 63}, "UC019": {"pdfPage": 67, "printedPage": 65}}. Expected cũ:Cảnh báo đúng số câu còn trống

Bằng chứng: [evidence/semantic/unanswered-waited/result.json](evidence/semantic/unanswered-waited/result.json).

### DO_011 — Bài Nghe: phát audio + chọn đáp án: FAIL do test

Audio cócurrentTime>0; thao tácHoàn thành & Nộp phần Nghe lưuapple, tự chấm 10. Test đòi nhãnLưu câu trả lời.

Giới hạn: Quan sát ban đầu cóparent IN_PROGRESS giữa requestmodule vàfinal; chỉ dùng trạng thái cuối/network khi kết luận.

Căn cứ:UC019; tham chiếu{"UC019": {"pdfPage": 67, "printedPage": 65}}. Expected cũ:Audio phát được; đáp án lưu

Bằng chứng: [evidence/auto-independent/listening-save/result.json](evidence/auto-independent/listening-save/result.json).

### DO_013 — Nộp bài: hộp thoại xác nhận → Xác nhận: Lỗi xác nhận

Bài Reading mộtmodule sau nộp tự gửifinal-submit và chuyển SUBMITTED không qua hộp xác nhận UC021.

Căn cứ:UC021; tham chiếu{"UC021": {"pdfPage": 71, "printedPage": 69}}. Expected cũ:Trạng thái Đã nộp; ghi thời gian nộp; chuyển trang kết quả nộp

Bằng chứng: [evidence/semantic/module-final-confirm-semantic/result.json](evidence/semantic/module-final-confirm-semantic/result.json).

### DO_014 — Nộp bài: Hủy xác nhận: Lỗi xác nhận

Cùng đường nộp không có xác nhận nên người dùng không có bướcHủy; không phải nútHủy đã được bấm rồi hỏng.

Căn cứ:UC021; tham chiếu{"UC021": {"pdfPage": 71, "printedPage": 69}}. Expected cũ:Quay lại màn làm bài, bài chưa nộp

Bằng chứng: [evidence/semantic/module-final-confirm-semantic/result.json](evidence/semantic/module-final-confirm-semantic/result.json).

### DO_019 — Làm lại: lần = max-1, = max (nút bị vô hiệu): FAIL do test

CTA bật làXem kết quả bài nộp tốt nhất; bấm mở bài đã nộp. API từ chối lượt 3=400, sốlượt vẫn 2.

Căn cứ:UC022; tham chiếu{"UC022": {"pdfPage": 74, "printedPage": 72}}. Expected cũ:Còn lượt: làm lại được; hết lượt: nút disabled + thông báo

Bằng chứng: [evidence/auto-independent/attempt-limit-cta/result.json](evidence/auto-independent/attempt-limit-cta/result.json).

### GRD_008 — AI hỗ trợ chấm Viết: highlight lỗi, giải thích, điểm đề xuất: FAIL do test

UI cóDuyệt/Từ chối; bấm thật, API annotation chuyển ACCEPTED rồi REJECTED; điểm đề xuất 3.5. Selector.ts d-btn-review-accept cũ không khớp.

Giới hạn: Có lần kết quảAI không cập nhật đầy đủ cho tớiF5; theo dõi riêng lỗi refresh. Test cũng phải xétannotations có tồn tại, không luôn bắt một nút khiAI không đưa chú thích.

Căn cứ:UC025; tham chiếu{"UC025": {"pdfPage": 82, "printedPage": 80}}. Expected cũ:Hiển thị kết quả AI; GV chấp nhận/điều chỉnh/bác bỏ được

Bằng chứng: [evidence/ai-visible/ai-visible-readback/result.json](evidence/ai-visible/ai-visible-readback/result.json).

### GRD_011 — AI hỗ trợ chấm Nói: transcript + IPA + điểm đề xuất: FAIL do test

UI có transcript, điểm 7.9 và phiên âm/ˈɪn.trə.stɪŋ/,/kəˌmjuː.nɪˈkeɪ.ʃən/. Test bắt literal chữIPA nên báoFAIL.

Giới hạn: Kết quả được đọc sau tải lại; cần tách vấn đề tự refreshAI khỏi nhận định không có phiên âm.

Căn cứ:UC026; tham chiếu{"UC026": {"pdfPage": 85, "printedPage": 83}}. Expected cũ:Hiển thị transcript, từ sai kèm IPA, điểm đề xuất

Bằng chứng: [evidence/ai-visible/ai-visible-readback/result.json](evidence/ai-visible/ai-visible-readback/result.json).

### SCR_002 — Giáo viên xem điểm cả lớp; lọc theo bài/khoảng thời gian: Lỗi xác nhận

Màn sổ điểm không có lọc ngày; UC029 có lọc khoảng thời gian.

Căn cứ:UC029; tham chiếu{"UC029": {"pdfPage": 94, "printedPage": 92}}. Expected cũ:Dữ liệu đúng bộ lọc

Bằng chứng: [evidence/auto-independent/teacher-progress/result.json](evidence/auto-independent/teacher-progress/result.json).

Bằng chứng: [evidence/semantic/progress-assignment-filter/result.json](evidence/semantic/progress-assignment-filter/result.json).

### SCR_004 — Điều chỉnh điểm kèm lý do; lưu lịch sử: FAIL do test

Ô lý do xuất hiện sau bấmLưu. Nhập lý do, xác nhận:5→6, change-logs cónote đúng; test tìm ô trước mởmodal.

Căn cứ:UC030; tham chiếu{"UC030": {"pdfPage": 97, "printedPage": 95}}. Expected cũ:Cập nhật; lịch sử sửa đổi được lưu; điểm tổng cập nhật

Bằng chứng: [evidence/semantic/grade-adjustment-semantic/result.json](evidence/semantic/grade-adjustment-semantic/result.json).

### SCR_005 — Điều chỉnh điểm ngoài khoảng / thiếu lý do: FAIL do test

Điểm 6 với lý do trống chưa được lưu, nút xác nhận disabled và điểm còn 5. Sau bổ sung lý do mới lưu 6. Test đòi thông báo lỗi trong DOM ở sai giai đoạn.

Giới hạn: Đã kiểm riêng lý do trống. Không dùng kết quả này đại diện mọi biên điểm ngoài khoảng.

Căn cứ:UC030; tham chiếu{"UC030": {"pdfPage": 97, "printedPage": 95}}. Expected cũ:Báo lỗi, không cập nhật

Bằng chứng: [evidence/semantic/grade-adjustment-semantic/result.json](evidence/semantic/grade-adjustment-semantic/result.json).

### RES_001 — Học viên xem kết quả học tập (biểu đồ, TB kỹ năng, % hoàn thành): Lỗi xác nhận

Học viên mởanalytics bị từ chối quyền dù đã có bài Reading hoàn thành.

Căn cứ:UC031; tham chiếu{"UC031": {"pdfPage": 100, "printedPage": 98}}. Expected cũ:Có số liệu đúng so với bảng điểm

Bằng chứng: [evidence/auto-independent/student-analytics/result.json](evidence/auto-independent/student-analytics/result.json).

### RES_002 — Chưa có bài được chấm: Lỗi xác nhận

Học viên trống cũng gặp từ chối quyền, không nhận giải thích thiếu dữ liệu; chung nguyên nhân đườnganalytics vớiRES_001.

Căn cứ:UC031; tham chiếu{"UC031": {"pdfPage": 100, "printedPage": 98}}. Expected cũ:Thông báo chưa đủ dữ liệu

Bằng chứng: [evidence/auto-independent/student-analytics/result.json](evidence/auto-independent/student-analytics/result.json).

### RES_006 — Học viên mới thiếu dữ liệu: Lỗi xác nhận

Hồ sơ học viên 0 bài hiển thị—/Cần hỗ trợ, thiếu lời nhắc dữ liệu đánh giá còn hạn chế theo UC033.

Giới hạn: Đã mở drawer, nhưng có dấu hiệu tải lịch sử chưa ổn định; bằng chứng chắc nhất vẫn là kết quả chờ 10 s của R2. Không coi dòngĐang tải là đã tải xong.

Căn cứ:UC033; tham chiếu{"UC033": {"pdfPage": 106, "printedPage": 104}}. Expected cũ:Nhắc dữ liệu hạn chế

Bằng chứng: [evidence/semantic/progress-assignment-filter/result.json](evidence/semantic/progress-assignment-filter/result.json).

### RES_007 — Theo dõi tiến độ lớp: % hoàn thành, chưa nộp, nộp muộn: Có lỗi thật, mô tả/test sai một phần

Tab thực tênDanh sách Bài tập có tồn tại; test tìm chính xácBài tập nên dừng sai. Tuy vậy chưa thấy bộ lọc tiến độ theo bài cụ thể như UC034.

Giới hạn: Không kết luận tính toán% sai. Muốn nghiệm thu toàn UC034 cần đối chiếu riêng tỷ lệ/chưa làm/nộp muộn và lọc bài.

Căn cứ:UC034; tham chiếu{"UC034": {"pdfPage": 109, "printedPage": 107}}. Expected cũ:Số liệu khớp dữ liệu nộp bài

Bằng chứng: [evidence/semantic/progress-assignment-filter/result.json](evidence/semantic/progress-assignment-filter/result.json).

### RES_008 — Dashboard Quản lý hiển thị chỉ số tổng: Lỗi xác nhận

Báo cáo có sốlớp/tỷlệ/điểm/chờchấm nhưng thiếu tổnguser/tổngbàinộp/phổđiểm nêu UC035.

Giới hạn: Các số tổng thay đổi theo fixture, không dùng biến động số liệu để kết luận sai phép tính.

Căn cứ:UC035; tham chiếu{"UC035": {"pdfPage": 112, "printedPage": 110}}. Expected cũ:Có số user/lớp/bài nộp/phổ điểm

Bằng chứng: [evidence/auto-independent/admin-reports/result.json](evidence/auto-independent/admin-reports/result.json).

### RES_009 — Lọc theo thời gian không có dữ liệu: Lỗi xác nhận

Lọc 1990 vẫn hiển thị các lớp và các tỷlệ 0%, không thông báo thiếu dữ liệu/hướng dẫn mở rộng UC035.

Căn cứ:UC035; tham chiếu{"UC035": {"pdfPage": 112, "printedPage": 110}}. Expected cũ:Thông báo chưa có dữ liệu + hướng dẫn mở rộng lọc

Bằng chứng: [evidence/auto-independent/admin-reports/result.json](evidence/auto-independent/admin-reports/result.json).

### RES_010 — Xuất báo cáo: FAIL do test

Có nútXuất báo cáo(CSV), tải đượcfile 880 bytes có BOM và dònglớpfixture. Regex test không chấp nhận hậu tố(CSV).

Giới hạn: Chỉ bác bỏ nhận định không có/tải đượcfile. Chưa nghiệm thu toàn bộ số liệu CSV: đối chiếu API đọc sau có tỷlệ khác và chạy cleanup đồng thời; cần đối chiếu đúngsnapshot/bộlọc. Header cóchuỗiENGLIS开放 cần rà riêng.

Căn cứ:UC035; tham chiếu{"UC035": {"pdfPage": 112, "printedPage": 110}}. Expected cũ:Tải được file đúng số liệu

Bằng chứng: [evidence/semantic/admin-export-semantic/result.json](evidence/semantic/admin-export-semantic/result.json).

### NFR_001 — Biểu mẫu có nhãn, trường bắt buộc, thông báo lỗi bằng chữ: Lỗi xác nhận

Email/Mật khẩu cólabel nhưng không có dấu bắt buộc nhìn thấy trênlogin, trong khiHTMLrequired=true. USA01 yêu cầu dấu nhận biết.

Giới hạn: Chỉ xác nhận nhánhlogin; test đã dừng sớm, không coi cả 4 form đều có cùng lỗi.

Căn cứ:USA01; tham chiếu{"USA01": {"pdfPages": [114, 115], "section": "4.1 Usability"}}. Expected cũ:Đủ label hiển thị; lỗi chỉ rõ trường/nguyên nhân

Bằng chứng: [evidence/auto-independent/required-labels/result.json](evidence/auto-independent/required-labels/result.json).

### NFR_004 — Nút hành động Lưu/Hủy/Xóa/Sửa có tên gọi thống nhất giữa các màn: FAIL do test

Lưu nháp bài, Giao bài, Lưu tài khoản, Lưu&Gửi điểm có tác dụng khác; test bắt mọi màn đúng 1 nútLưu và cùng nguyên văn là quá chặt so với USA04.

Giới hạn: Chưa nghiệm thu hết mọi cặp cùng hành động/biểu tượng; không có căn cứ gọi toàn hệ thống nhất quán tuyệt đối.

Căn cứ:USA04; tham chiếu{"USA04": {"pdfPages": [114, 115], "section": "4.1 Usability"}}. Expected cũ:Cùng một hành động dùng cùng một tên gọi ở cả 4 màn (ví dụ luôn là 'Lưu', không lẫn 'Cập nhật'/'Submit'); không màn nào dùng tên khác cho cùng hành động

Bằng chứng: [evidence/auto-independent/action-names/result.json](evidence/auto-independent/action-names/result.json).

### NFR_006 — Nhãn trạng thái nghiệp vụ cùng ý nghĩa thì hiển thị giống nhau: Chưa đủ căn cứ

Danh sáchBị khóa, drawerTạm khóa(Blocked) cùngenum LOCKED. Có khác chữ, chưa chứng minh khác ý nghĩa trạng thái; sochuỗi nguyên văn chưa đủ kết luận lỗi chức năng.

Giới hạn: Có thể ghi cải thiện thuật ngữ/nhất quán nhãn nếu chốt bộnhãn. Khác BUG-06 LOCKED→Nghỉ phép là sai ý nghĩa đã xác nhận.

Căn cứ:USA04; tham chiếu{"USA04": {"pdfPages": [114, 115], "section": "4.1 Usability"}}. Expected cũ:Cùng một trạng thái có cùng chữ và kiểu hiển thị ở danh sách và chi tiết; trạng thái khác nhau có chữ khác nhau

Bằng chứng: [evidence/auto-independent/status-labels/result.json](evidence/auto-independent/status-labels/result.json).

### NFR_009 — Danh sách rỗng có thông báo + xóa điều kiện lọc: FAIL do test

USA06 yêu cầu có thể xóa điều kiện, không bắt một nút tênXóa bộ lọc. Xóa nội dung ô tìm đã khôi phục 3 danh sách.

Căn cứ:USA06; tham chiếu{"USA06": {"pdfPages": [114, 115], "section": "4.1 Usability"}}. Expected cũ:Hiển thị thông báo rỗng; Xóa bộ lọc khôi phục danh sách

Bằng chứng: [evidence/auto-independent/empty-search/result.json](evidence/auto-independent/empty-search/result.json).

## Thống kê manual và các giới hạn còn lại

Bảngmanual 28 dòng cóP0=6,P1=13,P2=9,P3=0; phần tổng ghiP0=5,P1=13,P2=9,P3=1. Con số 45 phảnánh không có 45IDđộc lập để kiểm đếm; báo cáo này dùng tiêu chí tách phát biểu ghi rõ, không tuyên bố con sốmanualđúng. Các nhóm 01/02/03/14/16/17/21 trộn nhiều phát biểu. BUG15 và phần CLOSED củaBUG17 trùng; nhiều caautocùngmộtlỗi nên sốcaFAILkhácsốbug.

Các vùng chưa đủ: username độc lập/500, ScheduleBuilder crash, byte-limitfile, công thức điểm được duyệt, trace/tokenAI<20, nghiệm thu CSV đúngbộlọc/snapshot, bộnhãn LOCKED và cậpnhật UIAIkhôngF5. Không có lần chạy nào không gặp 403 được dùng để khẳng định mọi môi trường đã sửa.

ASG016 dùng bằng chứng R4 nhápquáhạn và R2 tạomớiquáhạn; RES006 dựa cả bằng chứng chờ R2 vì drawer R4 còn dấu tải lịch sử. Những ca này không được trình bày là đã thực thi lại mọi bước gốc.

CácPASS cũ bị rút giá trị nghiệm thu ở R3 vẫn giữ đính chính:ASG005/006/007/008/010,CLS003,TCHR003,DO023. ASG009 trước đóBLOCKED sainhánh, đã sửa mục tiêu. R4 không phục hồiPASS hoặc ghép số liệu thành một lượt 170 mới.

BUG28/#363 chỉ rà đề nghị trong tài liệu, giữđóng theo yêu cầu trước. #155/#156 không mở lại. Vẫn cần quyết định yêu cầu trước khi giao task “bắt mã tự sinh”, “chia 4”, “ẩnđiểmthô” hoặc bỏtimer.

## Cleanup và bằng chứng

- manual: 28 probes; {'DELETED': 404, 'ARCHIVED': 1}; errors=0; cònCREATED/RESERVED=0; ARCHIVEDids=[150].

- auto-independent: 23 probes; {'DELETED': 24, 'ARCHIVED': 1}; errors=0; cònCREATED/RESERVED=0; ARCHIVEDids=[153].

- followup: 3 probes; {'DELETED': 13}; errors=0; cònCREATED/RESERVED=0; ARCHIVEDids=[].

- semantic: 7 probes; {'DELETED': 18, 'ARCHIVED': 1}; errors=0; cònCREATED/RESERVED=0; ARCHIVEDids=[158].

- ai-visible: 1 probes; {'DELETED': 14, 'ARCHIVED': 1}; errors=0; cònCREATED/RESERVED=0; ARCHIVEDids=[160].

ARCHIVED vẫn tồn tại. API 409 do lịch sử thì chuyểnCOMPLETEDvà ghijournal, không tự xóaDB. Không dùngcleanup.errorsrỗng để nói đãxóasạch. Các ảnh/logtrongthưmục là bằngchứngtạithờiđiểmchạy; dữliệu thử đãcleanup nênURLfixturekhôngcòn mởlại được. Credential/tokenđãche; bảntextchia sẻ ẩnemailngoàifixture.

## Đề xuất giao việc

1. Sửa test cho 13 mã FALSE_TEST trước khi dùng số FAIL lập kế hoạch.
2. Giữ task lỗi xác nhận và viết đúng triệu chứng; gộp trùng theo chức năng.
3. Chuyển đề xuất UX/chính sách sang việc cần chốt; chưa đóng các mục không tái hiện như đã chắc lỗi ảo.
4. Kiểm các vùng chưa đủ nêu trên rồi mới quyết định issue/đóng issue.
