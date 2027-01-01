# Makes the English and Hindi PDF of an article from its two pages. Run from the main folder:
#   python3 tools/article-pdf.py <article-name>     and then     python3 tools/pdf-mark.py
# Needs playwright with Chrome. The watermark here is light; pdf-mark.py darkens it and adds the copyright line.
import re,sys,json,base64
from playwright.sync_api import sync_playwright
s=sys.argv[1]
X={'en':dict(who='Saurabh Misra, Advocate',hc='High Court of Judicature at Allahabad, Lucknow Bench',ad='30 Amir Nagar, Near Aishbagh Railway Station, Lucknow-226004',pg='Page',nm='Saurabh Misra',
 ft='General information only, not legal advice. Errors may remain. See the last page.',h='Copyright and disclaimer',stop='.',
 a='This article is protected by copyright. It may be shared only as a complete and unaltered PDF, with the name and website on it. No part of it may be copied, republished or sold without written permission. No copyright is claimed in the statutes and judgments quoted.',
 b='This article gives general information on the law as understood on the date of publication. It has been prepared with care, but errors and omissions may remain, and the law may have changed since. The original statute or judgment should be checked before relying on it. It is not legal advice on any particular case, and it is not an advertisement or solicitation.',v='Latest version of this article:'),
'hi':dict(who='सौरभ मिश्रा, अधिवक्ता',hc='उच्च न्यायालय, इलाहाबाद, लखनऊ पीठ',ad='30 अमीर नगर, ऐशबाग रेलवे स्टेशन के पास, लखनऊ-226004',pg='पृष्ठ',nm='सौरभ मिश्रा',
 ft='केवल सामान्य जानकारी, विधिक राय नहीं। त्रुटि रह सकती है। अंतिम पृष्ठ देखें।',h='कॉपीराइट और अस्वीकरण',stop='।',
 a='यह लेख कॉपीराइट से संरक्षित है। इसे केवल पूरी और बिना बदली हुई पीडीएफ के रूप में, नाम और वेबसाइट सहित साझा किया जा सकता है। लिखित अनुमति के बिना इसका कोई भी भाग कॉपी, पुनः प्रकाशित या बेचा नहीं जा सकता। उद्धृत कानूनों और निर्णयों पर कॉपीराइट का दावा नहीं है।',
 b='यह लेख प्रकाशन की तिथि पर कानून की सामान्य जानकारी देता है। इसे सावधानी से तैयार किया गया है, फिर भी त्रुटि या कमी रह सकती है, और कानून बाद में बदल सकता है। इस पर निर्भर होने से पहले मूल कानून या निर्णय अवश्य देखें। यह किसी विशेष मामले पर विधिक राय नहीं है और न ही विज्ञापन या काम माँगने का माध्यम है।',v='इस लेख का नवीनतम रूप:')}
im='data:image/webp;base64,'+base64.b64encode(open('emblem.webp','rb').read()).decode()
F="Carlito,'Noto Sans Devanagari',sans-serif"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for l,x in X.items():
        d=f'articles/{s}/'+('hi/' if l=='hi' else '');t=open(d+'index.html').read();u=f'saurabhmisra.in/{d}'
        a=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',t,re.S).group(1))['@graph'][0];y=a['datePublished'][:4]
        m=t[t.index('<h1>'):t.index('<section id="cm"')]
        for r in (r'<p class="dl">.*?</p>',r'<details class="idx".*?</details>',r'<p class="nt">.*?</p>'):m=re.sub(r,'',m,flags=re.S)
        m=m.replace('href="/','href="https://saurabhmisra.in/')
        h=f'''<!DOCTYPE html><html lang="{l}"><head><meta charset="utf-8"><title>{a['headline']}</title><style>
body{{margin:0;color:#12284a;font:11pt/1.55 {F}}}.w{{position:fixed;inset:0;display:grid;place-items:center;z-index:-1}}.w div{{transform:rotate(-37deg);text-align:center;font-weight:700;font-size:66pt;line-height:1;color:rgba(18,40,74,.1)}}.w small{{display:block;font-size:31pt;margin-top:8pt;padding-left:60pt}}
.l{{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5pt solid #12284a;padding-bottom:9pt;margin-bottom:22pt}}.l>div:first-child{{display:flex;gap:11pt;align-items:center;line-height:1.45}}.l img{{width:48pt;height:48pt}}.l b{{display:block}}.l .r{{text-align:right;font-size:8.5pt;line-height:1.45;max-width:150pt}}
h1{{font-size:20pt;line-height:1.2;margin:0 0 10pt}}h2{{font-size:13.5pt;margin:17pt 0 5pt;break-after:avoid}}h3{{font-size:11.5pt;margin:12pt 0 4pt;break-after:avoid}}p{{margin:0 0 8pt;orphans:2;widows:2}}.by{{color:#4a5876;font-size:10.5pt}}a{{color:inherit}}
table{{border-collapse:collapse;width:100%;font-size:9.5pt;line-height:1.4;margin:0 0 11pt}}td,th{{border:.75pt solid #c9a24a;padding:5pt 7pt;text-align:left;vertical-align:top}}th{{background:#f7f2e7}}tr{{break-inside:avoid}}
.c{{border:.75pt solid #c9a24a;border-left:4pt solid #c9a24a;padding:11pt 14pt;margin-top:18pt;font-size:8.8pt;break-inside:avoid}}.c b{{display:block}}.c .t{{font-size:11pt;margin-bottom:5pt}}.c p{{margin:0 0 6pt}}</style></head><body>
<div class="w"><div>saurabhmisra.in<small>Saurabh Misra, Advocate</small></div></div>
<div class="l"><div><img src="{im}"><div><b style="font-size:13.5pt">SAURABH MISRA &amp; ASSOCIATES</b><b>SM CHAMBERS</b>Advocates &amp; Legal Consultants</div></div><div class="r"><b>{x['who']}</b>{x['hc']}<br>{x['ad']}</div></div>
{m}<div class="c"><b class="t">{x['h']}</b><p>© {y} {x['nm']}{x['stop']} {x['a']}</p><p>{x['b']}</p><p><b>{x['who']}</b>{x['hc']}<br>{x['ad']}<br>9554931312 &nbsp; saurabhmisra69@gmail.com &nbsp; <a href="https://saurabhmisra.in">saurabhmisra.in</a></p><p style="margin:0">{x['v']} <a href="https://{u}">{u}</a></p></div></body></html>'''
        g=b.new_page();g.set_content(h,wait_until='load')
        f=f'''<div style="width:100%;margin:0 17mm;padding-top:5px;border-top:.75pt solid #12284a;font:7pt/1.55 {F};color:#4a5876"><span style="float:right">{x['pg']} <span class="pageNumber"></span> / <span class="totalPages"></span></span><b style="color:#12284a">{x['who']} &nbsp;|&nbsp; saurabhmisra.in</b><br><span style="color:#12284a">{x['hc']} &nbsp;|&nbsp; {x['ad']}</span><br>© {y} {x['nm']}{x['stop']} {x['ft']}</div>'''
        o=d+s+('-Hindi' if l=='hi' else '')+'-Saurabh-Misra.pdf'
        g.pdf(path=o,format='A4',print_background=True,display_header_footer=True,header_template='<span></span>',footer_template=f,margin=dict(top='15mm',bottom='24mm',left='17mm',right='17mm'));print(o)
    b.close()
