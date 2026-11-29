import hashlib
import json
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
tasks = json.loads((HERE / 'verdicts.json').read_text(encoding='utf-8'))
for task in tasks:
    for evidence in task['evidence']:
        assert (HERE / evidence).is_file(), evidence
inventory = []
for report in sorted(HERE.glob('runtime-*/summary.json')):
    data = json.loads(report.read_text(encoding='utf-8'))
    recovered = report.parent / 'cleanup-recovered.json'
    recovered_data = json.loads(recovered.read_text(encoding='utf-8')) if recovered.exists() else None
    recovery = report.parent / 'recovery.json'
    recovery_data = json.loads(recovery.read_text(encoding='utf-8')) if recovery.exists() else None
    inventory.append({
        'path': report.relative_to(HERE).as_posix(),
        'sha256': hashlib.sha256(report.read_bytes()).hexdigest(),
        'startedAt': data.get('startedAt'), 'finishedAt': data.get('finishedAt'),
        'executions': len(data.get('results', [])),
        'rawStatuses': dict(Counter(r['status'] for r in data.get('results', []))),
        'cleanupErrorsOriginal': data.get('cleanupErrors'),
        'cleanupErrorsAfterRecovery': recovered_data['errors'] if recovered_data else recovery_data.get('errors') if recovery_data else data.get('cleanupErrors'),
        'retainedClasses': len(data.get('retained', [])),
    })
counts = dict(Counter(t['status'] for t in tasks))
manifest = {'date': '2026-11-28', 'taskCount': len(tasks), 'businessStatuses': counts,
            'initialStagingRef': 'ae651d4844e128137c8d805cba95730b5ccc05f9',
            'latestStagingRef': '639f942ac94a51709e86759982b10b62f354823d',
            'runs': inventory,
            'note': 'Raw PASSED may only mean evidence collection succeeded. Use verdicts.json for business acceptance; do not add raw passes into task acceptance.'}
