import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[3]
campaign = Path(__file__).parent
catalog_path = root / 'test/selenium/catalog/additional-cases.json'
catalog = json.loads(catalog_path.read_text(encoding='utf-8'))
baseline = json.loads((root / 'test/selenium/catalog/cases.json').read_text(encoding='utf-8'))
expected = {
 'UC014_AUTO_CANCEL_STILL_SUBMIT': 'Sau hủy đóng, học viên nộp thành công có submittedAt; bài vẫn PUBLISHED.',
 'UC014_AUTO_CLOSED_RELOAD': 'CLOSED tồn tại sau reload; học viên không bắt đầu được trước và sau reload.',
 'UC015_AUTO_EXACT_DEADLINE': 'Ngày hạn nộp tại đúng thẻ quy tắc khớp closeAt của assignment đang xem.',
 'UC015_AUTO_REFRESH_NO_ATTEMPT': 'Hai lần reload không tạo submission; số lượt đã nộp vẫn 0/3, CTA bắt đầu khả dụng.',
 'UC015_AUTO_FOREIGN_OVERVIEW': 'Owner đọc được bài đối chứng; học viên ngoài lớp nhận 403/404, UI không lộ tiêu đề/hướng dẫn, không có lượt làm.',
 'UC017_AUTO_PERMISSION_RECOVERY': 'Lần đầu báo lỗi quyền micro; sau cấp quyền và reload ghi/nộp được, có audioStorageKey trên đáp án.',
 'UC017_AUTO_SAVED_PLAYBACK_RELOAD': 'Sau reload, audio HTTPS lưu trên máy chủ phát tiến thời gian; bài đã nộp có khóa audio riêng tư.',
 'UC018_AUTO_DISTINCT_ANSWERS': 'Ba questionId khác nhau lưu đúng apple/banana/orange, không thiếu hay trùng câu.',
 'UC018_AUTO_EDIT_BEFORE_SUBMIT': 'Câu đầu chỉ lưu đáp án apple cuối cùng, không giữ giá trị obsolete.',
 'UC018_AUTO_NAVIGATION_RETAINS': 'Chuyển qua lại ba câu giữ đúng từng giá trị; nộp xong API khớp toàn bộ ánh xạ câu/đáp án.',
 'UC019_AUTO_DISTINCT_GAPS': 'Audio phát được; ba chỗ trống morning/library/seven lưu đúng questionId.',
 'UC026_AUTO_FULL_TRANSCRIPT': 'Toàn bộ transcript hiển thị khớp kết quả AI thật cả trước và sau reload; AI không trả kết quả thì BLOCKED.',
 'UC026_AUTO_SUGGESTION_NOT_OFFICIAL': 'Điểm đề xuất tại panel Speaking khớp AI, thuộc 0..10; finalScore vẫn null, chưa COMPLETED sau reload.',
 'UC026_AUTO_TEACHER_OVERRIDES_AI': 'Giáo viên lưu một điểm khác đề xuất AI; API và kết quả học viên hiển thị đúng điểm giáo viên chọn.',
 'UC027_AUTO_UNEQUAL_QUESTION_WEIGHTS': 'Điểm hai câu xác nhận là 3 và 7; chỉ đúng câu 3 điểm thì chấm tự động 3/10 và UI hiển thị 3.',
 'UC029_AUTO_ZERO_VS_PENDING': 'Đúng ô điểm chuẩn hóa bài đã chấm là số 0; bài còn chờ có placeholder và nhãn chờ/đang chấm.',
 'UC029_AUTO_DISTINCT_SKILL_SCORES': 'Đúng hàng Reading hiển thị 3 và Writing hiển thị 8 tại cột thang 10, không lấy nhầm cột ngày hoặc điểm thô.',
 'UC030_AUTO_ADJUST_TO_ZERO': 'Điểm mới 0 tồn tại khi mở lại; đúng một audit mới 5→0 kèm lý do đã nhập.',
 'UC030_AUTO_MULTIPLE_AUDIT_ENTRIES': 'Lịch sử giữ đủ hai bản ghi riêng với thời điểm và lý do riêng: 5→7 và 7→6; mở lại thấy điểm 6.',
 'UC031_AUTO_OFFICIAL_ZERO': 'Học viên riêng chỉ có Reading đã chấm 0; API averageScorePercent=0 và đúng thẻ Reading hiển thị 0/10.',
 'UC031_AUTO_DISTINCT_SKILL_AVERAGES': 'Học viên riêng có Reading 3 và Writing 8; API tương ứng 30%/80%, đúng thẻ 3/10 và 8/10; timeline có đúng bài.',
 'UC031_AUTO_FOREIGN_REPORT_DENIED': 'Báo cáo cá nhân hiển thị Reading 6; teacher đọc được đối chứng, student không đọc được báo cáo người khác (403/404).',
 'UC032_AUTO_WRONG_ANSWER_COMPARISON': 'Trong cùng thẻ câu, đáp án học viên là banana, đáp án chuẩn apple, trạng thái sai và nhận xét đúng bài.',
 'UC032_AUTO_ATTEMPT_SPECIFIC_FEEDBACK': 'Mở lần lượt lượt 1, lượt 2, lượt 1: nhận xét và điểm 3/8/3 đúng submissionId, không lẫn lượt mới nhất.',
 'UC032_AUTO_WRITING_UNICODE_FEEDBACK': 'Nhận xét tiếng Việt nhiều dòng giữ nguyên trên API, hiển thị đủ nội dung sau reload, điểm chính thức 7.',
 'UC033_AUTO_STUDENT_ISOLATION': 'Hai học viên có hai lịch sử chỉ chứa nhận xét của chính mình; UI và API không lẫn nội dung giữa hai người.',
 'UC033_AUTO_UNICODE_RELOAD': 'Đúng một đánh giá mới lưu nguyên nội dung tiếng Việt nhiều dòng, đúng classId, API chi tiết và UI sau reload khớp.',
 'UC033_AUTO_FOREIGN_TEACHER_WRITE': 'Owner tạo được đánh giá đối chứng; teacher ngoài lớp nhận 403/404 khi POST, lịch sử không thêm hoặc thay đổi.',
}
entries = []
sources = []
for file in sorted((root / 'test/selenium/cases').glob('*/uc*/low-coverage.cases.js')):
    uc = file.parent.name.upper()
    text = file.read_text(encoding='utf-8')
    ids = list(re.finditer(r'^  (UC\d{3}_AUTO_\w+):', text, re.M))
    rules = json.loads((campaign / f'{uc}-requirements.json').read_text(encoding='utf-8-sig'))['rules']
    refs = next(c['sourceReferences'] for c in baseline['cases'] if c['requirement'] == uc and c.get('sourceReferences'))
    for i, match in enumerate(ids):
        case_id = match.group(1)
        block = text[match.end():ids[i + 1].start() if i + 1 < len(ids) else len(text)]
        action = re.search(r"ctx\.step\('([^']+)'", block).group(1)
        entries.append(dict(id=case_id, addedInCampaign=campaign.name, group='Bổ sung UC ít ca tự động', requirement=uc,
            title=action, precondition='Staging khả dụng; fixture mới do bộ chạy tạo, đúng vai trò; không dùng dữ liệu học viên thật.',
            steps=f'Đăng nhập bằng Selenium với tài khoản fixture. {action}. Đối chiếu UI và API theo procedure {file.relative_to(root).as_posix()}.',
            expected=expected[case_id], testData='Dữ liệu biệt lập theo procedure, ID/lịch sử được đọc lại; audio và AI thực khi ca yêu cầu.',
            priority='Cao', sourceReferences=refs, requirementDecisionIds=[r['id'] for r in rules],
            srsBaselineSha256='7b2b92db8f68632632afa4e59c05ce0b314bf3bbd397812f4ebeb78e6265bdb2',
            executionMode='selenium', qaseSyncStatus='UNMAPPED'))
    sources.append(file.relative_to(root / 'test/selenium').as_posix())
