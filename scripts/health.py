# SEO / health check (see docs/SEO.md). Usage: npm run build && npx next start -p 3201, then: python scripts/health.py
# Checks every page: status, title/description length, canonical = og:url, og:title, og:image, twitter, one h1, img alt,
# JSON-LD parses, WhatsApp number, internal links, robots/sitemap/llms.txt/OG image, 404.
import re, json, urllib.request, html, sys
B="http://localhost:3201"
paths=["/","/features","/pricing","/solutions","/contact","/about","/privacy","/terms","/resources/how-it-works","/resources/faqs"]+["/solutions/"+s for s in ["super-admin","school-admin","accountant","exam-controller","teachers","parents"]]
def get(p):
    try:
        r=urllib.request.urlopen(B+p); return r.status, r.read().decode("utf-8","replace")
    except urllib.error.HTTPError as e: return e.code, ""
links=set(); bad=[]; titles={}
for p in paths:
    st,h=get(p)
    m=lambda pat: (re.search(pat,h) or [None,None])[1]
    t=html.unescape(m(r"<title>(.*?)</title>") or ""); d=html.unescape(m(r'<meta name="description" content="(.*?)"') or "")
    can=m(r'<link rel="canonical" href="(.*?)"'); ogu=m(r'<meta property="og:url" content="(.*?)"'); ogt=html.unescape(m(r'<meta property="og:title" content="(.*?)"') or "")
    ogi=m(r'<meta property="og:image" content="(.*?)"'); tw=m(r'<meta name="twitter:title" content="(.*?)"')
    h1=len(re.findall(r"<h1[ >]",h)); imgs=re.findall(r"<img(?![^>]*alt=)[^>]*>",h)
    lds=re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S); types=[]
    for l in lds:
        try:
            j=json.loads(l); types+= [g["@type"] for g in j.get("@graph",[j])]
        except Exception as e: bad.append((p,"bad json-ld",str(e)))
    wa=set(re.findall(r"wa\.me/(\d+)",h))
    for a in re.findall(r'href="(/[^"#]*)',h): links.add(a)
    issues=[]
    if st!=200: issues.append("status %s"%st)
    if not (30<=len(t)<=70): issues.append("title len %d"%len(t))
    if not (110<=len(d)<=165): issues.append("desc len %d"%len(d))
    if can!="https://quillschool.com"+(p if p!="/" else ""): issues.append("canonical %s"%can)
    if ogu!=can: issues.append("og:url %s"%ogu)
    if ogt!=t: issues.append("og:title differs")
    if not ogi: issues.append("no og:image")
    if not tw: issues.append("no twitter")
    if h1!=1: issues.append("h1=%d"%h1)
    if imgs: issues.append("img w/o alt %d"%len(imgs))
    if wa-{"918430864255"}: issues.append("wa %s"%wa)
    titles.setdefault(t,[]).append(p)
    print(f"{p:32} {st} t{len(t):3} d{len(d):3} wa={sorted(wa)} ld={types} {'OK' if not issues else issues}")
print("dup titles:",[v for v in titles.values() if len(v)>1])
for l in sorted(links):
    st,_=get(l.split("?")[0])
    if st!=200: bad.append((l,st))
print("internal links checked:",len(links),"bad:",bad)
for p in ["/robots.txt","/sitemap.xml","/llms.txt","/opengraph-image","/icon.svg","/nope"]:
    print(p,get(p)[0])
