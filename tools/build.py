#!/usr/bin/env python3
"""Builds the pages of saurabhmisra.in from tools/site.html.

Edit tools/site.html (every page, English with the Hindi in data-hi), then run:  python3 tools/build.py
It writes index.html, hi/, profile/, faq/ and the rest, site.css and sitemap.xml, and keeps the
menu links in the articles right. Do not edit the built pages by hand. Articles are separate files.
"""
import hashlib, html, json, os, re, subprocess, sys
from html.parser import HTMLParser
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, 'tools'); sys.dont_write_bytecode = True
import calculators, subpages
S = 'https://saurabhmisra.in'
rd = lambda f: open(f, encoding='utf8', newline='').read()
def wr(f, t):
    os.makedirs(os.path.dirname(f) or '.', exist_ok=True)
    open(f, 'w', encoding='utf8', newline='').write(t)

# part: (address, English title, English description, Hindi title, Hindi description)
N, H = ' | Saurabh Misra, Advocate', ' | सौरभ मिश्रा, अधिवक्ता'
P = {
 'home': ('', 'Saurabh Misra, Advocate | High Court, Lucknow Bench',
  'Saurabh Misra, Advocate in Lucknow, High Court (Lucknow Bench) and district courts. Criminal, family, property and civil matters, and written legal opinions.',
  'सौरभ मिश्रा, अधिवक्ता | उच्च न्यायालय, लखनऊ पीठ',
  'सौरभ मिश्रा, लखनऊ में अधिवक्ता, उच्च न्यायालय (लखनऊ पीठ) और जिला न्यायालय। आपराधिक, पारिवारिक, संपत्ति और दीवानी मामले, और लिखित विधिक राय।'),
 'profile': ('profile', 'Saurabh Misra, Advocate, Lucknow: Profile and Practice',
  'Saurabh Misra, B.Sc., MBA, LL.B., advocate at Lucknow, enrolled with the Bar Council of Uttar Pradesh in 2007. His areas of practice, courts and chambers.',
  'सौरभ मिश्रा, अधिवक्ता, लखनऊ: परिचय और कार्यक्षेत्र',
  'सौरभ मिश्रा, बी.एससी., एम.बी.ए., एलएल.बी., लखनऊ में अधिवक्ता। वर्ष 2007 से उत्तर प्रदेश बार काउंसिल में नामांकित। कार्यक्षेत्र, न्यायालय और चैंबर।'),
 'advice': ('written-legal-opinion', 'Written Legal Opinion, Lucknow' + N,
  'Signed written legal opinion by an advocate at Lucknow, on fresh matters and on property, civil, criminal and family cases already pending in court.',
  'लिखित विधिक राय, लखनऊ' + H,
  'लखनऊ में अधिवक्ता द्वारा हस्ताक्षरित लिखित विधिक राय: नए मामलों में और न्यायालय में चल रहे संपत्ति, दीवानी, आपराधिक और पारिवारिक मुकदमों में।'),
 'family': ('family-law', 'Divorce, Maintenance and Child Custody, Lucknow' + N,
  'Family law practice of Saurabh Misra, Advocate, Lucknow: divorce, maintenance, child custody, domestic violence and 498A cases, and the court each goes to.',
  'तलाक, भरण-पोषण और बच्चों की अभिरक्षा, लखनऊ' + H,
  'सौरभ मिश्रा, अधिवक्ता, लखनऊ: तलाक, भरण-पोषण, बच्चों की अभिरक्षा, घरेलू हिंसा और 498A के मामले, और कौन-सा मामला किस न्यायालय में जाता है।'),
 'criminal': ('criminal-cases', 'Bail, FIR Quashing and Criminal Cases, Lucknow' + N,
  'Criminal practice of Saurabh Misra, Advocate, Lucknow: bail, anticipatory bail, FIR quashing, discharge, trial, appeal and revision, and the court each goes to.',
  'जमानत, एफ.आई.आर. निरस्त कराना और आपराधिक मामले, लखनऊ' + H,
  'सौरभ मिश्रा, अधिवक्ता, लखनऊ: जमानत, अग्रिम जमानत, एफ.आई.आर. निरस्त कराना, उन्मोचन, विचारण, अपील और पुनरीक्षण, और कौन-सा मामला किस न्यायालय में जाता है।'),
 'special': ('special-acts', 'NDPS, Gangsters Act and SC/ST Act Cases, Lucknow' + N,
  'NDPS Act, Prevention of Corruption Act, U.P. Gangsters Act and SC/ST Act cases in Lucknow: the rule on bail, the Special Courts, attachment and appeals.',
  'एनडीपीएस, गैंगस्टर एक्ट और एससी/एसटी एक्ट के मामले, लखनऊ' + H,
  'लखनऊ में एनडीपीएस एक्ट, भ्रष्टाचार निवारण अधिनियम, गैंगस्टर एक्ट और एससी/एसटी एक्ट के मामले: जमानत का नियम, विशेष न्यायालय, कुर्की और अपील।'),
 'highcourt': ('high-court-lucknow-bench', 'Writ, Appeal and Revision, High Court, Lucknow' + N,
  'Writ petitions, civil and criminal appeals, revision, Article 227 and quashing before the Allahabad High Court, Lucknow Bench, and which districts it covers.',
  'रिट, अपील और पुनरीक्षण, उच्च न्यायालय, लखनऊ' + H,
  'इलाहाबाद उच्च न्यायालय की लखनऊ पीठ में रिट याचिका, दीवानी और आपराधिक अपील, पुनरीक्षण, अनुच्छेद 227 और कार्यवाही निरस्त कराना, और उसके जिले।'),
 'district': ('district-courts-lucknow', 'District Courts, Lucknow: Criminal and Civil Trials' + N,
  'Criminal and civil cases in the District Courts at Lucknow: bail, criminal trials, partition, stay, recovery of money, complaints, and appeals in the district.',
  'जिला न्यायालय, लखनऊ: आपराधिक और दीवानी मुकदमे' + H,
  'लखनऊ के जिला न्यायालयों में आपराधिक और दीवानी मामले: जमानत, आपराधिक विचारण, बँटवारा, स्टे, धन की वसूली, परिवाद और जिले में होने वाली अपील।'),
 'property': ('property-and-succession', 'Property Disputes, Partition, Stay and Wills, Lucknow' + N,
  "Property and succession cases in Lucknow: partition suits, stay (injunction), wills and residents' associations, and the court for each.",
  'संपत्ति विवाद, बँटवारा, स्टे और वसीयत, लखनऊ' + H,
  'लखनऊ में संपत्ति और उत्तराधिकार के मामले: बँटवारे का वाद, स्टे (निषेधाज्ञा), वसीयत और आवासीय समितियाँ।'),
 'civil': ('cheque-bounce-and-civil-suits', 'Cheque Bounce, Recovery of Money and Civil Suits, Lucknow' + N,
  'Cheque bounce (section 138), recovery of money, contract disputes, arbitration awards and civil trials in Lucknow: time limits, courts and papers needed.',
  'चेक बाउंस, धन की वसूली और दीवानी वाद, लखनऊ' + H,
  'लखनऊ में चेक बाउंस (धारा 138), धन की वसूली, संविदा विवाद, मध्यस्थता और दीवानी विचारण: समय-सीमा, न्यायालय और आवश्यक कागजात।'),
 'consumer': ('consumer-and-rera', 'Consumer Cases and RERA Builder Disputes, Lucknow' + N,
  'Consumer complaints and builder disputes in Lucknow: which commission to go to, time limits, U.P. RERA, refund or interest for delay, and appeals.',
  'उपभोक्ता मामले और रेरा, बिल्डर से विवाद, लखनऊ' + H,
  'लखनऊ में उपभोक्ता परिवाद और बिल्डर से विवाद: कौन-सा आयोग, समय-सीमा, यूपी रेरा, धन-वापसी या देरी का ब्याज, और अपील।'),
 'rera': ('rera-builder-disputes', 'RERA Cases and Builder Disputes, Lucknow' + N,
  'U.P. RERA cases in Lucknow: delay in possession, refund with interest, compensation, defects in the flat, recovery of the money ordered, and appeals.',
  'रेरा के मामले और बिल्डर से विवाद, लखनऊ' + H,
  'लखनऊ में यूपी रेरा के मामले: कब्जे में देरी, ब्याज सहित धन-वापसी, मुआवजा, फ्लैट की खराबी, आदेशित राशि की वसूली और अपील।'),
 'rwa': ('residents-welfare-associations', "Residents' Welfare Associations (RWA), Lucknow" + N,
  "RWAs and apartment associations in Lucknow: regular consultation, drafting and vetting of agreements, written opinions, elections and dues.",
  'रेजिडेंट्स वेलफेयर एसोसिएशन (आरडब्ल्यूए), लखनऊ' + H,
  'लखनऊ में आरडब्ल्यूए और अपार्टमेंट एसोसिएशन: नियमित परामर्श, अनुबंध तैयार करना और जाँचना, लिखित राय, चुनाव और बकाया।'),
 'cases': ('strategic-litigation', 'Strategic Litigation in Six Stages' + N,
  "The six stages of strategic litigation and the work done in each, most of it before the case is filed in the Hon'ble Court.",
  'रणनीतिक मुकदमेबाज़ी के छह चरण' + H,
  'रणनीतिक मुकदमेबाज़ी के छह चरण और हर चरण का काम, जिसका अधिकतर भाग मामला दायर होने से पहले पूरा होता है।'),
 'articles': ('articles', 'Legal Articles in English and Hindi' + N,
  'Articles on mutual divorce, maintenance, child custody, DV Act, 498A, rights on arrest, anticipatory bail and cheque bounce, in English and Hindi.',
  'कानूनी लेख, हिन्दी और अंग्रेज़ी में' + H,
  'तलाक, भरण-पोषण, बच्चों की अभिरक्षा, घरेलू हिंसा, धारा 498A, गिरफ्तारी, जमानत और चेक बाउंस पर लेख, निर्णयों सहित।'),
 'help': ('help-for-litigants', 'Help for Litigants: Case Status and Papers' + N,
  'Check your case status and next date, tick the papers to bring, and see what to do first on arrest, violence at home, online fraud or a court summons.',
  'वादकारियों के लिए सहायता: मुकदमे की स्थिति' + H,
  'मुकदमे की स्थिति और अगली तारीख देखें, साथ लाने के कागजात की सूची पर निशान लगाएँ, और जानें कि गिरफ्तारी, हिंसा, ऑनलाइन ठगी या समन पर पहले क्या करें।'),
 'calculators': ('legal-calculators', 'Legal Calculators: Bail, Appeal, Divorce' + N,
  'Free calculators for Indian law: default bail, last date for appeal, mutual divorce, maintenance arrears, IPC to BNS, shares without a will and cheque bounce.',
  'कानूनी कैलकुलेटर: जमानत, अपील, तलाक' + H,
  'डिफ़ॉल्ट जमानत, अपील की अंतिम तारीख, आपसी तलाक, भरण-पोषण का बकाया, आईपीसी से बीएनएस, बिना वसीयत के हिस्से और चेक बाउंस के कैलकुलेटर।'),
 'faq': ('faq', 'Common Legal Questions Answered' + N,
  'Short answers to common legal questions: FIR and police, arrest and bail, divorce and maintenance, property, cheque bounce, consumer court, legal notice and summons.',
  'सामान्य कानूनी प्रश्न और उत्तर' + H,
  'सामान्य कानूनी प्रश्नों के छोटे उत्तर: एफ.आई.आर. और पुलिस, गिरफ्तारी और जमानत, तलाक और भरण-पोषण, संपत्ति, चेक बाउंस, उपभोक्ता न्यायालय, कानूनी नोटिस और समन।'),
 'form': ('consultation-form', 'Consultation Form' + N,
  'Form for a written legal opinion or for engaging an advocate: write the matter in brief, add your questions and send the papers on WhatsApp.',
  'परामर्श फॉर्म' + H,
  'लिखित विधिक राय या अधिवक्ता नियुक्त करने का फॉर्म: मामला संक्षेप में लिखें, प्रश्न जोड़ें और कागजात व्हाट्सऐप पर भेजें।'),
 'meeting': ('request-a-meeting', 'Request a Meeting' + N,
  'For a person who wishes to engage Saurabh Misra as advocate: choose a date and time, at the chambers in Lucknow, by phone or by video call.',
  'मुलाकात का समय माँगें' + H,
  'जो व्यक्ति अपने मामले में सौरभ मिश्रा को अधिवक्ता नियुक्त करना चाहते हैं, उनके लिए: तारीख और समय चुनें; चैंबर, फोन या वीडियो कॉल।'),
 'contact': ('contact', 'Contact and Chambers, Lucknow' + N,
  'Chambers of Saurabh Misra, Advocate: 30 Amir Nagar, Near Aishbagh Railway Station, Lucknow-226004. Phone and WhatsApp 9554931312, with directions.',
  'संपर्क और चैंबर, लखनऊ' + H,
  'सौरभ मिश्रा, अधिवक्ता का चैंबर: 30 अमीर नगर, ऐशबाग रेलवे स्टेशन के पास, लखनऊ-226004। फोन और व्हाट्सऐप 9554931312।'),
 'thanks': ('acknowledgements', 'Acknowledgements' + N,
  'Saurabh Misra, Advocate, thanks Harsh Mishra and Shrinath Mishra, who helped in making this website, and the readers who suggested topics for its articles.',
  'आभार' + H,
  'इस वेबसाइट को बनाने में सहयोग के लिए हर्ष मिश्रा और श्रीनाथ मिश्रा को, और लेखों के विषय सुझाने वाले पाठकों को सौरभ मिश्रा, अधिवक्ता का धन्यवाद।'),
 'disclaimer': ('disclaimer', 'Disclaimer' + N,
  'Disclaimer for the website of Saurabh Misra, Advocate. The website is only for information and is not an advertisement or solicitation.',
  'अस्वीकरण' + H,
  'सौरभ मिश्रा, अधिवक्ता की वेबसाइट का अस्वीकरण। यह वेबसाइट केवल जानकारी के लिए है, विज्ञापन या काम माँगने का माध्यम नहीं।'),
}
# The calculator boxes come from tools/calculators.py. The scripts carry a version, so that a change reaches every reader.
cver = {f: hashlib.sha1(rd(f).encode()).hexdigest()[:8] for f in ('calc.js', 'ipc-bns.js')}
ART_BOX = {'cheque': 'cheque-bounce-section-138', 'bail': 'bail-kinds-and-procedure'}
def art_box(n, l):   # the cheque bounce and default bail boxes are written in their articles
    b = re.search(r'<style>\.cdc.*?</style>\s*<section class="cdc.*?</section>', rd(f'articles/{ART_BOX[n]}/{"hi/" if l == "hi" else ""}index.html'), re.S).group(0)
    return re.sub(r'(</?)h3\b', r'\1h2', b)
