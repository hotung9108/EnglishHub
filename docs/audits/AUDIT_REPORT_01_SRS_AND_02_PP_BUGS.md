# BÁO CÁO TỔNG HỢP LỖI VÀ ĐỘ LỆCH: BÁO CÁO 01_SRS VÀ 02_PP (SO VỚI MẪU MÔN HỌC & CODEBASE)

> **Dự án**: EnglishHub — Nền tảng Quản lý Bài tập và Chấm chữa Bài tiếng Anh Thông minh  
> **Thời điểm lập báo cáo**: **09/11/2026**  
> **Người lập**: Trợ lý Kỹ thuật AI (Pair Programming with PM Hồ Việt Tùng)  
> **Tài liệu đối soát**:
> 1. Bản mẫu môn học: [`overleaf_reports/01. SRS - Đặc tả yêu cầu - Group-XXX.docx`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/01.%20SRS%20-%20Đặc%20tả%20yêu%20cầu%20-%20Group-XXX.docx) và [`overleaf_reports/02. PP - Quản lý dự án - Group-XXX.docx`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/02.%20PP%20-%20Quản%20lý%20dự%20án%20-%20Group-XXX.docx) *(TS. Nguyễn Trọng Phúc)*.
> 2. Báo cáo nhóm trên Overleaf: [`final/reports/01_SRS.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/01_SRS.tex) và [`final/reports/02_PP.tex`](file:///D:/Codin/utc-code/HK4_1/Project1/EnglishHub/overleaf_reports/Project_1/final/reports/02_PP.tex).
> 3. Hệ thống mã nguồn và Trello Board `Project1`.

---

## 1. TỔNG QUAN KẾT QUẢ ĐỐI SOÁT

Qua quá trình kiểm toán đối xứng giữa tài liệu mẫu môn học (file Word) với tài liệu LaTeX hiện hành của nhóm và mã nguồn thực tế, chúng tôi ghi nhận:

* **Về mức độ hoàn thiện nghiệp vụ**: Cả hai báo cáo `01_SRS` và `02_PP` của nhóm đều có chiều sâu kỹ thuật, tính thực tiễn và độ bao phủ **vượt trội hơn rất nhiều so với bản mẫu Word** (Hệ thống 36 Use Cases so với 14 Use Cases ở mẫu; Quy trình 10 Sprints chi tiết 257 thẻ Trello; Kiến trúc Domain-Driven Design, microservice AI Gemini 2.5 Flash SDK, Docker đa môi trường).
* **Về lỗi và sai lệch phát hiện được**: Tổng hợp gồm **12 vấn đề** (gồm 3 lỗi nghiêm trọng P1 về sai số kỹ thuật thực tế CSDL Flyway, 2 lỗi định dạng LaTeX P2, và 7 điểm sai khác nhỏ P3 về cấu trúc/tiêu đề so với bản mẫu Word).

---

## 2. BẢNG DANH MỤC LỖI CHI TIẾT THEO TỪNG BÁO CÁO

### 2.1. Danh mục lỗi trong Báo cáo 01: SRS (Đặc tả yêu cầu phần mềm)

| Mã lỗi | Vị trí (File & Dòng) | Phân loại | Mô tả chi tiết lỗi | Mức độ | Trạng thái hiện tại | Giải pháp khắc phục |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| **BUG-SRS-01** | `final/reports/Chapter/YeuCauPhiChucNang.tex` (L204, L225) | Lỗi logic phân cấp LaTeX | Khai báo `\section{Performance...}` và `\section{Security...}` khiến LaTeX tự sinh ra **CHƯƠNG 5: PERFORMANCE** và **CHƯƠNG 6: SECURITY** độc lập, văng ra ngoài Chương 4. | **P1 (Cao)** | **ĐÃ KHẮC PHỤC** | Đã xóa bỏ hoàn toàn 2 phần theo chỉ đạo L1 của PM. Chương 4 hiện chuẩn hóa 4.1 Usability và 4.2 Maintainability. |
| **BUG-SRS-02** | `final/reports/Chapter/CongCuVaCongNgheSuDung.tex` (L10) | Sai số kỹ thuật thực tế | Báo cáo ghi *"17 phiên bản Flyway Database Migration (từ V1 đến V17)"*, trong khi mã nguồn thực tế chỉ có **5 tệp migration (V1..V5)** quản lý **17 bảng quan hệ**. | **P1 (Cao)** | **ĐÃ KHẮC PHỤC** | Đã đính chính thành: *"5 phiên bản Flyway Database Migration (V1 đến V5) quản lý 17 bảng quan hệ CSDL"*. |
| **BUG-SRS-03** | `final/reports/Chapter/CongCuVaCongNgheSuDung.tex` (L11, L22) | Thiếu thông tin công cụ | Thiếu các thư viện trích xuất tài liệu Writing (`pypdf`, `python-docx`), giao tiếp S3 (`httpx`), công cụ test AI (`Pytest`), và chưa cập nhật số liệu 257 thẻ Trello 10 Sprints. | **P2 (Trung bình)** | **ĐÃ KHẮC PHỤC** | Đã bổ sung đầy đủ các công cụ và số liệu thực tế vào báo cáo cục bộ và Overleaf Cloud. |
| **BUG-SRS-04** | `final/reports/01_SRS.tex` (L526--L557) | Thiếu thông tin so với mẫu | Bảng phân công nhiệm vụ chỉ ghi họ tên, **thiếu cột Mã sinh viên (MSSV)** và **thiếu cột STT** so với cấu trúc bảng mẫu Word của Thầy. | **P2 (Trung bình)** | **CẦN DUYỆT SỬA** | Bổ sung MSSV ngay dưới tên thành viên: `Hồ Việt Tùng (231230949)`, `Đoàn Thái Sơn (231220886)`... và đánh số thứ tự. |
| **BUG-SRS-05** | `final/reports/01_SRS.tex` (L522) | Lệch tiêu đề so với mẫu | Tiêu đề bảng ghi là `BẢNG PHÂN CÔNG NHIỆM VỤ`, trong khi bản mẫu Word của Thầy ghi là `BẢNG PHÂN CÔNG VÀ ĐÁNH GIÁ`. | **P3 (Thấp)** | **CẦN DUYỆT SỬA** | Đổi tiêu đề thành: `\section*{BẢNG PHÂN CÔNG NHIỆM VỤ VÀ ĐÁNH GIÁ}`. |
| **BUG-SRS-06** | `final/reports/01_SRS.tex` (L471, L476) | Lỗi cú pháp LaTeX | Lệnh `\tableofcontents` được gọi tại dòng 471 trước khi lệnh `\renewcommand{\tableofcontents}` được khai báo tại dòng 476, dẫn đến lệnh redefine bị vô hiệu. | **P3 (Thấp)** | **CẦN DUYỆT SỬA** | Dọn dẹp khối redefine trùng lặp trong phần thân văn bản. |
| **BUG-SRS-07** | `final/reports/Chapter/GioiThieu.tex` (L2) & `YeuCauChucNang.tex` (L5, L69) | Lệch từ ngữ tiểu mục | - `GIỚI THIỆU` thay vì `GIỚI THIỆU CHUNG`.<br/>- `Tác nhân` thay vì `Các tác nhân`.<br/>- `Sơ đồ ca sử dụng` thay vì `Biểu đồ use case`. | **P3 (Thấp)** | **CẦN DUYỆT SỬA** | Cân nhắc tinh chỉnh tiêu đề mục con để trùng khớp 100% từng chữ cái với bản Word mẫu. |

---

### 2.2. Danh mục lỗi trong Báo cáo 02: PP (Kế hoạch quản lý dự án)

| Mã lỗi | Vị trí (File & Dòng) | Phân loại | Mô tả chi tiết lỗi | Mức độ | Trạng thái hiện tại | Giải pháp khắc phục |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| **BUG-PP-01** | `final/reports/02_Chapters/Chapter_03.tex` (L10) | Sai số kỹ thuật thực tế | Ghi nhầm: *"thông qua 17 kịch bản di chuyển dữ liệu (Flyway Migrations)"*. Thực tế chỉ có 5 files `V1__init_schema.sql` đến `V5__increase_doc_mime_type_length.sql` quản lý 17 bảng. | **P1 (Cao)** | **CHƯA SỬA** | Đổi thành: *"thông qua 5 kịch bản di chuyển dữ liệu (Flyway Migrations từ V1 đến V5) quản lý 17 bảng quan hệ CSDL"*. |
| **BUG-PP-02** | `final/reports/02_Chapters/Chapter_05.tex` (L100) | Sai số kỹ thuật thực tế | Ghi nhầm: *"qua 17 bản ghi di chuyển dữ liệu (Flyway Migrations)"* trong phần CSDL của Cấu trúc công việc (WBS). | **P1 (Cao)** | **CHƯA SỬA** | Đổi thành: *"qua 5 bản ghi di chuyển dữ liệu (Flyway Migrations từ V1 đến V5) quản lý 17 bảng quan hệ CSDL"*. |
| **BUG-PP-03** | `final/reports/02_Chapters/Chapter_06.tex` (L235 & L257) | Sai số kỹ thuật thực tế | - L235 ghi: *"Flyway (17 migration scripts)"*.<br/>- L257 ghi: *"Baseline Cơ sở dữ liệu (17 migration scripts Flyway)"*. | **P1 (Cao)** | **CHƯA SỬA** | Đổi thành: *"Flyway (5 migration scripts quản lý 17 bảng quan hệ CSDL)"* tại cả 2 dòng. |
| **BUG-PP-04** | `final/reports/02_Chapters/Chapter_06.tex` (L138--L146) | Thiếu thông tin so với mẫu | Bảng 6.2 (Quản lý nhân viên) chỉ có cột Họ tên, **thiếu Mã sinh viên (MSSV)** để đối chiếu học phần của sinh viên thực hiện. | **P2 (Trung bình)** | **CHƯA SỬA** | Bổ sung MSSV vào cột Họ tên: `Hồ Việt Tùng (231230949)`, `Phạm Minh Tuấn (231230946)`... |
| **BUG-PP-05** | `final/reports/02_PP.tex` (L354 & L409) | Lệch tiêu đề trang bìa | Trang bìa ngoài và bìa trong ghi *"TÀI LIỆU KẾ HOẠCH DỰ ÁN"*, thiếu từ *"QUẢN LÝ"* so với tiêu đề bản Word của Thầy (*"TÀI LIỆU KẾ HOẠCH QUẢN LÝ DỰ ÁN"*). | **P3 (Thấp)** | **CHƯA SỬA** | Đổi thành: `{\Large \bfseries TÀI LIỆU KẾ HOẠCH QUẢN LÝ DỰ ÁN}`. |
| **BUG-PP-06** | `final/reports/02_PP.tex` (L482, L487) & (L497, L504) | Lỗi định dạng LaTeX | - Gọi `\tableofcontents` trước khi redefine ở L487.<br/>- Tên danh mục ghi "DANH MỤC ẢNH" và "DANH MỤC BẢNG" thay vì "DANH MỤC HÌNH ẢNH" và "DANH MỤC BẢNG BIỂU". | **P3 (Thấp)** | **CHƯA SỬA** | Dọn dẹp dòng trùng lặp và đồng bộ tên danh mục chuẩn xác. |

---

## 3. PHÂN TÍCH SO SÁNH CHUYÊN SÂU GIỮA MẪU WORD VÀ BÁO CÁO NHÓM

### 3.1. Điểm giống nhau và tương thích 100%
1. **Cấu trúc khung môn học**: Cả 2 báo cáo đều tuân thủ chặt chẽ đề cương học phần Project 1 do TS. Nguyễn Trọng Phúc hướng dẫn:
   - `01_SRS`: Gồm Trang bìa, Lời cảm ơn, Mục lục, Danh mục, Lời mở đầu, Bảng phân công, Chương 1 (Giới thiệu), Chương 2 (Giải pháp kỹ thuật), Chương 3 (Yêu cầu chức năng) và Yêu cầu phi chức năng.
   - `02_PP`: Gồm Trang bìa, Lời cảm ơn, Mục lục, Danh mục, Lời mở đầu, Chương 1 (Giới thiệu), Chương 2 (Điều lệ dự án), Chương 3 (Tổng quan), Chương 4 (Giả định, ràng buộc, rủi ro), Chương 5 (Phạm vi dự án), Chương 6 (Phương pháp quản lý tổng thể gồm 7 mục con).
2. **Quy cách bảng đặc tả Use Case và hình ảnh**:
   - Mỗi Use Case đều có đủ 3 cấu phần chuẩn: Sơ đồ hoạt động (Activity Diagram) $\rightarrow$ Bảng đặc tả Use Case chi tiết $\rightarrow$ Giao diện UI (Wireframe / Mockup).
3. **Quy cách quản lý tiến độ Scrum**:
   - Đều lựa chọn mô hình Scrum với chu kỳ tuần, quản trị qua Trello và Git/GitHub.

---

### 3.2. Điểm vượt trội của Báo cáo EnglishHub so với Mẫu Word
1. **Độ bao phủ Use Cases**: Mẫu Word chỉ có 14 Use Cases cho bài toán từ vựng quiz đơn giản. EnglishHub có tới **36 Use Cases** bao trọn toàn diện 4 kỹ năng Nghe-Nói-Đọc-Viết, chấm chữa AI, ma trận điểm số và phân hệ quản trị.
2. **Chương 4 Yêu cầu phi chức năng (NFR)**:
   - Trong mẫu Word, NFR chỉ là mục con 3.5 gồm 2 câu ngắn sơ sài (trình duyệt web và truy cập đồng thời).
   - Trong EnglishHub, NFR được xây dựng thành **Chương 4 độc lập**, xác định rõ 6 tiêu chí Usability (`USA-01..06`) và 6 tiêu chí Maintainability (`MAI-01..06`) có công cụ đo lường tự động (Lighthouse, SonarQube, Excel) và ngưỡng đạt $\ge 80\%$.
3. **Quản lý lịch trình 10 Sprints và Cột Testing**:
   - Bảng 6.1 trong `02_PP` phân rã chi tiết trọn vẹn 10 Sprints độc lập (từ Sprint 0 đến Sprint 10) khớp chính xác với 257 thẻ Trello.
   - Bổ sung quy chuẩn SDD với cột `Testing` chuyên biệt cho Tester kiểm thử trước khi bàn giao PM duyệt.
4. **Ma trận rủi ro định lượng**:
   - Bảng 4.1 trong `02_PP` phân loại 6 rủi ro chính với điểm xác suất, tác động, mức ưu tiên và chiến lược đối phó PMP chuẩn mực.

---

## 4. MA TRẬN ĐỐI CHIẾU SỬA LỖI (FIX CHECKLIST)

Khi được PM phê duyệt, các hành động sửa lỗi sẽ được thực thi đồng bộ:

```mermaid
flowchart TD
    A["Bắt đầu Chuẩn hóa Báo cáo"] --> B["Sửa Báo cáo 01_SRS"]
    A --> C["Sửa Báo cáo 02_PP"]
    
    B --> B1["Bổ sung MSSV vào Bảng phân công nhiệm vụ"]
    B --> B2["Đổi tiêu đề Bảng phân công nhiệm vụ và đánh giá"]
    B --> B3["Dọn dẹp lệnh tableofcontents trùng lặp"]
    B --> B4["Đồng bộ tên DANH MỤC HÌNH ẢNH / BẢNG BIỂU"]
    
    C --> C1["Sửa 3 vị trí ghi nhầm 17 Flyway migrations thành 5 migrations"]
    C --> C2["Bổ sung MSSV vào Bảng 6.2 Quản lý nhân viên"]
    C --> C3["Đổi tiêu đề bìa thành TÀI LIỆU KẾ HOẠCH QUẢN LÝ DỰ ÁN"]
    C --> C4["Đồng bộ tên danh mục và dọn lệnh tableofcontents"]
    
    B1 & B2 & B3 & B4 --> D["Kiểm tra biên dịch cục bộ"]
    C1 & C2 & C3 & C4 --> D
    
    D --> E["Chạy script pyoverleaf đồng bộ lên Overleaf Cloud"]
    E --> F["Nghiệm thu hoàn tất 100%"]
```

---

## 5. KẾT LUẬN & KIẾN NGHỊ

1. **Về Báo cáo 01 (SRS)**: Sau khi đã xóa hoàn toàn Performance và Security theo lệnh của bạn, báo cáo đã hết các lỗi nghiêm trọng. Chỉ còn các điểm cải tiến hình thức (bổ sung MSSV vào bảng và tinh chỉnh tiêu đề cho khớp từng chữ cái với mẫu).
2. **Về Báo cáo 02 (PP)**: Điểm mấu chốt kỹ thuật cần xử lý ngay là **sửa triệt để 3 vị trí ghi nhầm "17 Flyway migrations"** thành *"5 phiên bản Flyway migrations quản lý 17 bảng quan hệ"*. Đây là lỗi sai lệch số liệu thực tế với codebase cần được làm sạch để đảm bảo tính nhất quán tuyệt đối giữa mã nguồn, SRS và PP.
