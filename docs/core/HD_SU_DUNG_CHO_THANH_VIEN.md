# HƯỚNG DẪN SỬ DỤNG BỘ HỒ SƠ BÁO CÁO & MINH CHỨNG ĐỒ ÁN (ENGLISHHUB)
**Dành cho tất cả thành viên Nhóm 4 — Đồ án Dự án 1 (UTC)**
*Cập nhật đối soát minh bạch ngày: 07/12/2026*

---

## 1. CÁC THÔNG SỐ "VÀNG" CẦN NẮM RÕ KHI BẢO VỆ VỚI HỘI ĐỒNG

Khi Giảng viên hướng dẫn hoặc Hội đồng đánh giá hỏi về quy mô, chất lượng phần mềm và các kết quả kiểm thử, thành viên trả lời đồng nhất các số liệu sau:

1. **Phạm vi chức năng**:
   - **Chính xác 35 Use Cases (`UC001` đến `UC035`)** theo tài liệu đặc tả chuẩn `02.SRS.md` và `SRS-final.pdf`. Tuyệt đối không có `UC036` (đã lọc sạch trong toàn bộ báo cáo).
   - Đạt độ phủ: **100% (35/35 UCs)** có ca kiểm thử tự động, mỗi Use Case có từ 10 ca kiểm thử trở lên.
2. **Quy mô bộ kiểm thử trên Qase Cloud TMS (Project `EAM` — đồng bộ ngày 07/12/2026)**:
   - **4.529 bản ghi tổng** trên **193 Suites** (gồm **3.701 ca kiểm thử hiện hành `Actual`** và **828 ca lưu trữ cũ `[ARCHIVE]` / ngoài phạm vi đã chuyển `Deprecated`**) cùng **41 Test Runs** (bao gồm `Run #66` Unit/Integration và `Run #67` Selenium 3 thiết bị + Hộp đen).
   - Cơ cấu 3.701 ca hiện hành: 558 ca UI/UC & NFR (35 UCs + 118 USA + 13 MAI), 754 ca API/ISO NFR chuẩn hóa, 2.319 ca Unit/Integration (866 Vitest/API FE, 1.369 JUnit 5 BE, 84 Pytest AI), 16 ca chuyên sâu 6 kỹ thuật hộp đen (Suite 320), 41 ca UI-Audit/Retest & 13 ca Hồi quy Sprint 10 hiện hành (4 ca ngoài phạm vi đã chuyển `Deprecated`).
   - Độ bao phủ mã nguồn thực tế toàn kho (không chỉ bộ 12 file lõi): Frontend **57,50% lines** (nhóm 12 file lõi đạt 94,20%), Backend JaCoCo **54,70% lines**, AI Service Pytest **74,72% statements**.
3. **Môi trường Staging thực tế**:
   - Web Frontend: `https://staging.hotung9108.me` (Deploy trên Vercel CDN Edge Network).
   - Backend API: `https://api-staging.hotung9108.me/api/v1` (Cloudflare Proxy, Spring Boot REST).
4. **Kết quả kiểm định phi chức năng Google Lighthouse trên Staging**:
   - Điểm Accessibility (khả năng tiếp cận) trung bình toàn hệ thống: **94,02 / 100** qua 136 snapshot Chrome/Edge (95/100 ở trang Đăng nhập bản cuối).
   - Lưu ý: nhóm không thực thi kịch bản kiểm thử tải đồng thời quy mô lớn bằng k6/JMeter theo phạm vi `03_TP_draft`.
5. **Tính trung thực kỹ thuật trên Qase Defects (37 Defects: 30 Resolved, 5 Invalid, 2 Open)**:
   - Hai khiếm khuyết `#34` (thang điểm 10/20, Issue `#438`) và `#35` (nhãn badge tài khoản bị khóa, Issue `#440`) đã được khắc phục và xác nhận `Resolved`.
   - Hiện Qase chỉ còn **2 Open Defects** đồng bộ 100% với Issue `#441` / Trello `#583 [BE-93]`: **Defect #36 (`[CLS_013]`)** và **Defect #37 (`[CLS_014_CODE_CUSTOM]`)** về lưu mã lớp tự sinh/tùy chỉnh ở tầng Backend. Ngoài ra 9 Known Issues biên đa thiết bị (`#492–#500`) được theo dõi công khai cho v1.1.