def boxes(t, l, own=False):
    t = re.sub(r'<!--calc:([a-z]+)-->.*?<!--/calc-->', lambda m: f'<!--calc:{m.group(1)}-->{art_box(m.group(1), l) if m.group(1) in ART_BOX else calculators.block(m.group(1), l, own)}<!--/calc-->', t, flags=re.S)
    return re.sub(r'src="/(calc|ipc-bns)\.js(?:\?v=\w+)?"', lambda m: f'src="/{m.group(1)}.js?v={cver[m.group(1) + ".js"]}"', t)
def path(p, l): a = P[p][0]; return '/' + (a + '/' if a else '') + ('hi/' if l == 'hi' else '')

VOID = set('area base br col embed hr img input link meta source track wbr path rect circle ellipse use'.split())
class Hindi(HTMLParser):
    """Finds each element carrying data-hi and the span of its inner HTML."""
    def __init__(s, t):
        super().__init__(convert_charrefs=False); s.t = t; s.o = [0]
        for m in re.finditer('\n', t): s.o.append(m.end())
        s.st = []; s.hit = []; s.ph = []; s.feed(t); s.close()
    def pos(s): a, b = s.getpos(); return s.o[a - 1] + b
    def handle_starttag(s, tag, at):
        a = s.pos(); e = a + len(s.get_starttag_text()); d = dict(at)
        if 'data-ph' in d: s.ph.append((a, e, d['data-ph']))
        if tag in VOID: return
        s.st.append((tag, a, e, d.get('data-hi')))
    def handle_startendtag(s, tag, at): pass
    def handle_endtag(s, tag):
        if tag in ('body', 'html'): return
        while s.st:
            t, a, e, hi = s.st.pop()
            if t == tag:
                if hi is not None: s.hit.append((a, e, s.pos(), hi))
                return
            assert hi is None, ('unclosed', t, hi)
        raise AssertionError('stray </%s>' % tag)

