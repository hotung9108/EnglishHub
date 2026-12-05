"""Prepare reviewable Qase payloads; this script performs no remote writes."""
import hashlib,json,re,zipfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[3]
AUDIT=ROOT/'production_artifacts/test_reports/UI_EXPLORATORY_20261203'
OUT=AUDIT/'qase-publication'
OUT.mkdir(exist_ok=True)
BASE='https://github.com/hotung9108/EnglishHub/issues/'
SOURCES={
 'answer':BASE+'481#issuecomment-7371382816',
 'password':BASE+'481#issuecomment-7371591399',
 'identity':BASE+'481#issuecomment-7371601894',
 'dialog':BASE+'481#issuecomment-7371867402',
 'draft':'DEC-ASSIGN-DRAFT-HIDDEN / PR322',
}
def dump(name,obj):
 (OUT/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2),encoding='utf-8')
def step(action,expected,data=''):
 return dict(action=action,expected_result=expected,data=data)

old=json.loads((OUT/'cases-before.json').read_text(encoding='utf-8'))
runs=['2026-12-03T07-10-56-447Z','2026-12-03T07-47-11-552Z']
executed=[]
for run in runs:
 summary=json.loads((AUDIT/run/'summary.json').read_text(encoding='utf-8'))
 for result in summary['results']:
  executed.append(dict(result=result,run=run,provenance=dict(source=summary['source'],deployment=summary['deployment'],browser=summary['browser'])))
by_internal={x['result']['id']:x for x in executed}
titles=[
 'Lối tắt Quản lý tài khoản mở đúng trang',
 'Badge vai trò khớp tổng tài khoản trên mọi trang',
 'Filter trạng thái tìm được tài khoản khớp ngoài trang đầu',
 'Admin tạo lớp, gán giáo viên và thêm học viên qua UI',
 'Sửa ngày bắt đầu/kết thúc lớp và kiểm dữ liệu lưu',
 'Đóng/mở lại lớp và kiểm lịch sử trạng thái',
 'Tạo giáo viên với mật khẩu nhập tay và đăng nhập đúng tài khoản',
 'Tạo giáo viên với mật khẩu trống: quan sát cơ chế cấp và đăng nhập',
 'Tạo học viên: lưu mã STD + 6 chữ số và đăng nhập',
 'Teacher xem đúng email của từng thành viên lớp',
 'Card DRAFT phân biệt rõ với bài đã đóng',
 'Phân biệt mã lưu thật, mã hiển thị và quyền nhập mã',
 'Đối chiếu điều khiển thời gian mở/hạn nộp với yêu cầu',
 'E2E Reading: tạo nháp, công bố, nộp, tự chấm, làm lại và giới hạn lượt',
 'E2E Listening: audio, công bố, nộp, tự chấm, làm lại và giới hạn lượt',
 'E2E Writing: nộp tệp, chấm tay, điểm/lời phê và lượt độc lập',
 'E2E Speaking: nộp audio, chấm tay, điểm/lời phê và lượt độc lập',
]
updates=[]
for case,title in zip(old,titles):
 internal=re.match(r'\[([^]]+)\]',case['title'])[1]
 info=by_internal[internal]
 uc=re.search(r'Requirement: ([^\n]+)',case['description'])[1]
 if internal.startswith('UI_E2E_'):
  skill=internal.split('_')[-1]
  uc={'READING':'UC012, UC013, UC014, UC015, UC018, UC021, UC022, UC027, UC029, UC032',
      'LISTENING':'UC012, UC013, UC014, UC015, UC019, UC021, UC022, UC028, UC029, UC032',
      'WRITING':'UC012, UC013, UC014, UC015, UC016, UC021, UC022, UC024, UC029, UC032',
      'SPEAKING':'UC012, UC013, UC014, UC015, UC017, UC021, UC022, UC024, UC029, UC032'}[skill]
 clean_steps=[{k:s[k] for k in ['action','expected_result','data'] if s.get(k) is not None} for s in case['steps']]
 if internal.startswith('UI_E2E_'):
  clean_steps[-1]=step('Đối chiếu parent submission, module và grading; kiểm nguồn contract liên quan issue480.',
   'Không ép parent=GRADED khi chưa có contract. Ghi enum thật, module/điểm/lời phê/persistence; thiếu căn cứ oracle thì BLOCKED, không tự gọi lỗi sản phẩm.',BASE+'480')
  clean_steps[5]['expected_result']+=' Chính sách ẩn đáp án mới được kiểm riêng ở DEC03-ANS-01–05; kết quả cũ không chứng minh bản sửa đã đạt.'
 description=(f'Yêu cầu: {uc}\nNguồn: SRS cuối21/11/2026 và test/requirements/approved.json.\n'
  f'Mã nội bộ: {internal}\nCode: test/selenium/common/flows/ui-audit.js\n'
  f'Chạy có reviewer: node test/selenium/tools/run-exploratory-review.mjs {internal}\n'
  'Bốn trạng thái: đã thiết kế=CÓ; có code=CÓ cho assertion ghi trong procedure; đã chạy=CÓ ngày03/12/2026; đã đạt=XEM RESULT, không dùng automation để suy PASS.\n'
  'Kết quả03/12 dùng procedure/hash đóng băng và được nhập run riêng; giữ run38/30-11 và snapshot case trước cập nhật.\n'
  'Nguồn quyết định mới: '+', '.join(SOURCES[k] for k in ['answer','password','identity','dialog'])+'\n'
  'Quyết định ẩn đáp án, hộp thoại mật khẩu, bỏ teacherCode và gộp Kho có case retest riêng; procedure cũ chưa chứng minh các thay đổi mới đạt.\n'
  f'Bằng chứng local: {info["run"]}/{internal}/; EXECUTION_REVIEW.md; SHA triển khai NOT_VERIFIED.\n'
  'Không suy lỗi chỉ từ HTTP2xx/toast/element; kiểm dữ liệu đúng người/bài/lượt, reload và hậu điều kiện. Chưa kiểm35UC toàn vẹn.')
 updates.append(dict(code='EAM',id=case['id'],title=f'[{internal}] {title}',description=description,
  preconditions='Staging; dữ liệu tổng hợp có prefix riêng; quyền Admin/Teacher/Student đúng lớp và ngoài lớp. Ghi build/SHA nếu biết, thời gian, Chrome và viewport thực. Chuẩn bị dữ liệu bằng API không thay hành động UI đang kiểm.',
  postconditions='Đối chiếu dữ liệu lưu theo steps; cleanup chỉ fixture sở hữu; ghi lớp phải lưu trữ do409. Giữ mọi lịch sử FAIL/BLOCKED. Che mật khẩu/token/URL ký.',
  custom_field={'1':uc},steps=clean_steps))
