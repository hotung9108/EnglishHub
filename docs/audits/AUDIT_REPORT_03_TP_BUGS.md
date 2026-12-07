# BÁO CÁO ĐỐI SOÁT VÀ TỔNG HỢP LỖI: BÁO CÁO 03_TP (KẾ HOẠCH KIỂM THỬ)
*(SO VỚI BÁO CÁO MẪU MÔN HỌC `03. TP mẫu.docx` VÀ THỰC TẾ HỆ THỐNG ENGLISSHUB)*

> **Dự án**: EnglishHub — Nền tảng Quản lý Bài tập và Chấm chữa Bài tiếng Anh Thông minh  
> **Thời điểm lập báo cáo**: **09/11/2026**  
> **Người lập**: Trợ lý Kỹ thuật AI (Pair Programming with PM Hồ Việt Tùng)  
> **Tài liệu đối soát**:
> 1. Bản mẫu môn học: [`overleaf_reports/03. TP - Kế hoạch kiểm thử - Group-XXX.docx`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/03.%20TP%20-%20K%E1%BA%BF%20ho%E1%BA%A1ch%20ki%E1%BB%83m%20th%E1%BB%AD%20-%20Group-XXX.docx) (Nhóm 4 - Đề tài: Xây dựng website học từ vựng đa ngôn ngữ, GVHD TS. Nguyễn Trọng Phúc).
> 2. Báo cáo của nhóm trên Overleaf: [`overleaf_reports/Project_1/final/reports/03_TP.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/03_TP.tex) cùng toàn bộ 13 tệp chương tại [`overleaf_reports/Project_1/final/reports/03_Chapters/`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/03_Chapters/) (`1.tex` đến `12.tex` và `A.tex`).
> 3. Cơ sở dữ liệu và mã nguồn kiểm thử thực tế của dự án: [`database/migrations/`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/database/migrations/), [`test/selenium/`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/test/selenium/), [`test/performance/`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/test/performance/), các quy chuẩn Git Flow và Handoff tại [`AGENTS.md`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/AGENTS.md).

---

## 1. TỔNG QUAN KẾT QUẢ ĐỐI SOÁT (EXECUTIVE SUMMARY)

| Chỉ số đánh giá | Kết quả đối soát | Nhận xét chi tiết |
| :--- | :---: | :--- |
| **Độ tương thích cấu trúc đề mục** | **100% (12/12 Chương)** | Đầy đủ 12 Chương, 35 tiểu mục và 4 Phụ lục A--D theo đúng thứ tự chuẩn hóa của mẫu. |
| **Độ bao phủ bảng biểu bắt buộc** | **100% (6/6 Bảng chuẩn + 1 Bảng NFR)** | Khớp hoàn toàn 6 Bảng biểu quy định (Bảng 1 đến Bảng 6). Nhóm còn bổ sung thêm Bảng đánh giá 2 nhóm NFRs (Usability, Maintainability) $\geq$ 80%. |
| **Độ sâu kỹ thuật & Tính thực chứng** | **Vượt trội** | Báo cáo mẫu chỉ mô tả cho một web học từ vựng đơn giản (12 chức năng, 1 tester). Báo cáo của EnglishHub gắn chặt với hệ thống thực tế: **36 Use Cases**, pipeline AI Gemini 2.5 Flash + FFmpeg, 133 file test tự động (93 BE JUnit 5 + 40 FE Vitest), kiểm thử tự động E2E Selenium WebDriver POM, k6 load test và quy trình Scrum 10 Sprints. |
| **Số lỗi / sai lệch phát hiện** | **4 điểm** | Gồm 1 lỗi cú pháp LaTeX mục lục, 1 lỗi thuật ngữ tiêu đề trang bìa, 1 lỗi số liệu Flyway lặp lại tại 4 tệp, và 1 lưu ý tổ chức tiểu mục Chương 10. |

---

## 2. MA TRẬN ĐỐI SOÁT CẤU TRÚC ĐỀ MỤC CHI TIẾT (COMPLIANCE MATRIX)

| STT | Đề mục trong Báo cáo mẫu (`03. TP mẫu.docx`) | Đề mục trong Báo cáo EnglishHub (`03_TP.tex` & `03_Chapters/`) | Đánh giá | Ghi chú & Điểm khác biệt |
| :---: | :--- | :--- | :---: | :--- |
| **-** | **Trang bìa & Thông tin nhóm** | `final/reports/03_TP.tex` (Trang 1 và Trang 2) | **Cần sửa nhẹ** | Khung viền hoa văn, logo UTC, thông tin GVHD và 5 thành viên đầy đủ. Tuy nhiên tiêu đề đang ghi `TÀI LIỆU KIỂM THỬ DỰ ÁN` thay vì `TÀI LIỆU KẾ HOẠCH KIỂM THỬ`. |
| **-** | **Lời cảm ơn & Lời mở đầu** | `03_TP.tex` (Trang 3 & Trang 5) | **Ưu việt hơn** | Báo cáo mẫu không có; EnglishHub bổ sung trang trọng theo chuẩn đồ án UTC. |
| **-** | **Mục lục & Danh mục bảng** | `03_TP.tex` (Trang 4) | **Lỗi cú pháp** | Có cả Mục lục (TOC) và Danh mục bảng. Tuy nhiên dòng 485 gọi `\tableofcontents` trước khi lệnh định nghĩa lại dòng 490 được thực thi. |
| **1** | **Chương 1. Giới thiệu** | `03_Chapters/1.tex` | **Khớp 100%** | Đầy đủ 1.1 Tổng quan, 1.2 Mô tả hệ thống (3 tác nhân Admin, Giáo viên, Học viên), 1.3 Tổ chức hệ thống (React 19, Spring Boot 3, FastAPI, MinIO/Neon). |
| **2** | **Chương 2. Giả định / Ràng buộc / Rủi ro** | `03_Chapters/2.tex` | **Khớp 100%** | Đầy đủ 2.1 Giả định, 2.2 Ràng buộc (Web only, 1 tester chính, 0 đồng, Master Excel Matrix khắc phục quota Qase Free, độ trễ AI), 2.3 Rủi ro (Hiệu năng, Bảo mật, Đa môi trường MinIO/Neon, AI consistency, Audio codec, Staging cold start). |
| **3** | **Chương 3. Phương pháp / Chiến lược kiểm thử** | `03_Chapters/3.tex` | **Khớp 100%** | Đầy đủ 3.1 Tiếp cận tổng thể (Agile 10 Sprints, Black-box 36 UCs, White-box AI pipeline), 3.2 Phương pháp & Mức ưu tiên (4 cấp độ ISO), 3.3 Khung kiểm thử (Excel + Qase + Selenium POM + k6 + JUnit/Vitest), 3.4 Kiểm thử tài liệu, 3.5 Đánh giá sẵn sàng (VRR, IRR, ORR + DoD). |
| **4** | **Chương 4. Kế hoạch kiểm thử** | `03_Chapters/4.tex` | **Khớp 100%** | Đầy đủ 4.1 Development Testing, 4.2 Validation Testing (36 UCs), 4.3 Implementation Testing (CI/CD, MinIO/Neon, HikariCP), 4.4 Operational Testing (k6 50--100 CCU, Security, AI fallback). Mỗi mục đều đủ 3 phần: Mục đích - Phạm vi & cách tiếp cận - Kết quả. |
| **5** | **Chương 5. Tiến trình kiểm thử** | `03_Chapters/5.tex` | **Khớp 100%** | Đầy đủ 5.1 Trình tự kiểm thử, 5.2 Phụ thuộc giữa các giai đoạn, 5.3 Hoạt động hỗ trợ (Quy trình Handoff qua `be_to_tester`, `fe_to_tester`, `test_reports`, thẩm quyền độc quyền của Tester `@Zawn-Tsu` duyệt PR/Trello, họp Scrum). |
| **6** | **Chương 6. Kiểm thử tính năng** | `03_Chapters/6.tex` | **Khớp & Vượt** | Đầy đủ 6.1 Các tính năng được kiểm thử (Bảng `tab:tinhnang` ánh xạ 36 UCs; Bảng `tab:nfr` đánh giá Usability & Maintainability $\geq$ 80%), 6.2 Các tính năng không được kiểm thử (Bảng `tab:khongtest`). |
| **7** | **Chương 7. Test Cases** | `03_Chapters/7.tex` | **Khớp 100%** | Đầy đủ 7.1 Ghi nhận & tài liệu hóa (Chuẩn 9 trường thuộc tính + tiêu chí kiểm thử AI), 7.2 Ưu tiên test case (High, Medium, Low), 7.3 Quản lý & kiểm soát (Suites theo module), 7.4 Lưu trữ test case (Excel Master Matrix trong Git + Qase Cloud + Code Selenium). |
| **8** | **Chương 8. Theo dõi và báo cáo lỗi** | `03_Chapters/8.tex` | **Khớp 100%** | Đầy đủ 8.1 Defect Life Cycle (GitHub Issues + Trello Blocked/Review + PR fix + Retest), 8.2 Severity (Blocker/Critical, Major, Normal, Minor), 8.3 Priority (P0--P4), 8.4 Báo cáo lỗi (TSR hằng tuần, MTTR, Fix rate). |
| **9** | **Chương 9. Môi trường kiểm thử** | `03_Chapters/9.tex` | **Khớp 100%** | Đầy đủ 9.1 Phần cứng (Bảng `tab:phancung`), 9.2 Phần mềm (Bảng `tab:phanmem` 14 công cụ), 9.3 Dữ liệu kiểm thử (Seeding data, AI benchmark 20 bài), 9.4 Tài liệu khác, 9.5 Cài đặt & kiểm soát (Docker Dev, Staging Neon, CI/CD), 9.6 Bảo mật (BCrypt 12, JWT, Redaction logs). |
| **10** | **Chương 10. Sản phẩm bàn giao kiểm thử** | `03_Chapters/10.tex` | **Khớp & Vượt** | Mẫu có 10.1 TIRs, 10.2 TSR. EnglishHub mở rộng thành 4 tiểu mục (10.1 Test Plan & Excel Matrix, 10.2 Bộ test tự động Selenium/JUnit/Vitest, 10.3 TIRs qua GitHub Issues, 10.4 TSR nghiệm thu đồ án). |
| **11** | **Chương 11. Lịch kiểm thử** | `03_Chapters/11.tex` | **Khớp 100%** | Bảng cột mốc lịch kiểm thử đồng bộ 10 Sprints Scrum (26/08/2026 -- 22/11/2026), gắn chặt với các thẻ task Trello `[QA-03]` đến `[QA-29]`, khớp từng ngày với Báo cáo Kế hoạch Dự án `02_PP`. |
| **12** | **Chương 12. Vai trò và trách nhiệm kiểm thử** | `03_Chapters/12.tex` | **Khớp 100%** | Đầy đủ 12.1 Nhân sự tham gia (Bảng `tab:nhansu` đủ 6 cột chuẩn phân công 5 thành viên), 12.2 Kế hoạch đào tạo & Quy trình phối hợp Handoff 4 bước qua `production_artifacts/`. |
| **A** | **Phụ lục A -- Bản ghi thay đổi** | `03_Chapters/A.tex` | **Khớp 100%** | Bảng bản ghi phiên bản: v1.0 (11/09/2026), v1.1 (21/09/2026), v2.0 (07/11/2026) gắn với đợt xử lý 14 lỗi P0 Blockers. |
| **B** | **Phụ lục B -- Thuật ngữ viết tắt** | `03_Chapters/A.tex` | **Khớp & Vượt** | Bảng 30 thuật ngữ viết tắt (Mẫu có 24 thuật ngữ). Bao hàm đầy đủ API, UI, UX, DB, BE, FE, ORM, SRS, CRUD, JWT, LLM, TIR, TSR, VRR, IRR, ORR, CI/CD, IDE, PII, OS, QA, PM, NFR, SCRUM, MinIO, Neon DB, S3, E2E, POM, DoD. |
| **C** | **Phụ lục C -- Tài liệu tham khảo** | `03_Chapters/A.tex` | **Khớp 100%** | 6 tài liệu tham khảo nội bộ và kỹ thuật chính thức của dự án. |
| **D** | **Phụ lục D -- Phê duyệt** | `03_Chapters/A.tex` | **Khớp 100%** | Bảng phê duyệt gồm GVHD TS. Nguyễn Trọng Phúc, PM Hồ Việt Tùng, QA Lead Nguyễn Văn Tú. |

---

## 3. ĐỐI SOÁT CHI TIẾT 6 BẢNG BIỂU QUY ĐỊNH

### Bảng 1: Các tính năng được kiểm thử (Chương 6)
- **Mẫu (`03. TP mẫu.docx`):** Bảng 1 gồm 5 cột (`Chức năng`, `Thành phần`, `Mức độ quan trọng`, `Mức độ ưu tiên`, `Ghi chú`) cho 12 tính năng của web học từ vựng.
- **EnglishHub (`tab:tinhnang`):** Giữ nguyên chuẩn 5 cột, tổ chức thành 11 nhóm chức năng lớn bao quát toàn bộ **36 Use Cases (UC01--UC36)**:
  1. Đăng ký / Đăng nhập / Đăng xuất (UC01--UC03)
  2. Quản lý tài khoản cá nhân, đổi mật khẩu (UC04, UC05)
  3. Quản lý giáo viên / học viên (UC06, UC07)
  4. Quản lý lớp học, thành viên lớp (UC08--UC10)
  5. Quản lý / Tạo / Mở / Khóa bài tập (UC11--UC14)
  6. Xem bài tập, làm bài 4 kỹ năng (UC15--UC19)
  7. Xem lại, nộp bài, quản lý nộp lại (UC20--UC23)
  8. Chấm bài thủ công của giáo viên (UC24)
  9. Hỗ trợ chấm chữa bằng AI Nói/Viết (UC25--UC27)
  10. Chấm bài Đọc / Nghe tự động (UC28, UC29)
  11. Quản lý điểm, theo dõi tiến độ, báo cáo thống kê (UC30--UC36)
- **Bảng bổ sung (`tab:nfr`):** Bảng kiểm thử 2 nhóm NFR (Usability: USA-01..06, Maintainability: MAI-01..06) với ngưỡng đạt $\geq$ 80%.

### Bảng 2: Các tính năng không được kiểm thử (Chương 6)
- **Mẫu:** 5 cột (`Chức năng`, `Thành phần`, `Mức độ quan trọng`, `Mức độ ưu tiên`, `Ghi chú`).
- **EnglishHub (`tab:khongtest`):** Trùng khớp 5 cột, xác định 3 phạm vi không test hợp lý:
  - Đánh giá chất lượng ngôn ngữ học chủ quan của AI (chỉ test schema JSON và latency).
  - Stress test hàng nghìn CCU (chỉ test tải 50--100 CCU bằng k6 trong phạm vi môn học).
  - Responsive chuyên sâu trên các dòng máy quá cũ (chỉ kiểm tra các độ phân giải phổ biến theo NFR USA-05).

### Bảng 3: Yêu cầu phần cứng (Chương 9)
- **Mẫu:** 5 cột (`Hardware Item`, `Mục đích`, `Thời gian sử dụng`, `Số lượng`, `Vấn đề`).
- **EnglishHub (`tab:phancung`):** Trùng khớp 5 cột (Laptop/PC $\geq$ 16GB RAM cho 5 thành viên chạy Docker Compose; Thiết bị mạng; Hạ tầng Staging Cloud).

### Bảng 4: Yêu cầu phần mềm (Chương 9)
- **Mẫu:** 6 cột (`Hardware Item / Software`, `Mục đích`, `Media`, `Thời gian sử dụng`, `Số lượng`, `Vấn đề`). Trong đó cột `Media` chỉ ghi "Local" hoặc "Cloud".
- **EnglishHub (`tab:phanmem`):** 5 cột (`Software/ Công cụ`, `Mục đích`, `Thời gian`, `Số lượng`, `Ghi chú / Cấu hình`). Đã tích hợp thông tin môi trường ("Local" vs "Cloud") vào cột Mục đích và Cấu hình, mô tả chi tiết 14 công cụ thực tế (Windows 10/11, JDK 21, Node.js 22, Python 3.11, PostgreSQL 16 Dev, Neon DB Staging, MinIO S3, Spring Boot 3 + Flyway, React 19 + TypeScript, Docker Compose, GitHub Actions, Qase, Excel, Selenium, k6, Postman, VS Code, IntelliJ IDEA).

### Bảng 5: Cột mốc kiểm thử (Chương 11)
- **Mẫu:** 4 cột (`Giai đoạn / Tuần`, `Thời gian`, `Mục tiêu`, `Hoạt động kiểm thử`).
- **EnglishHub (`tab:lich`):** 5 cột (`Sprint/ Giai đoạn`, `Tuần`, `Thời gian`, `Mục tiêu hoàn thành`, `Hoạt động kiểm thử thực tế (Trello)`).
- **Khớp nối lịch trình:** Đồng bộ chính xác 100% với 10 Sprints Scrum trong Báo cáo Kế hoạch Quản lý Dự án `02_PP` (từ 26/08/2026 đến 22/11/2026), gắn mã thẻ task Trello QA thực tế (`[QA-03]` đến `[QA-29]`), mốc khắc phục 14 lỗi P0 Blockers ở Sprint 8, k6 load test ở Sprint 9 và hoàn thiện TSR ở Sprint 10.

### Bảng 6: Phân công nhân sự kiểm thử (Chương 12)
- **Mẫu:** 6 cột (`Loại kỹ năng`, `Cấp độ kỹ năng`, `Số lượng`, `Nhân sự được phân công`, `Thời gian cần thiết`, `Vai trò`).
- **EnglishHub (`tab:nhansu`):** Trùng khớp 6 cột (`Loại kỹ năng`, `Cấp độ kỹ năng`, `Số lượng`, `Nhân sự phân công`, `Thời gian`, `Trách nhiệm kiểm thử cụ thể`).
- **Phân công theo Git User Mapping:**
  - **QA Lead / Tester chính (Nguyễn Văn Tú):** Nắm độc quyền thẩm quyền duyệt PR và chuyển cột Done trên Trello.
  - **Lập trình viên Backend (Đoàn Thái Sơn, Phạm Minh Tuấn):** Unit test JUnit 5, Pytest AI, fix bug API.
  - **Lập trình viên Frontend (Trần Tiến Sơn):** Vitest UI components, fix bug giao diện.
  - **DevOps (Phạm Minh Tuấn, Hồ Việt Tùng):** Pipeline CI/CD GitHub Actions, Docker Compose, máy chủ Staging.
  - **Project Manager (Hồ Việt Tùng):** Giám sát tiến độ qua Trello, điều phối Scrum, phê duyệt Change Control.

---

## 4. CHI TIẾT CÁC LỖI & SAI LỆCH CẦN HIỆU CHỈNH

### Lỗi 1: Nhầm lẫn số lượng Flyway Migration (17 migrations vs. 5 migrations)
* **Mức độ:** Nghiêm trọng (Factual Inconsistency với Cơ sở dữ liệu và Codebase).
* **Vị trí xuất hiện:**
  1. `03_Chapters/1.tex` (dòng 42): `với 17 bản ghi Flyway migration hoàn chỉnh`
  2. `03_Chapters/1.tex` (dòng 51): `Flyway (quản lý 17 bản ghi migration)`
  3. `03_Chapters/4.tex` (dòng 33): `cơ chế migration 17 bản ghi Flyway và tính toàn vẹn dữ liệu`
  4. `03_Chapters/6.tex` (dòng 54, bảng NFR `tab:nfr`): `quản lý 17 Flyway migrations`
  5. `03_Chapters/A.tex` (dòng 76, bảng Phụ lục C): `Sơ đồ thực thể quan hệ (ERD) - Group 4 (17 Flyway migrations)`
* **Bản chất kỹ thuật:** Trong thư mục `database/migrations/` chỉ có **5 file migration** (`V1__init_schema.sql` đến `V5__...`). Con số 17 thực chất là **17 bảng quan hệ (entities)** trong CSDL PostgreSQL.
* **Cách sửa:** Sửa thành: `Flyway (quản lý 5 phiên bản migration cho 17 bảng thực thể CSDL)`.

---

### Lỗi 2: Lỗi thứ tự thực thi lệnh Mục lục LaTeX (`final/reports/03_TP.tex`)
* **Mức độ:** Trung bình (LaTeX Syntax & Formatting Defect).
* **Vị trí:** Dòng 485--493 trong `final/reports/03_TP.tex`:
  ```latex
  \tableofcontents
  
  \makeatletter
  % Mục lục
  \renewcommand{\tableofcontents}{%
      \section*{\centering MỤC LỤC}%
      \@starttoc{toc}%
  }
  ```
* **Bản chất lỗi:** Lệnh `\tableofcontents` được gọi thực thi ở dòng 485, sau đó dòng 490 mới định nghĩa lại `\renewcommand{\tableofcontents}`. Khi đó khối `\renewcommand` trở thành vô tác dụng, mục lục in ra tiêu đề mặc định thay vì được căn giữa theo chuẩn.
* **Cách sửa:** Đưa khối `\makeatletter ... \renewcommand{\tableofcontents}{...} ... \makeatother` lên trước lệnh `\tableofcontents` (tương tự như `02_PP.tex`).

---

### Lỗi 3: Lệch tiêu đề Trang bìa chính và Trang bìa phụ (`03_TP.tex`)
* **Mức độ:** Nhẹ (Terminology Consistency).
* **Vị trí:** Dòng 357 (Bìa 1) và Dòng 412 (Bìa 2) trong `final/reports/03_TP.tex`:
  ```latex
  {\Large \bfseries TÀI LIỆU KIỂM THỬ DỰ ÁN}
  ```
* **Bản chất lỗi:** Tên chính thức của tài liệu 03.TP trong môn học và kỹ thuật phần mềm là `TÀI LIỆU KẾ HOẠCH KIỂM THỬ` (Test Plan). Đặt là "Tài liệu kiểm thử dự án" dễ bị nhầm với Báo cáo kết quả kiểm thử (Test Summary Report).
* **Cách sửa:** Đổi thành:
  ```latex
  {\Large \bfseries TÀI LIỆU KẾ HOẠCH KIỂM THỬ}
  ```

---

### Điểm lưu ý 4: Đánh số và tổ chức tiểu mục tại Chương 10 (`03_Chapters/10.tex`)
* **Mức độ:** Ghi nhận & Khuyến nghị giữ nguyên (Structural Enhancement).
* **Vị trí:** `03_Chapters/10.tex`:
  - Trong mẫu: có 2 mục (`10.1 TIRs`, `10.2 TSR`).
  - Trong EnglishHub: có 4 mục (`10.1 Test Plan & Test Matrix`, `10.2 Bộ Mã nguồn Kiểm thử Tự động Hóa`, `10.3 TIRs`, `10.4 TSR`).
* **Đánh giá:** Việc bổ sung mục 10.1 và 10.2 phản ánh chính xác các tạo tác kiểm thử thực tế của nhóm (file Excel Master Matrix và bộ mã nguồn Selenium/JUnit/Vitest). Khuyến nghị giữ nguyên cấu trúc này vì làm tăng tính thuyết phục của đồ án.

---

## 5. BẢNG TỔNG HỢP NỘI DUNG SỬA ĐỔI CHI TIẾT (ACTIONABLE CODE DIFFS)

### 1. Sửa Trang bìa và Mục lục tại [`final/reports/03_TP.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/03_TP.tex)