def tag_attr(t, name, val): return re.sub(r'(\s%s=")[^"]*"' % name, lambda m: m.group(1) + html.escape(val) + '"', t, count=1)
def translate(t, l):
    h = Hindi(t); out = []; at = 0; ev = []
    for a, e, z, hi in h.hit: ev.append((a, e, z, hi, None))
    for a, e, ph in h.ph: ev.append((a, e, e, None, ph))
    for a, e, z, hi, ph in sorted(ev, key=lambda x: (x[0], -x[2])):
        if a < at: continue            # inside a Hindi passage already put in, or same tag
        tag = t[a:e]
        out.append(t[at:a])
        if l == 'hi' and ph is not None: tag = tag_attr(tag, 'placeholder', ph)
        out.append(tag); at = e
        if l == 'hi' and hi is not None: out.append(hi); at = z
    out.append(t[at:]); t = ''.join(out)
    parts = re.split(r'(<script.*?</script>)', t, flags=re.S)
    return ''.join(x if x.startswith('<script') else re.sub(r'\sdata-(?:hi|ph)="[^"]*"', '', x) for x in parts)
def links(t, l):
    def f(m):
        p, _, a = m.group(1).partition('~')
        return 'href="%s%s"' % (path(p, l), '#' + a if a else '') if p in P else m.group(0)
    t = re.sub(r'href="#([a-z~]+)"(?!\s+style="--c)', f, t)
    t = re.sub(r'src="(?!/|https?:|data:)([^"]+)"', r'src="/\1"', t)
    if l == 'hi': t = re.sub(r'(<a class="al" href="/(?:articles|faq|legal-calculators)/(?:(?!hi/)[a-z0-9-]+/)?)(#[a-z]+)?"', lambda m: m.group(1) + 'hi/' + (m.group(2) or '') + '"', t)
    return t

