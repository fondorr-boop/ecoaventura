from pathlib import Path
from docx import Document
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.units import inch


MARKDOWN_FILE = Path('DOCUMENTO_TECNICO_EcoAventura.md')
DOCX_FILE = Path('DOCUMENTO_TECNICO_EcoAventura.docx')
PDF_FILE = Path('DOCUMENTO_TECNICO_EcoAventura.pdf')


def markdown_to_docx(source: Path, target: Path):
    document = Document()
    with source.open('r', encoding='utf-8') as f:
        for line in f:
            text = line.rstrip('\n')
            if not text:
                document.add_paragraph('')
                continue
            if text.startswith('### '):
                document.add_heading(text[4:].strip(), level=3)
            elif text.startswith('## '):
                document.add_heading(text[3:].strip(), level=2)
            elif text.startswith('# '):
                document.add_heading(text[2:].strip(), level=1)
            elif text.startswith('- '):
                document.add_paragraph(text[2:].strip(), style='List Bullet')
            elif text.startswith('|') and text.endswith('|'):
                # Simple table line, render as normal paragraph
                document.add_paragraph(text)
            elif text.startswith('```'):
                # treat code fences as plain paragraphs
                document.add_paragraph(text)
            else:
                document.add_paragraph(text)
    document.save(target)
    print(f'Generated {target}')


def escape_text(text: str) -> str:
    return text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def markdown_to_pdf(source: Path, target: Path):
    doc = SimpleDocTemplate(str(target), pagesize=letter,
                            rightMargin=72, leftMargin=72,
                            topMargin=72, bottomMargin=72)
    styles = getSampleStyleSheet()
    normal = styles['Normal']
    heading1 = ParagraphStyle('Heading1', parent=styles['Heading1'], spaceAfter=12)
    heading2 = ParagraphStyle('Heading2', parent=styles['Heading2'], spaceAfter=10)
    heading3 = ParagraphStyle('Heading3', parent=styles['Heading3'], spaceAfter=8)
    bullet = ParagraphStyle('Bullet', parent=styles['Bullet'], leftIndent=18, spaceBefore=2, spaceAfter=2)
    story = []
    with source.open('r', encoding='utf-8') as f:
        for line in f:
            text = line.rstrip('\n')
            if not text:
                story.append(Spacer(1, 6))
                continue
            if text.startswith('### '):
                story.append(Paragraph(escape_text(text[4:].strip()), heading3))
            elif text.startswith('## '):
                story.append(Paragraph(escape_text(text[3:].strip()), heading2))
            elif text.startswith('# '):
                story.append(Paragraph(escape_text(text[2:].strip()), heading1))
            elif text.startswith('- '):
                story.append(Paragraph(escape_text(text[2:].strip()), bullet))
            elif text.startswith('|') and text.endswith('|'):
                story.append(Paragraph(escape_text(text.replace('|', ' | ')), normal))
            elif text.startswith('```'):
                story.append(Paragraph(escape_text(text), normal))
            else:
                story.append(Paragraph(escape_text(text), normal))
    doc.build(story)
    print(f'Generated {target}')


if __name__ == '__main__':
    if not MARKDOWN_FILE.exists():
        raise FileNotFoundError(f'{MARKDOWN_FILE} not found')
    markdown_to_docx(MARKDOWN_FILE, DOCX_FILE)
    markdown_to_pdf(MARKDOWN_FILE, PDF_FILE)
