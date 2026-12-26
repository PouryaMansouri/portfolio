#!/usr/bin/env python3
"""Build the live site from the design pages.

Reads design/*.dc.html (Claude Design canvas pages) and writes standalone
pages at the repository root. Each output page carries its template as data
and its logic class as a script; site/dc-lite.js renders them with React.

Run from the repository root:  python3 design/build_site.py
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DESIGN = ROOT / "design"

PAGES = {
    "Main.dc.html": ("index.html", "Pourya Mansouri | Technical Lead & Solution Architect",
                     "Pourya Mansouri is a Technical Lead and Solution Architect in Tehran. Take apart the platforms he has led, layer by layer: MyIrancell, the GSM marketplace and the GSM World Cup game."),
    "MyIrancell.dc.html": ("myirancell.html", "MyIrancell: break it, then fix it | Pourya Mansouri",
                           "Buy a package on a working phone, cut the signal, unplug the partner, and find out what keeps a platform for 7M+ people a day standing."),
    "GSM.dc.html": ("gsm.html", "GSM: rebuild an open shop | Pourya Mansouri",
                    "Six months, one shop, and it never closes. Pull a phone-only platform apart piece by piece while customers keep walking in."),
    "WorldCup.dc.html": ("worldcup.html", "GSM World Cup: play a match night | Pourya Mansouri",
                         "Sign in, call the score, let 30,000 people in before kickoff, and keep the score moving when a server dies."),
    "Courses.dc.html": ("courses.html", "Platform, visualized | Pourya Mansouri",
                        "61 short narrated lessons in moving pictures: how large systems stay up, twenty design patterns, TOGAF, architecture decisions, payments, data at scale, language models and infrastructure."),
}
IMAGES = {
    "/_blob/ec70be342a82616f17d3decd8b39e0c9": "assets/portrait-studio.jpg",
    "/_blob/a73adb7939ff5cf627df2eb50bf65b68": "assets/portrait-desk.jpg",
    "/_blob/5594c94e0aefa29a68fe8547d4126a2c": "assets/gsm-home.jpg",
    "/_blob/16d841556e75f0572ee47933e9e751be": "assets/wc-landing.jpg",
    "/_blob/9ccefd3eb57de2fdc9d25fb5fc6123b7": "assets/myirancell-screens.jpg",
    "/_blob/ba87e14428fc51bb1df26c135ebb30ab": "assets/myirancell-phones.jpg",
    "/_blob/ba665ecbacddaca7aa7b8a08a472d738": "assets/myirancell-app.jpg",
    "/_blob/baecdcc60ae0776130e09edb797a0564": "assets/gsm-mobile.jpg",
    "/_blob/62d6fa28fde5590cfafc0ab44f961dfd": "assets/wc-mobile.jpg",
}
# pictures and narration of the lessons and tours: file name -> canvas upload id
IMAGES.update({"/_blob/" + blob: "assets/lessons/" + name
               for name, blob in json.loads((DESIGN / "src" / "assets.json").read_text()).items()})
VOID = {"img", "br", "hr", "input", "link", "meta", "path", "circle", "rect", "line"}
TAG = re.compile(r'<(/?)([a-zA-Z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(/?)>')
ATTR = re.compile(r'([\w:-]+)(?:="([^"]*)")?')
ICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' "
        "rx='10' fill='%23FD7F2D'/%3E%3Ctext x='32' y='42' font-family='Arial,sans-serif' font-size='26' font-weight='800' "
        "text-anchor='middle' fill='%23120B08'%3EPM%3C/text%3E%3C/svg%3E")


def localise(text):
    for blob, path in IMAGES.items():
        text = text.replace(blob, path)
    for src, (out, _, _) in PAGES.items():
        text = text.replace(src, out)
    return text


def parse(markup):
    """Turn well-formed template markup into [tag, attrs, children] trees."""
    root = ["#root", {}, []]
    stack = [root]
    pos = 0
    for m in TAG.finditer(markup):
        text = markup[pos:m.start()]
        pos = m.end()
        if text and not (text.strip() == "" and "\n" in text):
            stack[-1][2].append(html.unescape(text))
        closing, name, attrs, selfclose = m.groups()
        if closing:
            if stack[-1][0] != name:
                raise ValueError(f"unbalanced </{name}> inside <{stack[-1][0]}>")
            stack.pop()
            continue
        node = [name, {a: html.unescape(v) for a, v in ATTR.findall(attrs)}, []]
        stack[-1][2].append(node)
        if not selfclose and name not in VOID:
            stack.append(node)
    if len(stack) != 1:
        raise ValueError(f"unclosed <{stack[-1][0]}>")
    return root[2]


def build(src, out, title, description):
    page = localise((DESIGN / src).read_text(encoding="utf-8"))
    body = page[page.index("<x-dc>") + 6:page.index("</x-dc>")]
    helmet = body[body.index("<helmet>") + 8:body.index("</helmet>")]
    template = body[body.index("</helmet>") + 9:]
    fonts = re.search(r'<link href="(https://fonts\.googleapis\.com[^"]+)"', helmet).group(1)
    css = re.search(r"<style>(.*?)</style>", helmet, re.S).group(1).strip()
    logic = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', page, re.S).group(1).strip()
    tree = json.dumps(parse(template), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    extra = ""
    # The home page animates with GSAP; loading it before the page mounts lets the first frame start hidden.
    motion = ('\n<script src="site/vendor/gsap.min.js"></script>\n<script src="site/vendor/ScrollTrigger.min.js"></script>'
              if out == "index.html" else "")
    if out == "index.html":
        # The hero's block field is the original WebGL scene (scene3d.js, three.js).
        extra = ('\n<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"}}</script>'
                 '\n<script type="module" src="scene3d.js"></script>')
    doc = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(description)}">
<meta name="theme-color" content="#120B08">
<link rel="icon" href="{ICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{fonts}" rel="stylesheet">
<style>
{css}
</style>
</head>
<body>
<div id="root"></div>
<noscript><p style="margin:32px; color:#F6EFE4; font-family:system-ui,sans-serif">Pourya Mansouri, Technical Lead and Solution Architect. This site is interactive and needs JavaScript. Contact: pourya.mansouri@hotmail.com</p></noscript>
<script src="site/vendor/react.production.min.js"></script>
<script src="site/vendor/react-dom.production.min.js"></script>
<script src="site/dc-lite.js"></script>{motion}
<script>window.__TPL={tree};</script>
<script>
{logic}
window.__dcMount(Component);
</script>{extra}
</body>
</html>
"""
    (ROOT / out).write_text(doc, encoding="utf-8")
    print(f"{src:22} -> {out:18} {len(doc):7} bytes")


if __name__ == "__main__":
    for src, (out, title, description) in PAGES.items():
        build(src, out, title, description)
