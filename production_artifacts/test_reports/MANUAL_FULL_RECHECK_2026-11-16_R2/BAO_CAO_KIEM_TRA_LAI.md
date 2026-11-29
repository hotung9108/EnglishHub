# Kiểm tra lại manual và toàn bộ Selenium – lượt 2

Kết quả gốc Selenium: {"PASSED": 115, "FAILED": 38, "BLOCKED": 15, "SKIPPED": 2}. Đủ 170 ca; probe manual: 26.

Kết quả gốc được giữ nguyên. Các kỳ vọng khác file đã chốt được giải thích riêng; FAILED không đồng nghĩa tự động có lỗi sản phẩm. Không thay đổi sản phẩm hoặc đóng/mở issue. BUG-28 giữ loại khỏi phạm vi.

## Khác biệt yêu cầu và mức chắc chắn

So với báo cáo srs-reviewed trước: [{"id": "PROF_009", "previous": "FAILED", "current": "BLOCKED"}, {"id": "DO_017", "previous": "BLOCKED", "current": "SKIPPED"}, {"id": "GRD_012", "previous": "BLOCKED", "current": "SKIPPED"}]

Ngoài probe manual chính, đã chạy2 kiểm tra bổ sung trên UI hồ sơ cá nhân và API sĩ số149/150/151. Kết quả chi tiết nằm trong supplementalProfileRun của JSON.

- **LOGOUT_001:** Kỳ vọng test cũ: yêu cầu toast đăng xuất, trong khi file đã chốt nói không cần. Không tính riêng thiếu toast là lỗi sản phẩm.
- **PROF_004:** Ca cũ giả định tên tối đa 100 ký tự. Đã kiểm UI bổ sung theo giới hạn 2–50: NOT_REPRODUCED. Xem agreed-profile-validation; giữ nguyên kết quả gốc của ca 100 ký tự.
- **PROF_009:** Đã có quy tắc >=8 ký tự, có chữ hoa và số. Kiểm UI bổ sung mật khẩu7 ký tự/thiếu chữ hoa/thiếu số và đăng nhập: NOT_REPRODUCED. BLOCKED gốc do test cũ chưa cập nhật.
- **PROF_010:** Đã kiểm UI bổ sung đổi mật khẩu hợp lệ8 ký tự và đăng nhập thật: NOT_REPRODUCED. Giữ nguyên BLOCKED gốc của bộ test cũ.
- **MEM_004:** Đã có giới hạn150 trong file đã chốt. Kiểm bổ sung API ở149/150/151: REPRODUCED. Giữ nguyên BLOCKED gốc do test cũ chưa cập nhật.
- **ASG_009:** Đã có giới hạn tiêu đề200 trong file đã chốt. Đã kiểm bổ sung API ở199/200/201; chưa thay thế kiểm UI. BLOCKED gốc là do test cũ chưa cập nhật.
- **ASG_011:** Test dừng vì UI tự đổi0 thành1, trước khi kiểm việc lưu. Chưa có căn cứ SRS bắt buộc giữ nguyên0 trên ô nhập; riêng assertion này chưa chứng minh lỗi sản phẩm.
- **GRD_011:** Fixture Speaking của bộ này là âm tone tổng hợp3 giây, không phải lời nói tiếng Anh. Thiếu transcript/IPA trên âm tone chưa chứng minh AI xử lý sai bản ghi nói hợp lệ; cần bản ghi tiếng Anh để kiểm đúng tiền điều kiện.

**BUG-27:** Báo cáo trước gọi chênh lệch công thức là lỗi xác nhận quá mạnh. Manual đề xuất trung bình đều, nhưng hai nguồn đã chọn chưa chốt công thức chi tiết. Lượt này phân biệt chênh lệch thực tế với căn cứ yêu cầu.

## Từng nhóm manual

### [BUG-01 – issue #336](https://github.com/hotung9108/EnglishHub/issues/336)

**Tái hiện được**. Reset học viên và giáo viên đều gửi PUT /admin/users/{id} và nhận 400. Mật khẩu mới đăng nhập 401, mật khẩu cũ 200. Hiện tại UI báo “Không có dữ liệu để cập nhật”, khác chi tiết manual cũ nói báo thành công.

**reset-student: REPRODUCED**

Đã bấm reset và ghi phản hồi UI/API; đăng nhập mật khẩu mới HTTP 401, mật khẩu cũ HTTP 200. Không mặc định UI báo thành công.

1. Admin mở hồ sơ học viên fixture → Bảo mật → Đặt lại mật khẩu.
2. Nhập mật khẩu mới hợp lệ, bấm Xác nhận.
3. Đọc request cập nhật; thử đăng nhập API bằng mật khẩu mới và mật khẩu cũ.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\reset-student`.

**reset-teacher: REPRODUCED**

Mật khẩu mới HTTP 401; cũ HTTP 200.

1. Admin mở hồ sơ giáo viên fixture → Bảo mật.
2. Nhập mật khẩu mới hợp lệ, bấm Lưu mật khẩu mới.
3. Thử đăng nhập bằng mật khẩu mới và cũ.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\reset-teacher`.


Căn cứ yêu cầu:

