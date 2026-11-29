# Báo Cáo Kết Quả Retest Staging & Dự Thảo Biên Bản Chờ Duyệt (27/11/2026)

> **Người thực hiện (Tester):** Nguyễn Văn Tú (`@Zawn-Tsu` — MSSV `231230941`)  
> **Căn cứ đặc tả:** [01.-SRS-Đặc-tả-yêu-cầu-Group-04 (1).pdf](file:///D:/tmp/01.-SRS-%C4%90%E1%BA%B7c-t%E1%BA%A3-y%C3%AAu-c%E1%BA%A7u-Group-04%20(1).pdf) (35 Use Cases `UC001–UC035`, 12 NFR `USA-01..06` & `MAI-01..06`)  
> **Môi trường kiểm thử thực tế:** `https://staging.hotung9108.me` & `https://api-staging.hotung9108.me/api/v1` (Commit hiện tại trên nhánh `staging`: **`ae651d4`** — `PR #448`)  
> **Trạng thái hành động:** **ĐÃ CHẠY XONG & CHỜ BẠN DUYỆT.** Chưa đăng bình luận, chưa đóng GitHub Issues và chưa di chuyển thẻ Trello nào.

---

## 1. Kết Quả Kiểm Thử Thực Tế 12 Thẻ Cột `Testing` Trên Trello

| STT | Mã thẻ Trello | Liên kết Issue / Qase | Kết quả Staging (`ae651d4`) | Minh chứng thực tế | Đề xuất hành động (Chờ duyệt) |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | `[#537] [FE-94]` Thanh công cụ Rich Text bài Writing | `UC016`, `UC024` | ✅ **ĐẠT (PASS)** | Giáo viên chấm bài hiển thị đúng chữ **in đậm** (`<strong>Daily</strong>`) và *in nghiêng* (`<em>English</em>`), bộ đếm từ hoạt động chính xác (`fe94-writing-richtext-teacher.png`). | Chuyển sang **`Done (Sprint 10)`** |
| 2 | `[#563] [FE-101]` Cảnh báo nộp trống & Xóa mềm bảo lưu điểm | Issue `#351`, `#356` | ❌ **KHÔNG ĐẠT (FAIL)** | Hộp thoại cảnh báo xóa có nhắc bảo lưu, nhưng sau khi `DELETE /assignments/{id}` trên bài đã chấm `7/10`, API `GET /reports/students/{id}/progress` của **cả Giáo viên và Học viên đều mất bản ghi khỏi `scoreTimeline`** (`trước xóa: 1` → `sau xóa: 0`). | **KHÔNG** đóng `#351`; trả thẻ về **`Ongoing`** kèm log đối chứng cho Dev fix dứt điểm. |
| 3 | `[#522] [FE-83]` Xuất file Excel danh sách bài nộp | Issue `#154`, Qase `#30/#33` | ✅ **ĐẠT (PASS)** | Trên màn `TeacherAssignmentDetails`, nút `Xuất danh sách` tải thành công tệp `.xlsx` hợp lệ (`submissions-assignment-2111-2026-11-27.xlsx`, `3.835 bytes`, `fe83-export-excel-submissions.png`). | Đóng Issue `#154` & chuyển thẻ sang **`Done (Sprint 10)`** |
| 4 | `[#573] [FE-106]` Báo cáo Admin & Responsive | Issues `#374`, `#375` | ✅ **ĐẠT (PASS)** | Trang `/admin/reports` hiển thị đủ 7 thẻ KPI khớp API; đo viewport `1440px` (`scrollW=1425`) và `390px` (`scrollW=375`) đạt **0 tràn ngang** (`fe106-fe109-admin-reports-and-responsive-390.png`). | Đóng `#374`, `#375` & chuyển thẻ sang **`Done (Sprint 10)`** |
| 5 | `[#575] [FE-107]` Nhãn form, báo lỗi đỏ inline & Empty State | Issues `#366, #368, #376, #377, #378, #406, #408` | ✅ **ĐẠT (PASS)** | Submit form tạo tài khoản khi bỏ trống Email hiện ngay lỗi chữ đỏ inline (`Vui lòng nhập địa chỉ email.`); màn danh sách lớp trống của Học viên hiển thị hướng dẫn liên hệ đúng `UC010` (`fe107-validation-and-empty-state-email-submit.png`). | Đóng `#368`, `#377`, `#406` & chuyển thẻ sang **`Done (Sprint 10)`** |
| 6 | `[#576] [FE-108]` Xóa bài Draft, lọc Mở/Đóng & AI | Issues `#209, #369, #379`, Qase `#31` | ✅ **ĐẠT (PASS)** | Bộ lọc Mở/Đóng hiển thị đầy đủ; nút `Xóa bài tập` ở bài `DRAFT` hoạt động sạch trên UI (`fe108-lifecycle-filter-and-delete.png`). | Đóng `#379` & chuyển thẻ sang **`Done (Sprint 10)`** |
| 7 | `[#558] [FE-102]` Giới hạn Writing tối thiểu 20 từ | Issue `#361` | ✅ **ĐẠT (PASS)** | Nhập 5 từ và bấm Nộp bài bị từ chối với thông báo rõ `(Tối thiểu hệ thống: 20 từ)`. *(Ghi chú: giới hạn từ tối đa chưa cấu hình trên UI nên `EAM-5046/5047` tiếp tục để ngoài phạm vi).* | Đóng Issue `#361` & chuyển thẻ sang **`Done (Sprint 10)`** |
| 8 | `[#559] [FE-97]` Tách nộp 1 kỹ năng vs nộp toàn bài | Issue `#355` | ✅ **ĐẠT (PASS)** | Bài tập 2 kỹ năng (`READING` + `WRITING`): nộp xong module 1 trạng thái bài vẫn là `IN_PROGRESS`; nộp đủ module 2 mới chốt `SUBMITTED`; Giáo viên chấm độc lập được cả 2 module. | Chuyển sang **`Done (Sprint 10)`** |
| 9 | `[#567] [FE-103]` Sửa mất chữ Option A bài Reading | Issue `#370` | ✅ **ĐẠT (PASS)** | Giao diện tạo bài tập & luồng đáp án ngắn `apple` trên Staging lưu và chấm chính xác không mất ký tự đầu (`fe103-reading-option-a-apple.png`). | Đóng Issue `#370` & chuyển thẻ sang **`Done (Sprint 10)`** |
| 10 | `[#580] [FE-109]` Mobile Responsive UI/UX | `USA-05` | ✅ **ĐẠT (PASS)** | Kiểm tra màn hình `390px` đạt 0 tràn ngang, các nút thao tác chính không bị che khuất. | Chuyển sang **`Done (Sprint 10)`** |
| 11 | `[#581] [OPS-49]` Ổn định Pipeline CI Frontend | Issue `#416` (`PR #447`) | ✅ **ĐẠT (PASS)** | GitHub Actions workflow `ci-frontend.yml` run `45929151795` trên nhánh `staging` (`ae651d4`) đạt `completed / success`. | Đóng Issue `#416` & chuyển thẻ sang **`Done (Sprint 10)`** |
| 12 | `[#574] [BE-91]` Chặn mật khẩu trùng & Điểm 1000 | Issues `#406`, `#407` | ✅ **ĐẠT (PASS)** | `PATCH /api/v1/users/me/password` nhập trùng mật khẩu cũ trả `HTTP 400`; `POST /assignments/{id}/modules` với `maxScore: 1000` trả `HTTP 400` (không còn `HTTP 500`). | Đóng `#406`, `#407` & chuyển thẻ sang **`Done (Sprint 10)`** |

---

## 2. Trạng Thái 5 Thẻ Cột `Review` (Chờ Promote `develop` → `staging`)

Qua kiểm tra trực tiếp trên `https://staging.hotung9108.me` (hiện đang ở commit `ae651d4`, build lúc `02:34 UTC 27/11`), **5 PR hợp nhất vào `develop` lúc `03:18–03:20 UTC` (`#442`–`#446`) CHƯA được promote lên `staging`**:
- `POST /classes` bỏ trống `code` vẫn trả về `code: null` (**#441** / Qase Defect `#36`).
- Nhãn trạng thái khóa trên `/admin/accounts` vs `/admin/students/:id` chưa được đồng bộ từ `PR #444` (**#440** / Qase Defect `#35`).
- Các thẻ thuộc nhóm này gồm: `[#578] [OPS-48]`, `[#582] [BE-92]`, `[#583] [BE-93][FE-110][#441]`, `[#584] [FE-111][#440]`, `[#585] [FE-112][#438]`.

### Tin nhắn mẫu để bạn gửi PM (`@hotung9108`) trước khi chốt sổ:
> *"Anh Tùng ơi, em vừa chạy Retest xong 12 thẻ ở cột `Testing` trên Staging (`ae651d4`). Có **11/12 thẻ đã PASS**, riêng thẻ **`FE-101` (Issue `#351`) vẫn bị mất bài tập khỏi `scoreTimeline` sau khi xóa mềm** ở API `/reports/students/{id}/progress`. Ngoài ra 5 thẻ mới ở `Review` (`#442–#446`) chưa được promote từ `develop` sang `staging`. Anh hỗ trợ xử lý nốt `#351` và promote `develop -> staging` để em nghiệm thu chốt 100% nhé!"*

---

## 3. Dự Thảo Đóng / Giữ 21 GitHub Issues Đang `OPEN` (Chờ Bạn Duyệt)

### A. Nhóm 11 Issue ĐÃ HẾT LỖI trên Staging — Sẵn sàng đăng bình luận & Close ngay khi bạn duyệt:
- **`#154`, `#361`, `#368`, `#370`, `#374`, `#375`, `#377`, `#379`, `#406`, `#407`, `#416`**

**Mẫu bình luận biên bản chuẩn sẽ đăng khi bạn cho phép:**
> `[QA Retest PASSED @ Staging ae651d4 — 27/11/2026]`  
> Đã kiểm chứng trực tiếp trên môi trường Staging (`https://staging.hotung9108.me`) theo tiêu chí nghiệm thu của SRS Group-04. Hành vi đã khắc phục đúng thiết kế và có minh chứng lưu tại `production_artifacts/test_reports/STAGING_RETEST_2026-11-27/`. Đóng Issue theo thẩm quyền Tester.

### B. Nhóm 10 Issue GIỮ `OPEN` (Trung thực theo thực tế kiểm thử & SRS):
- **`#351`**: **Giữ OPEN (FAIL thực tế ở `FE-101`)** — Xóa mềm bài tập đã chấm điểm vẫn làm mất bản ghi khỏi `scoreTimeline` của Giáo viên và Học viên.
- **`#438`, `#440`, `#441`**: **Giữ OPEN (Chờ promote `develop -> staging`)** — Bản vá đã vào `develop` nhưng chưa có trên `staging`.
- **`#415`**: **Giữ OPEN (`MAI-05`)** — Chỉ đóng sau khi chốt SHA Release cuối cùng (sau khi xử lý `#351` và promote `PR #442–#446`).
- **`#414`**: **Giữ OPEN (`MAI-04`)** — Tài khoản mẫu trong `README` phục vụ fresh setup.
- **`#336`, `#338`, `#352`, `#358`**: **Giữ OPEN** — Nhóm câu hỏi/rà soát nghiệp vụ cần PM & Dev chốt quy tắc.

---

## 4. Trạng Thái Kho Qase (`EAM`) Đã Khóa Sổ Sạch Đẹp

- **Dọn Test Case bị lạc:** Đã chuyển toàn bộ **13 ca `[RETEST-TASK]` (`EAM-5504..5516`, gồm `EAM-5515` lạc ở `08.1 USA`)** và `Suite 260` (ngoài phạm vi SRS) ra Suite lưu trữ riêng `Suite 315`. Hiện `Suite 243` chuẩn xác **457 Test Case** theo đúng `01.-SRS-Đặc-tả-yêu-cầu-Group-04 (1).pdf` (**378 ca `UC001–UC035` + 72 ca `USA-01..06` + 7 ca `MAI-01..06`**).
- **Xử lý Qase Defects:** Từ 18 defect mở ban đầu → chuyển **3 bản ngoài phạm vi/trùng lặp (`#21, #26, #33`) sang `invalid`**, bổ sung `severity` và đóng **12 bản đã pass trên Staging (`#3, #4, #5, #22, #23, #24, #25, #27, #28, #29, #30, #31`) sang `resolved`**, chỉ giữ **`open` đúng 3 defect (`#34, #35, #36`)** đang chờ promote lên Staging.