for p in updates:
 if p['id']==8023:
  p['steps']=p['steps'][1:]
  p['steps'][0]['expected_result']+=' Không yêu cầu nhập mã giáo viên; trường hợp bỏ field được kiểm riêng ở DEC03-TCODE-01.'
  p['automation']='1'
  p['description']+='\nRà procedure để kiểm lại: code cũ person() còn tìm control mã giáo viên; cần cập nhật selector trước automation trên bản đã bỏ field. Definition hiện tại chạy thủ công được; automation=To be automated cho bản định nghĩa mới.'
 if p['id']==8024:
  p['steps'][0]['expected_result']='Để trống được phép; sử dụng mật khẩu mặc định đã công bố theo chốt người dùng '+SOURCES['password']+'. Không tự gọi đây là ngẫu nhiên.'
  p['steps'][1]['expected_result']='Đăng nhập đúng Teacher vừa tạo và đúng danh tính sau reload bằng thông tin được cấp. Hộp thoại và sao chép được nghiệm thu riêng ở DEC03-PWD-02; không gọi chính sách hiện tại chưa được chốt.'
  p['automation']='1'
  p['description']+='\nRà procedure để kiểm lại: bỏ oracle BLOCKED vô điều kiện vì chờ quyết định mật khẩu trong code cũ trước khi automation bản định nghĩa mới. Nguồn đã chốt Q3/Q6; không sửa result BLOCKED lịch sử. Definition này kiểm tạo/login; hộp thoại/copy thuộc8040.'
dump('existing-case-updates.json',updates)

new=[]
def add(identifier,title,uc,source,pre,steps,post,tech,priority='1',automation='0',ran=False):
 case=dict(title=f'[{identifier}] {title}',suite_id=322,priority=priority,automation=automation,
  custom_field={'1':uc,'2':'2'},
  description=f'Mã nội bộ: {identifier}\nYêu cầu: {uc}\nNguồn: {source}\nKỹ thuật: {tech}\n'
   f'Đã thiết kế=CÓ; có procedure riêng={"CÓ" if identifier=="EXP03-AUDIO-PLAY" else "CHƯA"}; đã chạy={"CÓ, xem run03/12" if ran else "CHƯA đủ case trên bản sửa"}; đã đạt={"XEM RESULT" if ran else "CHƯA XÁC MINH"}.\n'
   'Không kế thừa PASS từ case gần giống. Mỗi run ghi commit/asset, thời gian, môi trường, browser/viewport thực, actual và artifacts. Không chứa mật khẩu rõ. API chỉ chuẩn bị/dọn dữ liệu hoặc cross-check.\n'
   'Code/bằng chứng: production_artifacts/test_reports/UI_EXPLORATORY_20261203; POLICY_RETEST_CASES.md; EXECUTION_REVIEW.md.',
  preconditions=pre,postconditions=post,steps=steps)
 new.append(dict(internalId=identifier,payload=case))

