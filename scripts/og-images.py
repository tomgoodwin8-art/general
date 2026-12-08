# Render a 1200x630 share image per blog post into public/images/og/blog/.
# Run after adding a post: python3 scripts/og-images.py .  (needs: pip install playwright; playwright install chromium)
import sys, re, glob, html, pathlib
from playwright.sync_api import sync_playwright
repo = pathlib.Path(sys.argv[1])
out = repo/"public/images/og/blog"; out.mkdir(parents=True, exist_ok=True)
import base64
fd=repo/'public/fonts'
SG=base64.b64encode((fd/'space-grotesk.woff2').read_bytes()).decode()
IN=base64.b64encode((fd/'inter.woff2').read_bytes()).decode()
posts = []
for f in sorted(glob.glob(str(repo/"src/content/posts/*.mdx"))):
    s = open(f).read()
    t = re.search(r'^title:\s*"(.*)"\s*$', s, re.M).group(1).replace('\\"','"')
    posts.append((pathlib.Path(f).stem, t))
TPL = """<html><head><style>
@font-face{{font-family:SG;src:url(data:font/woff2;base64,{sg}) format('woff2')}}
@font-face{{font-family:IN;src:url(data:font/woff2;base64,{inn}) format('woff2')}}
body{{margin:0;width:1200px;height:630px;background:#0a0a0a;color:#fff;font-family:IN,sans-serif;position:relative;overflow:hidden}}
.bar{{position:absolute;top:0;left:0;right:0;height:10px;background:#b8d4e8}}
.eyebrow{{position:absolute;top:120px;left:80px;font-family:SG;letter-spacing:.14em;font-weight:700;font-size:24px;color:#b8d4e8}}
h1{{position:absolute;top:175px;left:80px;right:110px;margin:0;font-family:SG;font-weight:700;font-size:{size}px;line-height:1.12}}
.by{{position:absolute;bottom:62px;left:80px;font-size:26px;color:#9ca3af}}
.dom{{position:absolute;bottom:62px;right:80px;font-family:SG;font-weight:700;font-size:28px}}
.dom span{{color:#7fb2d9}}
</style></head><body><div class="bar"></div><div class="eyebrow">BLOG · TOM GOODWIN</div>
<h1>{title}</h1><div class="by">Tom Goodwin, Founder of GAMEPLAN.</div><div class="dom">tomgoodwin<span>.london</span></div></body></html>"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width":1200,"height":630})
    for slug, title in posts:
        size = 64 if len(title) < 45 else 56 if len(title) < 70 else 50
        pg.set_content(TPL.format(sg=SG, inn=IN, title=html.escape(title), size=size))
        pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(200)
        pg.screenshot(path=str(out/f"{slug}.png"))
        print(slug)
    b.close()