(HERE / 'verification.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
labels = {'PASSED': 'Đạt luồng đã kiểm', 'FAILED': 'Chưa đạt', 'BLOCKED': 'Chưa đủ nghiệm thu'}
lines = [
 '# Retest các thẻ Testing — 28/11/2026', '',
 '**Đã đối chiếu 17 thẻ: 12 thẻ đầu lượt và 5 thẻ PM vừa đưa vào Testing qua PR449.** Kết quả: **7 thẻ đạt các luồng chức năng đã kiểm, 7 thẻ còn tiêu chí chưa đạt, 3 thẻ chưa đủ bằng chứng nghiệm thu.** Không dùng tỷ lệ PASS thô của máy chạy để kết luận toàn thẻ hoặc toàn bộ DoD.', '',
 'Lượt này chạy kiểm thử và lưu báo cáo; chưa đăng bình luận mới, chuyển Trello, đóng issue hoặc ghi đè kết quả Qase. Không sửa mã nguồn Frontend/Backend, không commit/push.', '',
 '## Phiên bản đã kiểm', '',
 '- Đầu lượt: nhánh Staging ở `ae651d4844e128137c8d805cba95730b5ccc05f9` (PR448).',
 '- Trong lúc kiểm, PM promote PR449 thành `639f942ac94a51709e86759982b10b62f354823d`, bổ sung 5 thẻ mới. Đã lấy lại cột Testing, đọc PR442–446/449 và chạy bổ sung nhóm mới. Các phép kiểm quan trọng của nhóm cũ được chạy lại ở `runtime-stable449` và `runtime-core449`.',
 '- [Lượt lấy hash HTML/bundle đầu](runtime-extra/summary.json) và [lượt sau promote](runtime-stable449/summary.json) ghi riêng. Không coi mọi phép đo xuyên suốt lượt là một bản deploy bất biến. SHA nhánh/CD là nguồn đối chiếu; API không cung cấp build SHA riêng cho từng response.',
 '- Nguồn: [thẻ/PR/issue đầu lượt](sources.json), [PR nhóm promote449](promote449-sources.json), [biên bản số ca và hash](verification.json).', '',
 '## Kết quả từng thẻ', '',
 '| Thẻ | Kết luận | Kết quả thực tế |', '|---|---|---|',
]
for t in tasks:
    links = ' · '.join(f'[Minh chứng {i + 1}]({p})' for i, p in enumerate(t['evidence'][:2]))
    lines.append(f"| **{t['task']}** | **{labels[t['status']]}** | {t['actual']} {links} |")
lines += ['', '## Các phần cần sửa hoặc bổ sung minh chứng', '']
for t in tasks:
    if t['status'] == 'PASSED':
        continue
    lines += [f"### {t['task']} — {labels[t['status']]}", '', t['actual'], '', t['note'], '', 'Minh chứng:', '']
    lines.extend(f'- [{Path(p).name}]({p})' for p in t['evidence'])
    lines += ['']
lines += [
 '## Những kết luận cũ đã điều chỉnh', '',
 '- Báo cáo 27/11 ghi FE-102 PASS mới chỉ đủ phần text ngắn; lượt này đã thử TXT và 8 tệp PDF/DOCX có số từ xác định, lớn hơn 1KB để tách kiểm dung lượng khỏi kiểm nội dung. Không tìm thấy bình luận PM mới trong #361 bỏ quyết định trích chữ của người dùng. Xem DEC-WRITING-DOCUMENT-WORDS trong [sổ yêu cầu](../../../test/requirements/approved.json).',
 '- FE-97 không còn bị đánh trượt chỉ vì đọc URL quá sớm hoặc chưa xác nhận hộp thoại. Đã chờ về Overview, chọn đúng Writing; lỗi xác nhận được là toast thiếu phiên hợp lệ và không có POST Writing. Các timeout selector/hộp thoại giữ làm lịch sử test, không gọi chúng là lỗi sản phẩm.',
 '- FE-109: 0 tràn ngang không thay cho các AC về nút >=44px, bàn phím ảo và thao tác 4 kỹ năng. Trên mobile Reading cần chọn tab Câu hỏi; lỗi test tìm ô trả lời khi còn ở tab Bài đọc đã được chạy lại.',
 '- FE-112 chỉ PASS trên màn Học viên chưa đủ phạm vi thẻ có cả studio Giáo viên. Đã kiểm lại raw 10/20 → 5.0/10 cho cả 4 kỹ năng và ghi riêng 2 vai trò.',
 '- FE-108: chỉ gọi HTTP202 là tiếp nhận công việc. Có đối chứng Backend/browser AI_GRADED và transcript trước F5; phía Giáo viên có điểm gợi ý Writing 3.5 và Speaking 7.9 trước F5. finalScore phía Học viên còn null trước Giáo viên duyệt, không khẳng định đã có điểm chính thức. Chưa chạy lại nhánh Backend FAILED sau bản sửa.',
 '- BE-92: raw PASSED của ca lấy danh sách tài khoản/lớp chỉ nói lấy được danh sách, không chứng nhận DB đã sạch hay sequence đã reset. Không chạy lệnh xóa toàn bộ dữ liệu Staging trong lượt này.',
 '- OPS-48: có một release nháp không đồng nghĩa đã có release v1.0.0 được công bố. Không tự publish để biến kết quả kiểm thành PASS.',
 '- Các lần lỗi do fixture: orderIndex trùng khi tạo module/câu hỏi, tạo DRAFT→CLOSED sai vòng đời, dùng giáo viên đã có lớp để kiểm empty-state và regex lọc sai chữ hoa/thường đều đã được sửa/chạy lại riêng. Không cộng các lỗi này thành lỗi sản phẩm.', '',
 '## Dữ liệu thử và dọn dẹp', '',
 'Tài khoản/lớp/bài là fixture riêng theo từng prefix. Có thời điểm API Staging trả 502 trong lúc deploy, làm cleanup ban đầu chưa hoàn tất. Đã chạy phục hồi bằng đúng ID/tên trong nhật ký; với tài khoản tạo bài đã xóa, chỉ chuyển quyền các lớp fixture đã xác minh sang giáo viên QA tạm để dọn tiếp. Không sửa/xóa qua database, không thao tác dữ liệu ngoài nhật ký.', '',
 'Các thư mục `cleanup-recovery` và `cleanup-recovered.json` giữ quá trình này; [verification.json](verification.json) phân biệt lỗi cleanup ban đầu với kết quả sau phục hồi. Lớp phải giữ do lịch sử được đóng/ARCHIVED theo chính sách API, không gọi là xóa sạch mọi bản ghi.', '',
 '## Phạm vi nghiệm thu', '',
 'PASSED trong bảng là luồng thực tế được mô tả và có minh chứng; không tự xác nhận coverage >80%, mọi quality gate, fresh production setup hoặc các trường hợp đồng thời chưa chạy. Không dùng report 27/11 để đóng hàng loạt issue khi phạm vi mới đã cho thấy khác biệt. Kết quả máy chạy đầy đủ nằm ở các thư mục runtime; kết luận nghiệp vụ cuối ở [verdicts.json](verdicts.json).', '',
 f"Đã lưu {sum(r['executions'] for r in inventory)} lần thực thi trong {len(inventory)} báo cáo runtime (gồm các ca thu thập, lần bị gián đoạn và lần sửa thao tác test); đây không phải {sum(r['executions'] for r in inventory)} ca nghiệm thu độc lập.", ''
]
(HERE / 'README.md').write_text('\n'.join(lines), encoding='utf-8')
print(json.dumps({'tasks': len(tasks), 'businessStatuses': counts, 'runs': len(inventory), 'executions': sum(r['executions'] for r in inventory)}, ensure_ascii=False))