common='Dữ liệu tổng hợp riêng; Student được phép xem kết quả đã chấm; Teacher quản lý đúng lớp. Chạy riêng Reading/Listening và MCQ/điền từ, ghi kết quả từng biến thể; không dùng một biến thể đạt thay cả nhóm.'
add('DEC03-ANS-01','Ẩn đáp án chuẩn trên mọi màn kết quả khi còn làm lại','UC022, UC027, UC028, UC032',SOURCES['answer'],common+' BàiPUBLISHED, chưa hết hạn, cap2, used1; câu trả lời sai và có lời phê.',[
 step('Mở kết quả lượt1, kiểm điểm, bài đã nộp và lời phê.','Điểm/lời phê/bài của đúng Student, đúng submission và thang điểm hiển thị chính xác.'),
 step('Mở từng tab/filter/review Reading hoặc Listening; kiểm DOM và màn hình.','Không render đáp án chuẩn, giải thích chứa đáp án hoặc đánh dấu phương án đúng; không chỉ ẩn một dòng bằng CSS.'),
 step('Reload rồi đăng nhập bằng phiên Student độc lập, mở lại cùng kết quả.','Vẫn ẩn đáp án chuẩn khi còn được làm lại; không thoáng hiện trong lúc tải.'),
 step('Đọc network để ghi giới hạn phương án frontend.','API có thể còn chứa đáp án: ghi giới hạn đã được chấp nhận, không đặt expected backend phải lọc.')],
 'Bài/điểm/lịch sử không đổi; cleanup fixture. Chưa triển khai procedure riêng, không gán PASS từ quan sát bản cũ.','DT R1; CEG')
add('DEC03-ANS-02','Hết lượt thì hiện đáp án và chặn lượt mới, giữ lịch sử','UC022, UC032',SOURCES['answer']+'; DEC-ATTEMPT-CONFIG',common+' cap2, used1, bài mở.',[
 step('Mở kết quả khiused1, bấm làm lại từUI.','Đáp án chuẩn còn ẩn; tạo đúng1submission mới, ô trả lời trống, không sao bài cũ.'),
 step('Nhập câu trả lời khác, nộp và mở lại kết quả sau chấm.','used2=cap2; được xem đáp án chuẩn của đúng bài.'),
 step('Mở cả hai lượt và reload.','ID, câu trả lời, điểm/lời phê và thời điểm lượt1 giữ nguyên; dữ liệu hai lượt độc lập.'),
 step('Kiểm nút tạo lượt3; gọi kiểm tra chéo server và đọc lại lịch sử.','UI chặn; server từ chối4xx; không tạo bản ghi dở hoặc thay tậpID lịch sử.')],
 'Giữ hai lượt và dữ liệu cũ đúng trước cleanup; ghi từng biênused=cap−1/cap/cap+1.','BVA theo cap cấu hình; EP+BVA; ST')
add('DEC03-ANS-03','Đóng/hết hạn và mở lại bài thay đổi quyền xem đáp án trênUI','UC013, UC014, UC022, UC032',SOURCES['answer']+'; DEC-ASSIGN-REOPEN',common+' còn lượt; lượt1 đã chấm. Có fixture riêng choCLOSED vàcloseAt đã qua; không đổi đồng hồ hệ thống dùng chung.',[
 step('Teacher đóng bài quaUI; Student reload kết quả.','Trạng tháiCLOSED lưu đúng; Student được xem đáp án, không tạo lượt mới.'),
 step('Teacher mở lại bài, đặt hạn hợp lệ trong tương lai quaUI; Student reload.','Bài còn lượt và đang mở thì ẩn đáp án chuẩn trở lại, đúng điều kiện hiện tại.'),
 step('Dùng bài riêng cócloseAt đã qua, mở kết quả và thử bắt đầu.','Được xem đáp án sau chấm; hết hạn thì UI/server không tạo lượt mới. Lưu giờserver/client vàcloseAt để chứng minh.')],
 'Lịch sử và điểm cũ còn nguyên; thiếu nhánhCLOSED/deadline/reopen ghi phần chưa chạy, không PASS cả case.','DT R3; ST')
add('DEC03-ANS-04','Lượt không giới hạn không bị hiểu thành hết lượt','UC022, UC032',SOURCES['answer'],common+' maxSubmissions=null, bài mở/chưa hết hạn, đã chấm ít nhất1lượt.',[
 step('Mở kết quả nhiều lượt và reload.','Không épnull thành0/1/3; còn làm lại không giới hạn nên chưa hiện đáp án chuẩn.'),
 step('Tạo lượt mới quaUI, nộp/chấm bằng dữ liệu riêng.','Lượt mới độc lập, lịch sử không mất; vẫn ẩn đáp án khi bài còn mở.'),
 step('Teacher đóng bài; Student mở lại kết quả.','Được xem đáp án chuẩn theo nhánhCLOSED; không tạo lượt mới.')],
 'Giữ sốlượt và nội dung thực tế; công bố phạm vi những lượt đã kiểm.','EP null/số; DT R1/R3')
add('DEC03-ANS-05','Dữ liệu điều kiện chưa tải hoặc lỗi không làm hiện đáp án sớm','UC022, UC032, USA-02',SOURCES['answer'],common+' Dùng môi trường kiểm soát để trì hoãn/làm lỗi request assignment hoặc lịch sử; không phá staging dùng chung.',[
 step('Mở kết quả với request điều kiện chưa hoàn tất.','Trạng thái tải rõ; chưa render đáp án chuẩn, không mặc định sốlượtthiếu=0.'),
 step('Cho request thất bại, kiểm UI và DOM.','Thông báo lỗi/khôi phục phù hợp; không hiện đáp án vì suy hết lượt từ dữ liệu thiếu.'),
 step('Khôi phụcrequest và dùng thao tác thử lại/reload.','Tính lại theo dữ liệu thật: bài mở/còn lượt ẩn; hết lượt/đóng/hết hạn hiện, không giữ stale state.')],
 'Không thay dữ liệu người dùng; lưu cấu hình mô phỏng, request, ảnh và từng nhánh.','EP; DT R4; CEG')