src = rd('tools/site.html').replace('<!--topicbox-->', rd('tools/topic-box.html'))   # the topic box stands on Articles and on Home
css = '\n'.join(re.findall(r'<style>(.*?)</style>', src, re.S)); wr('site.css', css)
ver = hashlib.sha1(css.encode()).hexdigest()[:8]
body = re.sub(r'<style>.*?</style>\n?', '', src[src.index('<body>') + 6:], flags=re.S)
m0 = body.index('<main>') + 6; m1 = body.index('</main>')
top, mid, end = body[:m0], body[m0:m1], body[m1:]
cuts = [m.start() for m in re.finditer(r'<section class="page" data-p="', mid)] + [len(mid)]
part = {re.match(r'<section class="page" data-p="(\w+)"', mid[a:]).group(1): mid[a:b] for a, b in zip(cuts, cuts[1:])}
MAIN = list(P)
heads = {}
for k in sorted(os.listdir('articles')):
    if os.path.isfile(f'articles/{k}/hi/index.html'):
        heads[k] = tuple(json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', rd(f'articles/{k}/{x}index.html'), re.S).group(1))['@graph'][0]['headline'] for x in ('', 'hi/'))
heads.pop('hi', None)
wr('articles/list.json', json.dumps(heads, ensure_ascii=False, separators=(',', ':')))   # the chambers' page picks a posted article from this
ipc = dict(re.findall(r'^([0-9A-Z]+)\|([^|\n]*)\|', rd('ipc-bns.js').split('const IPC = `')[1].split('`')[0], re.M))
subs, _ = subpages.make(P, N, H, part['faq'], heads, ipc); part.update(subs)
# The FAQ page shows the short answer of tools/subpages.py. The full answer is on the question's own page, linked under it.
part['faq'] = re.sub(r'(<details id="([^"]+)">\s*<summary[^>]*>.*?</summary>)\s*<p data-hi="[^"]*">.*?</p>', lambda m: m.group(1) + subpages.el('p', *subpages.SHORT[m.group(2)]), part['faq'], flags=re.S)
part['faq'] = re.sub(r'(<details id="([^"]+)">.*?)(</details>)', lambda m: m.group(1) + '<p class="fa">' + subpages.link(subpages.url_faq(m.group(2)), 'Read the full answer', 'पूरा उत्तर पढ़ें') + '</p>' + m.group(3), part['faq'], flags=re.S)
assert list(sorted(part)) == list(sorted(P)), set(part) ^ set(P)

# The search on Home and Articles: items from the article cards and the FAQ, words from tools/search-words.txt.
def search_js():
    strip = lambda x: html.unescape(re.sub('<[^>]+>', '', x)).strip()
    both = lambda m: (strip(m.group(2)), html.unescape(m.group(1)))
    hi = lambda tag, t: both(re.search(r'<%s[^>]*? data-hi="([^"]*)"[^>]*>(.*?)</' % tag, t, re.S))
    items, groups = [], []
    def item(i, t, u, a, k): items.append({'id': i, 't': t, 'u': u, 'en': [x[0] for x in a], 'hi': [x[1] for x in a], 'k': k})
    for k, c in re.findall(r'<li data-k="([^"]*)">(.*?)</li>', part['articles'], re.S):
        s = re.search(r'href="/articles/([a-z0-9-]+)/"', c).group(1); a = [hi('a class="al"', c), hi('p', c), hi('span class=ck', c)]
        item(s, 'a', [f'/articles/{s}/', f'/articles/{s}/hi/'], a, html.unescape(k) + ' ' + ' '.join(y for x in a for y in x))
    for sec in re.findall(r'<section class="fq">(.*?)</section>', part['faq'], re.S):
        h = hi('h2', sec)
        for i, d in re.findall(r'<details id="([^"]+)">(.*?)</details>', sec, re.S):
            q = hi('summary', d); item(i, 'q', [path(subpages.KEY[i], l) for l in ('en', 'hi')], [q, ('', ''), h], ' '.join(q))
    for line in rd('tools/search-words.txt').splitlines():
        if line.startswith('+ '):
            i, u, *w = [x.strip() for x in line[2:].split(' | ')]; p, _, a = u.partition('#')
            item(i, i[0].replace('a', 'p'), [(p + ('hi/' if l == 'hi' else '') if p[0] == '/' else path(p, l)) + ('#' + a if a else '') for l in ('en', 'hi')], [(w[0], w[1]), (w[2], w[3]), ('', '')], ' '.join(w))
        elif line[:2] in ('= ', '~ '):
            ids, w = line[2:].split(' : ', 1); groups.append([int(line[0] == '~'), [x.strip() for x in ids.split(',')], ','.join(dict.fromkeys(x.strip() for x in w.split(',')))])
    known = {x['id'] for x in items}
    for g in groups: assert set(g[1]) <= known, ('search-words.txt: no such result', set(g[1]) - known)
    return rd('tools/search.js').replace('/*DATA*/{ items: [], groups: [] }', json.dumps({'items': items, 'groups': groups}, ensure_ascii=False, separators=(',', ':')))
sj = search_js(); wr('search.js', sj); sver = hashlib.sha1(sj.encode()).hexdigest()[:8]

person = {"@type": "Person", "@id": S + "/#saurabh-misra", "name": "Saurabh Misra", "alternateName": "सौरभ मिश्रा", "url": S + "/profile/"}
graph = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', src, re.S).group(1))['@graph']
MAP = 'https://maps.google.com/maps?cid=5368218240433949358'
for g in graph:
    if g['@type'] == 'Person': g.update(url=S + '/profile/', hasCredential={"@type": "EducationalOccupationalCredential", "name": "B.Sc., MBA, LL.B."}); full = g
    if g['@type'] == 'LegalService': g.update(hasMap=MAP, sameAs=[MAP]); firm = g
KIND = {'profile': 'ProfilePage', 'contact': 'ContactPage', 'articles': 'CollectionPage'}
OLD = json.dumps({p: P[p][0] for p in MAIN if p != 'home'})

for p, (a, te, de, th, dh) in P.items():
    for l in ('en', 'hi'):
        u, t, d = S + path(p, l), (te, th)[l == 'hi'], (de, dh)[l == 'hi']
        e = lambda x: html.escape(x)
        up = subpages.PARENT.get(p)
        if p == 'home': g = graph if l == 'en' else graph + [{"@type": "WebPage", "url": u, "name": t, "inLanguage": "hi"}]
        else:
            w = {"@type": KIND.get(p, 'WebPage'), "@id": u, "url": u, "name": t, "description": d, "inLanguage": l, "isPartOf": {"@id": S + "/#website"}}
            w['mainEntity' if p in ('profile', 'contact') else 'about'] = {"@id": person['@id'] if p != 'contact' else firm['@id']}
            g = [w] + ([full, firm] if p in ('profile', 'contact') else [person]) + [{"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": ('Saurabh Misra, Advocate', 'सौरभ मिश्रा, अधिवक्ता')[l == 'hi'], "item": S + path('home', l)},
                *([{"@type": "ListItem", "position": 2, "name": P[up][3 if l == 'hi' else 1].split(' | ')[0], "item": S + path(up, l)}] if up else []),
                {"@type": "ListItem", "position": 3 if up else 2, "name": t.split(' | ')[0], "item": u}]}]
            if p == 'advice': g.append({"@type": "Service", "name": t.split(' | ')[0], "serviceType": ('Written legal opinion', 'लिखित विधिक राय')[l == 'hi'], "description": d, "url": u, "areaServed": {"@type": "City", "name": "Lucknow"}, "provider": {k: firm[k] for k in ('@type', '@id', 'name', 'url', 'telephone', 'address')}})
        head = f'''<!DOCTYPE html>
<html lang="{l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t)}</title>
<meta name="description" content="{e(d)}">
<link rel="canonical" href="{u}"><link rel="alternate" hreflang="en" href="{S}{path(p, 'en')}"><link rel="alternate" hreflang="hi" href="{S}{path(p, 'hi')}"><link rel="alternate" hreflang="x-default" href="{S}{path(p, 'en')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Saurabh Misra, Advocate"><meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(d)}"><meta property="og:url" content="{u}"><meta property="og:image" content="{S}/share/saurabh-misra.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="628"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": g}, ensure_ascii=False)}</script>
'''
        if p == 'home' and l == 'en':   # old addresses such as /#form, and readers who chose Hindi
            head += '<script>{const o=' + OLD + ',h=location.hash.slice(1);let l="";try{l=localStorage.getItem("lang")==="hi"?"hi/":""}catch(e){}if(o[h])location.replace("/"+o[h]+"/"+l);else if(l&&(!h||h==="home"))location.replace("/hi/")}</script>\n'
        head += f'''<link rel="icon" href="/icon.png">
<link href="https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&family=Mukta:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site.css?v={ver}">
</head>
<body data-at="{p}">'''
        lg = ''.join(f'<a href="{path(p, x)}" lang="{x}" data-l="{x}"{" aria-current=" + chr(34) + "page" + chr(34) if x == l else ""}>{n}</a>' for x, n in (('en', 'English'), ('hi', 'हिन्दी')))
        b = translate(top.replace('{{LANG}}', lg) + part[p] + end, l)
        cur = 'contact' if p == 'meeting' else up or p
        cut = b.index('</header>')
        b = re.sub(r'(<a (?:class="btn" )?href="#%s")(?=>)' % cur, r'\1 aria-current="page"', b[:cut]) + b[cut:]
        wr(path(p, l)[1:] + 'index.html', head + boxes(links(b, l), l, bool(up)).replace('src="/search.js"', f'src="/search.js?v={sver}"'))

