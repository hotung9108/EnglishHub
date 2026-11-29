# Retest các thẻ Testing mới — 24/11/2026

> **Tracker đã được cập nhật sau lượt kiểm sâu:** xem [Trello/GitHub/Qase đã đồng bộ](../TESTING_DEEP_RETEST_2026-11-24/DA_DONG_BO.md). Những đoạn “chưa đăng/chuyển/đóng” dưới đây là trạng thái lịch sử của lượt đầu.

> **Đã có lượt kiểm tra sâu lần hai:** xem [báo cáo mới nhất](../TESTING_DEEP_RETEST_2026-11-24/README.md). Lượt mới xác nhận thêm báo cáo điểm bị mất khỏi timeline sau xóa mềm, kiểm viewport CSS chính xác, phân biệt email submit/blur và đính chính đường dẫn ca AI. Các artifact dưới đây giữ nguyên như lịch sử lượt đầu.

Đã lấy đủ **13 thẻ Testing**, đọc nội dung giao việc và các PR thực sự được merge, rồi chạy kiểm thử API/Selenium trên Staging. **6 thẻ đạt phần chức năng chính đã kiểm; 7 thẻ còn lỗi, lệch phạm vi hoặc chưa đủ bằng chứng để nghiệm thu toàn thẻ.** Không coi PR đã merge hoặc test component của tác giả đạt là bằng chứng sản phẩm đã hoàn thiện.

Đây là kết quả bước đầu để đối chiếu, **chưa đăng bình luận mới, chuyển thẻ hoặc đóng issue**. Mọi kết luận PASS dưới đây giới hạn trong các luồng nêu rõ, chưa chứng nhận toàn bộ DoD, coverage hay Project Doctor.

## Phiên bản và cách kiểm