- UC003: trang PDF **24**, trang in **22**.
- UC004: trang PDF **27**, trang in **25**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Khi tạo hoặc đổi lại mật khẩu: tối thiểu **8 ký tự**, có **chữ hoa và số**. Không tự thêm điều kiện bắt buộc chữ thường/ký tự đặc biệt từ tài liệu này.
- Câu “mật khẩu nhập lại không được trùng” đang được hỏi lại để xác định đối tượng so sánh; chưa dùng làm quy tắc kiểm tra cho ô xác nhận.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-02 – issue #337](https://github.com/hotung9108/EnglishHub/issues/337)

**Tái hiện được**. Đặt specialization fixture qua API rồi tìm đúng giáo viên trên UI: chuyên môn thật không xuất hiện; badge TESOL/IELTS vẫn hiện. Đây là lỗi dữ liệu hiển thị. Quyền giáo viên tự sửa chuyên môn vẫn là vấn đề riêng.

**teacher-specialization: REPRODUCED**

Danh sách không hiển thị chuyên môn fixture; kiểm ảnh/badge TESOL/IELTS. Quyền GV tự sửa là yêu cầu riêng.

1. Admin đặt specialization khác TESOL/IELTS cho giáo viên fixture qua API.
2. Mở danh sách Giáo viên, tìm đúng email fixture, đối chiếu chuyên môn hiển thị với API.
3. Mở hồ sơ cá nhân của Giáo viên, xem trường chuyên môn có sửa được không.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-specialization`.


Căn cứ yêu cầu:

- UC003: trang PDF **24**, trang in **22**.
- UC006: trang PDF **33**, trang in **31**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Họ tên tối thiểu **2**, tối đa **50 ký tự** khi tạo/cập nhật hồ sơ; không áp giới hạn giả định 100 ký tự. Quyền tự sửa chuyên môn của Giáo viên vẫn chưa được tài liệu này chốt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-03 – issue #338](https://github.com/hotung9108/EnglishHub/issues/338)

**Tái hiện được**. Không tìm thấy đường sửa trên hai màn chi tiết hồ sơ đã khảo sát; STDT_003 cũng dừng tại nút sửa. Kiểm API họ tên 1/2/50/51 cho kết quả riêng, không dùng nó để suy UI đã hỗ trợ sửa.

**edit-profile-controls: REPRODUCED**

Đã ghi nút ở hai hồ sơ; thiếu đường sửa được xác nhận trong phạm vi màn chi tiết đã mở, chưa khẳng định mọi đường toàn hệ thống.

1. Admin mở đúng hồ sơ học viên và giáo viên fixture.
2. Ghi toàn bộ nút/link thao tác hiển thị để xác định đường chỉnh sửa.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\edit-profile-controls`.

**profile-name-boundaries: NOT_REPRODUCED**

Đã kiểm biên tên trực tiếp vớiAPI theo giới hạn2–50; ghi kết quả riêng với việc thiếu nút sửaUI.

1. Admin tạo học viên fixture riêng.
2. PUT họ tên lần lượt dài1,2,50,51 ký tự và GET đọc lại.
3. Đối chiếu quy tắc2–50 ký tự đã chốt; không suy từ API thành validationUI.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\profile-name-boundaries`.

**agreed-profile-validation: NOT_REPRODUCED**

Kiểm bổ sung trực tiếp UI hồ sơ cá nhân theo file đã chốt; phân biệt với API Admin sửa hồ sơ. Mỗi đổi mật khẩu được kiểm bằng đăng nhập thật.

1. Dùng tài khoản Admin fixture riêng mở Hồ sơ cá nhân.
2. Nhập tên dài1,2,50,51 ký tự, lưu và đọc API; đối chiếu giới hạn2–50.
3. Đổi mật khẩu:7 ký tự, thiếu chữ hoa, thiếu số, hợp lệ8 ký tự; đối chiếu đăng nhập bằng mật khẩu mới/cũ.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\agreed-extra-recheck-20261116-r2\agreed-profile-validation`.

- Auto `STDT_003`: **FAILED**. TimeoutError: Missing action /^(Chỉnh sửa|Sửa thông tin|Edit Profile|Edit)$/i
Wait timed out after 10142ms

Căn cứ yêu cầu:

- UC006: trang PDF **33**, trang in **31**.
- UC007: trang PDF **36**, trang in **34**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Họ tên tối thiểu **2**, tối đa **50 ký tự**; kiểm tra và lưu nhất quán ở hồ sơ giáo viên/học viên. Các giá trị biên cần kiểm: 1, 2, 50, 51 ký tự.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-04 – issue #339](https://github.com/hotung9108/EnglishHub/issues/339)

**Cần quyết định yêu cầu**. Hai email khác nhau với cùng trường username bổ sung đều được tạo, nhưng dữ liệu đọc lại không có username độc lập. Chưa chứng minh lưu trùng username hoặc 500. Cần xác định trường định danh được hệ thống hỗ trợ.

**username-contract: NEEDS_SPEC**

Kiểm hợp đồng username riêng: nếu response không lưu username thì hai POST 2xx không chứng minh có hai username trùng. Cần chốt định danh độc lập.

1. Admin tạo hai tài khoản fixture có email khác nhau và cùng trường username bổ sung.
2. Đọc lại tài khoản, kiểm trường username có thực sự được hỗ trợ/lưu hay không.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\username-contract`.


Căn cứ yêu cầu:

- UC004: trang PDF **27**, trang in **25**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-05 – issue #340](https://github.com/hotung9108/EnglishHub/issues/340)

**Không tái hiện trong ca đã thử**. Hai học viên khác email được gán cùng studentCode: lần đầu 200, lần hai 409; đã có chống trùng. Cho nhập mã tay tự nó chưa vi phạm PDF; chính sách tự sinh/format vẫn cần quyết định.

**student-code: NOT_REPRODUCED**

Mã nhập tay chưa tự là lỗi. Gán mã trùng: lần đầu HTTP 200, lần hai HTTP 409; đối chiếu dữ liệu đọc lại trước kết luận.

1. Admin mở form thêm học viên, xem mã có cho nhập tay.
2. Đặt cùng studentCode cho hai học viên fixture khác email; đọc lại dữ liệu.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\student-code`.