```diff
--- a/final/reports/03_TP.tex
+++ b/final/reports/03_TP.tex
@@ -354,7 +354,7 @@
 \includegraphics[width=0.3\textwidth]{final/images/utc_logo.png} \\[1cm]
 % Title
-{\Large \bfseries TÀI LIỆU KIỂM THỬ DỰ ÁN} \\[0.3cm]
+{\Large \bfseries TÀI LIỆU KẾ HOẠCH KIỂM THỬ} \\[0.3cm]
 {\bfseries HỌC PHẦN PROJECT 1} \\[0.5cm]
 {\bfseries ĐỀ TÀI:} \\[0.3cm]
 {\bfseries XÂY DỰNG WEBSITE QUẢN LÝ BÀI TẬP VÀ CHẤM CHỮA\\BÀI TIẾNG ANH THÔNG MINH  } \\[1.5cm]
@@ -409,7 +409,7 @@
 \includegraphics[width=0.3\textwidth]{final/images/utc_logo.png} \\[1cm]
 
 % Title
-{\Large \bfseries TÀI LIỆU KIỂM THỬ DỰ ÁN} \\[0.3cm]
+{\Large \bfseries TÀI LIỆU KẾ HOẠCH KIỂM THỬ} \\[0.3cm]
 {\bfseries HỌC PHẦN PROJECT 1} \\[0.5cm]
 
 {\bfseries ĐỀ TÀI:} \\[0.3cm]
@@ -482,14 +482,14 @@
 
 \clearpage
 
-\tableofcontents
-
 \makeatletter
 
 % Mục lục
 \renewcommand{\tableofcontents}{%
     \section*{\centering MỤC LỤC}%
     \@starttoc{toc}%
 }
 
+\tableofcontents
+
 \clearpage
```

