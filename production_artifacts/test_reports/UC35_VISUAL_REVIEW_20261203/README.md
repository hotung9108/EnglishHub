# Chụp và rà soát đủ 35 UC trên PC, tablet, mobile

> **Cập nhật hoàn tất chiến dịch V5 & Kiểm chứng 6 kỹ thuật/NFR ngày 05/12:** Xem mục 13 trong [HANDOFF_TESTING_CURRENT.md](../../../HANDOFF_TESTING_CURRENT.md), tài liệu bảo vệ [BAI_TAP_HOP_DEN_6_KY_THUAT_E2E_VA_NFR.md](./BAI_TAP_HOP_DEN_6_KY_THUAT_E2E_VA_NFR.md) và báo cáo tổng hợp [KIEM_CHUNG_TOAN_DIEN_35UC_6KY_THUAT_E2E_VA_NFR.md](./KIEM_CHUNG_TOAN_DIEN_35UC_6KY_THUAT_E2E_VA_NFR.md). Toàn bộ **449/449** case catalog trên PC (`404P/34F/11B`), Tablet (`406P/39F/4B`), Mobile (`395P/47F/7B`) đã có ảnh thực tế (`72` runs, `17.364` ảnh, `0 NOT_EXECUTED`, `0 noImages`); Q9 & Q7 đã chốt; Qase Runs **53–65** đã upload và kiểm byte/SHA-256 `100%`; Selenium `08-nfr` live trên PR #490 đạt `108P/8F/2B`, Lighthouse `/login` `95/100`, xem log tại [NFR_LIVE_VERIFICATION_20261205](../NFR_LIVE_VERIFICATION_20261205/).
>
> **Bàn giao tổng hợp ngày04/12:** [HANDOFF_TESTING_CURRENT.md](../../../HANDOFF_TESTING_CURRENT.md) là điểm bắt đầu cho agent tiếp quản: quyết định nghiệp vụ, kết quả, giới hạn, Qase/GitHub và thứ tự chạy tiếp. Giữ các phần dưới làm lịch sử và bằng chứng chi tiết.

Phạm vi người dùng chốt: mọi luồng của UC001–UC035, gồm chính, thay thế, ngoại lệ, quyền, trạng thái và hậu điều kiện; trên ba cấu hình. Không sửa sản phẩm. Không thay kết quả lịch sử Qase/GitHub bằng kết quả mới.

Mở [thư viện ảnh](index.html), [so sánh ba cấu hình theo checkpoint](compare.html), [chỉ mục bằng chứng](evidence-index.json), [ma trận UC–thiết bị](uc-device-matrix.csv). Chỉ mục được dựng từ file thực tế, không có ảnh minh họa giả.