Căn cứ yêu cầu:

- UC007: trang PDF **36**, trang in **34**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-06 – issue #341](https://github.com/hotung9108/EnglishHub/issues/341)

**Tái hiện được**. API xác nhận giáo viên LOCKED nhưng danh sách hiện Nghỉ phép/On Leave. Đã mở khóa fixture sau kiểm tra. NFR_006 là kiểm nhãn tài khoản chung, chỉ là bằng chứng bổ sung.

**teacher-locked-badge: REPRODUCED**

API LOCKED nhưng danh sách ghi Nghỉ phép/On Leave.

1. Admin khóa giáo viên fixture; xác nhận status LOCKED bằng API.
2. Tìm đúng email tại danh sách giáo viên, ghi nhãn trạng thái.
3. Mở khóa fixture sau khi kiểm tra.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-locked-badge`.

- Auto `NFR_006`: **FAILED**. AssertionError: Same account status must have the same text in list/detail

Căn cứ yêu cầu:

- UC006: trang PDF **33**, trang in **31**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-07 – issue #342](https://github.com/hotung9108/EnglishHub/issues/342)

**Tái hiện được**. Khi giáo viên LOCKED, tạo lớp trả 201 và cập nhật teacherId trả 200; đọc lại lớp xác nhận lưu giáo viên bị khóa. CLS_006 PASS chỉ xét picker, không phủ nhận kết quả API này.

**assign-locked-teacher: REPRODUCED**

Giáo viên LOCKED: tạo lớp HTTP 201, đổi phụ trách HTTP 200; có dữ liệu đọc lại.

1. Admin khóa giáo viên fixture.
2. Gửi POST tạo lớp với teacherId giáo viên LOCKED; đọc lại lớp nếu được tạo.
3. Gửi PUT đổi teacherId của lớp fixture sang giáo viên LOCKED; đọc lại rồi khôi phục.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\assign-locked-teacher`.

- Auto `CLS_006`: **PASSED**. 

Căn cứ yêu cầu:

- UC008: trang PDF **38**, trang in **36**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-08 – issue #343](https://github.com/hotung9108/EnglishHub/issues/343)

**Cần quyết định yêu cầu**. Đã khảo sát form tạo lớp. Yêu cầu bắt buộc mã lớp tự sinh/format ENG-[NĂM]-[SỐ] chưa có trong PDF hoặc file đã chốt. Không kết luận có lỗi chỉ vì thấy ô nhập. Đây là đề xuất/chính sách cần thống nhất, chưa phải lỗi đã xác nhận theo đặc tả.

**class-code-and-schedule: OBSERVED**

Đã khảo sát form và lịch thật. Cho nhập mã/lưu lịch dạng text không tự là lỗi; thiếu quy tắc mã tự sinh và bước gây crash cụ thể.

1. Admin mở form tạo lớp, ghi ô Mã lớp có cho nhập.
2. Điền tên fixture, sang bước lịch/giáo viên; ghi bộ chọn lịch, ngày và lỗi trình duyệt.
3. Không lưu lớp nếu chỉ khảo sát giao diện.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\class-code-and-schedule`.


Căn cứ yêu cầu:

- UC008: trang PDF **38**, trang in **36**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-09 – issue #344](https://github.com/hotung9108/EnglishHub/issues/344)

**Tái hiện được**. Màn Cài đặt lớp đã khảo sát không có thao tác đổi giáo viên; API PUT teacherId đổi được và đọc lại đúng. Đã khôi phục giáo viên ban đầu. Phạm vi xác nhận là đường UI này, không khẳng định mọi route khác đều thiếu.

**change-class-teacher: REPRODUCED**

Đã ghi đường UI và kiểm API đổi giáo viên; kết luận thiếu UI chỉ trong màn Cài đặt đã khảo sát.

1. Admin mở lớp fixture đã có giáo viên A.
2. Xem tab Cài đặt và các nút để tìm thao tác đổi giáo viên.
3. Kiểm tra API PUT đổi sang GV B rồi khôi phục A.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\change-class-teacher`.


Căn cứ yêu cầu:

- UC008: trang PDF **38**, trang in **36**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-10 – issue #345](https://github.com/hotung9108/EnglishHub/issues/345)

**Kiểm tra được một phần**. Mở được form và bộ cấu hình lịch, đã lưu trạng thái/console. Manual chưa có chuỗi thao tác hoặc lỗi cụ thể để tái hiện “thường xuyên lỗi”. Không coi lưu lịch dạng chuỗi là lỗi hoặc tự bỏ chức năng.

**class-code-and-schedule: OBSERVED**

Đã khảo sát form và lịch thật. Cho nhập mã/lưu lịch dạng text không tự là lỗi; thiếu quy tắc mã tự sinh và bước gây crash cụ thể.

