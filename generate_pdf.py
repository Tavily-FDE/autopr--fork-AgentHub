#!/usr/bin/env python3
"""Generate a styled PDF from the AgentHub presentation markdown."""

import os
import markdown
from weasyprint import HTML

# Read the markdown file
with open("AgentHub_Presentation_Document.md", "r") as f:
    md_content = f.read()

# Convert markdown to HTML
html_body = markdown.markdown(
    md_content,
    extensions=["tables", "fenced_code", "codehilite", "toc"]
)

# Wrap in styled HTML document
html_doc = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
    @page {{
        size: A4;
        margin: 2cm 2.5cm;
        @bottom-center {{
            content: counter(page) " / " counter(pages);
            font-size: 9pt;
            color: #888;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        }}
    }}

    body {{
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        font-size: 11pt;
        line-height: 1.6;
        color: #1a1a1a;
        max-width: 100%;
    }}

    h1 {{
        font-size: 28pt;
        color: #0f172a;
        border-bottom: 3px solid #3b82f6;
        padding-bottom: 12px;
        margin-top: 40px;
        margin-bottom: 20px;
        page-break-after: avoid;
    }}

    h1:first-of-type {{
        font-size: 36pt;
        text-align: center;
        border-bottom: 4px solid #3b82f6;
        margin-top: 60px;
    }}

    h2 {{
        font-size: 18pt;
        color: #1e40af;
        margin-top: 30px;
        margin-bottom: 12px;
        border-bottom: 1px solid #dbeafe;
        padding-bottom: 6px;
        page-break-after: avoid;
    }}

    h3 {{
        font-size: 14pt;
        color: #1e3a5f;
        margin-top: 20px;
        margin-bottom: 8px;
        page-break-after: avoid;
    }}

    h4 {{
        font-size: 12pt;
        color: #334155;
        margin-top: 16px;
        margin-bottom: 6px;
    }}

    p {{
        margin-bottom: 10px;
        text-align: justify;
    }}

    strong {{
        color: #0f172a;
    }}

    blockquote {{
        border-left: 4px solid #3b82f6;
        padding: 12px 20px;
        margin: 16px 0;
        background-color: #f0f7ff;
        font-style: italic;
        color: #1e40af;
        border-radius: 0 8px 8px 0;
    }}

    blockquote p {{
        margin: 0;
    }}

    table {{
        width: 100%;
        border-collapse: collapse;
        margin: 16px 0;
        font-size: 9.5pt;
        page-break-inside: avoid;
    }}

    th {{
        background-color: #1e40af;
        color: white;
        padding: 10px 12px;
        text-align: left;
        font-weight: 600;
        font-size: 9.5pt;
    }}

    td {{
        padding: 8px 12px;
        border-bottom: 1px solid #e2e8f0;
        vertical-align: top;
    }}

    tr:nth-child(even) {{
        background-color: #f8fafc;
    }}

    tr:hover {{
        background-color: #f1f5f9;
    }}

    code {{
        font-family: 'SF Mono', 'Fira Code', Menlo, Consolas, monospace;
        background-color: #f1f5f9;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 9pt;
        color: #e11d48;
    }}

    pre {{
        background-color: #0f172a;
        color: #e2e8f0;
        padding: 16px 20px;
        border-radius: 8px;
        overflow-x: auto;
        font-size: 8.5pt;
        line-height: 1.5;
        margin: 16px 0;
        page-break-inside: avoid;
    }}

    pre code {{
        background: none;
        color: #e2e8f0;
        padding: 0;
        font-size: 8.5pt;
    }}

    ul, ol {{
        margin-bottom: 12px;
        padding-left: 24px;
    }}

    li {{
        margin-bottom: 4px;
    }}

    hr {{
        border: none;
        border-top: 2px solid #e2e8f0;
        margin: 30px 0;
    }}

    /* Cover page styling */
    h1:first-of-type + h3 {{
        text-align: center;
        color: #3b82f6;
        font-size: 14pt;
        font-weight: 400;
        margin-bottom: 40px;
    }}

    /* Section headers get page breaks */
    h2 {{
        page-break-before: auto;
    }}

    /* Prevent orphans and widows */
    p, li {{
        orphans: 3;
        widows: 3;
    }}

    /* Special styling for the TOC */
    h2 + ol, h2 + ul {{
        column-count: 2;
        column-gap: 30px;
    }}

    /* Screenshot / image styling */
    img {{
        max-width: 100%;
        height: auto;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        margin: 16px auto;
        display: block;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        page-break-inside: avoid;
    }}

    /* Caption styling — italic text right after an image */
    p > em:only-child {{
        display: block;
        text-align: center;
        font-size: 9pt;
        color: #64748b;
        margin-top: -8px;
        margin-bottom: 16px;
    }}
</style>
</head>
<body>
{html_body}
</body>
</html>
"""

# Generate PDF
output_path = "AgentHub_Presentation_Document.pdf"
base_url = os.path.abspath(".")
HTML(string=html_doc, base_url=base_url).write_pdf(output_path)
print(f"PDF generated: {output_path}")