- Nhánh Staging: `454b635dd09e6024160080a4c1493d2291750598`, promote qua [PR421](https://github.com/hotung9108/EnglishHub/pull/421).
- Môi trường: https://staging.hotung9108.me và https://api-staging.hotung9108.me/api/v1.
- [Đối chiếu phiên bản](environment.json): các merge commit của PR388/397/398/399/401/404/409/411/412/417/418/419/420/422 đều thuộc lịch sử Staging. Lưu hash HTML, URL bundle runtime riêng; việc có commit trong nhánh không tự chứng minh mọi dịch vụ triển khai đồng nhất.
- [Danh sách 13 thẻ và yêu cầu tại thời điểm kiểm](cards.json). Thư mục [pr](pr/) lưu mô tả, diff và thảo luận lấy từ GitHub. FE-99 thực hiện chính ở PR404; PR422 chỉ sửa race trong test, không nhầm PR422 là toàn bộ tính năng.
- Dùng tài khoản/lớp/bài thử riêng và API đọc lại. Có hai ca chủ động chặn mạng trên trình duyệt để kiểm lỗi reset và lỗi tạo module; các ca này được đánh dấu fault injection, không gọi lỗi mạng do QA tạo là lỗi hạ tầng thật.
- Chính sách BE-84 dùng quyết định PM mới ngày21/11 và PR417: **cho phép giảm cap dưới số lượt đã dùng**, chặn lượt mới và giữ lượt đang làm/điểm cũ. Không áp dụng tiêu chí400 cũ còn trong mô tả thẻ.

## Kết quả theo từng thẻ

| Thẻ / PR | Kết quả | Đã kiểm và phần còn thiếu |
|---|---|---|
| [FE-95](https://trello.com/c/XpC4pr1t) · [PR411](https://github.com/hotung9108/EnglishHub/pull/411) | **PASS phần chức năng chính** | Tạo3 highlight Vàng/Xanh/Hồng; tải lại giữ đủ3; xóa riêng còn2; xóa tất cả về0. Kiểm riêng review đúng submission/module đã chấm: khôi phục đáp án sai `banana`, đối chiếu `apple`, không còn thao tác nộp bài hoạt động. Các ca rà câu, đánh dấu, sửa và kết quả từng lượt cũng đạt. Chưa kiểm toàn bộ kiểu MCQ/đoạn giải thích do giáo viên nhập. |
| [BE-84](https://trello.com/c/fkBfHScD) · [PR417](https://github.com/hotung9108/EnglishHub/pull/417) | **PASS theo chính sách mới** | Các biên cap thấp hơn/bằng/cao hơn số lượt đã dùng đạt. Kiểm thêm2 lượt, lượt1 đã có điểm7, lượt2 đang làm: giảm cap xuống1 trả200; tạo lượt mới400; lượt2 vẫn nộp được; điểm7 giữ nguyên; CLOSED mở lại PUBLISHED với hạn tương lai thành công. |
| [FE-94](https://trello.com/c/CC5Hu08D) · [PR409](https://github.com/hotung9108/EnglishHub/pull/409) | **PARTIAL — chưa hoàn thiện** | Nút in đậm, Ctrl+I, preview và bộ đếm từ hoạt động; tệp lưu nguyên nội dung định dạng. **Màn Giáo viên hiển thị thô `**Daily** *English* <u>practice</u>`**, không render đậm/nghiêng/gạch chân. Thiếu tiêu chí bảo toàn hiển thị định dạng khi giáo viên xem bài. Phụ trách: Tiến Sơn. |
| [FE-92](https://trello.com/c/pKohMgMB) · [PR401](https://github.com/hotung9108/EnglishHub/pull/401) | **PASS luồng thực tế đã kiểm** | Hủy reset giữ mật khẩu cũ; xác nhận gọi API thật, mật khẩu mới đăng nhập200/cũ401; nút copy báo đã sao chép. Chủ động chặn endpoint reset: có lỗi, không hiện dialog thành công giả, mật khẩu cũ vẫn dùng được. Chưa mô phỏng đủ mọi kiểu timeout/click đồng thời. |
| [FE-98](https://trello.com/c/kHwBxdCK) · [PR398](https://github.com/hotung9108/EnglishHub/pull/398) | **PASS luồng danh sách** | Từ danh sách đúng lớp/bài: hủy mở giữ DRAFT; xác nhận mở thành PUBLISHED; hủy khóa giữ PUBLISHED; khóa thành CLOSED; nhập hạn tương lai và mở lại thành PUBLISHED. Kiểm trạng thái API sau từng thao tác. Các ca cũ chạy qua trang sửa/chi tiết không đại diện cho tính năng danh sách mới. |
| [FE-99](https://trello.com/c/8ayt4tUB) · [PR404](https://github.com/hotung9108/EnglishHub/pull/404) + PR422 | **PASS luồng chuyên môn chính** | Admin mở Drawer sửa chuyên môn thành chuỗi QA riêng; API lưu đúng; Giáo viên đăng nhập nhìn thấy đúng giá trị và input `readOnly=true`. Chưa chạy lại mọi badge trạng thái, phân trang, lỗi lưu và tình huống2 Admin sửa đồng thời; không chứng nhận những nhánh đó. |
| [FE-101](https://trello.com/c/IM6nUskC) · [PR388](https://github.com/hotung9108/EnglishHub/pull/388) | **PARTIAL / FAIL tiêu chí bảo lưu** | Cảnh báo câu chưa làm, số câu và các thao tác rà soát PASS. **Modal xóa vẫn nói “ẩn toàn bộ dữ liệu bài tập và bài nộp liên quan”, không giải thích bảo lưu điểm/kết quả theo PM.** Sau xóa mềm, API Giáo viên đọc bản chấm trả404; Admin đọc được qua BE-89. Không kết luận DB đã xóa điểm: vấn đề xác nhận được là thông điệp và đường truy cập lịch sử của Giáo viên. Phụ trách: Tiến Sơn; cần phối hợp Backend cho quyền/lịch sử. |
| [BE-89](https://trello.com/c/MFIbL4Z1) · [PR397](https://github.com/hotung9108/EnglishHub/pull/397) | **PASS API và UI đã kiểm** | Tạo bản chấm, sửa điểm7→8; sau xóa mềm bài, Admin đọc chi tiết và change-logs thành công, điểm8 giữ nguyên. List có tên bài/giáo viên/học viên; tìm bài trên UI, mở Drawer có nhận xét đã sửa; CSV chứa tên bài và giáo viên. Chưa có quyền đo SQL để chứng nhận không N+1, chưa phủ hết mọi tổ hợp bộ lọc. |
| BE-90 · [PR399](https://github.com/hotung9108/EnglishHub/pull/399) | **PASS presigned; chưa đủ nghiệm thu phạm vi multipart** | Cả Writing/Speaking:0 byte và10MiB+1 bị400;10MiB−1 và đúng10MiB được cấp URL. Thử bỏ khai báo size, PUT tệp thật10MiB+1 rồi submit: Backend vẫn chặn400 với lỗi10MB. **Thẻ giao multipart Spring/MaxUploadSizeExceededException, nhưng diff PR399 không có cấu hình multipart hay handler đó.** Chưa có chứng cứ runtime đúng AC multipart413/400; không dùng việc presigned đạt để tự đóng toàn thẻ. Phụ trách: Tuấn, Lead xác nhận phạm vi. |
| [FE-106](https://trello.com/c/DRDZd30S) · [PR412](https://github.com/hotung9108/EnglishHub/pull/412) | **PARTIAL — responsive còn lỗi** |8 route Admin đã mở, desktop không tràn ngang; reset thật và audit kiểm ở các ca liên quan; CSV báo cáo UTF-8 BOM, tải625ms. `/admin/settings` chuyển `/admin/profile`, đã đọc việc gỡ settings trong PR. **Báo cáo Admin ở viewport390px bị tràn ngang**; đã xem ảnh, có thanh cuộn ngang và nội dung bị cắt. Chưa đối soát hết KPI với dữ liệu nền, mọi console hoặc coverage/doctor. Phụ trách: Tiến Sơn. |
| [FE-83](https://trello.com/c/5lLwWPCV) · [PR418](https://github.com/hotung9108/EnglishHub/pull/418) | **PARTIAL — CSV đạt, chưa đúng định dạng thẻ** | Đã có nút, tải tệp439bytes trong636ms; BOM `efbbbf`, đúng tên học viên đã nộp và chưa nộp, điểm10. **Tệp là `.csv`, tên `submissions-assignment-…csv`; thẻ/nút vẫn yêu cầu Excel `.xlsx` và quy ước tên khác.** Cần triển khai đúng định dạng hoặc có quyết định chấp nhận CSV thay thế. Không còn kết luận “thiếu nút xuất” của lượt21/11. Phụ trách: Tuấn. |
| [FE-107](https://trello.com/c/iEk3fEQu) · [PR419](https://github.com/hotung9108/EnglishHub/pull/419) | **PARTIAL — còn nhánh chưa đạt** | Dấu sao Email/Mật khẩu login PASS; guard mật khẩu trùng PASS; học viên chưa có lớp có hướng dẫn. **Giáo viên chưa có lớp chỉ được báo “Không tìm thấy lớp… đổi từ khóa/bộ lọc”, thiếu hướng dẫn liên hệ** dù thẻ yêu cầu cả2 vai trò. Email tài khoản để trống: submit bị native required chặn nhưng lượt kiểm chưa quan sát được lỗi chữ đỏ inline; mã có onBlur, không coi test component là chứng minh submit rỗng đã đạt. Chưa phủ hết lớp rỗng tên, ghi chú học viên chưa có bài và nhãn module. Phụ trách: Tiến Sơn. |
| [FE-108](https://trello.com/c/9b6DEtvD) · [PR420](https://github.com/hotung9108/EnglishHub/pull/420) | **PARTIAL — AI chưa nghiệm thu được** | Bộ lọc Mở/Đóng/Nháp đúng bài trong lớp fixture. Chủ động chặn POST tạo module: có cảnh báo chặn phát hành, bài giữ DRAFT, không gọi PATCH publish. **Gọi AI thật được tiếp nhận nhưng bản chấm chuyển FAILED**, nên không có kết quả thành công để kiểm tự cập nhật không F5. Không quy lỗi này riêng cho polling FE; cần xem dịch vụ AI và chạy lại luồng thành công, đặc biệt Writing/Speaking. Phụ trách: Tiến Sơn phối hợp người phụ trách AI/Backend. |

## Bằng chứng và các lần chạy

Các thư mục dưới chứa `summary.json`, API request/response đã che thông tin nhạy cảm, ảnh và nhật ký fixture/cleanup. [verification.json](verification.json) đối chiếu kết quả cuối và SHA256 các summary.

- [Bộ26 ca hồi quy:18 PASS,8 FAIL thô](../../../test/selenium/reports/testing-new-20261124/summary.json).
- [Lượt bổ sung ban đầu](../../../test/selenium/reports/testing-new-focused-20261124/summary.json).
- [Chạy lại sau sửa selector/thao tác test](../../../test/selenium/reports/testing-new-focused-corrected-20261124/summary.json).
- [Highlight, audit Drawer và CSV kiểm lại đạt](../../../test/selenium/reports/testing-new-final-controls-20261124/summary.json).
- [Bảo toàn lượt đang làm/điểm, hiển thị Writing và AI thật](../../../test/selenium/reports/testing-new-extra-20261124/summary.json).
- [Bỏ khai báo dung lượng, reset lỗi mạng, chặn module lỗi](../../../test/selenium/reports/testing-new-extra-final-20261124/summary.json).
- [Mở/khóa/mở lại trên danh sách](../../../test/selenium/reports/testing-new-lifecycle-final-20261124/summary.json).
- [Review Reading khi đã chấm chính thức](../../../test/selenium/reports/testing-new-review-graded-final-20261124/summary.json).

Ảnh nên xem trước:

- [Writing hiển thị Markdown thô cho Giáo viên](../../../test/selenium/reports/testing-new-extra-20261124/writing-teacher-render-and-wordcount-teacher.png).
- [Báo cáo Admin tràn ngang trên điện thoại](../../../test/selenium/reports/testing-new-focused-20261124/admin-pages-smoke-responsive-and-reports-csv-mobile-reports.png).
- [Modal xóa bài thiếu thông điệp bảo lưu](../../../test/selenium/reports/testing-new-20261124/ASG_026_DELETE_WARNING/003-final.png).
- [Highlight3màu](../../../test/selenium/reports/testing-new-final-controls-20261124/reading-highlight-colors-persistence-remove-three-colors.png).

## Không dùng lỗi test để quy sai cho sản phẩm

1. ASG_017/018/021/025 cũ thao tác qua màn sửa/chi tiết, không kiểm đúng action danh sách FE-98. Lượt mới kiểm riêng danh sách đã đạt; không gộp4 lỗi đó thành FE-98 thất bại.
2. ASG_002 vướng câu chữ empty-state mới. Đã kiểm lại bộ lọc trạng thái đúng lớp và đúng dữ liệu: đạt.
3. ASG_008 dùng giới hạn audio đề bài50.000.000bytes; không phải giới hạn bài nộp10MiB của PR399. File50.000.001bytes vẫn lưu được là quan sát thêm cần đối chiếu chính sách audio, không dùng nó để nói kiểm biên presigned10MiB thất bại.
4. Các lần đầu vướng selector Hủy/Đặt lại mật khẩu/Lưu tài khoản, selector lấy dấu sao nằm ngoài label, offset chọn văn bản sau khi đã bọc mark, cấu trúc trả về của helper và nút đóng Drawer trùng. Đã ghi lại và chạy lại phần liên quan; không cộng số FAIL máy móc thành số lỗi sản phẩm.
5. Ca Writing đầu từng báo PASS khi kiểm teacher route không tồn tại mà thiếu assertion nội dung. **Kết quả đó bị thay thế** bởi ca mở đúng trang chấm qua UI và xác nhận Markdown hiển thị thô. Không dùng PASS cũ để nghiệm thu FE-94.
6. Review Reading trước khi chấm chưa có đáp án chuẩn; đã chạy lại sau khi chấm chính thức và chờ đúng câu trả lời được khôi phục. Chỉ dùng lượt đã chấm để kết luận review PASS.

## Việc cần làm tiếp

Ưu tiên FE-94 hiển thị định dạng, FE-101 thông điệp và quyền truy cập lịch sử sau xóa, FE-106 tràn ngang mobile, FE-107 empty-state Giáo viên; xác minh AI FAILED để hoàn tất FE-108. Lead cần chốt CSV/XLSX của FE-83 và phạm vi multipart/presigned của BE-90. Các yêu cầu chưa chạy đủ được nêu riêng, không đánh PASS thay cho chúng.

Không sửa mã sản phẩm, commit hay push. Script kiểm tra mới nằm tại `test/selenium/tools/testing-new-20261124.mjs` và `testing-new-extra-20261124.mjs`. Cleanup đã chạy trong `finally`; lớp bị API từ chối xóa theo lịch sử được ARCHIVED và giữ trong nhật ký, không gọi là xóa sạch và không can thiệp DB.