---

### 2. Sửa số liệu Flyway tại [`03_Chapters/1.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/03_Chapters/1.tex)

```diff
--- a/final/reports/03_Chapters/1.tex
+++ b/final/reports/03_Chapters/1.tex
@@ -42,7 +42,7 @@
 \end{itemize}
 
-Dữ liệu được quản lý trong cơ sở dữ liệu quan hệ (theo sơ đồ ERD của nhóm) với 17 bản ghi Flyway migration hoàn chỉnh, bao gồm thông tin tài khoản, lớp học, bài tập/module, bài nộp, câu trả lời, điểm chấm và annotation lỗi; hệ thống cho phép nhiều người dùng truy cập đồng thời. 
+Dữ liệu được quản lý trong cơ sở dữ liệu quan hệ (theo sơ đồ ERD của nhóm) với 5 phiên bản Flyway migration hoàn chỉnh (quản lý 17 bảng thực thể quan hệ CSDL), bao gồm thông tin tài khoản, lớp học, bài tập/module, bài nộp, câu trả lời, điểm chấm và annotation lỗi; hệ thống cho phép nhiều người dùng truy cập đồng thời. 
 
 \subsection{Tổ chức hệ thống}
 Kiến trúc hệ thống được triển khai trên nền tảng website phân tán: 
@@ -51,7 +51,7 @@
 \begin{itemize}
     \item \textbf{Frontend:} React 19, Vite, TypeScript, Shadcn UI, Radix UI, Tailwind CSS, Lucide React. 
-    \item \textbf{Backend:} Java 21, Spring Boot 3.x, Spring Data JPA + Hibernate, Flyway (quản lý 17 bản ghi migration). 
+    \item \textbf{Backend:} Java 21, Spring Boot 3.x, Spring Data JPA + Hibernate, Flyway (quản lý 5 phiên bản migration cho 17 bảng thực thể CSDL). 
     \item \textbf{Cơ sở dữ liệu \& Lưu trữ đa môi trường:} 
```

