/* Default bail date calculator, section 187(3) BNSS. Works on the page itself: nothing typed is saved or sent.
   Counting: the day of the first remand is day 1, so the last day for the charge-sheet is day 60 or 90 and the right
   arises on day 61 or 91 (Enforcement Directorate v. Kapil Wadhawan, (2024) 7 SCC 147, three Judges: remand 14.05.2020,
   day 60 was 12.07.2020, a Sunday, and 13.07.2020 was day 61). A holiday does not add a day (same judgment).
   Maximum of ten years or above but no minimum of ten: 60 days (Rakesh Kumar Paul, (2017) 15 SCC 67; State (NCT of Delhi)
   v. Rajeev Sharma, 2025 INSC 456, maximum 14 years; Kalandar Shafi, Karnataka HC, 13.12.2024, on the new words); the
   90-day view is shown too, as the new words are not finally settled. Life imprisonment as one punishment: 90 days.
   NDPS section 36A(4): 180 days, up to one year by order. UAPA section 43D(2): 90 days, up to 180 by order.
   An application made before the charge-sheet, or before a report asking for more time, saves the right (M. Ravindran,
   (2021) 2 SCC 485, para 18; Kapil Wadhawan). Extension: the accused must be produced and told (Jigar, 2022 INSC 1013).
   U.P. Gangsters Act section 19(2) reads the period as one year, but no date is given: Shiv Pratap Singh @ Chinu,
   2026 INSC 894 (20.08.2026), Pranay Aneja, 2026:AHC:236800-DB (Act continues to operate), and the reference to a Larger Bench in Roshan Ahmad
   (Lucknow Bench, December 2026). Check this again when the Larger Bench answers. */
