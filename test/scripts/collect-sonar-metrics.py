"""Read SonarQube metrics without launching analyses or changing server state.
Reference: https://docs.sonarsource.com/sonarqube-server/extension-guide/web-api
SONAR_HOST_URL, SONAR_TOKEN and SONAR_PROJECT_KEYS are read from the process environment.
"""
import argparse, json, os, subprocess
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlparse
from urllib.request import Request, urlopen

ROOT=Path(__file__).resolve().parents[2]
DEFAULT=ROOT/'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/sonar-metrics.json'
WANTED=['ncloc','code_smells','sqale_rating','software_quality_maintainability_rating','sqale_index','sqale_debt_ratio','duplicated_lines_density','complexity','cognitive_complexity','coverage','line_coverage','branch_coverage','violations']
SCOPE_KEYS='sonar.sources,sonar.tests,sonar.exclusions,sonar.coverage.exclusions,sonar.inclusions'

def collect(url,projects,token,request=None):
    parsed=urlparse(url)
    if parsed.scheme not in ('http','https') or not parsed.hostname or parsed.username or parsed.password:
        raise ValueError('Use an HTTP(S) server URL without embedded credentials')
    def get(path,params=None,raw=False):
        target=url.rstrip('/')+path+('?' + urlencode(params) if params else '')
        headers={'Accept':'application/json'}
        if token: headers['Authorization']='Bearer '+token
        try:
            with urlopen(Request(target,headers=headers),timeout=10) as response:
                text=response.read().decode()
                return text if raw else json.loads(text)
        except HTTPError as e:
            return {'error':'HTTP_'+str(e.code),'endpoint':path}
        except (URLError,TimeoutError,OSError) as e:
            return {'error':type(e).__name__,'endpoint':path,'reason':str(e).replace(token,'[REDACTED]') if token else str(e)}
    api=request or get
    result={'collectedAt':datetime.now(timezone.utc).isoformat(),'endpoint':url,'status':'UNAVAILABLE','projects':[],
            'reference':'https://docs.sonarsource.com/sonarqube-server/extension-guide/web-api',
            'scope':'Read-only server analysis results; no scanner run or acceptance implied.'}
    version=api('/api/server/version',raw=True)
    if isinstance(version,dict) and 'error' in version:
        result['failure']=version
        return result
    result.update(status='REACHABLE',version=version)
    available=set()
    page=1
    while True:
        catalog=api('/api/metrics/search',{'p':page,'ps':500})
        if 'error' in catalog:
            result['metricDiscoveryError']=catalog;break
        available.update(x['key'] for x in catalog.get('metrics',[]))
        if page*500 >= catalog.get('total',catalog.get('paging',{}).get('total',0)):break
        page+=1
    requested=[k for k in WANTED if k in available]
    result['supportedRequestedMetrics']=requested
    result['unsupportedMetrics']=[k for k in WANTED if k not in available]
    if not projects:
        result['status']='PROJECT_KEYS_REQUIRED'
        return result
    for key in projects:
        row={'projectKey':key,'acceptance':'NOT_VERIFIED','metricsStatus':'NOT_COLLECTED'}
        if requested:
            row['measures']=api('/api/measures/component',{'component':key,'metricKeys':','.join(requested)})
            row['metricsStatus']='COLLECTED' if 'component' in row['measures'] else 'ERROR'
        row['qualityGate']=api('/api/qualitygates/project_status',{'projectKey':key})
        row['latestAnalysis']=api('/api/project_analyses/search',{'project':key,'ps':1})
        row['configuredScope']=api('/api/settings/values',{'component':key,'keys':SCOPE_KEYS})
        files=[];page=1
        while True:
            part=api('/api/components/tree',{'component':key,'qualifiers':'FIL','ps':500,'p':page})
            if 'error' in part:
                row['fileInventoryError']=part;break
            files.extend({'path':f.get('path'),'language':f.get('language')} for f in part.get('components',[]))
            if page*500>=part.get('paging',{}).get('total',0):break
            page+=1
        row['analyzedFiles']=files
        row['analyzedFileCount']=len(files)
        result['projects'].append(row)
    result['status']='METRICS_COLLECTED' if all(x['metricsStatus']=='COLLECTED' for x in result['projects']) else 'PARTIAL'
    return result

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--url',default=os.environ.get('SONAR_HOST_URL','http://localhost:9000'))
    parser.add_argument('--project',action='append',default=[])
    parser.add_argument('--out',type=Path,default=DEFAULT)
    args=parser.parse_args()
    projects=args.project or [p.strip() for p in os.environ.get('SONAR_PROJECT_KEYS','').split(',') if p.strip()]
    if not projects:
        for module in ['', 'frontend','backend','ai-service']:
            config=ROOT/module/'sonar-project.properties'
            if config.exists():
                for line in config.read_text(encoding='utf-8').splitlines():
                    if line.strip().startswith('sonar.projectKey='):projects.append(line.split('=',1)[1].strip())
    result=collect(args.url,list(dict.fromkeys(projects)),os.environ.get('SONAR_TOKEN',''))
    result['localSha']=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip()
    result['revisionBinding']='Compare latestAnalysis revision and scope to candidate source manifest; do not inherit old analysis PASS.'
    args.out.parent.mkdir(parents=True,exist_ok=True)
    args.out.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps({'status':result['status'],'output':str(args.out),'projects':len(result['projects'])}))
if __name__=='__main__':main()
