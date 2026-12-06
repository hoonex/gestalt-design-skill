#!/usr/bin/env python3
"""AI 기본 버릇 4종이 두 HTML에 각각 몇 번 나오는지 센다 (렌더된 마크업 기준, 주석 제외)."""
import json, pathlib, re

ROOT = pathlib.Path(__file__).parent

def strip_comments(html):
    return re.sub(r"<!--.*?-->", "", html, flags=re.S)

def audit(path):
    raw = (ROOT / path).read_text(encoding="utf-8")
    html = strip_comments(raw)
    body = html.split("<body", 1)[1] if "<body" in html else html
    return {
        "eyebrow": len(re.findall(r'class="[^"]*\beyebrow\b', body)),
        "italic_in_heading": len(re.findall(r"<h[1-3][^>]*>.*?<em\b", body, flags=re.S)),
        "italic_css": len(re.findall(r"font-style\s*:\s*italic", html)),
        "section_numbers": len(re.findall(r'class="[^"]*\b(?:step-no|sec-no|section-no)\b', body)),
        "arrow_right": body.count("→"),
        "arrow_ne": body.count("↗"),
    }

result = {name: audit(name) for name in ("plain-ai.html", "gestalt.html")}
print(json.dumps(result, ensure_ascii=False, indent=2))
(ROOT / "audit.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