assert len(entries) == len(expected) == 28
previous = {c['id']: c for c in catalog['cases']}
for entry in entries:
    if previous.get(entry['id'], {}).get('qaseSyncStatus') == 'SYNCHRONIZED':
        entry['qaseSyncStatus'] = 'SYNCHRONIZED'
catalog['cases'] = [c for c in catalog['cases'] if c['id'] not in expected] + entries
catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
registry = root / 'test/selenium/common/runner/registry.js'
text = registry.read_text(encoding='utf-8')
if '// LOW_UC_AUTOMATION_2026-11-24' not in text:
    marker = 'for(const c of catalogForScope.cases)if(c.scopeExclusion)'
    position = text.index(marker)
    additions = '// LOW_UC_AUTOMATION_2026-11-24\n'
    for i, source in enumerate(sources):
        additions += f'import {{cases as low{i}}} from "../../{source}";\n'
        additions += f'for(const [id,value] of Object.entries(low{i})){{assert.ok(!scenarios[id],`Duplicate case ${{id}}`);scenarios[id]=value;caseFiles[id]="{source}";}}\n'
    registry.write_text(text[:position] + additions + text[position:], encoding='utf-8')
(campaign / 'new-cases.json').write_text(json.dumps(entries, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'added': len(entries), 'UCs': len(sources)}))