**Kiểm sâu04/12:** [run51, sửa procedure sau #480 và Q8](DEEP_RETEST_20261204.md). Q8 đã chốt chỉ UI chặn bài nháp rỗng, ghi giới hạnAPI; không yêu cầu sửa backend. Giữ nguyên các FAIL cũ. [State hàng đợi hiện hànhV3](resume-20261204-state-v3.json), không dùng stateV2 đã dừng để kết luận đang chạy. [Phân loại11FAIL oracle](PARENT_ORACLE_TRIAGE.md) và [integrity named-state](named-state-integrity.json) giữ riêng các hạn chế bằng chứng.

**UC002 expiryPC:** [run52](https://app.qase.io/run/EAM/dashboard/52) có1PASS trong phạm viLOGOUT_004,25ảnh; đã chờ token hết hạn thật, server401 và UI tự vềlogin.1ZIP đã tải lại kiểmhash. Tablet/mobile chưa có kết quả expiry mới. Bộ kiểm tra framework/catalog sau đồng bộ nguồn đạt57/57; các số này không thay độ phủ35UC.

[Đối soát nhánh expiry UC002](UC002_EXPIRY_BRANCH_EVIDENCE.md) nối source snapshot, timestamp server và ảnh; đồng thời đề xuất cách đọc lại nhãn `covered` của báo cáo cũ vốn chỉ có dispatch reference trong khi runtime cũ BLOCKED. Giữ nguyên báo cáo gốc. [Kiểm kê ID catalog theo từng cấu hình](CATALOG_EXECUTION_INVENTORY.md) tách rawStatus và ảnh sẵn có, không suy ảnh đăng nhập thành phủ luồng nghiệp vụ hay đồng bộ Qase.

**Cập nhật04/12:** xem [tiến độ, retest mobile và Qase47–49](PROGRESS_20261204.md). Toàn bộ796ảnh của12lượt E2E ngày03/12 đã nằm trong12ZIP trên Qase và đã tải lại kiểmhash. Run47 có4bản ghi kỹ thuật trùng: chỉ tính4ca thực thi duy nhất. Mobile đã có lượt retest mới274ảnh; chưa tự coi lượt mới đó đã công bố lênQase. Hàng đợi tiếp tục các batch còn thiếu, chưa nghiệm thu mọi luồng35UC.

Đã bắt đầu đối chiếu từng mục SRS với assertion, hash procedure và ảnh, thay vì gán đủ phủ theo số ca: [UC001 — 9 mục × 3 cấu hình](UC001_BRANCH_EVIDENCE.md), [dữ liệu chi tiết](UC001_BRANCH_EVIDENCE.json). Tại thời điểm lập, 9nhóm PC có bằng chứng trong phiên bản thực thi tương ứng; 18nhóm tablet/mobile còn NOT_VERIFIED do thiếu ít nhất một biến thể bắt buộc. Đây không phải PASS release hiện tại hoặc phủ toàn bộ phân quyền hệ thống.

Retest mobile mới đã công bố riêng tại [run50](https://app.qase.io/run/EAM/dashboard/50):4ca BLOCKED#480,342ảnh trong4ZIP, đã đọc lại4kết quả và kiểm hash4ZIP. Reading/Writing/Speaking từ lượt02:38 và Listening từ lượt02:50. Không thay4FAIL procedure cũ của run49.

Lượt E2E tuần tự mới đã ghi nhận 12 ca trên ba cấu hình, 796 ảnh và 134 trạng thái có identity: xem [đối soát E2E](JOURNEY_EVIDENCE_REVIEW.md). PC/tablet: 8 ca BLOCKED tại oracle trạng thái cha #480; mobile: 4 ca FAILED procedure ở bước tìm nút xuất bản, cần kiểm riêng khả năng tiếp cận thanh thao tác bị tràn ngang. Chưa chuyển các timeout này thành lỗi sản phẩm. Đã bổ sung bằng chứng Reading lộ đáp án khi còn lượt vào [Qase EAM-8034](https://app.qase.io/case/EAM-8034) và [GitHub #481](https://github.com/hotung9108/EnglishHub/issues/481#issuecomment-7384695277); [ba attachment đã tải lại kiểm hash](answer-policy-reading-observation/verification.json). Đây là quan sát một phần, chưa chạy đầy đủ EAM-8034. Bộ 12 ca E2E mới chưa được coi là đã công bố toàn bộ kết quả lên Qase.

Lượt PC đầu đã hoàn tất: **35 UC / 35 case / 132 ảnh**. [Qase run40](https://app.qase.io/run/EAM/dashboard/40) đã đọc lại đủ35 kết quả,167 tệp đính kèm:32PASS trong phạm vi procedure,1FAIL cần triage,2BLOCKED do lỗi procedure. Không phải kết luận mọi luồng đã đạt. Xem [biên bản](TRIAGE.md) và [readback cloud](pc-2026-12-03T09-25-58-021Z/qase-publication/readback.json).

UC025/033 đã chạy lại đạt trênPC sau sửa procedure: [Qase run41](https://app.qase.io/run/EAM/dashboard/41),2case/20ảnh/22attachment. Đã tải lại và kiểm hash toàn bộ167attachment run40 và22attachment run41. Không thay kết quả cũ.

Đã có lượt đầu cho đủ35UC trên cả ba cấu hình đo viewport khớp (105nhóm UC–thiết bị); đây là ảnh theo case khởi đầu, không phải phủ mọi luồng. Xem [60 khoảng trống ngữ nghĩa cần review](SEMANTIC_GAPS.md), checklist265mục SRS trong run và ma trận ảnh theo từng case. Các lượt mở rộng đang tiếp tục.

## Cách thực hiện

- Selenium Chrome có giao diện; PC 1366×768 CSS. Tablet 820×1180 và mobile 390×844 là cấu hình viewport/touch giả lập dự kiến, không phải chứng nhận thiết bị thật/Safari. Lựa chọn thiết bị thật vẫn cần xác nhận khi áp dụng.
- Lượt tablet `09-37-36` dùng CDP mobile=true làm Chrome auto-zoom khi nội dung tràn; checkpoint ghi nhận CSS1185×1706 thay vì820×1180 tại một số trang. Một số cú bấm không mở đúng trang; chưa phân loại thành lỗi sản phẩm. Giữ ảnh thử nghiệm và đánh dấu VIEWPORT_MISMATCH_REQUIRES_RETEST. Runner tiếp theo dùng viewport cố định mobile=false + touch, không đổi DOM/CSS sản phẩm để ép layout. Chỉ kết luận trên viewport thực đã đo.
- Lượt PC mở rộng `09-52-10` kết thúc433case nhưng chỉ153case có ảnh,265case báo không ghi được prefs,15case khác không tạo đượcDevToolsActivePort; ổC đã hết dung lượng. Các case không mở được trình duyệt chưa có bằng chứngUI. Đã chuyển TEMP/TMP và từng profile tạm sang run trênD, kiểm smoke đạt và xác minh profile được xóa sau khi quit. Các lượt tablet/mobile `13-03` được dừng do môi trường, cleanup recovery0lỗi; giữ interruption.json và kết quả trước khi dừng. Không xóa tệp cá nhân để giải phóngC.
- LOGOUT_005 mở tab mới làm mất cấu hình CDP ở tab đó; có7ảnh PC1784×915 thay vì1366×768. Giữ ảnh và flag trong verifier; runner mới cấu hình viewport/observer cho từng tab. Case được đưa vào lượt chạy lại, không tính7ảnh đó là bằng chứng1366×768.
- Thực hiện qua UI; API chỉ tạo/dọn fixture và kiểm tra chéo. Các procedure cũ có thao tác dùng DOM setter cho ngày, JS play hoặc API trong một số bước; phải đọc log/source và ghi giới hạn, không gọi toàn bộ là thao tác tay native.
- Lượt đầu chạy một case mỗi UC để phát hiện blocker và có bộ ảnh khởi đầu. Sau đó phải chạy các case/nhánh còn thiếu; một case/UC không đủ nghiệm thu mọi luồng.
- Ảnh checkpoint lưu trạng thái tức thời. Bản runner tiếp theo có ảnh `settled` sau khi hết loading quan sát được, và `fullpage` của tài liệu. Fullpage không bảo đảm toàn bộ nội dung bên trong mọi vùng cuộn riêng.
- Ảnh, expected, actual và URL theo checkpoint được giữ cùng execution JSON. Viewport, trình duyệt, dấu nhận diện triển khai, phiên bản procedure, thời gian và cleanup được công bố. SHA triển khai chưa xác minh phải giữ NOT_VERIFIED.
- Case bị lỗi không chặn các UC tiếp theo. FAILED của procedure phải phân tích thành lỗi sản phẩm/procedure/yêu cầu/môi trường trước khi kết luận. Không dùng toast, ảnh hoặc HTTP 2xx thay kiểm dữ liệu.

## Đối soát đầy đủ

`srs-branch-checklist.json/csv` trong thư mục run trích từng bước/nhánh/hậu điều kiện từ SRS cuối. Các mục EXTRACTED cần review ngữ nghĩa và overlay quyết định PM, không phải đã cover. `candidateCases` chỉ là ca cùng UC, không tự động chứng minh ca đó kiểm đúng nhánh.

Mỗi mục phải liên kết case, ảnh, assertion/hậu điều kiện, kết quả và ba cấu hình; các nhánh UI không thể thể hiện yêu cầu server phải có kiểm tra chéo. Bổ sung các nhánh từ issue/quyết định mới ngoài SRS, không thay nguồn cũ âm thầm. Các điều kiện AI, microphone thật, email, tệp và deadline cần fixture riêng; thiếu ghi BLOCKED cụ thể.

Giữ riêng: đã thiết kế / có code / đã chạy / đã đạt; ảnh sẵn có / đã review / mọi luồng đã xác minh. Chưa đủ bằng chứng giữ NOT_VERIFIED.

## Qase và lịch sử

Đã bổ sung bước Admin tạo lớp/gán giáo viên/thêm hai học viên qua UI và Teacher/Student kiểm lớp sau reload vào bốn case E2E hiện có EAM-8030–8033. Đã đọc lại đủ bốn case: mỗi case 13 bước, giữ hai attachment lịch sử. Xem [định nghĩa trước](e2e-qase-before-admin-extension.json) và [sau bổ sung](e2e-qase-after-admin-extension.json). Đây là cập nhật thiết kế, không phải công bố kết quả chạy mới hoặc sửa kết quả cũ.

Bổ sung8case tiếng Việt8049–8056:6quy tắc Teacher/Student không được tạo/sửa/đóng lớp và2tình huống Listening cảnh báo chính xác1hoặc3câu trống, hủy nộp giữ nguyên câu trả lời. Các procedure này đã đạt trên cả ba cấu hình: [PC run44](https://app.qase.io/run/EAM/dashboard/44), [tablet run45](https://app.qase.io/run/EAM/dashboard/45), [mobile run46](https://app.qase.io/run/EAM/dashboard/46). Mỗi run có8kết quả,98ảnh và8gói log; toàn bộ318attachment đã tải lại kiểm byte/hash. Chi tiết trong [manifest xuất bản](visual-additions-publication-runs.json) và các `verification.json` liên kết. Đây là bằng chứng có phạm vi; chưa xác minh toàn bộ quyền reopen, mọi luồng UC hoặc SHA triển khai.

Run42/43 là các run kỹ thuật tạo nhầm biến thể parameter, được giữ và đánh dấu không tính độ phủ; run44 tái công bố cùng8lượt thực thi PC, không phải8lượt thực thi mới. Không cộng trùng các run này. Các bộ ảnh mở rộng ngoài run40/41/44/45/46 chưa được tự coi đã xuất bản đầy đủ lênQase.

Bộ PDF Writing trước đây bị cắt dòng:30từ trong nội dung PDF nhưng trình duyệt chỉ đọc được13từ. Bộ mới được kiểm số từ bằng hai bộ đọc, kích thước chính xác và render bằngPoppler; xem [manifest fixture](pdf-fixture-validation/manifest.json). FAIL cũ do fixture cần triage riêng; chưa đổi kết quả lịch sử hoặc xem lượt biên chưa chạy lại là đạt.

Mapping ID hiện có lấy từ `test/selenium/integrations/qase/mapping.json`; phải đọc lại cloud trước khi ghi. Tạo run mới cho mỗi cấu hình/lượt; đính kèm ảnh và log đã che bí mật, không sửa run38/39. Case mới chỉ tạo khi không có case phù hợp. Bộ ảnh chiến dịch này chưa được tự coi đã upload chỉ vì gallery có link case.

## Công cụ tái lập

```powershell
node test/selenium/tools/capture-35uc.mjs --device=pc --first-pass
node test/selenium/tools/capture-35uc.mjs --device=tablet --first-pass
node test/selenium/tools/capture-35uc.mjs --device=mobile --first-pass
node test/selenium/tools/capture-35uc.mjs --journeys --device=pc
python test/selenium/tools/build-uc35-branch-index.py <thu-muc-run>
python test/selenium/tools/build-uc35-gallery.py
```

Bỏ `--first-pass` sẽ chọn toàn bộ case functional hiện hành theo catalog, không tự bảo đảm mọi nhánh SRS đã có procedure. Chỉ chạy tiếp sau khi đọc triage/fixture và không khởi động trùng một process còn sống. Mọi lượt mới có thư mục riêng.