for ident,blank in [('DEC03-PWD-01',False),('DEC03-PWD-02',True)]:
 add(ident,'Tạo Teacher '+('mật khẩu trống dùng mặc định' if blank else 'mật khẩu nhập tay')+' và thông báo cấp tài khoản','UC004, UC006, USA-02',SOURCES['password']+'; '+SOURCES['dialog'],
  'Admin; email tổng hợp duy nhất, tên hợp lệ; biết cơ chế mật khẩu mặc định của bản kiểm. Không ghi giá trị mật khẩu rõ vào artifact.',[
   step('Mở wizard tạo giáo viên, nhập thông tin hợp lệ; '+('để mật khẩu rỗng.' if blank else 'nhập mật khẩu hợp lệ theo contract.'),'Form nhận dữ liệu đúng; không tự yêu cầu trườngteacherCode đã bỏ.'),
   step('Hoàn tất wizard và lưu quaUI.','Tạo đúng1Teacher; sau thành công hiện hộp thoại email và đúng mật khẩu '+('mặc định đã cấp.' if blank else 'đã nhập.')),
   step('Bấm sao chép và so sánh nội dung clipboard trong bộ nhớ.','Khớp thông tin tài khoản mới; artifact chỉ lưuboolean khớp, không lưu clipboard/mật khẩu rõ.'),
   step('Đăng nhập bằng thông tin vừa nhận trong phiên độc lập rồi reload.','ĐúngTeacher dashboard, email/role/ID của tài khoản mới; không chỉtoast/HTTP2xx.')],
  'Cleanup đúng tài khoản sở hữu; phân biệt tạo/login đạt với hộp thoại/copy đạt; không ép đổi mật khẩu lần đầu khi chưa có yêu cầu.','EP rỗng/hợp lệ; DT; ST')
add('DEC03-PWD-03','Tạo Teacher thất bại không báo đã cấp tài khoản mới','UC004, UC006, USA-01, USA-02',SOURCES['dialog']+'; SRS-UC004/006',
 'Admin, một emailfixture đã tồn tại; chuẩn bị riêng dữ liệu sai theo contract hiện hành, không tự đặt ngưỡng mật khẩu.',[
 step('TạoTeacher bằng email đã tồn tại, hoặc dữ liệu thiếu/sai; ghi từng biến thể.','Lỗi đúng trường/đúng nguyên nhân, không tạo tài khoản trùng.'),
 step('Kiểm hộp thoại và hành động sao chép sau lỗi.','Không xuất hộp thoại như đã cấp tài khoản mới; không lấy thông tin của tài khoản trước.'),
 step('Sửa thành email mới và dữ liệu hợp lệ rồi lưu.','Tạo đúng1tài khoản mới, hộp thoại đúng identity; không giữ trạng thái lỗi hoặc thông tin cũ.')],
 'Đối chiếu số bản ghi/ID trước sau, chỉ cleanup dữ liệu sở hữu.','EP; CEG')
add('DEC03-TCODE-01','Bỏ trường mã giáo viên khỏi các bước tạo tài khoản','UC004, UC006',SOURCES['identity'],
 'Admin, emailTeacher mới, dữ liệu hợp lệ; có quyền đọc payload/readback của fixture.',[
 step('Mở formTeacher; đi qua các bước và xác nhận.','Không còn control/nhãn/validation yêu cầu nhập mã giáo viên.'),
 step('Lưu và kiểm payload/create readback.','Không đòi hợp đồngteacherCode; đúngemail/role, ID nội bộ giữ ý nghĩa.'),
 step('Đăng nhậpTeacher mới và reload; kiểm hồi quy formStudent/Class riêng.','Teacher hoạt động đúng; không tự bỏstudentCode/classCode đã có quyết định khác.')],
 'Cleanupfixture, giữ nguồn thay đổi và bằng chứngform/payload/readback.','EP; hồi quy',priority='2')
add('DEC03-ARCH-01','Gộp Kho lớp vào Quản lý lớp và xem lớp hoàn thành bằngfilter','UC008, USA-03, USA-06',SOURCES['identity'],
 'Admin; có lớpACTIVE vàCOMPLETED sở hữu, dữ liệu đủ nhiều trang; có bài/nộp/điểm lịch sử.',[
 step('MởQuản lý lớp, kiểm menu/nút và bấm filterĐã hoàn thành.','Không điều hướng tới mànKho riêng; danh sách lọc có đúng lớpCOMPLETED, không lẫnACTIVE.'),
 step('Tìm kiếm, đổi trang, resetfilter rồi lọc lại.','Tổng/phân trang/danh sách khớp toàn bộ dữ liệu phù hợp, không chỉ trang hiện tại.'),
 step('Mởchi tiết lớp hoàn thành, xem lịch sử rồi quay lại danh sách/reload.','Truy cập đúngquyền, lịch sử không mất; navigationkhông404 hoặc rơi vềKho đã bỏ.')],
 'Không xóa dữ liệuARCHIVED; đối chiếu dữ liệu trước/sau.','DT; ST',priority='2')
