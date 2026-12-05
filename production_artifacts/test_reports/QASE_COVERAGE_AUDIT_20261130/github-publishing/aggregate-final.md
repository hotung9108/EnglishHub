## Mục tiêu và căn cứ
Đối soát Qase/code, 35 UC, kiểm UI thật và E2E xuyên Admin→Teacher→Student; chứng minh Usability/Maintainability và sáu kỹ thuật. **Đợt này bổ sung kiểm thử/bằng chứng, chưa sửa sản phẩm.**

Nguồn ưu tiên: SRS cuối ngày 21/11/2026 (SHA256 `7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2`) và quyết định PM mới nhất. Phân biệt yêu cầu đã duyệt với đề xuất mở rộng toàn dự án.

## Các issue cần xử lý
| Nhóm | Theo dõi |
|---|---|
| Dashboard dẫn /admin/users 404 | #472 |
| Badge vai trò đếm trang hiện tại | #473 |
| Filter trạng thái bỏ sót dữ liệu ngoài trang đầu | #474 |
| Thiếu sửa ngày bắt đầu/kết thúc đào tạo | #475 |
| Teacher không thấy email đúng học viên | #476 |
| Card DRAFT gắn Đã đóng | #477 |
| Validation sĩ số0/151 trên form | #478 |
| Thêm thành viên thứ151 được lưu | #479 |
| Rà expected enum cha sau chấm, tránh báo nhầm | #480 |
| Các đề xuất mã/mật khẩu/kho lớp/đáp án khi làm lại | #481 |
| Mã học viên sai STD+6 đã chốt | Bằng chứng bổ sung #340 |
| Mã lớp và persistence | #343, #441; có thông báo PR446, chưa nghiệm thu bản đó |
| Đóng/mở lớp, cập nhật lượt/module | #367, #352, #358 |
| Release SHA/final manifest, CI | #415, #416 |