1. Admin mở form tạo lớp, ghi ô Mã lớp có cho nhập.
2. Điền tên fixture, sang bước lịch/giáo viên; ghi bộ chọn lịch, ngày và lỗi trình duyệt.
3. Không lưu lớp nếu chỉ khảo sát giao diện.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\class-code-and-schedule`.


Căn cứ yêu cầu:

- UC008: trang PDF **38**, trang in **36**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-11 – issue #346](https://github.com/hotung9108/EnglishHub/issues/346)

**Tái hiện được**. Giáo viên chủ lớp → Quản lý thành viên → Thêm học viên vào lớp. Modal gọi GET /admin/users và nhận 403. Đây là kiểm đúng vai trò Giáo viên, khác MEM_001 chạy Admin.

**teacher-add-student: REPRODUCED**

Giáo viên chủ lớp gọi /admin/users và nhận 403 khi mở chọn học viên.

1. Giáo viên chủ lớp mở chi tiết lớp của mình.
2. Chọn Thêm học viên/Chọn học viên có sẵn.
3. Đọc network tải danh sách ứng viên và nội dung lỗi trên modal.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-add-student`.


Căn cứ yêu cầu:

- UC009: trang PDF **41**, trang in **39**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-12 – issue #347](https://github.com/hotung9108/EnglishHub/issues/347)

**Tái hiện được**. Đã dùng fixture ngoài trang đầu 100, API tìm chính xác vẫn có người đó. Modal chỉ tải 100 bản ghi rồi không tìm thấy email mục tiêu. Các lần thử trước bị vướng thời điểm input đang tải được giữ riêng; kết luận dùng lượt cuối có kiểm chờ dữ liệu.

**picker-beyond-first-100: REPRODUCED**

API tìm chính xác có học viên; modal không tìm thấy vì chỉ tải/lọc100 bản ghi đầu.

1. Tạo đủ tài khoản fixture để tổng ứng viên vượt100 và một học viên fixture không thuộc trang đầu100.
2. Admin mở modal chọn học viên, tìm đúng email mục tiêu; so sánh request/tổng số và kết quả UI.
3. Đọc API tìm chính xác email làm đối chứng; chỉ cleanup tài khoản do lượt chạy tạo.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\picker-beyond-first-100`.

**student-picker-pagination: PARTIAL**

Đã kiểm request/pagination và tìm fixture trên UI. Chỉ kết luận không tìm được ngoài 100 nếu total>100 và xác minh mục tiêu nằm ngoài trang; giới hạn lớp150 không phải tổng tài khoản.

1. Admin mở chọn học viên trong lớp fixture.
2. Đọc request tải ứng viên, pagination và ô tìm kiếm; tìm email fixture chưa có trong lớp.
3. Khảo sát đường chuyển lớp và sức chứa; không tạo hàng trăm tài khoản để giả lập.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\student-picker-pagination`.


Căn cứ yêu cầu:

- UC004: trang PDF **27**, trang in **25**.
- UC009: trang PDF **41**, trang in **39**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Sĩ số tối đa một lớp là **150**. Việc modal chỉ tìm trong 100 học viên đầu có thể ảnh hưởng việc chọn người cho lớp hợp lệ chưa đủ 150; vẫn cần dữ liệu và bằng chứng đúng modal.
- Giới hạn 150 áp dụng **mỗi lớp**, không phải giới hạn tổng số tài khoản học viên của hệ thống.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/190
- https://github.com/hotung9108/EnglishHub/issues/229

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-13 – issue #348](https://github.com/hotung9108/EnglishHub/issues/348)

**Tái hiện được một phần: vượt giới hạn sĩ số**. Modal chuyển lớp mở được trên staging; chưa xác nhận thao tác chuyển thật. Phát hiện riêng khi kiểm ràng buộc đã chốt (không phải bằng chứng nhận xét UX trong manual): Đã kiểm biên sức chứa bằng API trên lớp riêng: chấp nhận 151 học viên; không suy thành kết quả UI chuyển lớp. Lượt thêm thứ151 trả201, đọc lại memberCount=151, trái giới hạn150.

**transfer-modal: OBSERVED**

Đã mở được modal Chuyển lớp trên staging; mô tả không có luồng chuyển lớp trong khảo sát source local không phản ánh đầy đủ bản deploy. Chưa kiểm sức chứa150 hoặc xác nhận chuyển.

1. Admin mở lớp nguồn fixture và chọn Chuyển lớp trên đúng hàng học viên fixture.
2. Quan sát thông tin lớp nguồn/đích, ô tìm kiếm và xác nhận; không chuyển vào lớp có dữ liệu thật.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\transfer-modal`.

**student-picker-pagination: PARTIAL**

Đã kiểm request/pagination và tìm fixture trên UI. Chỉ kết luận không tìm được ngoài 100 nếu total>100 và xác minh mục tiêu nằm ngoài trang; giới hạn lớp150 không phải tổng tài khoản.

1. Admin mở chọn học viên trong lớp fixture.
2. Đọc request tải ứng viên, pagination và ô tìm kiếm; tìm email fixture chưa có trong lớp.
3. Khảo sát đường chuyển lớp và sức chứa; không tạo hàng trăm tài khoản để giả lập.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\student-picker-pagination`.

**agreed-class-capacity: REPRODUCED**

Đã kiểm biên sức chứa bằng API trên lớp riêng: chấp nhận 151 học viên; không suy thành kết quả UI chuyển lớp.