# The menu and trail in the articles.
slugs = [x for x in re.findall(r'/articles/([a-z0-9-]+)/</loc>', rd('sitemap.xml')) if x != 'hi']
slugs += [x for x in sorted(os.listdir('articles')) if x != 'hi' and os.path.isdir('articles/' + x) and x not in slugs]
for s in slugs:
    for l in ('en', 'hi'):
        f = f'articles/{s}/{"hi/" if l == "hi" else ""}index.html'; t = rd(f)
        t = re.sub(r'href="/#([a-z]+)"', lambda m: f'href="{path(m.group(1), l)}"', t); t = boxes(t, l)
        m = re.search(r'<script type="application/ld\+json">(.*?)</script>', t, re.S); j = json.loads(m.group(1)); a = j['@graph'][0]
        a['author'] = a['publisher'] = person
        j['@graph'][1]['itemListElement'] = [{"@type": "ListItem", "position": i + 1, "name": n, "item": S + x} for i, (n, x) in enumerate((
            (('Saurabh Misra, Advocate', 'सौरभ मिश्रा, अधिवक्ता')[l == 'hi'], path('home', l)), (('Articles', 'लेख')[l == 'hi'], path('articles', l)), (a['headline'], '/' + f[:-10])))]
        wr(f, t[:m.start(1)] + json.dumps(j, ensure_ascii=False) + t[m.end(1):])

old = dict(re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', rd('sitemap.xml')))
day = subprocess.run(['date', '+%F'], capture_output=True, text=True, env={**os.environ, 'TZ': 'Asia/Kolkata'}).stdout.strip()
out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
def changed(f): return bool(subprocess.run(['git', 'status', '--porcelain', '--', f], capture_output=True, text=True).stdout.strip())
for en in [path(p, 'en') for p in P] + [f'/articles/{s}/' for s in slugs]:
    hi = en + 'hi/'; alt = ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{S}{x}"/>' for l, x in (('en', en), ('hi', hi), ('x-default', en)))
    for x in (en, hi): out.append(f'<url><loc>{S}{x}</loc><lastmod>{day if changed(x[1:] + "index.html") else old.get(S + x, day)}</lastmod>{alt}</url>')
wr('sitemap.xml', '\n'.join(out + ['</urlset>', '']))
wr('robots.txt', f'User-agent: *\nAllow: /\nDisallow: /tools/\nSitemap: {S}/sitemap.xml\n')
print('built', len(P) * 2, 'pages,', len(slugs) * 2, 'articles')
