from pathlib import Path

from docx import Document
from docx.shared import Pt

path = Path(__file__).resolve().parents[1] / "public/resume/Yaneth-Castillo-GISP-Resume.docx"
doc = Document(path)
pillars = {
    "Systems Integration and Tool Development",
    "Web GIS and Platform Administration",
    "Spatial Analysis, Regulatory, and Data Delivery",
}
for p in list(doc.paragraphs):
    p.paragraph_format.page_break_before = False
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1
    if p.text in pillars:
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(3)
        p.paragraph_format.keep_with_next = True
        for run in p.runs:
            run.font.size = Pt(12)
            run.bold = True
            run.font.small_caps = True
    if p.text.startswith(("Lorant MMS.", "World Express Cargo de Mexico.")):
        p._element.getparent().remove(p._element)
    elif p.text.startswith("GIS Professional (GISP)"):
        for run in p.runs:
            run.text = run.text.replace("Aug 2026", "August 2026")
    elif p.text.startswith(("Richland College.", "City of Denton,", "Smart Kids International School,", "Perot Museum")):
        p.style = doc.styles["Normal"]
        props = p._p.get_or_add_pPr()
        for el in props.xpath("./w:numPr|./w:ind"):
            props.remove(el)
for section in doc.sections:
    section.top_margin = Pt(32)
    section.bottom_margin = Pt(36)
doc.save(path)
