# Lighthouse — kiểm tra bổ trợ Usability

Bộ chính có thể đưa lên Git ở `test/lighthouse/`. Không phụ thuộc runner lịch sử trong `test/tools/lighthouse-runner/`. Giữ nguyên báo cáo cũ.

## Cài và chạy

Cần Node >=22.19 và Chrome đã cài. Từ thư mục `test/`:

```powershell
npm run lighthouse:install
npm run lighthouse:list
npm run lighthouse:check
npm run lighthouse:public
npm run lighthouse:staging
npm run lighthouse:staging -- --pages=create-assignment,grading,writing
```

`lighthouse:public` chỉ kiểm login, không cần tài khoản, không tạo fixture. Lượt đầy đủ dùng `SELENIUM_ADMIN_EMAIL`, `SELENIUM_ADMIN_PASSWORD` trong `test/selenium/.env` (không đưa lên Git); cùng cấu hình Selenium hiện có. Có thể cung cấp biến môi trường trực tiếp. `SELENIUM_BASE_URL`, `SELENIUM_API_BASE_URL` mặc định staging; chỉ hỗ trợ staging hoặc localhost, không tự chạy production. `CHROME_PATH` chỉ định Chrome nếu tự phát hiện không thành công. `--headed` để nhìn trình duyệt; mặc định headless. `--run-id=ten-luot` không được trùng lượt đã có.

Runner đăng nhập Admin để tạo tài khoản/lớp/bài riêng, dùng form đăng nhập thật cho từng vai trò, kiểm tra ID tài khoản và đường dẫn trước/sau audit. Không dùng tài khoản thật của học viên để nộp bài. Dữ liệu Reading nộp thử chỉ phục vụ màn chấm/kết quả; không chấm AI. Cleanup chạy trong finally; API từ chối xóa lớp có lịch sử thì giữ ARCHIVED và ghi ID. Không coi ARCHIVED là DELETED. Khi tiến trình bị kill/mất điện, đọc `fixtures/fixture-journal.json` để xử lý fixture còn lại, không xóa cưỡng bức DB.

## Phạm vi và cách đọc

- 62 màn hình/trạng thái, mặc định Chrome và Edge; `targets.mjs` khai báo ID, vai trò, selector sẵn sàng, UC và mã yêu cầu. Danh mục 8 màn là lượt tích hợp lịch sử.
- Snapshot Accessibility tại trạng thái đã render, Chrome/Edge desktop 1366×768, DPR 1, không giả lập mobile. Không reload xóa phiên trong lúc audit; không export storage/cookie.
- SRS cuối ngày21/11, chương4.1 trang PDF114–115. Ánh xạ hỗ trợ USA-01/03/04/05/06; không chứng nhận toàn bộ các yêu cầu này. Không audit trạng thái transient loading/error hoặc claim USA-02 đã đạt.
- Lighthouse không thay kiểm tra nhãn nhìn thấy, validation, nghiệp vụ, tính nhất quán hay Edge bằng Selenium/thủ công. Không tự đổi điểm thấp thành bug hoặc tự đặt ngưỡng 90/100.
- Không đo Performance, Best Practices hoặc SEO trong snapshot này. Điểm Performance cần một lượt navigation độc lập và yêu cầu nghiệm thu tương ứng; không thêm ngưỡng ngoài SRS.
- `AUDITED` nghĩa là công cụ chạy được, không phải sản phẩm PASS. `ERROR`/`NOT_RUN` là chưa đánh giá được. Các audit thất bại là phát hiện cần rà theo SRS, không tự tạo GitHub issue.
- Exit0: các màn chọn audit xong và cleanup không lỗi; exit1: setup/audit/cleanup lỗi. Không trả exit1 chỉ vì score thấp.

## Báo cáo

`test/reports/lighthouse/runs/<run-id>/index.html` liên kết từng HTML/JSON/ảnh và summary.json. `test/reports/lighthouse/index.html` là lịch sử; kho báo cáo chung có liên kết tới đây. Lượt sau không ghi đè lượt trước. Điểm Selenium lịch sử không thay đổi.