1. Tạo lớp fixture riêng, thêm lần lượt học viên fixture duy nhất.
2. Đối chiếu thêm học viên thứ149,150,151 với giới hạn150 đã chốt; đọc lại danh sách.
3. Chỉ cleanup tài khoản và lớp do lượt này tạo.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\agreed-extra-recheck-20261116-r2\agreed-class-capacity`.

- Auto `MEM_004`: **BLOCKED**. Blocked: Excel ghi nếu có giới hạn; UC009 không quy định giá trị max hoặc quan hệ với metadata Sĩ số. Cần xác nhận giới hạn trước khi sinh dữ liệu biên.

Căn cứ yêu cầu:

- UC009: trang PDF **41**, trang in **39**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Sĩ số tối đa một lớp là **150**, đã chốt. Nếu luồng chuyển lớp được duyệt: không cho lớp đích vượt 150; lớp đích đang 149 có thể nhận 1 học viên hợp lệ, lớp 150 phải từ chối nhận thêm.
- Phạm vi/chính sách chuyển lớp vẫn cần xác định theo phiên bản yêu cầu; tài liệu bổ sung chốt sĩ số, không tự bổ sung toàn bộ luồng chuyển lớp.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-14 – issue #349](https://github.com/hotung9108/EnglishHub/issues/349)

**Tái hiện được**. Chức năng mở và khóa đã tồn tại. Publish đã gửi PATCH200 nhưng không có hộp xác nhận; bài quá hạn cũng được publish 200 mà thiếu yêu cầu cập nhật hạn. Khóa bài và Hủy khóa đều PASS. Không còn mô tả “thiếu hẳn UC013/014”.

- Auto `ASG_017`: **FAILED**. TimeoutError: Missing visible control [role=dialog],.adm-modal,.confirm-dialog,.modal-overlay,.tad-modal-overlay
Wait timed out after 10042ms
- Auto `ASG_018`: **FAILED**. TimeoutError: Missing validation error /hạn|deadline|past|quá hạn/i
Wait timed out after 10160ms
- Auto `ASG_019`: **PASSED**. 
- Auto `ASG_020`: **PASSED**. 

Căn cứ yêu cầu:

- UC013: trang PDF **53**, trang in **51**.
- UC014: trang PDF **55**, trang in **53**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/152

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-15 – issue #350](https://github.com/hotung9108/EnglishHub/issues/350)

**Tái hiện được**. Bài CLOSED còn hạn: gia hạn PUT400, mở lại PATCH400, đọc lại vẫn CLOSED; UI cũng không tìm thấy nút mở lại. Đây là tái hiện đúng reopen về PUBLISHED; không áp yêu cầu CLOSED→DRAFT chưa được chốt.

**reopen-assignment-api: REPRODUCED**

Bài CLOSED còn hạn: gia hạn HTTP 400; mở lại HTTP 400; trạng thái đọc lại CLOSED.

1. Giáo viên tạo và xuất bản bài fixture có hạn ở tương lai.
2. PATCH status=CLOSED rồi thử PUT gia hạn và PATCH status=PUBLISHED.
3. GET đọc trạng thái/hạn thực tế sau mỗi thao tác.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\reopen-assignment-api`.

- Auto `ASG_021`: **FAILED**. TimeoutError: Missing action /^(Mở lại bài tập|Mở bài tập|Reopen Assignment|Open Assignment)$/i
Wait timed out after 10139ms

Căn cứ yêu cầu:

- UC013: trang PDF **53**, trang in **51**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-16 – issue #351](https://github.com/hotung9108/EnglishHub/issues/351)

**Kiểm tra được một phần**. Mở bài có bài nộp ở trang chi tiết nhưng không tìm thấy thao tác Xóa bài tập theo ảnh/log. Chưa đến bước cảnh báo ảnh hưởng và xác nhận xóa; chưa kết luận hành vi cảnh báo/backend sai. PDF UC011 đã có yêu cầu cảnh báo.

- Auto `ASG_003`: **FAILED**. TimeoutError: Missing action /^(Xóa bài tập|Delete Assignment)$/i
Wait timed out after 10080ms

Căn cứ yêu cầu:

- UC011: trang PDF **47**, trang in **45**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-17 – issue #352](https://github.com/hotung9108/EnglishHub/issues/352)

**Không tái hiện trong ca đã thử**. API cập nhật maxSubmissions của bài DRAFT3→4 được; PUBLISHED cũng cập nhật được. Không tái hiện nhận định thiếu hỗ trợ cập nhật nói chung. Chưa kiểm thao tác cập nhật trường này qua UI.

**assignment-update-attempts: NOT_REPRODUCED**

Kiểm chứng riêng khả năng sửa max và tình huống giảm sau một lượt; việc còn0 lượt khi max=1 chưa tự là lỗi.

