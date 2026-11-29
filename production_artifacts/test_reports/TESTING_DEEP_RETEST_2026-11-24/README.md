# Kiểm tra kỹ lần hai các thẻ Testing — 24/11/2026

> **Đã đồng bộ tracker theo yêu cầu người dùng:** 6 thẻ Done (Sprint 10), 7 thẻ Ongoing; đã bình luận kèm minh chứng, đóng mới 10 issue và hoàn tất [Qase run 35](https://app.qase.io/run/EAM/dashboard/35). Đã sửa lại văn phong bình luận theo góp ý. Xem [kết quả đồng bộ và nhật ký](DA_DONG_BO.md). Các câu “chưa đổi trạng thái” phía dưới mô tả thời điểm chạy runtime trước khi đồng bộ.

**Đã bổ sung [đối chiếu chốt cuối của PM](DOI_CHIEU_CHOT_PM.md)** từ 13 thẻ, 27 issue và 14 PR. Mã học viên chốt STD + 6 chữ số; mã lớp cho nhập hoặc tự sinh; cột điểm thô được giữ; lọc thời gian thuộc FE-105/PR405. FE-106 còn năm nhóm yêu cầu PM chưa được kiểm đủ trong lượt runtime này. Lỗi mất lịch sử sau xóa mềm vẫn trái chốt PM.

## Kết luận

Đã kiểm lại **13 thẻ**, bằng dữ liệu thử mới trên Staging và đối chiếu các PR bàn giao. Kết luận hiện tại:

- **6 thẻ đạt các luồng chức năng chính đã kiểm:** FE-95, BE-84, FE-92, FE-98, FE-99, BE-89.
- **4 thẻ có phần chưa đáp ứng yêu cầu đã tái hiện:** FE-94, FE-101, FE-106, FE-107.
- **2 thẻ có chênh lệch phạm vi cần chốt:** FE-83 (CSV/XLSX), BE-90 (presigned/multipart). Không coi đây là bằng chứng chức năng hiện có không hoạt động.
- **FE-108:** bộ lọc và chặn phát hành khi module lỗi đạt; đã có nhánh AI cập nhật thành công, nhưng chưa đủ nghiệm thu đầy đủ Writing/Speaking và nhánh AI thất bại.

**Chưa nên kết luận cả13thẻ đã hoàn thiện toàn bộ.** PASS ở đây giới hạn trong các luồng runtime nêu rõ; không tự chứng nhận coverage, Doctor, mọi trường hợp đồng thời hoặc các nhánh chưa chạy. Không đổi trạng thái Trello, đăng bình luận hay đóng issue trong lượt kiểm này.

## Phiên bản và độ tin cậy

Staging vẫn ở `454b635dd09e6024160080a4c1493d2291750598`, promote qua PR421. Không có bản sửa mới so với lượt trước. [environment.json](environment.json) lưu SHA nhánh, hash HTML và bundle `index-15lCkU33.js`. [Danh sách thẻ](cards.json) lấy lại từ Testing. Mô tả/diff PR nằm trong [báo cáo trước](../TESTING_NEW_RETEST_2026-11-24/pr/).

Các ca dùng tài khoản, lớp và bài fixture riêng; có API đọc lại và ảnh. Lượt này có cả chạy lại ca cũ, kiểm độc lập và so sánh trước/sau. Các thao tác chặn mạng là fault injection trên trình duyệt QA, không gọi lỗi do chính QA tạo là lỗi dịch vụ thật. Trạng thái `PASSED` của một ca **đo/thu thập đối chứng** chỉ xác nhận phép đo thực hiện được, không mặc nhiên nói mọi dữ liệu đo đều đạt nghiệp vụ; kết luận nghiệp vụ nằm ở bảng dưới.

## Kết quả từng thẻ

| Thẻ | Kết luận sau kiểm lại | Bằng chứng và giới hạn chính |
|---|---|---|
| **FE-95 / PR411** | **Đạt các luồng đã kiểm** | Chạy lại highlight3màu, giữ sau tải lại, xóa riêng và xóa tất cả: đạt. Review đúng submission/module đã chấm khôi phục `banana`, đối chiếu `apple`, không cho nộp lại: đạt. Các ca rà soát, đáp án sai và nhận xét riêng từng lượt kiểm lại đạt. Không gộp nhánh review trước khi giáo viên chấm với review đã chấm. |
| **BE-84 / PR417** | **Đạt theo chính sách PM mới** | Có2lượt, lượt1 đã chấm7 và lượt2 đang làm: giảm cap xuống1 trả200; lượt mới bị400; lượt2 vẫn nộp được; điểm7 giữ nguyên. Đóng rồi mở lại với hạn tương lai đạt. Không dùng yêu cầu cũ “giảm dưới số lượt phải400” còn trong thẻ để đánh trượt. |
| **FE-94 / PR409** | **Chưa hoàn thiện** | Định dạng và preview phía Học viên hoạt động, bytes tệp nộp giữ nguyên Markdown/HTML. **Màn Giáo viên vẫn hiển thị nguyên `**Daily** *English* <u>practice</u>`**, không có phần tử strong/em thể hiện nội dung tương ứng. Đã tái hiện lần nữa qua đúng trang chấm, không dùng route404. Cần sửa hiển thị bài viết phía Giáo viên. |
| **FE-92 / PR401** | **Đạt các luồng đã kiểm; kiểm bổ sung loading** | Reset thật, hủy, mật khẩu mới/cũ, copy, nhánh lỗi mạng chạy lại đạt. Bổ sung kết nối trễ1,8giây: nút xác nhận bị disabled và có spinner; thử click thêm trên nút disabled, chỉ có **1POST reset**, response200. Không hiện thành công giả khi request bị chặn. |
| **FE-98 / PR398** | **Đạt vòng đời từ danh sách** | Hủy mở giữ DRAFT; mở thành PUBLISHED; hủy khóa giữ PUBLISHED; khóa thành CLOSED; mở lại với hạn tương lai thành PUBLISHED. Đọc API sau từng thao tác. Kiểm đúng action danh sách và tên nút xác nhận mới. |
| **FE-99 / PR404 + PR422** | **Đạt các luồng đã kiểm; bổ sung kiểm quyền** | Admin sửa chuyên môn, API đọc lại đúng; Giáo viên nhìn thấy trường readOnly. Kiểm thêm danh sách/chi tiết giáo viên LOCKED hiển thị chuyên môn thật và nhãn Đã khóa. Gửi PUT hồ sơ của Giáo viên kèm specialization khác cũng **không đổi được chuyên môn do Admin đặt**. PR422 chỉ sửa test; không tính nó là toàn bộ triển khai FE-99. |
| **FE-101 / PR388** | **Chưa hoàn thiện; lỗi lịch sử được xác nhận mạnh hơn** | Cảnh báo câu chưa làm kiểm lại đạt. Hủy xóa giữ bài, xác nhận xóa ẩn bài: đạt. Nhưng modal vẫn không nói rõ bảo lưu điểm. **Đối chứng trước/sau:** trước xóa có điểm7/10, timeline70%; sau xóa timeline và skillAverages đều rỗng. Admin vẫn GET bản chấm200 với điểm7; Giáo viên/Học viên GET bản chấm404. Kết luận là lỗi truy cập/hiển thị lịch sử, **không khẳng định DB đã xóa điểm**. |
| **BE-89 / PR397** | **Đạt chức năng Admin đã kiểm** | Chạy lại đọc chi tiết/lịch sử sau xóa mềm, list enrichment, tìm đúng bài, Drawer nhận xét và CSV: đạt. Kiểm độc lập xác nhận Admin vẫn đọc điểm7 trong khi quyền khác bị404; không dùng lỗi quyền Giáo viên để đánh trượt phạm vi Admin của BE-89. Chưa đo SQL runtime để chứng nhận không N+1. |
| **BE-90 / PR399** | **Chặn dung lượng thực tế đạt; còn chênh lệch tiêu chí** | Biên0,10MiB−1,10MiB,10MiB+1 trên Writing/Speaking đạt. Bỏ khai báo size, PUT object thật10MiB+1: submit bị400 với lỗi10MB. Ký100bytes nhưng PUT101bytes: storage trả403 `SignatureDoesNotMatch`. **Không thấy MultipartFile/RequestPart trong source Backend hiện tại**; cách triển khai thật là presigned storage. Vì vậy thiếu handler multipart không tự chứng minh lỗi giới hạn tệp. Cần chốt thẻ mô tả lại kiến trúc thực tế hay thực sự giao bổ sung multipart. |
| **FE-106 / PR412** | **KPI chính đạt; responsive chưa đạt** | Đối chiếu5chỉ số chính với chính response overview của màn hình: khớp; đủ7thẻ KPI; CSV và các route Admin kiểm lại đạt. Đo bằng CSS viewport cố định, có assert innerWidth đúng:1440 không tràn; **768/414/390 đều có scrollWidth804px**. Lỗi tràn ngang được xác nhận bằng ảnh và tọa độ phần tử, không dựa vào kích thước cửa sổ Chrome giả định. Các lỗi JS tự phát được observer thu trong phép đo này là rỗng; không suy toàn module không còn console error. |
| **FE-83 / PR418** | **Xuất hiện tại hoạt động; chưa khớp yêu cầu XLSX** | Chạy lại tải tệp CSV, đối chiếu BOM và dữ liệu fixture: đạt. Không còn lỗi thiếu nút xuất. Nhưng thẻ/nút ghi Excel, định dạng yêu cầu `.xlsx`; PR418 triển khai fallback CSV và đã được Lead approve mà không có bình luận thay tiêu chí rõ ràng. Cần thống nhất tiêu chí, không gọi CSV đang tải được là “không xuất được file”. |
| **FE-107 / PR419** | **Đạt thêm nhiều mục; còn2điểm rõ** | Dấu sao login, chặn mật khẩu trùng, nhãn tiêu đề/module có liên kết với input, cảnh báo tên lớp khi rời ô trống và chặn bước tiếp theo, ghi chú học viên chưa có bài: đạt. **Còn thiếu:** Giáo viên chưa có lớp chỉ được gợi ý đổi bộ lọc, không có hướng dẫn liên hệ; khi submit tài khoản email trống chỉ có native required, **dòng lỗi đỏ chỉ xuất hiện sau blur**. Không còn nhận định chung chung là email hoàn toàn không có lỗi chữ đỏ. |
| **FE-108 / PR420** | **Bộ lọc/guard đạt; AI còn phải nghiệm thu theo từng nhánh** | Bộ lọc Mở/Đóng/Nháp và chặn request tạo module rồi kiểm không PATCH publish: chạy lại đạt. Trên đúng màn Giáo viên theo issue379, Writing có `AI_GRADED`, **điểm3,5 tự hiện trước F5 và giữ3,5 sau F5**. Speaking ở lượt Giáo viên trả `FAILED` và gợi ý thử lại/chấm tay. Trên màn Học viên đã có lượt Speaking nhận `AI_GRADED` tự động, nhưng phải chờ loadModuleData xong mới đánh giá transcript; các lượt Writing khác có FAILED từ dịch vụ. Xem bảng nhánh AI và artifact cuối ở dưới; không gọi cả phần AI PASS chỉ vì tồn tại polling trong source. |

## Bốn điểm cần sửa đã tái hiện

### 1. Writing không render định dạng khi Giáo viên xem

[Ảnh lần kiểm lại](../../../test/selenium/reports/testing-deep-extra-20261124/writing-teacher-render-and-wordcount-teacher.png) và [JSON tệp nộp/word count](../../../test/selenium/reports/testing-deep-extra-20261124/writing-teacher-render-and-wordcount-counter.json). Nội dung có lưu; thiếu là hiển thị đúng định dạng ở trang chấm. Phụ trách FE: **Tiến Sơn**.

### 2. Xóa mềm làm điểm biến mất khỏi báo cáo hiện hành

[Đối chứng trước/sau độc lập](../../../test/selenium/reports/testing-deep-teacher-ai-and-history-20261124/report-before-after-soft-delete-control-report-before-after.json): trước xóa `averageScorePercent=70`, timeline có đúng assignment fixture; sau xóa hai mảng rỗng, Admin vẫn có `finalScore=7`. [Ma trận quyền Admin/Giáo viên/Học viên](../../../test/selenium/reports/testing-deep-independent-20261124/delete-warning-and-history-rbac-delete-comparison.json) và [ảnh thông điệp xóa](../../../test/selenium/reports/testing-deep-independent-20261124/delete-warning-and-history-rbac-warning.png). Phụ trách: **Tiến Sơn phối hợp Backend/Lead**; phạm vi liên quan FE-101, không quy riêng nguyên nhân cho PR388 khi chưa bisect.

### 3. Báo cáo Admin tràn ngang

[Ảnh đúng CSS viewport390px](../../../test/selenium/reports/testing-deep-exact-css-viewport-20261124/admin-reports-kpi-vs-api-and-responsive-390.png), [số đo4kích thước và KPI](../../../test/selenium/reports/testing-deep-exact-css-viewport-20261124/summary.json). Cả container ngoài và nội dung rộng hơn viewport, không chỉ một bảng có vùng cuộn nội bộ. Phụ trách FE: **Tiến Sơn**.

### 4. Validation và empty-state chưa đồng đều

[Email khi submit và sau blur](../../../test/selenium/reports/testing-deep-independent-20261124/email-empty-submit-vs-blur-native-vs-inline.json); [ảnh submit](../../../test/selenium/reports/testing-deep-independent-20261124/email-empty-submit-vs-blur-submit.png), [ảnh sau blur](../../../test/selenium/reports/testing-deep-independent-20261124/email-empty-submit-vs-blur-blur.png). [Empty-state Giáo viên](../../../test/selenium/reports/testing-deep-main-20261124/student-teacher-empty-class-guidance.png). Phụ trách FE: **Tiến Sơn**.

## AI: không gộp các nhánh khác nhau thành một kết luận

- [Issue379 gốc](https://github.com/hotung9108/EnglishHub/issues/379) mô tả **Giáo viên**; thẻ FE-108 bổ sung cơ chế ở trang **Học viên**. Lượt này kiểm riêng cả2vai trò.
- [Giáo viên Writing/Speaking: trước và sau tải lại](../../../test/selenium/reports/testing-deep-teacher-ai-and-history-20261124/ai-teacher-original-issue379-teacher-ai-comparison.json). Writing: điểm API/UI3,5 khớp, provider gemini; Speaking: FAILED, không có suggestedScore. Không coi202 là AI hoàn tất.
- [Học viên trên đúng route](../../../test/selenium/reports/testing-deep-ai-correct-route-20261124/summary.json): Writing FAILED; Speaking API và dữ liệu module browser đã sang AI_GRADED. Ảnh Speaking ngay sau khi response về còn “Đang tải nhận xét...”, nên không lấy ảnh quá sớm đó làm bằng chứng thiếu transcript.
- [Lượt kiểm Học viên có chờ giao diện tải xong](../../../test/selenium/reports/testing-deep-ai-settled-20261124/summary.json) và các tệp `*-live.json` trong cùng thư mục là căn cứ cuối cho việc hiển thị trước F5. Các lần trả FAILED được giữ nguyên, không thay bằng response mock để đánh PASS.

**Kết quả lượt cuối đã hoàn tất:** cả Writing và Speaking ở màn Học viên đều có Backend `FAILED`; snapshot module mà trình duyệt nhận trong thời gian quan sát còn `PENDING`. Không có kết quả AI thành công của lượt này để nghiệm thu đầy đủ hiển thị trước F5. Đã giữ riêng các lượt trước có AI_GRADED; không diễn giải trạng thái PASSED của ca thu thập đối chứng thành việc AI đã đạt.

**Phạm vi đã đính chính:** ca AI ở lượt trước dùng `/student/submissions/{id}/result`, route này trả404. Kết quả liên quan đã bị loại khỏi đánh giá polling UI. Route đúng đã chạy lại là `/student/submissions/{id}` và có kiểm không rơi vào trang404. Lỗi dịch vụ AI trả FAILED của các lượt cũ vẫn là quan sát API thật, nhưng không chứng minh polling của giao diện hợp lệ bị lỗi.

## Các nguồn gây kết luận sai đã được loại

1. **Đường dẫn sai hoặc thiếu assertion:** không dùng một ca mở được `main` ở trang404 để chứng nhận chức năng. Lỗi trong ca Writing trước đó đã thay bằng thao tác mở trang chấm qua UI; AI đã kiểm lại đúng route.
2. **Kích thước cửa sổ không phải CSS viewport:** Chrome headless có giới hạn cửa sổ; mobile emulation còn có thể tự nới layout viewport khi nội dung tràn. Lượt cuối dùng DeviceMetrics cố định và assert `innerWidth` đúng1440/768/414/390. Lượt đo trung gian viewport tự thành820 không dùng để nói responsive PASS.
3. **Ảnh chụp khi đang tải:** response AI_GRADED tới browser chưa có nghĩa các request phụ đã tải xong. Lượt cuối chờ UI ready rồi mới so trước/sau F5.
4. **Ngôn ngữ và vị trí lỗi:** dấu sao nằm cạnh label vẫn hợp lệ; email có lỗi đỏ sau blur nhưng chưa đúng thời điểm submit; không bỏ qua các khác biệt này khi kết luận.
5. **Tên trạng thái máy chạy:** các ca lấy ma trận quyền/báo cáo trước-sau có thể `PASSED` vì thu thập đúng, trong khi dữ liệu cho thấy yêu cầu bảo lưu báo cáo chưa đạt. Không cộng số PASS đó để kết luận task hoàn tất.

## Bằng chứng máy chạy và cleanup

[verification.json](verification.json) ghi từng lượt, kết quả, SHA256 summary, thời gian hoàn tất, cleanup và kiểm tra đường dẫn báo cáo. Các summary gốc giữ nguyên; báo cáo này nêu kết quả được dùng sau cùng và các kết quả đã bị thay thế.

- [Chạy lại các tính năng chính](../../../test/selenium/reports/testing-deep-main-20261124/summary.json).
- [Review, biên storage, reset lỗi mạng, vòng đời, cap, guard module và Writing](../../../test/selenium/reports/testing-deep-extra-20261124/summary.json).
- [Ma trận quyền/lịch sử, validation, nhãn, học viên chưa có bài, chuyên môn và ký Content-Length](../../../test/selenium/reports/testing-deep-independent-20261124/summary.json).
- [Cảnh báo tên lớp và KPI](../../../test/selenium/reports/testing-deep-mobile-and-validation-20261124/summary.json); viewport trung gian của lượt này không dùng để kết luận responsive.
- [Đo viewport chính xác](../../../test/selenium/reports/testing-deep-exact-css-viewport-20261124/summary.json).
- [Loading reset và quyền sửa chuyên môn](../../../test/selenium/reports/testing-deep-loading-rbac-20261124/summary.json).
- [4ca hồi quy kiểm lại: mật khẩu trùng, cảnh báo câu trống, đáp án sai và nhận xét từng lượt](../../../test/selenium/reports/testing-deep-regression-20261124/summary.json).
- Các lượt AI và đối chứng báo cáo đã liên kết ở các phần tương ứng.

Không sửa mã sản phẩm, commit hoặc push. Chỉ thêm/chỉnh script QA và tài liệu; ghi hai chênh lệch yêu cầu vào [PENDING.md](../../../test/requirements/PENDING.md). Fixture được cleanup bằng API; lớp có lịch sử phải ARCHIVED được ghi riêng và vẫn tồn tại, không gọi là đã xóa sạch hoặc tự purge DB.