Report/fixture được Git ignore. Chỉ HTML/JSON Lighthouse và summary đã lọc bí mật; vẫn rà thông tin tài khoản hiển thị trong ảnh trước khi chia sẻ. Snapshot dùng tài khoản tổng hợp riêng. Không upload report công khai tự động. Commit deploy được ghi NOT_VERIFIED nếu chưa xác định, không lấy HEAD local thay bản deploy.

Nguồn kỹ thuật: [Lighthouse authenticated pages](https://github.com/GoogleChrome/lighthouse/blob/main/docs/authenticated-pages.md), [Puppeteer user flows](https://github.com/GoogleChrome/lighthouse/blob/main/docs/user-flows.md).

## Phạm vi mở rộng theo SRS cuối

Đã mở rộng thành 62 màn hình/trạng thái, mặc định cả Chrome và Edge (124 tổ hợp desktop). Danh mục đầy đủ ở `targets.mjs`, có tên dễ đọc, UC, mã USA và hành động chuẩn bị. Có form tạo lớp từng bước, form tài khoản, hồ sơ/đổi mật khẩu ba vai trò, soạn bài và làm bài bốn kỹ năng, chấm bài bốn kỹ năng, drawer đánh giá định kỳ, kết quả và trạng thái danh sách rỗng. Không coi mỗi route alias là màn riêng để tăng số lượng.

```powershell
npm run lighthouse:staging                              # 62 trạng thái × 2 trình duyệt
npm run lighthouse:staging -- --browser=chrome          # Chỉ Chrome
npm run lighthouse:staging -- --browser=edge            # Chỉ Edge
npm run lighthouse:staging -- --pages=grading,evaluation-dialog
```

Edge cần được cài sẵn; có thể đặt `EDGE_PATH`. Không tìm thấy Edge được ghi ERROR/NOT_RUN, không lặng lẽ thay bằng Chrome. `--public` chọn login nhưng vẫn theo lựa chọn browser. Kế hoạch `plan.json` được ghi trước khi chạy, kết quả có browser, viewport, UC, bước, thời điểm, expected và SHA256 source runner. Chạy lại ca đã sửa procedure giữ report cũ và tạo lượt riêng; báo cáo tổng hợp phải dẫn về đúng nguồn từng kết quả.

Đây là phạm vi Lighthouse mở rộng, không phải chứng nhận hoàn thành mọi UC/NFR. USA-02 transient loading/chống gửi lặp, validation nghiệp vụ, menu/quay lại, bố cục bị che và tính nhất quán vẫn cần Selenium/thủ công. MAI cần code/CI/Git/migration. Quên mật khẩu chỉ audit bước nhập email; không dựng OTP/token giả. Không thêm Performance/SEO hoặc ngưỡng điểm nghiệm thu ngoài SRS.

Tổng hợp lượt full và lượt chạy lại, giữ provenance từng kết quả:

```powershell
node lighthouse/summarize.mjs --runs=luot-full,luot-retest --run-id=bao-cao-tong-hop
```

Report tổng hợp lưu cả lịch sử lần thử, nguồn SHA và link về kết quả gốc. Lưu ý số tổ hợp được audit khác số loại phát hiện và khác số bug đã xác nhận.

### Kết quả thử mở rộng ngày 21/11/2026

- Lượt chính: `srs-expanded-20261121` (60 trạng thái × Chrome/Edge).
- Lượt sửa preparation và bổ sung: `srs-expanded-retest-20261121` (6 trạng thái × Chrome/Edge).
- Báo cáo cuối: `test/reports/lighthouse/runs/srs-final-20261121/index.html`, chọn 124 tổ hợp riêng; giữ 132 lần thử và provenance.
- Đã đối chiếu lại số UC bằng PDF cuối; `srs-use-cases.json` lưu tên/trang của 35 UC. Một số metadata UC ở lượt đầu được sửa khi tổng hợp; dữ liệu gốc vẫn giữ trong originalUc và report nguồn. Không đổi audit hay điểm lịch sử.
- Sáu loại phát hiện có giải thích tiếng Việt trong `audit-explanations.json`; không tự biến tiêu chí kỹ thuật của Lighthouse thành yêu cầu SRS.
