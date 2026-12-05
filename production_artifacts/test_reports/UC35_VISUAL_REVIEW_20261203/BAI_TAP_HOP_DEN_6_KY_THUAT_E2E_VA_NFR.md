# BÀI TẬP KIỂM THỬ HỘP ĐEN (6 KỸ THUẬT), E2E VÀ KIỂM THỬ PHI CHỨC NĂNG (NFR) — ENGLISHHUB

> **Tài liệu chuyên đề phục vụ bảo vệ đồ án (Mục III & Kiểm chứng NFR/E2E)**
> - **Môi trường kiểm thử trực tiếp:** `https://staging.hotung9108.me` (tái kiểm trọng tâm ngày `04–05/12/2026` trên bản build `PR #490 (2d9ce2d) · index-QPrIUpo4.js`, kết hợp kho ảnh nền `Pre-PR #490 · index-0EoMi4FA.js`).
> - **Cơ sở đặc tả & mô hình:** [SRS-final.pdf](../../../test/requirements/sources/final-srs-2026-11-21/SRS-final.pdf) và [technique-models.json](../../../test/selenium/catalog/technique-models.json).
> - **Kho minh chứng trực quan:** [compare.html](./compare.html) (**72** thư mục run, **2.071** lượt thực thi lưu vết, **17.364** ảnh PNG across **35/35 Use Cases** trên PC `1366×768`, Tablet `820×1180`, Mobile `390×844`).
> - **Báo cáo kiểm chứng tổng thể đi kèm:** [KIEM_CHUNG_TOAN_DIEN_35UC_6KY_THUAT_E2E_VA_NFR.md](./KIEM_CHUNG_TOAN_DIEN_35UC_6KY_THUAT_E2E_VA_NFR.md) và thư mục [NFR_LIVE_VERIFICATION_20261205](../NFR_LIVE_VERIFICATION_20261205/).

---