---

### 3. Sửa số liệu Flyway tại [`03_Chapters/4.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/03_Chapters/4.tex)

```diff
--- a/final/reports/03_Chapters/4.tex
+++ b/final/reports/03_Chapters/4.tex
@@ -33,7 +33,7 @@
 \subsection{Kiểm thử triển khai (Implementation Testing)}
 \begin{itemize}
-    \item \textbf{Mục đích:} Đảm bảo hệ thống hoạt động ổn định và nhất quán trên cả hai môi trường: môi trường cục bộ container hóa bằng Docker Compose và môi trường Staging tiền phát hành trên máy chủ đám mây. Kiểm tra toàn diện cơ chế migration 17 bản ghi Flyway và tính toàn vẹn dữ liệu. 
+    \item \textbf{Mục đích:} Đảm bảo hệ thống hoạt động ổn định và nhất quán trên cả hai môi trường: môi trường cục bộ container hóa bằng Docker Compose và môi trường Staging tiền phát hành trên máy chủ đám mây. Kiểm tra toàn diện cơ chế migration 5 phiên bản Flyway (quản lý 17 bảng thực thể CSDL) và tính toàn vẹn dữ liệu. 
     \item \textbf{Phạm vi \& cách tiếp cận:} 
```

---

### 4. Sửa số liệu Flyway tại [`03_Chapters/6.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/03_Chapters/6.tex)