---

## 2. CẤU TRÚC THƯ MỤC TRONG GÓI BÀN GIAO NÀY

Gói giải nén gồm 5 thư mục được phân loại khoa học:

| Thư mục | Nội dung bên trong | Mục đích sử dụng |
| :--- | :--- | :--- |
| `00_HUONG_DAN_SU_DUNG_CHO_THANH_VIEN.md` | Bản hướng dẫn này | Hướng dẫn mở và tra cứu nhanh |
| `01_Tai_Lieu_Do_An_Core/` | 5 tài liệu đồ án cốt lõi: `01.PI.md`, `02.SRS.md`, `03.PP.md`, `04.RP.md`, `05.EVIDENCE.md` và thư mục ảnh `images/` | Nộp bài cho Giảng viên hướng dẫn, sao chép nội dung vào bản báo cáo in ấn hoặc Overleaf LaTeX |
| `02_Minh_Chung_Staging_Thuc_Te/` | Toàn bộ ảnh chụp màn hình chạy trên Staging (`screenshots/`), nhật ký API (`api-log.json`), nhật ký chạy (`retest_results.json`) | Minh chứng thực tế khi Thầy yêu cầu xem ảnh màn hình thật hoặc dữ liệu request/response |
| `03_Bao_Cao_Lighthouse_Staging/` | Tệp `index.html` và báo cáo kiểm định Accessibility của Google Lighthouse trên web Staging | Nhấp đúp chuột vào `index.html` để mở báo cáo trực quan cho Hội đồng xem điểm số 94.0/100 |
| `04_Cong_Cu_Va_Dashboard_Bao_Ve/` | Tệp `BAO_VE_DO_AN.html` và kịch bản `HUONG_DAN_BAO_VE_TESTER.md` | Bảng điều khiển thuyết trình trực quan 35 Use Cases có nút Back vàng tiện dụng |
| `05_Kich_Ban_Kiem_Thu_Selenium/` | Kịch bản tự động hóa Selenium E2E trên Staging | Mã nguồn chứng minh cho giảng viên thấy test chạy thật bằng code |

---

## 3. CÁCH XỬ LÝ NHANH CÁC CÂU HỎI THƯỜNG GẶP CỦA HỘI ĐỒNG

### Câu hỏi 1: "Nhóm đã áp dụng những kỹ thuật thiết kế test case nào?"
- **Trả lời**: Nhóm áp dụng đầy đủ **6 kỹ thuật kiểm thử hộp đen chính thức**:
  1. *Phân lớp tương đương (EP)*: Kiểm tra các miền hợp lệ và không hợp lệ của dữ liệu.
  2. *Phân tích giá trị biên (BVA)*: Kiểm tra các giá trị biên sàn, biên trần, cận biên.
  3. *Kết hợp EP & BVA*: Kiểm tra dung lượng tải tệp (10MB) và độ dài bài viết.
  4. *Bảng quyết định (Decision Table - DT)*: Ràng buộc chọn học viên khi lớp đã đầy, bắt buộc nhập lý do khi sửa điểm.
  5. *Bảng chuyển trạng thái (State Transition - ST)*: Kiểm soát vòng đời bài làm từ Chưa bắt đầu $\rightarrow$ Đang làm $\rightarrow$ Đã nộp $\rightarrow$ Đã chấm điểm.
  6. *Lược đồ nhân quả (Cause-Effect Graphing - CEG)*: Xâu chuỗi tương tác đa vai trò liên hoàn (Học viên nộp $\rightarrow$ Giáo viên chấm $\rightarrow$ Học viên xem kết quả).
- **Minh chứng mở**: Mở file `01_Tai_Lieu_Do_An_Core/05.EVIDENCE.md`, xem bảng ma trận tại **Mục 6.2**.