## MỤC LỤC NHANH
- [Phần I — Mục III. Bài tập kiểm thử hộp đen (6 kỹ thuật chuẩn)](#phần-i--mục-iii-bài-tập-kiểm-thử-hộp-đen-6-kỹ-thuật-chuẩn)
  - [1. Kỹ thuật phân lớp tương đương (EP)](#1-kỹ-thuật-phân-lớp-tương-đương-ep--equivalence-partitioning)
  - [2. Kỹ thuật phân tích giá trị biên (BVA)](#2-kỹ-thuật-phân-tích-giá-trị-biên-bva--boundary-value-analysis)
  - [3. Kết hợp phân lớp tương đương và phân tích giá trị biên (EP + BVA)](#3-kết-hợp-phân-lớp-tương-đương-và-phân-tích-giá-trị-biên-ep--bva)
  - [4. Kỹ thuật dùng bảng quyết định (DT — 2ⁿ)](#4-kỹ-thuật-dùng-bảng-quyết-định-dt--decision-table-2ⁿ)
  - [5. Kỹ thuật dùng bảng chuyển trạng thái (ST — |S| × |E|)](#5-kỹ-thuật-dùng-bảng-chuyển-trạng-thái-st--state-transition-s--e)
  - [6. Kỹ thuật sử dụng lược đồ nhân quả (CEG — Cause-Effect Graph)](#6-kỹ-thuật-sử-dụng-lược-đồ-nhân-quả-ceg--cause-effect-graph)
- [Phần II — Kiểm thử luồng tích hợp đầu–cuối (E2E Journeys)](#phần-ii--kiểm-thử-luồng-tích-hợp-đầu-cuối-e2e-journeys)
- [Phần III — Kiểm thử phi chức năng: Usability & Maintainability bằng công cụ](#phần-iii--kiểm-thử-phi-chức-năng-usability--maintainability-bằng-công-cụ)
- [Phần IV — Cẩm nang hỏi–đáp phản biện trước hội đồng (Defense Q&A)](#phần-iv--cẩm-nang-hỏiđáp-phản-biện-trước-hội-đồng-defense-qa)

---

## Phần I — Mục III. Bài tập kiểm thử hộp đen (6 kỹ thuật chuẩn)

Dự án áp dụng mô hình chính thức trong [technique-models.json](../../../test/selenium/catalog/technique-models.json) theo nguyên tắc *"Six techniques across applicable business rules; no requirement that all six apply to every UC"*: mỗi kỹ thuật được áp vào đúng quy tắc nghiệp vụ phù hợp nhất của EnglishHub, tính rõ **công thức số ca lý thuyết vs thực tế**, và nối thẳng tới **mã test case chạy thật trên Staging + ảnh chụp + Qase Case ID / Run ID**.

---

### 1. Kỹ thuật phân lớp tương đương (EP — Equivalence Partitioning)

#### 1.1. Định nghĩa miền và công thức tính số ca
- **Nguyên tắc:** Chia tập giá trị đầu vào của mỗi biến thành $k$ lớp tương đương rời nhau: lớp hợp lệ ($V_i$) và các lớp không hợp lệ ($IV_j$), sao cho mọi phần tử trong cùng một lớp có hành vi xử lý giống nhau.
- **Công thức (Weak Equivalence Class Testing — đơn lỗi):**
  $$N_{EP} = \max_{i} |V_i| + \sum_{j} |IV_j|$$
  Với 1 biến độc lập có $1$ lớp hợp lệ và $2$ lớp không hợp lệ (nhỏ hơn min, lớn hơn max), tổng số ca cần thiết là:
  $$N_{EP} = 1 + 2 = 3 \text{ ca kiểm thử}$$

#### 1.2. Áp dụng thực tế & kết quả chạy trên 3 thiết bị

**Bài toán EP-1 — Sĩ số tối đa lớp học (`class-form-capacity`, `SRS-UC008`, miền hợp lệ `[1..150]`):**

| Lớp tương đương | Miền giá trị | Giá trị đại diện chọn test | Kỳ vọng hệ thống | Mã test case (Qase ID) | PC (`1366×768`) | Tablet (`820×1180`) | Mobile (`390×844`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IV1` (Dưới mức tối thiểu) | $(-\infty, 0]$ | `-5`, `0` | Lỗi inline + vô hiệu nút lưu | `EP_CLS_001` (`EAM-8005`) | **BLOCKED** (7 ảnh, Pre-PR#490) | **FAILED** (7 ảnh, PR#490) | **FAILED** (7 ảnh, PR#490) |
| `V1` (Hợp lệ) | $[1, 150]$ | `1`, `50`, `150` | Cho phép nút lưu kích hoạt | `BVA_CLS_001` (`EAM-8007`) | **PASSED** (7 ảnh, PR#490) | **PASSED** (7 ảnh, PR#490) | **PASSED** (7 ảnh, PR#490) |
| `IV2` (Vượt mức tối đa) | $[151, +\infty)$ | `151`, `999` | Lỗi inline + vô hiệu nút lưu | `EP_CLS_002` (`EAM-8006`) | **FAILED** (4 ảnh, Pre-PR#490) | **FAILED** (7 ảnh, PR#490) | **FAILED** (7 ảnh, PR#490) |

**Bài toán EP-2 — Điểm chấm chính thức (`final-score-10`, `SRS-UC024`, miền hợp lệ `[0..10]`):**

| Lớp tương đương | Miền giá trị | Giá trị đại diện chọn test | Kỳ vọng hệ thống | Mã test case (Qase ID) | PC | Tablet | Mobile |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IV1` (Điểm âm) | $(-\infty, 0)$ | `-0.1` | Chặn lưu điểm âm | `BVA_GRD_002` (`EAM-8010`) | **PASSED** (7 ảnh, Pre-PR#490) | **PASSED** (7 ảnh, PR#490) | **PASSED** (7 ảnh, PR#490) |
| `V1` (Điểm hợp lệ) | $[0, 10]$ | `0`, `8.5`, `10` | Chấp nhận lưu & công bố | `BVA_GRD_001` (`EAM-8009`) / `CEG_JRN_001` (`EAM-8001`) | **PASSED** (13 & 17 ảnh, PR#490) | **PASSED** (13 & 17 ảnh, PR#490) | **PASSED** (13 & 17 ảnh, PR#490) |
| `IV2` (Vượt điểm tối đa) | $(10, +\infty)$ | `10.1` | Chặn lưu điểm vượt `maxScore` | `BVA_GRD_002` (`EAM-8010`) | **PASSED** (7 ảnh, Pre-PR#490) | **PASSED** (7 ảnh, PR#490) | **PASSED** (7 ảnh, PR#490) |

> **Phát hiện thực chất từ EP:** `EP_CLS_001` và `EP_CLS_002` cho thấy form tạo/sửa lớp chưa chặn triệt để giá trị sĩ số `<= 0` và `> 150` đúng như spec `SRS-UC008` (lỗi sản phẩm thực tế), trong khi toàn bộ 3 lớp của điểm số `SRS-UC024` đều đã xử lý đúng 100%.

---

### 2. Kỹ thuật phân tích giá trị biên (BVA — Boundary Value Analysis)

#### 2.1. Công thức tính số ca (2 chuẩn lý thuyết thường hỏi khi bảo vệ)
1. **Chuẩn BVA 2 giá trị ngoại biên (2-value BVA / ISTQB cho miền đóng $[min, max]$ bước $\delta$):**
   Mỗi đầu mút kiểm tra 2 giá trị sát biên $\{b, b \pm \delta\}$ $\Rightarrow$ Với 1 biến có 2 biên (trên & dưới):
   $$N_{BVA-2} = 4 \text{ điểm kiểm thử } \{min-\delta,\, min,\, max,\, max+\delta\}$$
   Nếu bài toán chỉ có **1 biên hữu hạn** (ví dụ kích thước file $\le MAX = 10\,\text{MB}$):
   $$N_{BVA-1\text{ biên}} = 2 \text{ điểm } \{MAX,\, MAX+1\}$$
2. **Chuẩn BVA nội biên $4n+1$ và Robust BVA $6n+1$ (giáo trình ĐH với $n$ biến độc lập):**
   - BVA hợp lệ chuẩn: $4n + 1$ giá trị $\{min, min+\delta, nom, max-\delta, max\}$ ($n=1 \Rightarrow 5$ điểm).
   - Robust BVA (có cả ngoại biên âm/dương): $6n + 1$ giá trị $\{min-\delta, min, min+\delta, nom, max-\delta, max, max+\delta\}$ ($n=1 \Rightarrow 7$ điểm).
   - **Cách làm của dự án:** Lấy đầy đủ $4$ mốc sát biên $\{min-\delta, min, max, max+\delta\}$ trong BVA và ghép giá trị danh định $nom$ trong EP+BVA $\Rightarrow$ **phủ trọn các điểm rủi ro cao nhất ngay sát biên** (và ở biên thành viên lớp `149 / 150 / 151` đã phát hiện đúng lỗi thật!).

#### 2.2. Bảng các miền BVA đã thực thi trên 3 thiết bị

| Miền biên & bước nhảy ($\delta$) | Các điểm biên kiểm thử | Mã test case (Qase ID) | PC | Tablet | Mobile | Nhận xét / Bằng chứng |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Sĩ số form lớp `[1..150]`, $\delta=1$ | `0, 1, 150, 151` | `EP_CLS_001` (`8005`), `BVA_CLS_001` (`8007`), `EP_CLS_002` (`8006`) | `BVA_CLS_001` **PASSED**; `EP_CLS_001` BLOCKED; `EP_CLS_002` FAIL | `BVA_CLS_001` **PASSED**; `EP_CLS_001/002` **FAILED** | `BVA_CLS_001` **PASSED**; `EP_CLS_001/002` **FAILED** | Xem [compare.html](./compare.html) (`#case=BVA_CLS_001`) |
| Thành viên thực tế trong lớp `[1..150]`, $\delta=1$ | `149` (`BELOW`), `150` (`AT`), `151` (`ABOVE`) | `MEM_004_BELOW` (`5024`), `MEM_004_AT` (`5025`), `MEM_004_ABOVE` (`5026`) | `BELOW/AT` **PASSED**; `ABOVE` **FAILED** (`PR#490`) | `BELOW/AT` **PASSED**; `ABOVE` **FAILED** (`PR#490`) | `BELOW/AT` **PASSED**; `ABOVE` **FAILED** (`PR#490`) | Bắt lỗi thật: API chưa trả HTTP 4xx khi vượt 150 |
| Điểm chấm `[0..10]`, $\delta=0.1$ | `-0.1, 0, 10, 10.1` | `BVA_GRD_001` (`8009`), `BVA_GRD_002` (`8010`), `SCR_005_OUT_OF_RANGE` (`5065`) | **PASSED** (13/7/10 ảnh) | **PASSED** (13/7/10 ảnh) | **PASSED** (13/7/10 ảnh) | `BVA_GRD_001` chạy mới trên `PR#490` |
| Dung lượng tài liệu presign ($\le 10\,\text{MB}$, `UC021`) | `10.485.760` bytes, `10.485.761` bytes | `BVA_UPL_001` (`8012`) | **PASSED** (7 ảnh, Pre-PR#490) | **PASSED** (7 ảnh, PR#490) | **PASSED** (7 ảnh, PR#490) | Kiểm validate kích thước khi xin presigned URL |
| Audio bài tập (`UC012`) | `BELOW`, `AT`, `ABOVE` | `ASG_008_BELOW` (`5033`), `ASG_008_AT` (`5034`), `ASG_008_ABOVE` (`5035`) | `BELOW/AT` **PASSED**; `ABOVE` **FAILED** | `BELOW/AT` **PASSED**; `ABOVE` **FAILED** | `BELOW/AT` **PASSED**; `ABOVE` **FAILED** | Bắt lỗi thật: cho lưu bài có audio vượt ngưỡng |
| Ảnh đại diện (`UC003`) | `BELOW`, `AT`, `ABOVE` | `PROF_004_BELOW` (`5000`), `PROF_004_AT` (`5001`), `PROF_004_ABOVE` (`5002`) | **PASSED** (10 ảnh × 3) | **PASSED** (10 ảnh × 3) | **PASSED** (10 ảnh × 3) | Đạt 3/3 thiết bị |
| Giới hạn tối thiểu bài viết (`UC016`) & số lần làm bài (`UC019`) | `MIN_BELOW`, `MIN_AT`; `FIRST`, `LAST`, `EXCEEDED` | `DO_004_MIN_BELOW/AT` (`5044/5045`), `DO_012_FIRST/LAST/EXCEEDED` (`5048/5049/5050`) | **PASSED** (7 ảnh × 5) | **PASSED** (7 ảnh × 5) | **PASSED** (7 ảnh × 5) | Đạt 3/3 thiết bị |

---

### 3. Kết hợp phân lớp tương đương và phân tích giá trị biên (EP + BVA)

#### 3.1. Công thức hợp nhất
Thay vì chạy trùng lặp EP riêng và BVA riêng trên cùng một ô nhập, kỹ thuật kết hợp giữ:
- **Giá trị đại diện nội miền** ($nom$) từ EP + **giá trị biên chính xác** $\{min, max\}$ của lớp hợp lệ $\rightarrow$ gom vào 1 ca dương tính tích hợp;
- **Giá trị sát ngoại biên** $\{min-\delta, max+\delta\}$ và **đại diện xa biên** từ EP $\rightarrow$ gom vào các ca âm tính theo nhánh xử lý.

#### 3.2. Ma trận kết hợp trong `technique-models.json`

| Miền | Phân lớp kết hợp | Điểm biên (`BVA`) | Đại diện (`EP`) | Mã test case (Qase ID) | PC | Tablet | Mobile |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Sĩ số lớp `[1..150]` | `below capacity` | `0` | `-5` | `EP_CLS_001` (`EAM-8005`) | BLOCKED | **FAILED** | **FAILED** |
| Sĩ số lớp `[1..150]` | `valid capacity` | `1`, `150` | `50` | `BVA_CLS_001` (`EAM-8007`) | **PASSED** | **PASSED** | **PASSED** |
| Sĩ số lớp `[1..150]` | `above capacity` | `151` | `999` | `EP_CLS_002` (`EAM-8006`) | **FAILED** | **FAILED** | **FAILED** |
| Điểm số `[0..10]` | `valid score` | `0`, `10` | `8.5` | `BVA_GRD_001` (`EAM-8009`) | **PASSED** | **PASSED** | **PASSED** |
| Điểm số `[0..10]` | `invalid score` | `-0.1`, `10.1` | `-0.1`, `10.1` | `BVA_GRD_002` (`EAM-8010`) | **PASSED** | **PASSED** | **PASSED** |

---

### 4. Kỹ thuật dùng bảng quyết định (DT — Decision Table, $2^n$)

#### 4.1. Công thức tính số ca
Với $n$ điều kiện nhị phân (`True` / `False`), số tổ hợp lý thuyết của bảng đầy đủ là:
$$N_{DT\_full} = 2^n$$
Sau khi hợp nhất các cột có cùng hành động kết quả bằng ký hiệu *không quan tâm* (`-` / Don't care), ta thu được số quy tắc rút gọn $N_{DT\_reduced} \le 2^n$.

#### 4.2. Bảng quyết định 1 — `DT-ENROLL` (`SRS-UC009`: Ghi danh học viên vào lớp, $n = 2 \Rightarrow 2^2 = 4$ quy tắc)

| Điều kiện / Hành động | R1 | R2 | R3 | R4 |
| :--- | :---: | :---: | :---: | :---: |
| `C1`: Học viên đã có trong lớp (`studentAlreadyEnrolled`) | `F` | `T` | `F` | `T` |
| `C2`: Lớp đã đạt trần 150 HV (`classAt150`) | `F` | `F` | `T` | `T` |
| **Kỳ vọng hệ thống** | Thêm HV & lưu danh sách | Từ chối trùng, giữ nguyên lớp | Khóa picker / chặn HV thứ 151 | Từ chối, giữ nguyên lớp |
| **Mã test case thực tế (Qase)** | `MEM_001` (`EAM-4896`) | `MEM_002` (`EAM-4897`), `MEM_009_DUPLICATE_ADD_GUARD` (`EAM-5619`) | `DT_CLS_001` (`EAM-8008`) | *(GAP_NOT_RUN — trùng nhánh chặn bởi C1 & C2)* |
| **Kết quả PC / Tablet / Mobile** | **PASSED / PASSED / PASSED** (7 ảnh) | **PASSED / PASSED / PASSED** (7 & 12 ảnh, `PR#490`) | **FAILED / FAILED / FAILED** (4/7/7 ảnh) | Chưa chạy riêng tổ hợp `(T, T)` |

#### 4.3. Bảng quyết định 2 — `DT-ADJUST` (`DEC-GRADE-ADJUST-AUDIT`: Điều chỉnh điểm đã công bố, $n = 2 \Rightarrow 2^2 = 4$ cột $\rightarrow$ rút gọn còn $3$ quy tắc)

| Điều kiện / Hành động | R1 | R2 | R3 (gộp `F,T` & `F,F`) |
| :--- | :---: | :---: | :---: |
| `C1`: Điểm nằm trong miền `[0..maxScore]` (`scoreValid`) | `T` | `T` | `F` |
| `C2`: Có nhập lý do điều chỉnh (`reasonPresent`) | `F` | `T` | `-` *(Don't care)* |
| **Kỳ vọng hệ thống** | Từ chối lưu, giữ nguyên điểm cũ | Lưu điểm mới + ghi log `old/new/reason` | Từ chối lưu, giữ nguyên điểm chính thức |
| **Mã test case thực tế (Qase)** | `DT_GRD_001` (`EAM-8011`) | `DT_GRD_001` (`EAM-8011`), `JOURNEY_004` (`EAM-8004`) | `SCR_005_OUT_OF_RANGE` (`EAM-5065`) |
| **Kết quả PC / Tablet / Mobile** | **PASSED / PASSED / PASSED** (`PR#490`, 13 ảnh) | **PASSED / PASSED / PASSED** (`PR#490`, 13 & 17 ảnh) | **PASSED / PASSED / PASSED** (10 ảnh) |

---

### 5. Kỹ thuật dùng bảng chuyển trạng thái (ST — State Transition, $|S| \times |E|$)

#### 5.1. Định nghĩa và công thức tính số ca
- Tập trạng thái vòng đời bài nộp (`SRS-UC021 / SRS-UC023`): $|S| = 4$ trạng thái:
  `S0: NO_ATTEMPT` $\rightarrow$ `S1: IN_PROGRESS` $\rightarrow$ `S2: SUBMITTED` $\rightarrow$ `S3: GRADED`.
- Tập sự kiện tác động chính: $|E| = 3$ sự kiện (`E1: Khởi tạo POST /submissions`, `E2: Nộp bài / gửi sửa đáp án`, `E3: GV công bố điểm chính thức`).
- **Ma trận đầy đủ:** $|S| \times |E| = 4 \times 3 = 12$ ô, trong đó:
  - Phủ **0-switch (all-transitions)**: tối thiểu đi qua $3$ chuyển tiếp hợp lệ ($S0 \to S1 \to S2 \to S3$) + các chuyển tiếp âm tính quan trọng ($S2 \xrightarrow{\text{resubmit/edit}} S2$ bị từ chối HTTP `400/409`; $S1 \xrightarrow{\text{submit all blank}} S1$ bị hộp thoại Q7 chặn).

#### 5.2. Sơ đồ chuyển trạng thái & Bảng chuyển trạng thái ($4 \times 3$)

```mermaid
stateDiagram-v2
    [*] --> NO_ATTEMPT
    NO_ATTEMPT --> IN_PROGRESS: "E1: POST /assignments/{id}/submissions"
    IN_PROGRESS --> IN_PROGRESS: "Q7: Nộp khi bỏ trống 100% -> Cảnh báo chặn (VIS_UC019_ALL_BLANK_BLOCKED)"
    IN_PROGRESS --> SUBMITTED: "E2: Nộp từng module -> Nộp bài cha (ST_SUB_001)"
    SUBMITTED --> SUBMITTED: "E2 (âm): Resubmit/sửa module -> HTTP 400/409, không đổi dữ liệu (ST_SUB_001)"
    SUBMITTED --> GRADED: "E3: GV công bố điểm chính thức (gradingRecordState=COMPLETED)"
    GRADED --> [*]
```

| Trạng thái hiện tại | `E1`: Khởi tạo lượt làm (`POST /submissions`) | `E2`: Nộp bài / gửi sửa module | `E3`: GV công bố điểm chính thức |
| :--- | :--- | :--- | :--- |
| **`S0: NO_ATTEMPT`** | $\rightarrow$ **`IN_PROGRESS`** (`ST_SUB_001`) | Không hợp lệ (chưa có `submissionId`) | Không hợp lệ *(Qase 8003 ghi nhận giới hạn chưa test riêng nhánh chấm trước nộp)* |
| **`S1: IN_PROGRESS`** | Giữ nguyên phiên đang làm (`UC022_EXT_SINGLE_ACTIVE_IN_PROGRESS`) | Nếu 100% trống $\rightarrow$ Chặn (Q7 `VIS_UC019_ALL_BLANK_BLOCKED`); nếu đủ bài $\rightarrow$ **`SUBMITTED`** (`ST_SUB_001`) | Chưa hợp lệ ở UI tiêu chuẩn |
| **`S2: SUBMITTED`** | Chỉ tạo lượt mới nếu còn `maxAttempts` (`DO_012_*`) | **Từ chối (HTTP `400/409`), giữ nguyên trạng thái `SUBMITTED`** (`ST_SUB_001`) | $\rightarrow$ **`GRADED`** (`ST_SUB_001`, `EAM-8003`) |
| **`S3: GRADED`** | Tạo lượt thi lại mới nếu còn lượt (`DO_012_*`) | Chặn sửa đáp án bài đã chấm | Điều chỉnh điểm qua luồng audit (`DT_GRD_001`, `JOURNEY_004`) |

- **Kết quả chạy thực tế trên Staging `PR #490`:**
  - `ST_SUB_001` (`EAM-8003`): **PASSED** trên PC, Tablet, Mobile (**13 ảnh/thiết bị**, build `index-QPrIUpo4.js`).
  - `VIS_UC019_ALL_BLANK_BLOCKED` (`EAM-8057`, chốt quy tắc Q7): **PASSED** trên PC, Tablet, Mobile (**13 ảnh/thiết bị**, build `index-QPrIUpo4.js`, Qase Runs `53, 59, 60`).
  - Bổ sung vòng đời phiên đăng nhập (`UC002`): `LOGOUT_004` (`EAM-4847`) — **PASSED** trên PC, Tablet, Mobile (**25 ảnh/thiết bị**, Qase Runs `52, 54, 55`).

---

### 6. Kỹ thuật sử dụng lược đồ nhân quả (CEG — Cause-Effect Graph)

#### 6.1. Định nghĩa nguyên nhân, kết quả, ràng buộc và công thức
- **Bài toán (`SRS-UC024 / DEC-GRADE-ADJUST-AUDIT`):**
  - **5 Nguyên nhân ($c = 5$):**
    - `C1`: Học viên đã nộp file/media hợp lệ.
    - `C2`: Giảng viên hiện tại sở hữu bài tập/lớp đó (`teacher owns assignment`).
    - `C3`: Điểm chấm nằm trong miền `[0..maxScore]`.
    - `C4`: Có lý do điều chỉnh khi sửa điểm đã công bố *(ràng buộc: ở lần chấm đầu tiên, `C4 = True` theo định nghĩa)*.
    - `C5`: Tệp đã lưu trữ có thể truy xuất/tải lại (`stored file is retrievable`).
  - **3 Kết quả ($m = 3$):**
    - `E1 = C1 ∧ C2 ∧ C3 ∧ C4` — Được phép lưu điểm chính thức.
    - `E2 = E1 ∧ (readback thành công)` — Học viên xem lại được đúng điểm & nhận xét.
    - `E3 = C1 ∧ C5` — File/audio đính kèm còn sử dụng/phát lại được.
- **Số ca lý thuyết vs rút gọn:** Tổ hợp thô là $2^c = 2^5 = 32$ dòng. Nhờ hàm logic AND thuần nhất và quy tắc kiểm sensitivity đơn lỗi (1 trường hợp tất cả đúng + lần lượt phủ định từng nguyên nhân độc lập $C_3, C_4, C_2, C_1/C_5$), bảng sự thật rút gọn còn **$5$ ca chuẩn (`T1..T5`)**.

#### 6.2. Sơ đồ nhân quả (Mermaid)

```mermaid
flowchart LR
    C1["C1: HV nop media/tai lieu hop le"]
    C2["C2: GV so huu bai tap"]
    C3["C3: Diem trong khoang maxScore"]
    C4["C4: Co ly do neu sua diem (mac dinh True khi cham dau)"]
    C5["C5: File luu tru truy xuat duoc"]

    AND1(("AND"))
    AND2(("AND"))
    AND3(("AND"))

    E1["E1: Luu diem chinh thuc"]
    E2["E2: HV xem dung diem & nhan xet"]
    E3["E3: File/Audio phat & tai lai duoc"]

    C1 --> AND1
    C2 --> AND1
    C3 --> AND1
    C4 --> AND1
    AND1 --> E1

    E1 --> AND2
    AND2 --> E2

    C1 --> AND3
    C5 --> AND3
    AND3 --> E3
```

#### 6.3. Bảng sự thật rút gọn & kết quả chạy thực tế 3 thiết bị

| Vector | `C1` | `C2` | `C3` | `C4` | `C5` | Kết quả kỳ vọng | Mã test case (Qase ID) | PC | Tablet | Mobile |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| **`T1`** | `T` | `T` | `T` | `T` | `T` | `E1`, `E2`, `E3` đều thành công | `CEG_JRN_001` (`8001`), `CEG_JRN_002` (`8002`), `JOURNEY_004` (`8004`) | **PASSED** (17 / 13 / 17 ảnh, `PR#490`) | **PASSED** (17 / 13 / 17 ảnh, `PR#490`) | **PASSED** (17 / 13 / 17 ảnh, `PR#490`) |
| **`T2`** | `T` | `T` | **`F`** | `T` | `T` | Từ chối `E1` (vượt thang điểm) | `BVA_GRD_002` (`8010`) | **PASSED** (7 ảnh) | **PASSED** (7 ảnh, `PR#490`) | **PASSED** (7 ảnh, `PR#490`) |
| **`T3`** | `T` | `T` | `T` | **`F`** | `T` | Từ chối `E1` (thiếu lý do sửa điểm) | `DT_GRD_001` (`8011`) | **PASSED** (13 ảnh, `PR#490`) | **PASSED** (13 ảnh, `PR#490`) | **PASSED** (13 ảnh, `PR#490`) |
| **`T4`** | `T` | **`F`** | `T` | `T` | `T` | Từ chối `E1` (GV khác lớp không có quyền) | `GRD_016` (`4964`) | **PASSED** (7 ảnh) | **PASSED** (7 ảnh) | **PASSED** (7 ảnh, `PR#490`) |
| **`T5`** | **`F`** | `T` | `T` | `T` | **`F`** | Không công bố thành công `E1/E3` | *(Ghi nhận `REQUIREMENT_AND_PROCEDURE_REVIEW`)* | Chưa tách ca tự động cho `C5=F` | Chưa tách ca tự động cho `C5=F` | Chưa tách ca tự động cho `C5=F` |

---

## Phần II — Kiểm thử luồng tích hợp đầu–cuối (E2E Journeys)

Ngoài 378+ ca đơn vị theo UC và 6 kỹ thuật hộp đen trên, nhóm đã xây dựng **4 đại hành trình E2E đa vai trò** (Giảng viên tạo nháp/phát hành $\rightarrow$ Học viên nộp bài/upload $\rightarrow$ Giảng viên chấm điểm & nhận xét $\rightarrow$ Học viên xem kết quả & thi lại) và chạy trực tiếp trên bản `PR #490 (2d9ce2d) · index-QPrIUpo4.js`:

| Mã Journey (Qase ID) | Kỹ năng / Luồng nghiệp vụ | PC (Qase Run `56`) | Tablet (Qase Run `57`) | Mobile (Qase Run `58`) | Kết luận |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `UI_E2E_READING` (`EAM-8030`) | UC027 Reading E2E | **PASSED** (82 ảnh) | **PASSED** (82 ảnh) | **PASSED** (94 ảnh) | Thông suốt cả 3 thiết bị |
| `UI_E2E_LISTENING` (`EAM-8031`) | UC028 Listening E2E | **PASSED** (84 ảnh) | **PASSED** (84 ảnh) | **PASSED** (84 ảnh) | Thông suốt cả 3 thiết bị |
| `UI_E2E_WRITING` (`EAM-8032`) | UC024 Writing E2E | **PASSED** (88 ảnh) | **PASSED** (88 ảnh) | **FAILED** (4 ảnh) | Lỗi UI/tương tác trên Mobile `390×844` |
| `UI_E2E_SPEAKING` (`EAM-8033`) | UC024 Speaking E2E | **PASSED** (90 ảnh) | **PASSED** (90 ảnh) | **FAILED** (53 ảnh) | Lỗi bước chấm/đọc kết quả trên Mobile `390×844` |
| `CEG_JRN_001` (`EAM-8001`) | E2E Upload PDF + chấm điểm | **PASSED** (17 ảnh) | **PASSED** (17 ảnh) | **PASSED** (17 ảnh) | Thông suốt cả 3 thiết bị |
| `CEG_JRN_002` (`EAM-8002`) | E2E Audio upload + chấm điểm | **PASSED** (13 ảnh) | **PASSED** (13 ảnh) | **PASSED** (13 ảnh) | Thông suốt cả 3 thiết bị |
| `JOURNEY_004` (`EAM-8004`) | E2E UC030 Sửa điểm + Audit log | **PASSED** (17 ảnh) | **PASSED** (17 ảnh) | **PASSED** (17 ảnh) | Thông suốt cả 3 thiết bị |

- **Tổng hợp 4 đại hành trình trên `PR #490`:** PC **`4/4` PASSED (100%)**, Tablet **`4/4` PASSED (100%)**, Mobile **`2/4` PASSED (50%)** — đã kiểm byte/SHA-256 toàn bộ ảnh đính kèm qua `verify-uc35-qase.mjs` tại Runs `56, 57, 58`.

---

## Phần III — Kiểm thử phi chức năng: Usability & Maintainability bằng công cụ

**Trả lời thẳng cho thắc mắc *"Đã kiểm duyệt bằng công cụ chưa?"*:** **CÓ — Đã đo bằng 9 nhóm công cụ tự động đa tầng**, gồm cả đợt chạy **live ngày `05/12/2026` trên Staging `PR #490`** lưu tại [NFR_LIVE_VERIFICATION_20261205](../NFR_LIVE_VERIFICATION_20261205/) và kho lịch sử `20/11`–`30/11/2026`.

### 3.1. Bảng 9 công cụ kiểm chứng NFR & số liệu đo được

| # | Công cụ / Bộ kiểm thử | Nhóm NFR đo lường | Số liệu mới nhất (Live `05/12/2026` / Lịch sử gần nhất) | Bằng chứng tệp |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Selenium `08-nfr` (118 ca tự động)** | **Usability** (`USA-01..USA-06`) | Chạy live `05/12/2026` trên `PR #490`: **`108 PASSED / 8 FAILED / 2 BLOCKED / 0 SKIPPED`** (`91,53%` tổng; **`93,10%`** ca khả thi; **`48/48` ca `NFR_008` responsive Chrome & Edge PASSED 100%**). | [selenium-nfr-pr490-summary.json](../NFR_LIVE_VERIFICATION_20261205/selenium-nfr-pr490-summary.json) |
| 2 | **Google Lighthouse v13.6.0 Accessibility (Chrome + Edge)** | **Usability** (`USA-01, 03, 04, 05`) | Lịch sử `30/11/2026` (`136` lượt trang/vai trò Chrome+Edge): **điểm TB `94,02 / 100`** (`min 79`, `max 100`). Chạy live `05/12/2026` trên `PR #490` (`/login`): **`95 / 100`** trên cả Chrome 158 & Edge 158 (`5/5` unit test PASS). | [lighthouse-pr490-public-summary.json](../NFR_LIVE_VERIFICATION_20261205/lighthouse-pr490-public-summary.json), [lighthouse-historical-20261130-summary.json](../NFR_LIVE_VERIFICATION_20261205/lighthouse-historical-20261130-summary.json) |
| 3 | **TypeScript Compiler (`tsc --noEmit`)** | **Maintainability** (`MAI-06`) | Chạy live `05/12/2026`: **`0` lỗi kiểu (`exit 0`)**. | [fe-tsc.log](../NFR_LIVE_VERIFICATION_20261205/fe-tsc.log) |
| 4 | **ESLint (`npm run lint`)** | **Maintainability** (`MAI-06`) | Chạy live `05/12/2026`: `0` lỗi trong source `frontend/src/pages\|components\|services`; `1` lỗi nhỏ ở file test (`AddClassCapacityBoundary.test.tsx:1:38` unused `'within'`) + `6` warning file coverage generated (`exit 1`). | [fe-lint.log](../NFR_LIVE_VERIFICATION_20261205/fe-lint.log) |
| 5 | **Vitest + V8 Coverage** | **Maintainability** (`MAI-05`) | Chạy live `05/12/2026`: **`49/50` files (`1.664/1.666` tests PASS)**, `1` fail tại `TeacherPicker.test.tsx:151`. Baseline coverage: **Lines `94,20%`, Stmts `92,85%`, Funcs `90,19%`, Branches `82,81%`**. **16/16 chỉ số của 4 file SRS lõi đạt `>= 80%`**. Toàn repo FE (`coverage-full` 30/11): Lines `57,5%`. | [fe-srs-coverage-exact.json](../NFR_LIVE_VERIFICATION_20261205/fe-srs-coverage-exact.json), [fe-coverage-summary.json](../NFR_LIVE_VERIFICATION_20261205/fe-coverage-summary.json) |
| 6 | **Maven Surefire / Gradle JUnit + JaCoCo (Backend)** | **Maintainability** (`MAI-05`) | JaCoCo (`30/11/2026`): Instruction `53,99%`, Line **`54,70%`** (`4.627/8.459`), Branch `50,78%`, Method `58,96%`, Class `73,32%`. JUnit (`20/11/2026`): **`98` suites, `1.882` tests (`1.856` passed, `0` failed, `26` skipped)**. | [sonar-historical-20261120.json](../NFR_LIVE_VERIFICATION_20261205/sonar-historical-20261120.json), [jacocoTestReport.xml](../../../backend/build/reports/jacoco/test/jacocoTestReport.xml) |
| 7 | **Pytest + Coverage.py (AI Service)** | **Maintainability** (`MAI-05`) | Báo cáo `ai-coverage.json` (`30/11/2026`): Statements **`74,72%`** (`1.011/1.353`), Lines+Branch **`72,14%`**, Branches `62,70%`. | [ai-coverage.json](../QASE_COVERAGE_AUDIT_20261130/ai-coverage.json) |
| 8 | **SonarQube Community (`qa22-sonarqube`)** | **Maintainability** (`MAI-01..MAI-06`) | Bản đo lịch sử `20/11/2026` (SHA `ec5f9caed...`, `82.393` NCLOC): **Duplicate `8,4%`**, **Code Smells `1.111`**, **Cyclomatic Complexity `13.321`**, **Technical Debt `10.762` phút** (`~179h`). Lần thử bật live `05/12/2026`: phát hiện container `qa22-sonarqube` & `qa22-postgres` tồn tại, nhưng WSL2 engine ngắt do RAM trống chỉ còn `~1,94 GB / 16 GB`. | [sonar-historical-20261120.json](../NFR_LIVE_VERIFICATION_20261205/sonar-historical-20261120.json), [sonar-live-attempt.json](../NFR_LIVE_VERIFICATION_20261205/sonar-live-attempt.json) |
| 9 | **Visual Review Gallery (`compare.html`)** | **Usability** đa thiết bị | **`449/449` ca × 3 thiết bị (`17.364` ảnh)**, phát hiện trực quan các lỗi che nút/responsive Mobile (`UC004`, `UC018`, `UI_E2E_WRITING/SPEAKING`). | [compare.html](./compare.html) |

### 3.2. Trả lời thẳng: Usability và Maintainability đạt bao nhiêu % và dựa trên gì?

1. **Usability (`USA-01..USA-06`):**
   - **Trên bộ đo Selenium `08-nfr` trực tiếp trên `PR #490` (`05/12/2026`):** **`108 / 118 = 91,53%`** (hoặc **`108 / 116 = 93,10%`** nếu loại 2 ca `BLOCKED` do thiếu dữ liệu điều kiện `NFR_005_DELETE` và `NFR_001_RESET_PASSWORD`).
   - Cụ thể theo từng nhóm:
     - `NFR_008` (Responsive Chrome & Edge ở `1920×1080` & `1366×768`): **`48 / 48 = 100%`** (`PASSED`).
     - `NFR_007` (Đồng nhất badge trạng thái): **`5 / 5 = 100%`** (`PASSED`).
     - `NFR_004` (Cảnh báo rời màn hình nháp/hủy): **`2 / 2 = 100%`** (`PASSED`).
     - `NFR_006` (Thao tác bàn phím / Tab order): **`1 / 1 = 100%`** (`PASSED`).
     - `NFR_003` (Menu & nút quay lại theo vai trò): **`28 / 29 = 96,55%`** (`PASSED`, chỉ thiếu 1 link `admin/settings`).
     - `NFR_002` (Loading / feedback / chặn gửi lặp): **`8 / 10 = 80,00%`** (`PASSED`, fail 2 link `admin/profile`).
     - `NFR_009` (Empty state / Reset bộ lọc): **`8 / 10 = 80,00%`** (`PASSED`, fail 2 tìm kiếm admin teachers/students).
     - `NFR_001` (Nhãn label + bắt buộc): **`6 / 10 = 60,00%`** (`PASSED`, `NFR_001_ASSIGNMENT` thiếu 3 visible `<label>` và 2 route `create` thiếu link trong sidebar).
     - `NFR_005` (Nhất quán icon hành động): **`2 / 3 = 66,67%`** (`1` ca `NFR_005_DELETE` `BLOCKED`).
   - **Trên Google Lighthouse Accessibility:** **`94,02 / 100`** trung bình `136` trang/vai trò (`30/11/2026`), và **`95 / 100`** trên `/login` bản `PR #490` (`05/12/2026`).
   - *Lưu ý minh bạch:* Khi cộng thêm ngữ cảnh Mobile `390×844` ở bộ 35 UC (`395/449 = 87,97%`), các lỗi responsive Mobile/Tablet tập trung vào nút bị che hoặc khung câu hỏi thu gọn trên màn nhỏ.

2. **Maintainability (`MAI-01..MAI-06`):**
   - **Điểm đạt theo chỉ tiêu SRS (`MAI-05` — 4 màn hình FE trọng yếu):** **`16 / 16 chỉ số >= 80% = 100% đạt chuẩn SRS`** (`91,12%–100%` Lines, `80,06%–94,36%` Branches — chạy live `05/12/2026`):
     - `Login.tsx`: Lines **100%**, Stmts **100%**, Funcs **100%**, Branches **94,36%**.
     - `StudentAssignmentWriting.tsx`: Lines **91,12%**, Stmts **90,17%**, Funcs **89,36%**, Branches **80,60%**.
     - `TeacherCreateAssignment.tsx`: Lines **92,53%**, Stmts **92,33%**, Funcs **86,76%**, Branches **80,64%**.
     - `TeacherSubmissionDetails.tsx`: Lines **95,47%**, Stmts **93,33%**, Funcs **94,28%**, Branches **80,06%**.
   - **Tổng hợp Unit/Integration & Static Gate:**
     - Vitest FE (`05/12/2026`): **`1.664 / 1.666 = 99,88%`** tests pass (`49/50` files); baseline coverage: Lines **`94,20%`**, Branches **`82,81%`**.
     - TypeScript (`05/12/2026`): **`100%`** (`0` lỗi). ESLint: `0` lỗi ở mã nguồn chính (`1` lỗi import thừa trong 1 file test).
     - Full-repo coverage: FE `57,50%` lines, Backend JaCoCo `54,70%` lines (`JUnit 1.856/1.882 = 98,62%`), AI `74,72%` statements.
     - SonarQube (`20/11/2026` trên `82.393` NCLOC): Duplicate `8,4%`, Code Smells `1.111`, Technical Debt `10.762` phút *(thử chạy live `05/12/2026` bị WSL2 ngắt do máy còn `1,94 GB` RAM trống — ghi rõ trung thực trong biên bản, không giả mạo số mới)*.
   - **Tại sao trong `nfr-requirement-checklist.csv` trước đây ghi `NOT_VERIFIED` cho `MAI-01..06` và `USA-01..06`?**
     Vì quy chuẩn nghiệm thu kiểm toán yêu cầu *"Tất cả công cụ phải đạt 100% PASS trên ĐÚNG một SHA phát hành cuối cùng (kể cả Docker/Sonar/CI)"*; chỉ cần còn 1 ca fail nhỏ (8 ca `08-nfr`, 1 ca `lint` trong file test, hoặc Sonar chưa đo lại đúng `PR #490`) thì cờ **release sign-off** giữ `NOT_VERIFIED` để tránh kết luận vội, **hoàn toàn không phải vì chưa chạy công cụ**.

---

## Phần IV — Cẩm nang hỏi–đáp phản biện trước hội đồng (Defense Q&A)

| Câu hỏi phản biện thường gặp | Câu trả lời mẫu ngắn gọn, dựa trên số liệu thật |
| :--- | :--- |
| **1. Hệ thống đã chạy hết test case trên cả 3 thiết bị chưa?** | **Đã chạy đủ 100% `449/449` mã catalog** trên cả PC (`1366×768`), Tablet (`820×1180`) và Mobile (`390×844`), tổng **`1.347` lượt active** (`0 NOT_EXECUTED`, `0` ca thiếu ảnh) với **`17.364` ảnh** across **`35/35` UC**. |
| **2. Tại sao vẫn còn `65/449` ca chưa `PASSED` ở cả 3 thiết bị?** | **Đó là kết quả bóc lỗi sản phẩm thực tế & môi trường AI, KHÔNG phải bỏ sót test.** Trong 65 ca có: lỗi sản phẩm thật ở cả 3 thiết bị (mất draft Reading/Listening/Overview, thiếu lưu `startDate` lớp ở `ClassDetails.tsx:161-180`, không chặn HV thứ 151/file vượt dung lượng, hiện `—`/`Chưa có điểm` thay vì `0`), lỗi responsive riêng Mobile/Tablet, và các ca `BLOCKED` do dịch vụ AI Writing/Speaking ngoài trả `FAILED`/502. |
| **3. Nhóm đã dùng 6 kỹ thuật hộp đen chưa? Cách tính số ca ở BVA và DT như thế nào?** | **Có, được mô hình hóa tường minh trong `technique-models.json`:** EP (`3` lớp/biến), BVA (`4` điểm $\{min-\delta, min, max, max+\delta\}$ cho 2 biên hoặc `2` điểm cho 1 biên, kết hợp giá trị đại diện $nom$ ở EP+BVA thành bộ phủ đầy đủ), DT ($2^2=4$ quy tắc cho `DT-ENROLL` và $2^2=4$ rút gọn `3` quy tắc cho `DT-ADJUST`), ST ($4 \times 3 = 12$ ô ma trận cho `ST_SUB_001` & Q7), CEG ($2^5=32$ rút gọn còn `5` vector `T1..T5`). |
| **4. Trong DT `DT-ENROLL` tại sao còn 1 ô `GAP_NOT_RUN` `(T, T)` và trong CEG còn `T5`?** | Nhóm **khai báo minh bạch phần chưa phủ**: ở `DT-ENROLL`, trường hợp HV *vừa đã có trong lớp* *vừa lớp đã đủ 150* dẫn tới cùng hành vi từ chối đã test riêng ở `R2` (`MEM_002`) và `R3` (`DT_CLS_001`); ở CEG `T5`, lỗi `C5=False` (file mất trên storage) được tách riêng sang hạng mục review yêu cầu bổ sung kịch bản. |
| **5. `UI_NAV_001`, `UI_CLASS_002` và `UC020_EXT_RETURN_FROM_OVERVIEW_TO_WORKSPACE` xử lý thế nào?** | Đã sửa sạch lỗi regex/selector trong script ngày `05/12` và chạy lại trên Staging `PR #490`: `UI_NAV_001` chuyển sang **PASSED 3/3 thiết bị**; `UI_CLASS_002` & `UC020_EXT_RETURN...` tách sạch lỗi script và **chứng minh đây là lỗi sản phẩm thật** (không lưu `startDate`/`endDate` và mất draft `'keep-on-return'`), đã upload & verify SHA-256 lên **Qase Runs 62–65**. |
| **6. `SEMANTIC_GAPS.md` là gì? Có phải tôi chưa kiểm duyệt xong Use Case nên test chưa hoàn thành?** | **Không.** `100%` ca đã chạy tự động và chụp ảnh xong. `SEMANTIC_GAPS.md` chỉ là danh sách 9 điểm *"độ sâu ngữ nghĩa mở rộng"* (ví dụ kiểm tra thêm thông điệp phụ hay hành vi nâng cao của UC015/016/018/025/026/028) để đội phát triển & QA biết giới hạn assert của kịch bản hiện tại; trong đó `Q9` và `Q7` đã được chốt & kiểm chứng xong. |
| **7. Đã kiểm E2E chưa? Kết quả thế nào?** | **Đã chạy 4 đại hành trình E2E (`UI_E2E_READING/LISTENING/WRITING/SPEAKING`) + 3 E2E nghiệp vụ (`CEG_JRN_001/002`, `JOURNEY_004`)** trên `PR #490`: **PC `4/4` PASSED (Qase Run 56)**, **Tablet `4/4` PASSED (Qase Run 57)**, **Mobile `2/4` PASSED (`Reading`, `Listening`), `2/4` FAILED (`Writing`, `Speaking`)**. |
| **8. Usability và Maintainability đã đo bằng công cụ gì và đạt bao nhiêu %?** | **Đo bằng 9 công cụ thật** (Selenium `08-nfr`, Lighthouse Chrome+Edge, `tsc`, `eslint`, Vitest+V8, JUnit+JaCoCo, Pytest+Coverage.py, SonarQube, Visual Gallery): **Usability** đạt **`91,53%` (`108/118`, `48/48` responsive desktop `PASSED`)** và Lighthouse **`94,02–95/100`**; **Maintainability** đạt **`16/16` chỉ số SRS `>= 80%` (`100%` ngưỡng SRS)**, Vitest **`99,88%`** (`1.664/1.666`), `tsc` **`0` lỗi**, SonarQube `20/11` đo `82.393` NCLOC. |
| **9. Minh chứng Qase Cloud có đáng tin không hay chỉ là số ghi tay?** | Toàn bộ **Qase Runs 40–65** (đặc biệt **Runs 53–65** mới nhất) đều có tệp `readback.json` đọc ngược từ Qase API và tệp `verification.json` do `verify-uc35-qase.mjs` tự tải lại từng ảnh từ S3/Qase để so khớp **từng byte & mã băm SHA-256 (100% khớp)**. |
| **10. Tại sao `UI_E2E_WRITING/SPEAKING` PC/Tablet PASS mà Mobile lại FAIL?** | Vì luồng nghiệp vụ backend chạy đúng (`PC/Tablet PASSED` 88–90 ảnh), nhưng trên màn hình hẹp Mobile `390×844` thanh/nút thao tác hoặc khối câu hỏi bị che/ẩn hoặc layout responsive xử lý chưa trọn vẹn — chính việc tách riêng 3 viewport đã bắt được lỗi này. |