1. Tạo bài DRAFT maxSubmissions=3.
2. PUT cập nhật thành 4, GET đọc lại; sau xuất bản cập nhật lại 3.
3. Cho học viên nộp một lượt rồi giảm max xuống1; đọc số lượt và bài cũ.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\assignment-update-attempts`.


Căn cứ yêu cầu:

- UC012: trang PDF **50**, trang in **48**.
- UC022: trang PDF **74**, trang in **72**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Số lần làm tối đa lấy theo **cài đặt lúc tạo bài tập**. Không hardcode 3 lượt hoặc tự đặt trần 1000 nếu chưa có yêu cầu khác.
- Quy tắc sửa/giảm giới hạn sau khi có bài nộp chưa được câu trên quyết định; tiếp tục xử lý riêng tại BUG-23.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/76
- https://github.com/hotung9108/EnglishHub/issues/173

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-18 – issue #353](https://github.com/hotung9108/EnglishHub/issues/353)

**Không tái hiện trong ca đã thử**. Xuất CSV từ trang tiến độ lớp đã tải file thật, có BOM UTF-8, header và tên học viên fixture. Chưa kiểm nút xuất tại từng trang bài; đề xuất đặt nút nhanh trên danh sách vẫn là cải tiến riêng. Không kết luận issue cũ#154 đã hết ở mọi route.

**teacher-csv-export: NOT_REPRODUCED**

Đã tải CSV thật, ghi BOM/header và đối chiếu fixture. Không tự suy ra nút xuất ở mọi màn đều hoạt động.

1. Giáo viên chủ lớp mở tiến độ/bảng điểm lớp fixture.
2. Bấm Xuất CSV, đợi file trong thư mục tải xuống riêng tối đa30 giây.
3. Đọc bytes BOM/header và đối chiếu tên học viên fixture trong file.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\teacher-csv-export`.


Căn cứ yêu cầu:

- UC029: trang PDF **94**, trang in **92**.
- UC035: trang PDF **112**, trang in **110**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/154

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-19 – issue #354](https://github.com/hotung9108/EnglishHub/issues/354)

**Kiểm tra được một phần**. API chấp nhận tiêu đề 199/200, từ chối 201 theo giới hạn đã chốt. Chưa kiểm toàn bộ UI/file upload. Điều kiện 20 từ là dành cho AI, được kiểm riêng ở BUG-26; không áp thành giới hạn nộp mọi bài Viết.

**assignment-title-boundary: NOT_REPRODUCED**

Đối chiếu giới hạn tiêu đề200 đã chốt bằng API, không suy ra UI cũng giống API.

1. Tạo bài fixture nháp.
2. Cập nhật tiêu đề có đúng199,200,201 ký tự qua API và đọc lại.
3. Khôi phục tiêu đề fixture sau kiểm tra để cleanup đúng danh tính.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\assignment-title-boundary`.


Căn cứ yêu cầu:

- UC012: trang PDF **50**, trang in **48**.
- UC016: trang PDF **59**, trang in **57**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Tiêu đề tối đa **200 ký tự**; kiểm tra biên 199, 200, 201. Yêu cầu tiêu đề bắt buộc vẫn theo SRS.
- Writing cần tối thiểu **20 từ nếu muốn AI chấm**. Đây là **số từ**, không phải 20 ký tự, và là điều kiện chấm AI; không tự áp thành điều kiện cấm lưu/nộp mọi bài Viết.
- Không giới hạn số lần nghe bài Nghe. Không thêm validation khóa nghe sau N lượt hoặc dùng DO_012 với ngưỡng tự đặt để kết luận lỗi.
- Tài liệu này chưa chốt dung lượng tệp hoặc giới hạn từ tối đa của bài Writing; các phần đó vẫn theo cấu hình/contract đã được xác minh.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-20 – issue #355](https://github.com/hotung9108/EnglishHub/issues/355)

**Không tái hiện trong ca đã thử**. Sau nộp Reading, parent vẫn IN_PROGRESS và Writing còn IN_PROGRESS; giao diện chuyển sang Writing. Không tái hiện việc phầnReading đầu tiên làm hoàn tất cả bài hai kỹ năng trong ca này.

**multi-module-reading-writing: NOT_REPRODUCED**

Đã nộp Reading trên bài hai kỹ năng và đọc trạng thái thật của parent/các module.

1. Tạo bài Reading+Writing, mở bài, học viên bắt đầu Reading.
2. Trả lời câu Reading rồi bấm Hoàn thành & Nộp.
3. Đọc submission: Reading đã nộp nhưng Writing còn làm được; kiểm parent chưa hoàn tất.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\multi-module-reading-writing`.


Căn cứ yêu cầu:

- UC016: trang PDF **59**, trang in **57**.
- UC017: trang PDF **62**, trang in **60**.
- UC018: trang PDF **65**, trang in **63**.
- UC021: trang PDF **71**, trang in **69**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/184
- https://github.com/hotung9108/EnglishHub/issues/207
- https://github.com/hotung9108/EnglishHub/issues/232

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-21 – issue #356](https://github.com/hotung9108/EnglishHub/issues/356)

**Kiểm tra được một phần**. Writing rỗng có chặn/cảnh báo; Speaking chưa ghi thì nútNộp disabled. Reading còn 3 câu trống vẫn submit-module 200 và final-submit 200, không thấy cảnh báo theo ca DO_010. Phải tách 3 tình huống, không ghi mọi bài trống đều không có kiểm tra.

**empty-writing-speaking: NOT_REPRODUCED**

Writing/Speaking rỗng đã có guard/cảnh báo hoặc nút disabled trong ca thử; giữ bằng chứng để phân biệt với Reading còn câu trống.