add('DEC03-ARCH-02','Đóng/mở lớp sau gộpKho giữ dữ liệu và quyền truy cập','UC008, UC009, UC010, USA-03',SOURCES['identity']+'; issue367/DEC-CLASS-LIFECYCLE',
 'LớpfixtureACTIVE cóTeacher/Student, bài/nộp/điểm cũ; phiênroleđộc lập.',[
 step('Admin đónglớpquaUI, reload và lọcCOMPLETED.','StatusCOMPLETEDpersist và lớp tìm được trongQuản lý lớp.'),
 step('Mởlớp/lịch sử ởAdmin,Teacher,Studenttheoquyền đãduyệt; đốichiếubaseline.','Đúnglớp, membership, bài, tệp vàđiểmcũ; không mất dữliệu.'),
 step('Admin mởlại, reload ởcảba role.','StatusACTIVEpersist; thao tác đượcphép hoạtđộngtheocontract, khôngđổiID hoặc xóalịchsử.')],
 'Lưu baseline/readback vàngoạilệ quyền; không suy việc gộpUI là thay đổi trạng tháiBE.','ST; CEG')
add('DEC03-ERR-01','Lỗi quyền/ID bài không được tạo tổng quan thành công giả','UC015, UC022, USA-02, USA-03','DEC-ASSIGN-DRAFT-HIDDEN / PR322; issue192/213; EXP-001',
 'TeachercóbàiDRAFTfixture; Studenttronglớp,ngoàilớpvàID khôngtồntạiđượcxácminh; phiênroleđộclập. Nhánh403và404phảighiriêng.',[
 step('Studentmởdanh sáchvàURLtrựctiếpbàinháp; reload.','Khôngliệtkênháp/khônglộnộidungthật; APItừchối403/404; UIhiệnlỗi/quyềnphùhợp.'),
 step('Côngbốbài; StudentngoàilớpmởURLbằngphiênriêng.','Bịtừchối; khôngdựngtitleBàitập<ID>,skillWRITING,statusPUBLISHED,cap1giảvàCTA bắtđầuhữuhiệu.'),
 step('Thửlại/clickCTA nếubảnsaihànhvi cònhiện;đốichiếulịchsử.','Khôngtạosubmissionhoặcbảndở; lỗikhôngbiếnthànhthànhcônggiả.'),
 step('MởIDkhôngtồntạiđãxácminh vàreload.','Phản hồi khôngtồntạiphùhợp; khônggộp403với404vàkhôngfallbacksangbàikhác.')],
 'Ngày03/12mớiquan sát403vàReadingclick400;404/reload403chưađủcase. Đểchưachạytoànbộ,khônggánPASS/FAILtoàncase từquan sátmộtphần.','EP; DT; CEG')

add('EXP03-READ-EMPTY','Reading một câu: chặn nộp khi toàn bộ câu trả lời rỗng','UC018, UC021, USA-01','SRS-UC018/021; validationđangquan sát; đối chiếuquytắcít nhấtmộtcâutrảlời',
 'BàiReadingPUBLISHEDfixture1câuđiềntừ, cònlượt; Studentđúnglớp; ôtrảlờirỗng. Khôngsuytrườnghợpmộtvàicâubỏtrốngtừcase này.',[
 step('StudentbắtđầulượtquaUI,kiểmđúngbài/câuvàôtrảlờitrống.','Cóđúnglượthiệnhành; dữliệurỗngđúngtiềnđiều kiện.'),
 step('BấmHoànthành&NộpphầnĐọc.','HiệnthôngbáoVuilòngtrảlờiít nhấtmộtcâuhỏitrướckhinộpphầnthinày; khôngPOSTnộpmodule.'),
 step('Đốichiếunetworkvà trạngtháilượttrước/sau.','Chưa nộp/tínhđiểm; khôngtạo thêm lượt. Cho phép người dùng tiếp tục điền đáp án.')],
 'Chỉchứngminhfixture1câuvàtấtcảrỗng; bằngchứngreview-click-14.json/png.','EP rỗng/khôngrỗng',ran=True)
add('EXP03-AUDIO-PLAY','Student phát audio Speaking bằng nút Play native','UC017, UC032, USA-02','SRS-UC017/032; filefixtureWAV3giây',
 'Student đượcxemsubmissionSpeaking1683ởrun03/12; fixturetươngđươngcóaudiođãlưuvàđượcphépxem; trìnhphátpaused,currentTime0,duration>0khôngerror.',[
 step('Mởkếtquảvàchờmetadataaudiohợplệ;đọcrect/viewport.','Audiohiểnthịtrongviewport, nativecontrols=true,duration>0,error=null.'),
 step('DùngW3CpointerclickvàonútPlaynativecủaaudio;khônggọiJS.play().','paused=false,currentTimetăngso với trước; timeout8giây, chờtheotrạngthái.'),
 step('Lưuthờigian/metadata/ảnhvàquaylạikếtquả.','Đúngsubmissionvàtệpaudio; khôngsuychấtlượnggiọngnói/AI hoặc microphonevậtlý từ âmthanhmẫu.')],
 'Code:test/selenium/tools/probe-native-audio.mjs; artifactstudent-native-audio-playback.json. KhôngdùnghelperTeacherJS.play() làm bằngchứngnútPlaynative.','EP cóaudiohợplệ; kiểmUI',automation='2',ran=True)