## 17 case UI bổ sung — đủ liên kết thực thi
[Qase suite321](https://app.qase.io/project/EAM?view=1&suite=321), [run38](https://app.qase.io/run/EAM/dashboard/38) đã đóng, đọc lại API xác nhận **4 PASS / 11 FAIL / 2 BLOCKED / 0 untested**. Tổng Qase **4505 = 4488 + 17**, bộ canonical cũ **561** giữ riêng; không tự gọi là578 canonical.

| Case | Nội dung | Kết quả lịch sử | Theo dõi/phạm vi | Bằng chứng |
|---|---|---|---|---|
| [UI_NAV_001 / EAM-8017](https://app.qase.io/case/EAM-8017) | Dashboard → quản lý tài khoản | FAILED | #472 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/04194bbef0220a0c441a703bc5fa823d98d3dabf/UI_NAV_001.zip) |
| [UI_ACC_001 / EAM-8018](https://app.qase.io/case/EAM-8018) | Badge tổng vai trò | FAILED | #473 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/7bb565ffdbcebd685be768395a558ae155bd52f7/UI_ACC_001.zip) |
| [UI_ACC_002 / EAM-8019](https://app.qase.io/case/EAM-8019) | Filter trạng thái ngoài trang đầu | FAILED | #474 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/b1b63f0466e15c0ade390572d333ccfe2443e1fd/UI_ACC_002.zip) |
| [UI_CLASS_001 / EAM-8020](https://app.qase.io/case/EAM-8020) | Admin tạo lớp → Teacher/Student thấy lớp | PASSED | Đã chạy đạt trong phạm vi ca | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/62557d31b2c486bf4b4150dc933d2a468edddccb/UI_CLASS_001.zip) |
| [UI_CLASS_002 / EAM-8021](https://app.qase.io/case/EAM-8021) | Sửa ngày đào tạo lớp | FAILED | #475 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/b5eb8e3a7bb4ac0ae5b795125207e38a288a0368/UI_CLASS_002.zip) |
| [UI_CLASS_003 / EAM-8022](https://app.qase.io/case/EAM-8022) | Đóng/mở lại lớp | PASSED | #367 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/75b59e9068e1148b92227e92d9378c7e3d94a5de/UI_CLASS_003.zip) |
| [UI_TCHR_001 / EAM-8023](https://app.qase.io/case/EAM-8023) | Tạo Teacher với mật khẩu nhập tay | PASSED | #481 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/557c1a88a27fe9933779390a2bd70a79864ee5e4/UI_TCHR_001.zip) |
| [UI_TCHR_002 / EAM-8024](https://app.qase.io/case/EAM-8024) | Teacher để trống mật khẩu | BLOCKED | #481 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/1e1f31c6960f5e971ad245e4aa2b8d83807d6784/UI_TCHR_002.zip) |
| [UI_STDT_001 / EAM-8025](https://app.qase.io/case/EAM-8025) | Định dạng mã học viên | FAILED | #340 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/9c6a80d9f46c145d189a486b08a79319039f4de2/UI_STDT_001.zip) |
| [UI_MEMBER_001 / EAM-8026](https://app.qase.io/case/EAM-8026) | Email thành viên theo Teacher | FAILED | #476 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/8bb3ced74083256854d0293c24b5206023b5bf29/UI_MEMBER_001.zip) |
| [UI_DRAFT_001 / EAM-8027](https://app.qase.io/case/EAM-8027) | Nhãn DRAFT trong lớp | FAILED | #477 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/c68eda8623ed9d107e43c350e9a6764161a000d9/UI_DRAFT_001.zip) |
| [UI_IDENT_001 / EAM-8028](https://app.qase.io/case/EAM-8028) | Control mã định danh | PASSED | #343 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/686ecd2edb2c0e3c05082e6a29eaf5c72977ce71/UI_IDENT_001.zip) |
| [UI_WINDOW_001 / EAM-8029](https://app.qase.io/case/EAM-8029) | Kiến nghị bỏ thời gian nộp | BLOCKED | #481 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/1c084107e7477b7747f2d5581b7df0db5ba54582/UI_WINDOW_001.zip) |
| [UI_E2E_READING / EAM-8030](https://app.qase.io/case/EAM-8030) | E2E Reading | FAILED | #480 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/03b329e47e9fa823bededc8dfb5b17db1a263096/UI_E2E_READING.zip) |
| [UI_E2E_LISTENING / EAM-8031](https://app.qase.io/case/EAM-8031) | E2E Listening | FAILED | #480 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/3cc8aa6499e59ac4001294bbcee502c9c6d5946e/UI_E2E_LISTENING.zip) |
| [UI_E2E_WRITING / EAM-8032](https://app.qase.io/case/EAM-8032) | E2E Writing | FAILED | #480 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/6604e1784c6a9a14152660bfe06f2887a6d91c47/UI_E2E_WRITING.zip) |
| [UI_E2E_SPEAKING / EAM-8033](https://app.qase.io/case/EAM-8033) | E2E Speaking | FAILED | #480 | [ZIP](https://attachments.qase.io/public/team/55d8bdfba7f413804c2de4c7405cb96edfeb6c1b/attachment/462e914fd0a5594e61f2a17c92cec05c72165dc1/UI_E2E_SPEAKING.zip) |

**Đính chính phân loại khi đọc GitHub:** bốn E2E cuối FAIL ở expected parent=GRADED, actual=SUBMITTED. #185 đã ghi không buộc đổi parent nếu contract không quy định. Vì vậy đây là **4 assertion FAIL cần rà expected**, chưa đủ kết luận4 bug sản phẩm. Bảy FAIL UI còn lại gồm6 issue mới #472–477 và định dạng mã #340. Giữ nguyên raw/Qase, chưa đổi PASS; theo dõi #480. Các báo cáo local cũ nói “lỗi trạng thái sau chấm” phải đọc cùng đính chính này.

17 ZIP đã tải lại, đối chiếu SHA256/size **8.759.350 bytes**. ZIP là snapshot lúc upload, không tự chứa mọi comment đối soát bổ sung sau đó. Qase run cần quyền truy cập; không đăng tài khoản/mật khẩu/token lên GitHub.

## Chiều sâu E2E đã thực thi và còn thiếu
Bốn kỹ năng dùng Teacher, Student đúng lớp, Student ngoài lớp trong phiên độc lập. Qua UI: tạo DRAFT → không thấy/không đọc trực tiếp nháp → công bố → đúng lớp thấy đúng bài, ngoài lớp bị từ chối → Student trả lời/nộp → Teacher đọc đúng người/lượt/nội dung → chấm → Student đọc đúng điểm/lời phê sau reload → làm lại độc lập → hết2 lượt chặn lượt3 UI/API, không bản ghi dư → đóng bài chặn lượt mới.

Reading/Listening: lần1 banana→0, sau chấm thấy đáp án apple, lần2 apple→10. Không thấy correctAnswer trong response trước chấm ở checkpoint đã kiểm. UC032 cho xem đáp án sau chấm và UC022 cho retry khi còn lượt/bài mở; muốn giấu tới hết lượt phải có quyết định mới (#481).

Writing: tải TXT bằng UI, Teacher tải xuống đúng bytes/hash; không thay thế độ phủ mọi loại tệp. Speaking: WAV tổng hợp3giây phát được, một nhánh fake microphone; không chứng minh chất lượng phát âm/AI chấm. Điểm chấm tay7,25/10 được UI làm tròn7,3; raw vẫn7,25, không tự báo lỗi làm tròn.

Các checkpoint đạt không làm cả case PASS khi assertion cuối còn FAIL. Không dùng toast/HTTP2xx/sự hiện diện phần tử làm bằng chứng cuối.

## 12 case deep trước UI — giữ lịch sử riêng
| Case / Qase | Kết quả đã lưu | Diễn giải cần giữ |
|---|---|---|
| BVA_CLS_001 /8007 | PASS | Sĩ số hợp lệ1/150 trong phạm vi assertion |
| BVA_GRD_001 /8009 | FAIL | Rà expected parent theo #480 |
| BVA_GRD_002 /8010 | PASS | Điểm−0,1/10,1 bị từ chối, giữ điểm cũ với maxScore10 |
| BVA_UPL_001 /8012 | PASS | Presign10MiB/10MiB+1byte; chưa đại diện cả upload |
| CEG_JRN_001 /8001 | FAIL | Rà expected parent theo #480 |
| CEG_JRN_002 /8002 | FAIL | Rà expected parent theo #480 |
| DT_CLS_001 /8008 | FAIL | Roster150→151, HTTP201; #479 |
| DT_GRD_001 /8011 | FAIL | Rà expected parent theo #480 |
| EP_CLS_001 /8005 | FAIL | Thiếu inline với0; #478 |
| EP_CLS_002 /8006 | FAIL | Thiếu inline với151; #478 |
| JOURNEY_004 /8004 | FAIL | Rà expected parent theo #480 |
| ST_SUB_001 /8003 | FAIL | Rà expected parent theo #480 |

Tổng **3 PASS/9 FAIL**, không gộp vào17 UI để che khác biệt lượt chạy. Artifact deep nằm local trong `evidence/<case>/execution.json`, không giả đường dẫn local thành link GitHub tải được.

## Đồng bộ Qase và độ phủ35 UC
Đã xác minh561/561ID Selenium tồn tại trên Qase; kiểm nội bộ mới54/54 đạt **chỉ kiểm harness/catalog**, không phải54 test nghiệp vụ. Có1951 metadata automation chưa mang giá trị2 cần rà; 623 request API local không đồng nghĩa map1:1 với597 case Qase. Không kết luận đồng bộ nội dung chỉ từID.

Đối soát175 facet (= 35 UC × luồng chính/ngoại lệ/quyền/trạng thái/hậu điều kiện): **110 có assertion giới hạn,58 partial,2 gap,5 không áp dụng**. Đây là kiểm kê độ phủ thiết kế/code, không phải tỷ lệ nghiệp vụ runtime đạt.

Ưu tiên còn thiếu: UC006 sửa/chi tiết Teacher; UC008 mutation trái quyền; UC019 cảnh báo câu chưa trả lời; UC021 xác nhận trước finalsubmit; UC031 công thức tổng 4 kỹ năng; UC034 filter/latesubmission/phân bố; UC035 số liệu biểu đồ và Student bị từ chối. Một E2E đạt không thay toàn bộUC.

- [ ] Phân loại4488case gốc: hiện hành/bổ sung/ngoài phạm vi/archive; giữ ID/lịch sử.
- [ ] Đối chiếu suite, nguồn code, dữ liệu, từng bước, expected, assertion, automation cho các lệch nội dung.
- [ ] MỗiUC tách **đã thiết kế /có code /đã chạy /đã đạt trên bản xác định**, map từngfacet và nguồn yêu cầu.

## Sáu kỹ thuật — mô hình, ca và điều kiện hoàn tất
| Kỹ thuật | Mô hình/minh chứng | Việc cần hoàn tất |
|---|---|---|
| EP | Capacity<1/1..150/>150; điểm ngoài/trong miền | Dữ liệu đại diện, phản hồi inline và persistence |
| BVA | 0/1/150/151; −0,1/0/10/10,1 với max10;10MiB/+1byte | Ngưỡng có nguồn; không tự đặt bước điểm0,1 bắt buộc |
| EP+BVA | Liên kết lớp hợp lệ/không hợp lệ với điểm sát/tại biên | Gắn case và evidence cho từng hàng |
| DT | Thành viên/còn chỗ; quyền/điểm/lýdo; retry/đang mở/còn lượt | Từng quy tắc khả thi có case và hậu điều kiện |
| ST | Nháp/công bố/đóng; chưa làm/đang làm/đã nộp; chấm riêng | Chuyển hợp lệ/bị cấm; rà expected parent #480 |
| CEG | Đúng sở hữu ∧ bài hợp lệ ∧ điểm hợp lệ ∧ lý do nếu cần → lưu; tệp tồn tại ∧ quyền đọc → tải/phát | Truth table, negative và quan hệ logic; không chỉ tên kỹ thuật |

Mô hình local `test/selenium/catalog/technique-models.json`, `UI_TECHNIQUES.md`; DT/ST/CEG còn hàng thiếu, chưa tuyên bố đủ sáu kỹ thuật trên toàn nghiệp vụ.

## Usability — đo bằng công cụ và hành vi
Lighthouse: **136 audit=68 target × Chrome/Edge**, Accessibility trung bình**94,02/100**, min**79**, max**100**;100/136 ≥ 90 (**73,53%**, mô tả phân bố, không tự là ngưỡngSRS). Inventory có65path rõ/56page;45/45nhóm component–role có snapshot. Các mẫu số này khác nhau, **chưa chứng minh mọi tab/modal/formstate đều audit**.

Layout48 case=12 form × 2 browser × 2 kích thước 1366×768/1920×1080, chưa phải mọi trang. Đợt17 UI mới chỉChrome cửa sổ1366×768. Mobile cần căn cứ riêng.

- [ ] Chốt inventory router, gộp alias/redirect, liệt kê page/state/tab/modal/wizard audit được.
- [ ] Lưu HTML/JSON Lighthouse, version/browser/viewport; tỷ lệaudit=trạng thái đã audit/tổng trạng thái đã chốt.
- [ ] Selenium/thủ công bổ sung validation/loading/chống gửi lặp/điều hướng/nhãn/layout/empty.
- [ ] USA%=tiêu chí đạt/tiêu chí áp dụng, công bốchưa kiểm/không áp dụng. **Không gọi Accessibility94,02 là94,02% Usability.**

## Maintainability — tách công cụ và phạm vi
| Công cụ/phạm vi | Kết quả đã đo | Giới hạn |
|---|---|---|
| SonarQube | localhost:9000 không khả dụng, chưa có rating/Quality Gate | Không tự suy rating hoặc% |
| Vitest FE178 file |1665 PASS / 1 TODO; line 57,50%,branch 50,33%,statement 56,29%,function 47,98% |29 file chưa phủ;4 trang FE trọng yếu SRS có 16 cặp file × metric≥80, không đại diện cả FE |
| JaCoCo BE partial |line 54,70%,branch 50,78%;1730 test,113 FAIL, 40 SKIP |27 Docker thiếu,2 DB refused,84 context threshold; không phải113 bug sản phẩm |
| Pytest AI |181 PASS / 13 SKIP;statement 74,72%,branch 62,70% |Skip liên quan FFmpeg/FFprobe; không đổi statement thành line nếu không có căn cứ |
| CI/migration/setup |Chưa có bộ bằng chứng release cùng phiên bản |Theo #415/#416; cần dựng lại môi trường/migration thực |

Checklist 6 USA + 6 MAI hiện **12 NOT_VERIFIED ở mức release**, không gọi là0% chất lượng. Giữ riêng phạm vi4 trang FE theo SRS và đoFE/BE/AItoàn dự án là bổ sung. MAI%=tiêu chí đạt/tiêu chí áp dụngkèmnguồn, không đổi rating Sonar thành % tùy ý.

## Kế hoạch thực hiện tiếp / nghiệm thu
- [ ] Xác nhận releaseSHA FE/BE/AI và môi trường; gắn timestamp/config/hash/artifact cho mọi run.
- [ ] Xử lý #472–479/#340 rồi chạy retest mới; FAIL phân biệt product/procedure, BLOCKED ghi dependency.
- [ ] Hoàn tất #480 trước khi sửa expected, không rewrite lịch sửQase.
- [ ] Chốt #481; đối chiếu các quyết định mới nhất vàoQase/test.
- [ ] Lấp khoảng trống35 UC và DT/ST/CEG; assertion điểm/tệp/trạng thái/persistence đúng người/đúng lượt.
- [ ] Audit USA theo inventory đủ state; chạy SonarQube và coverage/CI/migration/setup cùng phiên bản.
- [ ] Bàn giao ma trận Qase–code–UC–yêu cầu–evidence, ma trậnUSA/MAI/6 kỹ thuật, defects mở và mẫu số mọi tỷ lệ.

## Provenance và vị trí bàn giao
Báo cáo local: `production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/`: README,EXECUTION,UI_REVIEW,UI_MANUAL_CASES,UC_SEMANTIC_REVIEW,NFR,TECHNIQUES,UI_TECHNIQUES; JSON/CSV ma trận, kết quả và biên bản Qase. Runner `test/selenium/tools/run-ui-audit.mjs`, flow `test/selenium/common/flows/ui-audit.js`, catalog manual/Qase bổ sung quản lý riêng. **Chưa commit/push**, các path này là file workspace, không giả link blob trên GitHub.

9 raw UI runs hoàn tất,0 cleanupErrors;8 lớp retained ARCHIVED:778,780,783,786,788,791,793,795. ARCHIVED vẫn tồn tại, không tự purge DB; không bỏ lịch sửFAIL/BLOCKED.