1. Tạo bài Writing và Speaking riêng; học viên bắt đầu, không nhập/ghi âm.
2. Bấm Nộp, ghi cảnh báo/modal và network; không xác nhận nộp rỗng nếu đã có cảnh báo.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\empty-writing-speaking`.

- Auto `DO_010`: **FAILED**. TimeoutError: Expected visible text /3\s*(câu|questions)|(?:còn trống|unanswered).*3/i
Wait timed out after 10202ms

Căn cứ yêu cầu:

- UC016: trang PDF **59**, trang in **57**.
- UC017: trang PDF **62**, trang in **60**.
- UC020: trang PDF **69**, trang in **67**.
- UC021: trang PDF **71**, trang in **69**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/183
- https://github.com/hotung9108/EnglishHub/issues/232

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-22 – issue #357](https://github.com/hotung9108/EnglishHub/issues/357)

**Không tái hiện trong ca đã thử**. Đã ghi và nộp 2 lượt Speaking qua UI, có 2 submission/module riêng; không gặp 403. Dùng âm thanh giả lập để kiểm luồng upload/quyền, không đánh giá chất lượng phát âm.

**speaking-second-attempt: NOT_REPRODUCED**

Đã ghi/nộp hai lượt Speaking qua UI với hai lượt thật; không gặp 403 trong điều kiện này.

1. Tạo bài Speaking maxSubmissions=2, học viên bắt đầu lượt1.
2. Ghi âm giả lập trình duyệt ít nhất2 giây, dừng và nộp; đọc lượt1.
3. Mở lại bài, bắt đầu lượt2, ghi/nộp; đối chiếu ID module mới và response upload/submit.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\speaking-second-attempt`.


Căn cứ yêu cầu:

- UC017: trang PDF **62**, trang in **60**.
- UC022: trang PDF **74**, trang in **72**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/176
- https://github.com/hotung9108/EnglishHub/issues/183

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-23 – issue #358](https://github.com/hotung9108/EnglishHub/issues/358)

**Kiểm tra được một phần**. Sau 1 lượt nộp, giảmmax 3→1 trả 200 và lịch sử lượt cũ còn. Việc đã dùng 1/max 1 là hết lượt chưa tự là lỗi. Chưa thêm module sau nộp hoặc chốt cách xử lý lượt đang làm, nên không kết luận toàn bộ tình huống đúng/sai.

**assignment-update-attempts: NOT_REPRODUCED**

Kiểm chứng riêng khả năng sửa max và tình huống giảm sau một lượt; việc còn0 lượt khi max=1 chưa tự là lỗi.

1. Tạo bài DRAFT maxSubmissions=3.
2. PUT cập nhật thành 4, GET đọc lại; sau xuất bản cập nhật lại 3.
3. Cho học viên nộp một lượt rồi giảm max xuống1; đọc số lượt và bài cũ.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\assignment-update-attempts`.


Căn cứ yêu cầu:

- UC012: trang PDF **50**, trang in **48**.
- UC022: trang PDF **74**, trang in **72**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Quyết định bổ sung liên quan

Nguồn: **`đặc tả đã chốt.md`**, do người dùng cung cấp trực tiếp; SHA-256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`. Các quyết định dưới đây bổ sung/thay thế phần tương ứng của SRS và nhận định chưa chốt trong bản issue ban đầu. Nội dung liên quan được trích ngay đây để đọc được trên GitHub.

- Số lượt làm tối đa theo cấu hình bài tập lúc tạo. Không dùng giá trị hardcode thay cho maxSubmissions thực tế.
- Chính sách sửa max sau khi đã có lượt nộp, lượt đang làm và việc thêm module vẫn chưa được tài liệu mới chốt. Giữ các điểm này cần quyết định, không đánh đồng với cấu hình số lượt lúc tạo.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/173

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-24 – issue #359](https://github.com/hotung9108/EnglishHub/issues/359)

**Không tái hiện trong ca đã thử**. Staging có nút Xem lại trước khi nộp và đã mở được khi parent còn IN_PROGRESS; xem lại sau nộp DO_022 cũng PASS. Không tái hiện nhận định thiếu hẳn mànReview. Chưa hoàn tất nộp cuối từ mànReview; mâu thuẫn bảng/wireframe PDF vẫn là vấn đề tài liệu.

**pre-submit-review: NOT_REPRODUCED**

Có thao tác Xem lại trước khi nộp và đã mở được trên staging; parent còn IN_PROGRESS. Chưa nộp cuối từ màn này.

1. Tạo bài Reading+Writing và bắt đầu phần Reading.
2. Nhập đáp án nhưng chưa nộp; bấm Xem lại trước khi nộp.
3. Ghi trạng thái từng phần và kiểm submission còn IN_PROGRESS; thử quay lại chỉnh sửa nếu có nút.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\pre-submit-review`.

**review-and-raw-score: OBSERVED**

Đã lưu trước/sau nộp và cột bảng điểm. BảngUC020 mô tả sau nộp; wireframe trước nộp còn mâu thuẫn. Cột điểm thô tự nó là đề xuất UX.

1. Học viên mở tổng quan một bài Reading, quan sát có Review trước nộp.
2. Nộp một bài Reading fixture có đáp án đúng rồi mở lại kết quả.
3. Mở bảng điểm để ghi các cột Điểm thô/Điểm quy đổi.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\review-and-raw-score`.

- Auto `DO_022`: **PASSED**. 

Căn cứ yêu cầu:

- UC020: trang PDF **69**, trang in **67**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-25 – issue #360](https://github.com/hotung9108/EnglishHub/issues/360)

**Cần quyết định yêu cầu**. Đã ghi bảng điểm và các cột hiển thị. Ẩn điểm thô là đề xuất UX, không có điều kiện nghiệm thu cấm cột này. Không dùng sự hiện diện cột để kết luận sai công thức hoặc sai điểm. Đây là đề xuất/chính sách cần thống nhất, chưa phải lỗi đã xác nhận theo đặc tả.