const DefaultBail = (() => {
  const D = 864e5, parse = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); if (!m) return null; const t = Date.UTC(+m[1], m[2] - 1, +m[3]); return new Date(t).toISOString().slice(0, 10) === s && +m[1] > 1999 && +m[1] < 2100 ? t : null; };
  const KIND = { a: [90], b: [60, 90], c: [60], x: [60, 90], n: [180, 'year'], u: [90, 180] };
  const last = (t, n) => { if (n !== 'year') return t + (n - 1) * D; const d = new Date(t); return Date.UTC(d.getUTCFullYear() + 1, d.getUTCMonth(), d.getUTCDate()) - D; };
  // remand date, kind of offence, date to which the court has extended the time, date of the charge-sheet, today
  const work = (r, k, ext, cs, today) => {
    const o = { err: null }; if (!r || !KIND[k]) return o;
    if (r > today) { o.err = 'future'; return o; }
    const [n, m] = KIND[k], special = k === 'n' || k === 'u';
    o.days = n; o.last = last(r, n); o.day = null;
    if (special) {
      o.outer = last(r, m);
      if (ext) { if (ext <= o.last) { o.err = 'extEarly'; return o; } if (ext > o.outer) { o.err = 'extLate'; return o; } o.last = ext; o.ext = true; }
    } else if (m) { o.last2 = last(r, m); o.from2 = o.last2 + D; }
    o.from = o.last + D;
    if (cs) {
      if (cs < r) { o.err = 'csEarly'; return o; } if (cs > today) { o.err = 'csFuture'; return o; }
      o.cs = cs <= o.last ? 'in' : o.last2 && cs <= o.last2 ? 'between' : 'late';
    }
    return o;
  };
  return { parse, work };
})();
if (typeof module !== 'undefined') module.exports = DefaultBail;
if (typeof document !== 'undefined') document.querySelectorAll('.dbc').forEach(box => {
  const hi = document.documentElement.lang === 'hi', T = hi ? {
    kind: { a: 'जैसे हत्या, बलात्कार, दहेज मृत्यु। आजीवन कारावास भी एक सजा हो, तो यही चुनें, चाहे न्यूनतम सजा कम हो।', b: 'और कानून में न्यूनतम 10 वर्ष तय न हो, जैसे आत्महत्या का दुष्प्रेरण।', c: 'जैसे 498A, छल, चोरी।', n: 'धारा 19, 24 और 27A के अपराध भी इसी में हैं। मात्रा कम हो, तो सजा के अनुसार ऊपर का विकल्प चुनें।', u: 'विधिविरुद्ध क्रियाकलाप (निवारण) अधिनियम, 1967।' },
    last: n => 'आरोपपत्र (चार्जशीट) के लिए पुलिस का अंतिम दिन (' + n + 'वाँ दिन)', lastE: 'बढ़ाई गई अवधि में आरोपपत्र का अंतिम दिन',
    lastN: 'पहले रिमांड का दिन पहला दिन गिना गया है।', from: 'डिफ़ॉल्ट जमानत इस दिन से माँगी जा सकती है', from2: 'यदि न्यायालय 90 दिन की अवधि माने, तो इस दिन से',
    fromN: 'यदि तब तक आरोपपत्र दाखिल न हुआ हो। इसी दिन सुबह, जमानतदार तैयार रखकर आवेदन दें। आवेदन से पहले आरोपपत्र आ गया, तो यह अधिकार समाप्त हो जाता है।',
    come: 'यह दिन आ चुका है। यदि आरोपपत्र दाखिल नहीं हुआ है, तो तुरंत आवेदन दें।', left: n => n === 1 ? 'कल।' : n + ' दिन शेष।',
    b: 'जहाँ कानून में न्यूनतम सजा दस वर्ष नहीं है, वहाँ 60 दिन की गिनती माननीय उच्चतम न्यायालय के राकेश कुमार पॉल (2017) और राजीव शर्मा (2025 INSC 456) पर आधारित है। दोनों निर्णय पुरानी संहिता पर हैं। नए कानून के शब्दों पर यह प्रश्न अभी अंतिम रूप से तय नहीं है और अभियोजन 90 दिन की माँग कर सकता है। 61वें दिन आवेदन दें। अस्वीकार हो और आरोपपत्र न आए, तो 91वें दिन फिर आवेदन दें।',
    x: 'सबसे गंभीर धारा एफआईआर या रिमांड आदेश में देखें। जब तक यह स्पष्ट न हो, पहली तारीख को ध्यान में रखकर तैयारी करें।',
    sunL: 'इस दिन रविवार है, फिर भी यह गिना जाता है। अवधि अगले कार्यदिवस तक नहीं बढ़ती।', sunF: 'इस दिन रविवार है। पहले से पता कर लें कि आवेदन किस मजिस्ट्रेट के सामने दिया जा सकेगा।',
    outer: d => 'लोक अभियोजक की रिपोर्ट पर न्यायालय यह अवधि बढ़ा सकता है, पर ' + d + ' से आगे नहीं। ऐसी रिपोर्ट पर विचार के समय अभियुक्त को न्यायालय के सामने, स्वयं या वीडियो से, लाना और उसे इसकी जानकारी देना आवश्यक है। डिफ़ॉल्ट जमानत का आवेदन इस रिपोर्ट से भी पहले दिया जाना चाहिए, नहीं तो अधिकार जा सकता है।',
    in: 'आरोपपत्र समय के भीतर दाखिल हुआ। इस आधार पर डिफ़ॉल्ट जमानत का अधिकार नहीं बनता। नियमित जमानत गुण-दोष पर माँगी जा सकती है।',
    between: 'आरोपपत्र 60वें दिन के बाद और 90वें दिन तक आया। 60 दिन की अवधि लागू हो, तो यह देर से है, और 90 दिन की हो, तो समय पर।', late: 'आरोपपत्र अंतिम दिन के बाद दाखिल हुआ।',
    yes: 'आवेदन आरोपपत्र से पहले दिया गया था और अभियुक्त जमानतदार देने को तैयार है, तो बाद में आया आरोपपत्र इस अधिकार को समाप्त नहीं करता। आवेदन का समय दिखाने वाला प्रमाण सँभालकर रखें।', yesB: 'पर इस मामले में न्यायालय को पहले यह तय करना होगा कि अवधि 60 दिन की थी।', no: 'आरोपपत्र से पहले आवेदन नहीं दिया गया, तो डिफ़ॉल्ट जमानत का अधिकार अब नहीं बचता। नियमित जमानत गुण-दोष पर माँगी जा सकती है।',
    g: 'उत्तर प्रदेश गिरोहबंद और समाज विरोधी क्रियाकलाप (निवारण) अधिनियम, 1986 की धारा 19(2) में यह अवधि एक वर्ष पढ़ी जाती है। पर माननीय उच्चतम न्यायालय ने 20 अगस्त 2026 को शिव प्रताप सिंह उर्फ चीनू बनाम उत्तर प्रदेश राज्य, 2026 INSC 894 में कहा कि यह अधिनियम कोई अपराध बनाता ही नहीं, और वहाँ की कार्यवाही निरस्त कर दी। इसके बाद माननीय इलाहाबाद उच्च न्यायालय की खंडपीठ ने प्रणय अनेजा बनाम उत्तर प्रदेश राज्य, 2026:AHC:236800-DB में कहा कि अधिनियम लागू है, और दिसंबर 2026 में लखनऊ पीठ ने रोशन अहमद बनाम उत्तर प्रदेश राज्य में यह प्रश्न वृहद पीठ को भेज दिया। उत्तर की प्रतीक्षा है। इसलिए यहाँ कोई तारीख नहीं दी गई है। ऐसे मामले में कार्यवाही निरस्त कराने के प्रश्न पर भी किसी अधिवक्ता से जाँच कराएँ।',
    future: 'पहले रिमांड की तारीख आज के बाद की नहीं हो सकती। कृपया तारीख जाँच लें।', csEarly: 'यह तारीख पहले रिमांड से पहले की है। कृपया दोनों तारीखें जाँच लें।', csFuture: 'आरोपपत्र की तारीख आज के बाद की नहीं हो सकती। कृपया तारीख जाँच लें।',
    extEarly: 'बढ़ाई गई तारीख मूल अवधि के अंतिम दिन के बाद की होनी चाहिए। कृपया आदेश देखकर तारीख जाँच लें।', extLate: 'कानून में अवधि इतनी आगे तक नहीं बढ़ाई जा सकती। कृपया आदेश देखकर तारीख जाँच लें।', loc: 'hi-IN-u-nu-latn'
  } : {
    kind: { a: 'For example murder, rape or dowry death. Choose this if life imprisonment is one of the punishments, even if the minimum is lower.', b: 'And the law fixes no minimum of 10 years, for example abetment of suicide.', c: 'For example 498A, cheating or theft.', n: 'This also covers sections 19, 24 and 27A. For a smaller quantity, choose by the punishment instead.', u: 'The Unlawful Activities (Prevention) Act, 1967.' },
    last: n => 'Last day for the police to file the charge-sheet (day ' + n + ')', lastE: 'Last day for the charge-sheet in the extended time',
    lastN: 'The day of the first remand is counted as day 1.', from: 'Default bail can be asked for from', from2: 'If the court takes the period as 90 days, from',
    fromN: 'If no charge-sheet has been filed by then. Apply that morning, with sureties ready. If the charge-sheet comes in before the application, the right is lost.',
    come: 'This day has come. If no charge-sheet has been filed, apply at once.', left: n => n === 1 ? 'Tomorrow.' : n + ' days from today.',
    b: 'Where the law fixes no minimum of ten years, the count of 60 days rests on Rakesh Kumar Paul (2017) and Rajeev Sharma (2025 INSC 456) of the Hon\'ble Supreme Court. Both were under the old Code. On the words of the new law the point is not finally settled, and the prosecution may claim 90 days. Apply on day 61. If it is refused and no charge-sheet has come, apply again on day 91.',
    x: 'See the most serious section in the FIR or the remand order. Until that is clear, prepare for the earlier date.',
    sunL: 'This is a Sunday, but it is still counted. The period does not go on to the next working day.', sunF: 'This is a Sunday. Find out beforehand which Magistrate will take the application.',
    outer: d => 'The court may extend this time on the report of the Public Prosecutor, but not beyond ' + d + '. When it considers that report, the accused has to be produced, in person or by video, and told of it. The application for default bail must also be made before that report, or the right may be lost.',
    in: 'The charge-sheet was filed in time. There is no right to default bail on this ground. Regular bail can be asked for on the merits.',
    between: 'The charge-sheet came after day 60 but by day 90. It is late if the period is 60 days, and in time if it is 90.', late: 'The charge-sheet was filed after the last day.',
    yes: 'If the application was made before the charge-sheet and the accused is ready to furnish bail, a charge-sheet filed later does not end the right. Keep proof of the time of the application.', yesB: 'In this case, however, the court must first decide that the period was 60 days.', no: 'If no application was made before the charge-sheet, the right to default bail is no longer available. Regular bail can be asked for on the merits.',
    g: "Section 19(2) of the Uttar Pradesh Gangsters and Anti-Social Activities (Prevention) Act, 1986 reads this period as one year. But on 20 August 2026 the Hon'ble Supreme Court held in Shiv Pratap Singh alias Chinu v. State of U.P., 2026 INSC 894 that the Act does not create any offence, and quashed the proceedings there. A Division Bench of the Hon'ble Allahabad High Court has since held in Pranay Aneja v. State of U.P., 2026:AHC:236800-DB that the Act continues to operate, and in December 2026 the Lucknow Bench, in Roshan Ahmad v. State of U.P., referred the question to a Larger Bench. Its answer is awaited. No date is therefore given here. In such a case, have an advocate also examine whether the proceedings can be quashed.",
    future: 'The date of the first remand cannot be after today. Please check the date.', csEarly: 'This date is before the first remand. Please check both dates.', csFuture: 'The date of the charge-sheet cannot be after today. Please check the date.',
    extEarly: 'The extended date should be after the last day of the original period. Please check it against the order.', extLate: 'The law does not allow the time to be extended that far. Please check the date against the order.', loc: 'en-IN'
  };
  const $ = s => box.querySelector(s), slot = {}; box.querySelectorAll('.cdo').forEach(e => { slot[e.dataset.k] = e; });
  const rem = $('#db1'), kind = $('#db2'), extQ = $('#db3'), ext = $('#db4'), csQ = $('#db5'), cs = $('#db6'), app = $('#db7');
  const long = t => new Date(t).toLocaleDateString(T.loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const day = t => new Date(t).toLocaleDateString(T.loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const add = (tag, cls, txt, p) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = txt; p.appendChild(e); return e; };
  const run = () => {
    const k = kind.value, special = k === 'n' || k === 'u', n = new Date(), today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    $('.dwe').hidden = !special; $('.dwd').hidden = !special || extQ.value !== 'y'; $('.dwq').hidden = k === 'g'; $('.dwc').hidden = csQ.value !== 'y';
    Object.values(slot).forEach(e => { e.textContent = ''; }); $('.dwa').hidden = true;
    if (T.kind[k]) add('p', 'cdh', T.kind[k], slot.kind);
    const r = DefaultBail.parse(rem.value);
    if (r && r > today) { add('p', 'cde', T.future, slot.rem); return; }
    if (k === 'g') { add('p', 'cdx', T.g, slot.end); return; }
    const e = special && extQ.value === 'y' ? DefaultBail.parse(ext.value) : null, c = csQ.value === 'y' ? DefaultBail.parse(cs.value) : null;
    const o = DefaultBail.work(r, k, e, c, today);
    if (o.err) { add('p', 'cde', T[o.err], slot[o.err.startsWith('ext') ? 'ext' : 'cs']); return; }
    if (!o.last) return;
    const row = (label, t, note, key, end) => {
      const d = add('div', 'cdr' + (key ? ' cdk' : ''), '', slot.end); add('span', '', label, d); add('b', '', long(t), d); if (note) add('small', '', note, d);
      if (new Date(t).getUTCDay() === 0) add('small', end ? '' : 'cdp', end ? T.sunL : T.sunF, d);
      if (!end && !c) add('small', t <= today ? 'cdp' : '', t <= today ? T.come : T.left((t - today) / 864e5), d);
    };
    row(o.ext ? T.lastE : T.last(o.days), o.last, o.ext ? '' : T.lastN, false, true);
    if (o.cs) {
      if (o.last2) { row(T.last(90), o.last2, '', false, true); }
      if (o.cs === 'in') { add('p', 'cdx', T.in, slot.end); return; }
      add('p', 'cdx', T[o.cs], slot.end); $('.dwa').hidden = false;
      if (app.value) add('p', 'cdx', app.value === 'y' ? T.yes + (o.cs === 'between' ? ' ' + T.yesB : '') : T.no, slot.app);
      return;
    }
    row(T.from, o.from, T.fromN, true, false);
    if (o.from2) { row(T.from2, o.from2, '', false, false); add('p', 'cdx', k === 'b' ? T.b : T.x, slot.end); }
    if (special && !o.ext) add('p', 'cdx', T.outer(day(o.outer)), slot.end);
  };
  const all = [rem, kind, extQ, ext, csQ, cs, app];
  all.forEach(i => { i.addEventListener('input', run); i.addEventListener('change', run); });
  $('button').addEventListener('click', () => { all.forEach(i => { if (i.tagName === 'SELECT') i.selectedIndex = 0; else i.value = ''; }); run(); rem.focus(); });
  box.hidden = false; run();
});