add('OBS03-CLASS-TEACHER','Khám phá: đối chiếu tên giáo viên giữa card và chi tiết lớp Student','UC010, USA-04','Quan sát lớp805ngày03/12; cầnđốichiếunguồn trườngtêngiáoviên ởcard trước nghiệmthu',
 'LớpfixturecóTeacherIDđãbiếtvàStudentthànhviên; cần contract/danh sách yêu cầu xácđịnhcardphảihiệntênthật haynhãnchung.',[
 step('Studentmởdanhsáchlớpvàreload;ghitênghiởcardđúnglớp.','GhiactualnguyênvănvàđúngID; khôngtựkếtluậnFAILkhinguồnexpectedchưachốt.'),
 step('BấmXemlớphọc;đốichiếutênghiởchitiếtvớiteacherId/readback.','ChitiếtđúngTeacherđượcphâncông; ghisựkhácbiệtdanhsách/chitiết.'),
 step('Đọcyêucầu/contractvàghikếtluậntừngtiêuchí.','Thiếunguồnchocard→NOT_VERIFIED/BLOCKED;khônggánPASSchỉvìtrangchitiếtđúng.')],
 'Quan sát03/12:cardGiáoviênphụtrách, chitiếtđúngSeleniumteacher; chưa có kết luậnđủnguồncho têntrêncard. Chưaghiresultthực thitoàncase.','Khám phá/đốichiếu',priority='2')