**review-and-raw-score: OBSERVED**

Đã lưu trước/sau nộp và cột bảng điểm. BảngUC020 mô tả sau nộp; wireframe trước nộp còn mâu thuẫn. Cột điểm thô tự nó là đề xuất UX.

1. Học viên mở tổng quan một bài Reading, quan sát có Review trước nộp.
2. Nộp một bài Reading fixture có đáp án đúng rồi mở lại kết quả.
3. Mở bảng điểm để ghi các cột Điểm thô/Điểm quy đổi.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\review-and-raw-score`.

- Auto `SCR_001`: **PASSED**. 

Căn cứ yêu cầu:

- UC029: trang PDF **94**, trang in **92**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/178

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-26 – issue #361](https://github.com/hotung9108/EnglishHub/issues/361)

**Kiểm tra được một phần**. Không dùng HTTP 202 để kết luận AI đã chấm. Cần xem trạng thái cuối 19/20/21 từ và lý do lỗi dưới đây; lỗi AI chung không chứng minh đã chặn đúng ngưỡng 20 từ.

**ai-writing-word-threshold: NOT_REPRODUCED**

Đã ghi trạng thái cuối và kết quả AI19/20/21 từ. Trigger202 là nhận job, không đồng nghĩa chấm thành công; chỉ kết luận theo trạng thái/kết quả sau xử lý.

1. Tạo bài Viết và ba bài nộp tổng hợp có19,20,21 từ.
2. Giáo viên yêu cầu AI phân tích từng bài qua API đúng endpoint UI.
3. Đọc phản hồi và theo dõi dữ liệu grading; phân biệt nhận job với AI đã chấm.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\ai-writing-word-threshold`.


[{"words": 19, "triggerStatus": 202, "gradingStatus": "FAILED", "suggestionStatus": 200}, {"words": 20, "triggerStatus": 202, "gradingStatus": "AI_GRADED", "suggestionStatus": 200}, {"words": 21, "triggerStatus": 202, "gradingStatus": "AI_GRADED", "suggestionStatus": 200}]

Căn cứ yêu cầu:

Các quyết định về chức năng/UX cần được xác nhận theo phạm vi ở phần kết quả; không tự suy từ code local thành yêu cầu.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

### [BUG-27 – issue #362](https://github.com/hotung9108/EnglishHub/issues/362)

**Cần đối chiếu công thức đã thống nhất**. Đã tạo bộ điểm độc lập: 18/20, 8/10, 6/10, 4/10; trung bình đều sau quy đổi là 6,75, cộng điểm theo tổng điểm tối đa là 7,2. Xem scoreTimeline đúng assignmentId trong bằng chứng. Công thức trung bình đều lấy từ đề xuất manual; PDF và file đã chốt không quy định rõ phép tổng hợp này, nên chênh lệch chưa đủ tự kết luận trái SRS.

**overall-score-calculation: OBSERVED**

Đã tạo bộ điểm biết trước. Cần lọc đúng bài/lượt trong API; báo cáo gộp nhiều bài không được coi là điểm tổng riêng của bài này.

1. Tạo bài bốn kỹ năng có maxScore lần lượt20,10,10,10.
2. Tạo/nộp đủ4 module với dữ liệu tổng hợp; giáo viên chấm lần lượt18,8,6,4.
3. Tính độc lập điểm thang10:9,8,6,4; trung bình6.75. Đối chiếu API báo cáo.

Bằng chứng: `D:\ki7\prj1\BTL_PRJ1\EnglishHub\test\selenium\reports\manual-all-recheck-20261116-r2\overall-score-calculation`.


Căn cứ yêu cầu:

- UC029: trang PDF **94**, trang in **92**.
- UC031: trang PDF **100**, trang in **98**.

Định danh bản frontend triển khai được ghi bằng URL/hash bundle trong báo cáo bàn giao; chưa có ánh xạ đáng tin cậy từ bundle tới commit Git. Không lấy source local làm bằng chứng bản deploy giống hệt.

### Issue liên quan

- https://github.com/hotung9108/EnglishHub/issues/215
- https://github.com/hotung9108/EnglishHub/issues/178

Kết luận chỉ áp dụng các điều kiện đã chạy; không coi PASS hoặc không gặp lại lỗi là chứng minh mọi luồng đều đúng.

## Dữ liệu test và giới hạn

Cleanup auto: []; cleanup manual: [].
Lớp giữ lại dạng ARCHIVED: auto 1, manual 1. Chi tiết ID trong ket-qua-doi-chieu.json.

Ảnh/network nằm trong hai thư mục báo cáo Selenium. Không đưa mật khẩu/token vào bản bàn giao. Liên hệ manual–auto chỉ đánh dấu các ca đối chứng trực tiếp; không coi cùng UC là cùng dữ liệu và cùng bước.

## Nguồn

- D:\tmp\01. SRS - Đặc tả yêu cầu - Group-04.pdf — SHA256 `959de04b0ccdfbe89e946c1909dea8d5bab0ee5e346464dd2ec193de2a98b7ff`
- D:\tmp\đặc tả đã chốt.md — SHA256 `3c58a57f885b27eb5fc40768077f1f01e5e874b455a40b8ac580507377f3ee9c`
- D:\tmp\TONG_HOP_LOI_MANUAL_TEST_VA_KE_HOACH_XU_LY.md — SHA256 `b1e2a71a01dc6f45f407b2ddca8f2f652c6f8b50426c72264c224a621746c586`