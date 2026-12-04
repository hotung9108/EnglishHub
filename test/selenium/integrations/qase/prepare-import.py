"""Prepare a reviewable Qase import from the canonical catalog. No network writes."""
from pathlib import Path
import json,re,hashlib
root=Path(__file__).resolve().parents[2]
out=root.parents[1]/'production_artifacts/test_reports/QASE_UI_REPLACEMENT_2026-11-17'
out.mkdir(parents=True,exist_ok=True)
catalog=json.loads((root/'catalog/cases.json').read_text('utf-8'))
index=json.loads((root/'catalog/case-index.json').read_text('utf-8'))
history=json.loads((root/'reports/full-rerun-20261116-r6/summary.json').read_text('utf-8'))
results={c['id']:c for c in history['results']}
names={'common':'Dùng chung','admin':'Quản trị viên','teacher':'Giáo viên','student':'Học viên'}
features={'auth':'Đăng nhập và đăng xuất','profile':'Hồ sơ và mật khẩu','nfr':'Phi chức năng UI','accounts':'Tài khoản và phân quyền','teachers':'Quản lý giáo viên','students':'Quản lý học viên','classes':'Lớp học','members':'Thành viên lớp','reports':'Báo cáo quản trị','assignments':'Bài tập','grading':'Chấm bài và kết quả tự chấm','progress':'Sổ điểm và tiến độ','attempts':'Làm bài và nộp bài','results':'Kết quả học tập'}
items=[];suite_defs={}
known_stale={'PROF_004':'Tên đã chốt 2–50 ký tự; ca/code còn biên 100 cần cập nhật trước nghiệm thu.', 'PROF_009':'Mật khẩu đã chốt tối thiểu 8 ký tự, có chữ hoa và số.', 'PROF_010':'Mật khẩu đã chốt tối thiểu 8 ký tự, có chữ hoa và số.', 'MEM_004':'Sĩ số đã chốt tối đa 150 học viên/lớp.', 'DO_012':'Đã chốt không giới hạn số lần nghe.'}
for c in catalog['cases']:
 i=c['id'];meta=index[i];source=meta.get('sourceFile');excluded=bool(c.get('scopeExclusion'))
 if excluded:key='excluded';suite_defs[key]={'title':'Ngoài phạm vi đã xác nhận','role':None}
 else:
  role,filename=source.split('/',1);feature=filename.removesuffix('.cases.js');key=role+'/'+feature;suite_defs[key]={'title':features.get(feature,feature),'role':role,'roleTitle':names[role]}
 notes=[]
 if c.get('pendingOracleOrFixture'):notes.append('Cờ đang rà: '+str(c['pendingOracleOrFixture']))
 if i in known_stale:notes.append('Đặc tả bổ sung đã có: '+known_stale[i])
 if re.search('giả định|cần xác nhận',c.get('expected',''),re.I):notes.append('Expected còn giả định/cần xác nhận, chưa được dùng làm nghiệm thu.')
 r=results.get(i,{})
 if r.get('failureType') in {'AUTOMATION_OR_RUNTIME_ERROR','UI_WAIT_MISMATCH'}:notes.append('Lượt R6 có lỗi runtime/chờ UI: cần phân biệt test với sản phẩm, không mặc định là bug.')
 description='\n\n'.join([
  'Mã Selenium: '+i,
  'Nguồn: catalog/cases.json; source: '+str(source or 'Scope exclusion, không có procedure'),
  'Yêu cầu: '+c['requirement']+'; nguồn/trang: '+json.dumps(c.get('sourceReferences',{}),ensure_ascii=False),
  'SRS Group-04 SHA256: '+catalog['sources']['srs']['sha256'],
  'Nhập từ bộ 170 ca ngày 17/11/2026. Đây là bản nháp để rà soát, không phải xác nhận mọi ca đã đúng hoặc sản phẩm đã đạt.',
  'Lịch sử R6 trước migration: '+r.get('status','N/A')+'. Không tạo kết quả Test Run từ metadata này.',
  ('Ngoài phạm vi: '+c['scopeExclusion']['reason']) if excluded else 'Chạy với tài khoản/lớp/bài riêng; không dùng credential thật trong Qase.',
  '\n'.join(notes) or 'Rà mục tiêu, điều kiện và expected trước khi duyệt.'
 ])
 text=c.get('steps','').strip();parts=[p.strip(' ;\n') for p in re.split(r'(?:^|\s)\d+[.)]\s+',text) if p.strip(' ;\n')]
 if len(parts)<2:parts=[text or 'Thực hiện đúng tình huống trong tên ca và điều kiện được mô tả.']
 data=re.sub(r'[\w.+-]+@hotung9108\.me','<email_fixture>',str(c.get('testData','')))
 data=data.replace('[WORKBOOK_PASSWORD]','<mật_khẩu_fixture>')
 steps=[{'action':p,'expected_result':c['expected'] if n==len(parts)-1 else '',**({'data':data} if n==0 and data else {})} for n,p in enumerate(parts)]
 tags=['selenium-170','ui-canonical','import-2026-11-17',i,c['requirement']]
 if notes:tags.append('needs-review')
 if excluded:tags.append('out-of-scope')
 payload={'title':'['+i+'] '+c['title'],'description':description,'preconditions':c.get('precondition','')+'\nStaging: https://staging.hotung9108.me; dữ liệu test riêng.','postconditions':'Cleanup dữ liệu do lượt chạy tạo; ghi rõ DELETED/ARCHIVED, không coi ARCHIVED là đã xóa.','priority':'1' if c.get('priority')=='Cao' else '2','automation':'0' if excluded else '2','status':'deprecated' if excluded else 'draft','custom_field':{'1':c['requirement'],'2':1},'tags':tags,'steps_type':'classic','steps':steps}
 items.append({'localId':i,'suiteKey':key,'sourceFile':source,'notes':notes,'payload':payload})
assert len(items)==170 and len({x['localId'] for x in items})==170
plan={'project':'EAM','rootTitle':'[UI] Selenium — 170 ca theo SRS Group-04','archiveTitle':'[ARCHIVE] UI cũ trước bộ Selenium 170 — 17/11/2026','catalogSha256':hashlib.sha256((root/'catalog/cases.json').read_bytes()).hexdigest(),'suiteDefinitions':suite_defs,'items':items,'scopeNote':'168 Draft automated cases + 2 Deprecated scope exclusions; no execution results are fabricated.'}
(out/'import-plan.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'prepared':len(items),'draft':168,'deprecated':2,'featureSuites':len(suite_defs),'needsReview':sum(bool(x['notes']) for x in items),'output':str(out)},ensure_ascii=False))