```diff
--- a/final/reports/03_Chapters/6.tex
+++ b/final/reports/03_Chapters/6.tex
@@ -54,7 +54,7 @@
 USA-01 đến USA-06 & Usability & Khả năng sử dụng: thao tác trực quan, giao diện nhất quán, thông báo lỗi/thành công rõ ràng, form có validation, hiển thị tốt trên desktop/mobile, điều hướng thuận tiện. & Lighthouse, Chrome DevTools, Selenium WebDriver, test case thủ công & $\geq$ 80\% \\ \hline
-MAI-01 đến MAI-06 & Maintainability & Khả năng bảo trì: mã nguồn tách module rõ ràng theo DDD, quản lý phiên bản qua Git/GitHub, quản lý 17 Flyway migrations, tài liệu cài đặt đầy đủ, không gây lỗi hồi quy. & SonarQube, Project Doctor, Vitest, JUnit 5, Selenium regression & $\geq$ 80\% \\ \hline
+MAI-01 đến MAI-06 & Maintainability & Khả năng bảo trì: mã nguồn tách module rõ ràng theo DDD, quản lý phiên bản qua Git/GitHub, quản lý 5 phiên bản Flyway migrations (cho 17 bảng CSDL), tài liệu cài đặt đầy đủ, không gây lỗi hồi quy. & SonarQube, Project Doctor, Vitest, JUnit 5, Selenium regression & $\geq$ 80\% \\ \hline
```