# Review wording before publication; no concatenated Vietnamese labels in Qase.
readable={
 'DEC03-PWD-03':[
  ('Tạo giáo viên bằng email đã tồn tại; kiểm riêng từng dữ liệu thiếu/sai theo contract.','Hiện lỗi đúng trường/nguyên nhân; không tạo tài khoản trùng.'),
  ('Kiểm hộp thoại và nút sao chép sau lỗi.','Không báo đã cấp tài khoản mới và không dùng thông tin của tài khoản trước.'),
  ('Sửa thành email mới, dữ liệu hợp lệ rồi lưu.','Tạo đúng một tài khoản; hộp thoại đúng danh tính mới; không giữ lỗi hoặc thông tin cũ.')],
 'DEC03-TCODE-01':[
  ('Mở form tạo giáo viên, đi qua từng bước và màn xác nhận.','Không còn control, nhãn hoặc validation yêu cầu nhập mã giáo viên.'),
  ('Lưu qua UI, đối chiếu payload và dữ liệu đọc lại.','Không yêu cầu teacherCode; đúng email/role; ID nội bộ vẫn giữ ý nghĩa.'),
  ('Đăng nhập giáo viên mới và reload; kiểm form học viên/lớp riêng.','Tài khoản hoạt động đúng; không tự bỏ studentCode hoặc classCode theo quyết định khác.')],
 'DEC03-ARCH-01':[
  ('Mở Quản lý lớp, kiểm menu/nút và bấm bộ lọc Đã hoàn thành.','Không dẫn tới màn Kho riêng; tìm được đúng lớp COMPLETED, không lẫn ACTIVE.'),
  ('Tìm kiếm, đổi trang, reset filter rồi lọc lại.','Tổng số, phân trang và danh sách khớp toàn bộ dữ liệu phù hợp, không chỉ trang hiện tại.'),
  ('Mở chi tiết lớp hoàn thành, xem lịch sử rồi quay lại danh sách và reload.','Đúng quyền, lịch sử còn nguyên; điều hướng không 404 hoặc dẫn tới màn Kho đã bỏ.')],
 'DEC03-ARCH-02':[
  ('Admin đóng lớp qua UI, reload và lọc COMPLETED.','Trạng thái COMPLETED lưu đúng; lớp tìm được trong Quản lý lớp.'),
  ('Admin, Teacher, Student mở lớp/lịch sử theo quyền đã duyệt; đối chiếu baseline.','Đúng lớp, thành viên, bài, tệp và điểm cũ; không mất dữ liệu.'),
  ('Admin mở lại lớp rồi reload ở cả ba vai trò.','Trạng thái ACTIVE lưu đúng; thao tác theo contract; giữ ID và lịch sử.')],
 'DEC03-ERR-01':[
  ('Student tìm bài nháp trong danh sách, mở URL trực tiếp rồi reload.','Không liệt kê nháp hoặc lộ nội dung thật; API từ chối 403/404, UI hiện lỗi/quyền phù hợp.'),
  ('Teacher công bố bài; Student ngoài lớp mở URL bằng phiên độc lập.','Bị từ chối; không dựng title Bài tập<ID>, skill WRITING, status PUBLISHED, cap1 giả hoặc CTA bắt đầu hữu hiệu.'),
  ('Bấm thử lại; nếu bản lỗi còn CTA thì click và đối chiếu lịch sử.','Không tạo submission/bản dở; lỗi không biến thành tổng quan thành công giả.'),
  ('Mở ID không tồn tại đã được xác minh và reload.','Thông báo không tồn tại phù hợp; kiểm riêng 403 với 404, không fallback sang bài khác.')],
 'EXP03-READ-EMPTY':[
  ('Student bắt đầu lượt Reading qua UI, kiểm đúng bài một câu và ô trả lời trống.','Đúng một lượt hiện hành; dữ liệu rỗng đúng tiền điều kiện.'),
  ('Bấm Hoàn thành & Nộp phần Đọc.','Hiện thông báo: Vui lòng trả lời ít nhất một câu hỏi trước khi nộp phần thi này; không POST nộp module.'),
  ('Đối chiếu network và trạng thái lượt trước/sau.','Chưa nộp hoặc tính điểm; không tạo thêm lượt; có thể tiếp tục nhập đáp án.')],
 'EXP03-AUDIO-PLAY':[
  ('Mở kết quả; chờ metadata audio hợp lệ; đọc geometry và viewport.','Audio trong viewport, native controls=true, duration>0, error=null, paused=true.'),
  ('Dùng W3C pointer click nút Play native của audio, không gọi JS.play().','paused=false; currentTime tăng so với trước trong timeout8giây; chờ theo trạng thái.'),
  ('Lưu thời gian/metadata/ảnh và kiểm đúng kết quả bài nộp.','Đúng submission và tệp; không suy chất lượng giọng nói, AI hoặc micro vật lý từ âm thanh mẫu.')],
 'OBS03-CLASS-TEACHER':[
  ('Student mở danh sách lớp và reload; ghi tên giáo viên trên card đúng lớp.','Ghi actual nguyên văn và đúng ID; chưa tự kết luận FAIL khi expected chưa có nguồn.'),
  ('Bấm Xem lớp học, đối chiếu tên trên chi tiết với teacherId/readback.','Chi tiết đúng giáo viên được phân công; ghi khác biệt giữa danh sách và chi tiết.'),
  ('Đọc yêu cầu/contract và ghi kết luận từng tiêu chí.','Thiếu nguồn cho card thì NOT_VERIFIED/BLOCKED; không PASS cả case chỉ vì trang chi tiết đúng.')],
}
prepost={
 'DEC03-ARCH-01':('Admin có lớp ACTIVE và COMPLETED sở hữu, dữ liệu nhiều trang, có bài/nộp/điểm lịch sử.','Không xóa dữ liệu ARCHIVED; đối chiếu dữ liệu trước/sau.'),
 'DEC03-ARCH-02':('Lớp fixture ACTIVE có Teacher/Student và bài/nộp/điểm cũ; phiên độc lập từng vai trò.','Lưu baseline/readback và ngoại lệ quyền; việc gộp UI không tự thay đổi trạng thái backend.'),
 'DEC03-ERR-01':('Teacher có bài DRAFT; Student trong lớp và ngoài lớp; ID không tồn tại đã xác minh. Phiên vai trò độc lập; 403/404 ghi riêng.','03/12 mới quan sát 403 và Reading click400; chưa đủ nhánh404/reload403. Chưa chạy đầy đủ case, không suy PASS/FAIL toàn case từ một phần.'),
 'EXP03-READ-EMPTY':('Reading PUBLISHED có một câu điền từ; Student đúng lớp còn lượt; ô trả lời trống. Đây là kiểm khám phá hành vi validation, không tự đặt yêu cầu phải trả lời hết mọi câu.','Chỉ chứng minh một câu và tất cả rỗng; review-click-14.json/png. Không đại diện bài nhiều câu hoặc chỉ bỏ trống một phần.'),
 'EXP03-AUDIO-PLAY':('Student được xem kết quả Speaking có audio WAV3giây. Trình phát paused, currentTime0, duration>0, error=null; dùng fixture mới tương đương khi chạy lại.','Code: test/selenium/tools/probe-native-audio.mjs; artifact student-native-audio-playback.json. Helper Teacher có JS.play(), không dùng làm bằng chứng nút Play native.'),
 'OBS03-CLASS-TEACHER':('Lớp fixture có TeacherID đã biết và Student thành viên; cần contract xác định card phải hiện tên thật hay nhãn chung.','03/12 quan sát card ghi Giáo viên phụ trách; chi tiết đúng Selenium teacher. Chưa đủ nguồn expected cho card, chưa ghi result đầy đủ case.')}
