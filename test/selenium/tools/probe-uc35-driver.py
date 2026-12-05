"""Read-only health probe for explicitly identified, owned WebDriver ports."""
import json
import sys
import urllib.request

for value in sys.argv[1:]:
    assert value.isdigit()
    base='http://127.0.0.1:'+value
    def call(path,body=None):
        request=urllib.request.Request(base+path,data=None if body is None else json.dumps(body).encode(),headers={'Content-Type':'application/json'})
        with urllib.request.urlopen(request,timeout=3) as response:return json.load(response)['value']
    result={'port':int(value)}
    try:
        sessions=call('/sessions');result['sessions']=len(sessions)
        if len(sessions)==1:
            prefix='/session/'+sessions[0]['id']
            result['url']=call(prefix+'/url')
            if str(result['url']).startswith('https://staging.hotung9108.me/'):
                result['page']=call(prefix+'/execute/sync',{'script':"return {ready:document.readyState,title:document.title,inputs:[...document.querySelectorAll('input')].map(e=>({id:e.id,type:e.type})),text:(document.querySelector('main')||document.body).innerText.slice(0,300),errors:window.__srsErrors||[]}",'args':[]})
    except Exception as error:result['error']=type(error).__name__+': '+str(error)[:240]
    print(json.dumps(result,ensure_ascii=True))
