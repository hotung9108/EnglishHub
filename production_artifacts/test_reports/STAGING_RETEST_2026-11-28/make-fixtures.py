from pathlib import Path
from docx import Document
from reportlab.pdfgen.canvas import Canvas

out = Path(__file__).parent / 'fixtures'
out.mkdir(exist_ok=True)
for words in [0, 19, 20, 21]:
    text = ' '.join(['practice'] * words)
    doc = Document()
    doc.add_paragraph(text)
    doc.save(out / f'{words}-words.docx')
    canvas = Canvas(str(out / f'{words}-words.pdf'), pageCompression=0)
    canvas.setTitle('Synthetic QA word-count fixture')
    canvas.drawString(40, 760, text)
    canvas.showPage()
    canvas.save()
    assert (out / f'{words}-words.pdf').stat().st_size > 1024
print('Created 8 synthetic documents, all >1KB.')