### Câu hỏi 2: "Học viên nộp Voice thì Giáo viên nghe và chấm điểm thế nào? Học viên có thấy không?"
- **Trả lời**: Hệ thống cung cấp luồng tương tác thời gian thực:
  - Học viên ghi âm/tải lên tệp âm thanh Speaking $\rightarrow$ Hệ thống cấp Presigned URL và lưu trữ an toàn.
  - Giáo viên mở phòng chấm có trình phát audio tích hợp, nghe trực tiếp và chấm điểm (ví dụ 8.5 điểm kèm lời phê).
  - Học viên mở màn hình Kết quả bài thi đối soát điểm số 8.5 và nhận xét chi tiết của giáo viên ngay lập tức.
- **Minh chứng mở**: Mở thư mục `02_Minh_Chung_Staging_Thuc_Te/screenshots/`:
  - `LIVE-JRN01-teacher-grading-view.png`: Giao diện giáo viên đang nghe audio và chấm điểm 8.5.
  - `LIVE-JRN01-student-score-feedback.png`: Giao diện học viên nhìn thấy điểm 8.5 và lời phê.

### Câu hỏi 3: "Nhóm validate dữ liệu thế nào, ví dụ như sĩ số lớp học?"
- **Trả lời**: Form tạo lớp học (`/admin/classes/create`) được bảo vệ nghiêm ngặt bằng cả EP và BVA:
  - Sĩ số tối thiểu là 1 học viên: Nhập $\le 0$ bị từ chối inline ngay lập tức và khóa nút tạo lớp.
  - Sĩ số tối đa là 150 học viên: Nhập $> 150$ bị từ chối inline và khóa nút tạo lớp.
  - Khi lớp đã đầy sĩ số: Modal thêm học viên tự động khóa toàn bộ checkbox và báo lỗi *"Lớp chỉ còn trống 0 chỗ"*, API trả về mã `409 Conflict` nếu cố tình bypass.
- **Minh chứng mở**: Mở thư mục `02_Minh_Chung_Staging_Thuc_Te/screenshots/`:
  - `LIVE-BND01-capacity-zero-invalid.png`: Nhập 0 báo lỗi *"Sĩ số tối thiểu phải từ 1 học viên"*.
  - `LIVE-BND02-capacity-151-invalid.png`: Nhập 151 báo lỗi *"Sĩ số lớp không được vượt quá 150 học viên"*.
  - `LIVE-BND03-capacity-50-valid.png`: Nhập 50 hợp lệ, nút Tạo lớp mở xanh.

### Câu hỏi 4: "Chứng minh hệ thống đạt 90% Accessibility trên Google Lighthouse ở đâu?"
- **Trả lời**: Nhóm đã chạy kiểm định tự động bằng Google Lighthouse v13.6.0 trên trình duyệt Chrome Headless trực tiếp đối với website Staging. Điểm số trung bình toàn hệ thống đạt **94.0/100**, trong đó màn hình Dashboard của Học viên đạt **100/100 điểm tuyệt đối**.
- **Minh chứng mở**: Nhấp đúp chuột vào tệp `03_Bao_Cao_Lighthouse_Staging/index.html`. Trình duyệt sẽ mở bảng tổng hợp tương tác với đầy đủ điểm số từng trang, thời gian chạy và báo cáo chi tiết cho từng vai trò.

### Câu hỏi 5: "Làm thế nào để tra cứu nhanh toàn bộ 35 Use Case khi thuyết trình?"
- **Thao tác**: Nhấp đúp chuột vào tệp `04_Cong_Cu_Va_Dashboard_Bao_Ve/BAO_VE_DO_AN.html`:
  - Chọn bất kỳ Use Case nào từ `UC001` đến `UC035`.
  - Màn hình sẽ hiển thị kịch bản kiểm thử, ca thành công, ca biên và ảnh chụp tương ứng.
  - Nhấn nút màu vàng **`⬅ QUAY LẠI MÀN HÌNH CHÍNH (Esc)`** ở góc trên bên trái bất cứ lúc nào để quay lại danh sách Use Cases mà không bị lạc trang.

---
*Chúc Nhóm 4 bảo vệ đồ án thành công xuất sắc!*
