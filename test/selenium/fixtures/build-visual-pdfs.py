"""Validated visible-word PDFs and valid exact-size PDFs for UI boundary tests.

Keep the original requirements fixture bank unchanged for historical runs.
"""
import argparse
import hashlib
import io
import json
import pathlib
import re
import subprocess
import textwrap
from datetime import datetime,timezone
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from pypdf import PdfReader
import pymupdf

root=pathlib.Path(__file__).resolve().parents[3]
parser=argparse.ArgumentParser();parser.add_argument('--pdftoppm',required=True,type=pathlib.Path);args=parser.parse_args()
out=pathlib.Path(__file__).resolve().parent/'visual-20261203';out.mkdir(exist_ok=True)
renders=root/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203/pdf-fixture-validation';renders.mkdir(exist_ok=True)
tokens='daily english practice helps learners build clear sentences with useful vocabulary and steady confidence while reading short stories and discussing ideas together each morning after class with friendly teachers nearby'.split()
assert len(tokens)>=30
def create(words):
    b=io.BytesIO();c=canvas.Canvas(b,pagesize=A4,pageCompression=0,invariant=1)
    c.setFont('Helvetica',11)
    for n,line in enumerate(textwrap.wrap(' '.join(tokens[:words]),width=65)):
        c.drawString(72,A4[1]-72-18*n,line)
    c.showPage();c.save();return b.getvalue()
def exact_size(source,size):
    match=re.search(rb'startxref\s+(\d+)\s+%%EOF\s*$',source);assert match
    position=int(match.group(1));assert source[position:position+4]==b'xref'
    padding=size-len(source)
    for _ in range(5):padding=size-len(source)-(len(str(position+padding))-len(str(position)))
    assert padding>=2
    # A PDF comment before xref leaves every object offset intact. Update the
    # startxref pointer and retain a real EOF trailer at the physical file end.
    body=source[:position]+b'%'+b' '*(padding-2)+b'\n'+source[position:]
    body=re.sub(rb'(startxref\s+)\d+(\s+%%EOF\s*)$',lambda m:m.group(1)+str(position+padding).encode()+m.group(2),body)
    assert len(body)==size;return body
manifest={'at':datetime.now(timezone.utc).isoformat(),'reason':'Old PDFs draw all tokens on one line; browser-visible extraction can be 13 while the raw content has30. New files wrap inside A4.','files':[]}
original=pathlib.Path(__file__).resolve().parent/'requirements/writing-30.pdf'
if original.exists():
    with pymupdf.open(original) as doc:visible=len(' '.join(p.get_text() for p in doc).split())
    manifest['originalControl']={'path':str(original),'sha256':hashlib.sha256(original.read_bytes()).hexdigest(),'pypdfWords':len(' '.join(p.extract_text() or '' for p in PdfReader(original).pages).split()),'visibleWords':visible}
specs=[(f'writing-{n}.pdf',n,create(n)) for n in [0,19,20,21,30]]
specs += [(f'writing-size-{size}.pdf',30,exact_size(create(30),size)) for size in [9_999_999,10_000_000,10_000_001]]
for name,words,data in specs:
    target=out/name
    if target.exists() and target.read_bytes()!=data:raise RuntimeError('Refuse to overwrite a different historical fixture: '+name)
    target.write_bytes(data)
    reader=PdfReader(io.BytesIO(data));raw_text=' '.join(p.extract_text() or '' for p in reader.pages)
    with pymupdf.open(stream=data,filetype='pdf') as doc:
        text=' '.join(p.get_text() for p in doc);assert len(doc)==1
        for page in doc:
            for word in page.get_text('words'):
                assert word[0]>=0 and word[1]>=0 and word[2]<=page.rect.width and word[3]<=page.rect.height,'Clipped test token'
    assert len(raw_text.split())==words and len(text.split())==words,(name,len(raw_text.split()),len(text.split()))
    prefix=renders/target.stem
    subprocess.run([str(args.pdftoppm),'-f','1','-singlefile','-r','100','-png',str(target),str(prefix)],check=True,capture_output=True)
    png=prefix.with_suffix('.png');assert png.exists()
    manifest['files'].append({'path':str(target.relative_to(root)),'words':words,'pypdfWords':len(raw_text.split()),'visibleWords':len(text.split()),'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest(),'render':str(png.relative_to(root))})
manifest['renderer']=subprocess.run([str(args.pdftoppm),'-v'],capture_output=True,text=True).stderr.strip()
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
(renders/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'files':len(manifest['files']),'original':manifest.get('originalControl'),'output':str(out)}))