for item in new:
 ident=item['internalId'];case=item['payload']
 if ident in readable:case['steps']=[step(a,e) for a,e in readable[ident]]
 if ident in prepost:case['preconditions'],case['postconditions']=prepost[ident]
 # Rebuild traceability text from readable fields, preserving the original source URL.
 source=case['description'].split('Nguồn: ',1)[1].split('\n',1)[0]
 uc=case['custom_field']['1']
 executed_extra=ident in ['EXP03-READ-EMPTY','EXP03-AUDIO-PLAY']
 case['description']=(f'Mã nội bộ: {ident}\nYêu cầu: {uc}\nNguồn: {source}\n'
   'Đã thiết kế=CÓ; '+('đã chạy=CÓ, xem result03/12; đã đạt=XEM RESULT.' if executed_extra else 'đã chạy đầy đủ=CHƯA; đã đạt=CHƯA XÁC MINH.')+'\n'
   'Có code riêng: '+('test/selenium/tools/probe-native-audio.mjs' if ident=='EXP03-AUDIO-PLAY' else 'CHƯA; thao tác reviewer đã thực hiện một phần được ghi trong EXECUTION_REVIEW.md')+'\n'
   'Nguồn chi tiết/mô hình kỹ thuật: POLICY_RETEST_CASES.md; DT R1–R4 và CEG cho nhóm đáp án; EP rỗng/hợp lệ, BVA cap−1/cap/cap+1, ST vòng đời bài/lượt. Không suy đủ sáu kỹ thuật từ nhãn.\n'
   'Bằng chứng: production_artifacts/test_reports/UI_EXPLORATORY_20261203. Mỗi run ghi build/asset/SHA nếu xác minh được, thời gian, browser/viewport thực, actual và artifacts. Không lưu mật khẩu rõ. API chỉ chuẩn bị/dọn dữ liệu hoặc kiểm tra chéo.\n'
   'Không kế thừa PASS từ case gần giống; từng biến thể chưa chạy phải ghi riêng. Không yêu cầu backend giấu đáp án trong phạm vi quyết định chỉ frontend.')
assert len(new)==15
dump('new-cases.json',new)

secrets=['AuditPass2026!','Teacher123!']
for env in [ROOT/'.env',ROOT/'test/.env',ROOT/'test/selenium/.env']:
 if env.exists():
  for line in env.read_text(encoding='utf-8').splitlines():
   if '=' in line and not line.lstrip().startswith('#'):
    key,val=line.split('=',1)
    if re.search('PASSWORD|TOKEN|SECRET',key,re.I) and val.strip():secrets.append(val.strip().strip('\"\''))
def sanitize(text):
 for secret in sorted(set(secrets),key=len,reverse=True):
  if len(secret)>4:text=text.replace(secret,'[REDACTED]')
 text=re.sub(r'Qa![a-f0-9]{24}Az7','[REDACTED]',text)
 text=re.sub(r'https?://[^\s\"<>]*(?:X-Amz-Signature|X-Amz-Credential|[?&]token=)[^\s\"<>]*','[SIGNED_URL_REDACTED]',text,flags=re.I)
 return text
packs=[]
for item in executed:
 result=item['result'];internal=result['id'];run=item['run'];folder=AUDIT/run/internal
 filename=f'{internal}_20261203.zip';target=OUT/filename
 with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED) as z:
  for file in sorted(folder.glob('*.json')):
   z.writestr(internal+'/'+file.name,sanitize(file.read_text(encoding='utf-8')))
  # Final/login screenshots contain no password fields or default-password placeholders.
  final=sorted(folder.glob('*final.png'))
  if final:z.write(final[-1],internal+'/'+final[-1].name)
  if internal.startswith('UI_E2E_'):
   shots=sorted((AUDIT/run).glob(internal+'-review-*.png'))
   # Stable result checkpoints: Reading17, Listening8, Writing19, Speaking30.
   index={'READING':17,'LISTENING':8,'WRITING':19,'SPEAKING':30}[internal.split('_')[-1]]
   shot=AUDIT/run/f'{internal}-review-{index:03}.png'
   if shot.exists():z.write(shot,'review/'+shot.name)
  if internal=='UI_E2E_READING':
   for name in ['review-click-14.json','review-click-14.png','review-extra-16.json','review-extra-16.png','review-extra-19.json','review-extra-19.png']:
    file=AUDIT/run/name
    if file.suffix=='.json':z.writestr('review/'+name,sanitize(file.read_text(encoding='utf-8')))
    else:z.write(file,'review/'+name)
  z.writestr('provenance.json',json.dumps(item['provenance'],ensure_ascii=False,indent=2))
  z.writestr('LIMITATIONS.txt','Evidence upload copy; JSON secret redaction applied. Original local artifacts retained. Deployed SHA NOT_VERIFIED. Frozen procedure results do not certify new UX decisions. See EXECUTION_REVIEW.md.')
 packs.append(dict(internalId=internal,filename=filename,path=str(target),bytes=target.stat().st_size,sha256=hashlib.sha256(target.read_bytes()).hexdigest()))
docpath=OUT/'KE_HOACH_VA_DOI_SOAT_20261203.zip'
with zipfile.ZipFile(docpath,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for name in ['EXECUTION_REVIEW.md','POLICY_RETEST_CASES.md','REVIEW_NOTES.md','EVIDENCE_MANIFEST.json']:
  z.write(AUDIT/name,name)
 for name in ['cases-before.json','existing-case-updates.json','new-cases.json']:
  z.write(OUT/name,'qase-publication/'+name)
 for name in ['run-exploratory-review.mjs','probe-native-audio.mjs']:
  z.write(ROOT/'test/selenium/tools'/name,'test/selenium/tools/'+name)
packs.append(dict(internalId='DOCUMENTS',filename=docpath.name,path=str(docpath),bytes=docpath.stat().st_size,sha256=hashlib.sha256(docpath.read_bytes()).hexdigest()))
dump('attachment-manifest.json',packs)
dump('executions.json',executed)
print(json.dumps(dict(existing=len(updates),new=len(new),executions=len(executed),packs=len(packs),bytes=sum(p['bytes'] for p in packs)),ensure_ascii=False))