---

### 5. Sửa số liệu Flyway tại [`03_Chapters/A.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/03_Chapters/A.tex)

```diff
--- a/final/reports/03_Chapters/A.tex
+++ b/final/reports/03_Chapters/A.tex
@@ -76,7 +76,7 @@
 00\_PI-Khởi tạo dự án-Group-4.docx & Nội bộ & 09/2026 \\ \hline
-Sơ đồ thực thể quan hệ (ERD) - Group 4 (17 Flyway migrations) & Nội bộ & 09/2026 \\ \hline
+Sơ đồ thực thể quan hệ (ERD) - Group 4 (17 bảng quan hệ CSDL, 5 Flyway migrations) & Nội bộ & 09/2026 \\ \hline
 EnglishHub\_TestCase\_Matrix.xlsx (Ma trận kiểm thử gốc) & \texttt{docs/testing/} & 08/2026 \\ \hline
```

---

## 6. KẾT LUẬN & KIẾN NGHỊ

1. **Về mặt hình thức và đề mục**: Báo cáo Kế hoạch kiểm thử `03_TP` của nhóm EnglishHub đã đạt sự tương thích tuyệt đối (100%) so với khung mẫu của môn học, được định dạng LaTeX chỉn chu, chuyên nghiệp.
2. **Về mặt kỹ thuật**: Chiều sâu kỹ thuật và tính thực chứng của báo cáo là điểm cộng rất lớn trước hội đồng bảo vệ, do nhóm đã thực sự triển khai đầy đủ các công cụ kiểm thử hiện đại (Selenium POM E2E, Vitest, JUnit 5, k6) và kiểm thử gắn chặt với 36 Use Cases thực tế.
3. **Về việc khắc phục lỗi**: Sau khi áp dụng 5 bước diff trên cho bản cục bộ, báo cáo `03_TP` sẽ hoàn toàn sạch lỗi, đồng bộ số liệu 100% với Báo cáo `01_SRS`, Báo cáo `02_PP` và cấu trúc mã nguồn trong repository.
