import concurrent.futures, datetime, json, pathlib, subprocess
p=pathlib.Path(__file__).resolve().parent
repo='hotung9108/EnglishHub'
created=json.loads((p/'created-issues.json').read_text(encoding='utf-8-sig'))
created.append({'key':'aggregate','url':'https://github.com/'+repo+'/issues/482','file':'aggregate-final.md'})
comments=json.loads((p/'created-comments.json').read_text(encoding='utf-8-sig'))
prior={340:'closed',343:'closed',441:'open',367:'closed',352:'open',358:'open',415:'open',416:'open'}
def get(endpoint):
 r=subprocess.run(['gh','api',endpoint],capture_output=True,encoding='utf-8',check=True)
 return json.loads(r.stdout)
def verify_issue(x):
 n=int(x['url'].rsplit('/',1)[1]); remote=get(f'repos/{repo}/issues/{n}')
 expected=(p/x['file']).read_text(encoding='utf-8-sig').rstrip()
 return {'kind':'issue','number':n,'url':remote['html_url'],'bodyMatches':remote['body'].rstrip()==expected,'state':remote['state'],'key':x['key']}
def verify_comment(x):
 cid=x['url'].split('issuecomment-')[1];remote=get(f'repos/{repo}/issues/comments/{cid}')
 issue=get(f'repos/{repo}/issues/{x["issue"]}')
 expected=(p/x['file']).read_text(encoding='utf-8-sig').rstrip()
 return {'kind':'comment','issue':x['issue'],'url':remote['html_url'],'bodyMatches':remote['body'].rstrip()==expected,'stateUnchanged':issue['state']==prior[x['issue']],'state':issue['state']}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
 rows=list(ex.map(verify_issue,created))+list(ex.map(verify_comment,comments))
passed=all(x['bodyMatches'] and x.get('stateUnchanged',True) for x in rows)
report={'verifiedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'repository':repo,'newIssues':len(created),'comments':len(comments),'allVerified':passed,'transport':'GitHub CLI; MCP create returned403, no mutations through MCP','results':rows}
(p/'publication-verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps(report,ensure_ascii=False))
raise SystemExit(0 if passed else 1)

