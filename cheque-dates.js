/* Cheque bounce date calculator, section 138 NI Act. Works on the page itself: nothing typed is saved or sent.
   Counting: the starting day is left out. Three months from the cheque date (Rameshchandra Ambalal Joshi, 2014);
   The cheque has to reach the drawer's bank within that time, not only the payee's bank (Shri Ishar Alloy Steels v.
   Jayaswals Neco, (2001) 3 SCC 609, three Judges). Deposited later: a warning, and no dates after it. Deposited in the
   last seven days: a caution. The date of deposit does not move the other dates.
   notice by day 30 after the bank's information (day 31 is late: Sivakumar v. Natarajan, 2009);
   payment by day 15 after receipt (Saketh India, 1999; Econ Antri, 2013). For the complaint the earlier, safer
   day is shown: one month from the last day for payment (Simranpal Singh Suri, Delhi HC, 2021).
   Receipt of the notice: delivery, refusal, or return as unclaimed (K. Bhaskaran, 1999). With no report, service is
   presumed only within a reasonable time, taken as 30 days (Subodh S. Salaskar, 2008), so no dates are given. */
const ChequeDates = (() => {
  const D = 864e5, parse = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); if (!m) return null; const t = Date.UTC(+m[1], m[2] - 1, +m[3]); return new Date(t).toISOString().slice(0, 10) === s && +m[1] > 1999 && +m[1] < 2100 ? t : null; };
  const days = (t, n) => t + n * D;
  const months = (t, n) => { const d = new Date(t), y = d.getUTCFullYear(), m = d.getUTCMonth() + n, last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return Date.UTC(y, m, Math.min(d.getUTCDate(), last)); };
  const work = (c, b, r, s, p) => {
    const o = { err: null };
    if (c && p && p < c) o.err = 'dep'; else if (p && b && b < p) o.err = 'depb'; else if (c && b && b < c) o.err = 'bank'; else if (b && r && r < b) o.err = 'notice'; else if (c && r && r < c) o.err = 'notice';
    else if (s && ((b && s < b) || (c && s < c))) o.err = 'sent'; else if (s && r && r < s) o.err = 'order';
    if (o.err) return o;
    if (p && ((s && s < p) || (r && r < p))) { o.err = 'depn'; return o; }
    if (c) o.present = months(c, 3);
    if (c && p) { o.stale = p > o.present; o.near = !o.stale && p > days(o.present, -7); if (o.stale) return o; }
    if (b) o.notice = days(b, 30);
    if (b && s) o.late = s > o.notice;
    if (r && !o.late) { o.pay = days(r, 15); o.from = days(r, 16); o.file = months(o.pay, 1); }
    return o;
  };
  return { parse, work };
})();
if (typeof module !== 'undefined') module.exports = ChequeDates;
if (typeof document !== 'undefined') document.querySelectorAll('.cdc').forEach(box => {
  const hi = (box.lang || document.documentElement.lang) === 'hi', T = hi ? {
    present: 'चेक प्रस्तुत करने की अंतिम तारीख', presentN: 'चेक की वैधता इससे कम हो, तो उसी के भीतर।',
    depY: 'चेक की तारीख से तीन माह के भीतर जमा किया गया।', depNear: 'यह अंतिम तारीख के बहुत पास है। चेक की वैधता के भीतर उसका चेक देने वाले के बैंक तक पहुँचना आवश्यक है, केवल आपके बैंक तक नहीं। अपने बैंक से पूछ लें कि वह वहाँ किस तारीख को पहुँचा।',
    depLate: d => 'तीन माह बीतने के बाद जमा किया गया। यह चेक ' + d + ' तक ही प्रस्तुत किया जा सकता था। इस पर धारा 138 के परिवाद के विफल होने की संभावना है, इसलिए आगे की तारीखें नहीं दिखाई गई हैं। रुपये की वसूली के दूसरे उपाय, जैसे सिविल वाद, किसी अधिवक्ता से जँचवा लें।',
    dep: 'चेक जमा करने की तारीख चेक पर लिखी तारीख से पहले की नहीं हो सकती। कृपया तारीखें जाँच लें।', depb: 'बैंक चेक जमा होने से पहले उसके लौटने की सूचना नहीं दे सकता। कृपया तारीखें जाँच लें।', depn: 'माँग नोटिस की तारीख चेक जमा करने की तारीख से पहले की नहीं हो सकती। कृपया तारीखें जाँच लें।',
    notice: 'माँग नोटिस भेजने की अंतिम तारीख', noticeN: 'बैंक से सूचना मिलने के 30 दिन के भीतर।',
    pay: 'चेक देने वाले के लिए भुगतान की अंतिम तारीख', payN: { got: d => d + ' को माँग नोटिस मिला। उसके अगले दिन से 15 दिन गिने गए हैं।', ref: d => d + ' को माँग नोटिस लेने से मना किया गया। उसके अगले दिन से 15 दिन गिने गए हैं।', unc: d => d + ' को डाकघर ने माँग नोटिस बिना वितरण लौटाया। उसके अगले दिन से 15 दिन गिने गए हैं।' },
    q: { got: 'माँग नोटिस पहुँचने की तारीख', ref: 'माँग नोटिस लेने से मना करने की तारीख', unc: 'डाकघर द्वारा माँग नोटिस “unclaimed” लिखकर लौटाने की तारीख' },
    h: { got: 'स्पीड पोस्ट की ट्रैकिंग रिपोर्ट या पावती कार्ड (A.D.) पर देखें। यह माँग नोटिस भेजने की तारीख नहीं है।', ref: 'लिफ़ाफ़े पर डाकिए की “refused” टिप्पणी के साथ लिखी तारीख। यह माँग नोटिस भेजने की तारीख नहीं है।', unc: 'लिफ़ाफ़े पर या ट्रैकिंग रिपोर्ट में देखें। यह माँग नोटिस भेजने की तारीख नहीं है।' },
    back: 'यदि लिफ़ाफ़ा आपके पास इसके बाद की किसी तारीख को पहुँचा, तो उस तारीख से भी 15 दिन पूरे होने तक परिवाद दायर न करें।',
    non: 'पहले डाकघर से वितरण की रिपोर्ट लें। रिपोर्ट के बिना न्यायालय यह मान सकता है कि माँग नोटिस उचित समय में पहुँच गया, और इसे भेजने से 30 दिन तक माना गया है। ऐसे में परिवाद की तारीख किसी अधिवक्ता से जँचवाकर ही तय करें।',
    from: 'परिवाद इस तारीख से पहले दायर न करें', fromN: '15 दिन पूरे होने से पहले दायर परिवाद पोषणीय नहीं है।',
    file: 'परिवाद दायर करने की सुरक्षित अंतिम तारीख', fileN: 'भुगतान की अंतिम तारीख से एक माह। गिनती के दूसरे तरीके से एक दिन और मिल सकता है, पर उस पर निर्भर न रहें।',
    gone: 'यह तारीख निकल चुकी है।', goneNotice: 'यदि माँग नोटिस समय पर नहीं भेजा गया, तो चेक वैध रहने तक उसे फिर प्रस्तुत किया जा सकता है।', goneFile: 'यदि परिवाद दायर नहीं हुआ है, तो पर्याप्त कारण बताकर विलंब क्षमा माँगा जा सकता है।',
    ok: 'समय पर भेजा गया, 30 दिन के भीतर।', late: 'अंतिम तारीख के बाद भेजा गया। इस माँग नोटिस पर दायर परिवाद के विफल होने की संभावना है। चेक अभी वैध हो, तो उसे फिर प्रस्तुत कर नया माँग नोटिस भेजा जा सकता है।',
    sent: 'माँग नोटिस भेजने की तारीख चेक या बैंक की सूचना की तारीख से पहले की नहीं हो सकती। कृपया तारीखें जाँच लें।', order: 'माँग नोटिस भेजने से पहले चेक देने वाले तक नहीं पहुँच सकता। कृपया तारीखें जाँच लें।',
    sun: 'इस दिन रविवार है। काम इससे पहले पूरा कर लें।', bank: 'बैंक की सूचना की तारीख चेक की तारीख से पहले की नहीं हो सकती। कृपया तारीखें जाँच लें।', noticeE: 'माँग नोटिस मिलने की तारीख चेक या बैंक की सूचना की तारीख से पहले की नहीं हो सकती। कृपया तारीखें जाँच लें।', loc: 'hi-IN-u-nu-latn'
  } : {
    present: 'Last date to present the cheque', presentN: 'Or within its validity, if that is shorter.',
    depY: 'Deposited within three months of the date on the cheque.', depNear: "This is very close to the last date. The cheque has to reach the drawer's bank within its validity, not only your own bank. Ask your bank on which date it reached there.",
    depLate: d => 'Deposited after the three months were over. This cheque could be presented only up to ' + d + '. A complaint under section 138 on it is likely to fail, so the later dates are not shown. Have the other remedies for the money, such as a civil suit, checked with an advocate.',
    dep: 'The date you deposited the cheque cannot be before the date on it. Please check the dates.', depb: 'The bank cannot tell you of the return before the cheque was deposited. Please check the dates.', depn: 'The date of the demand notice cannot be before the date you deposited the cheque. Please check the dates.',
    notice: 'Last date to send the demand notice', noticeN: 'Within 30 days of the information from the bank.',
    pay: 'Last date for the drawer to pay', payN: { got: d => 'The demand notice was delivered on ' + d + '. The 15 days are counted from the next day.', ref: d => 'The demand notice was refused on ' + d + '. The 15 days are counted from the next day.', unc: d => 'The demand notice was returned unclaimed on ' + d + '. The 15 days are counted from the next day.' },
    q: { got: 'Date the demand notice was delivered', ref: 'Date the demand notice was refused', unc: 'Date the post office returned the demand notice as "unclaimed"' },
    h: { got: 'See the speed post tracking report or the acknowledgement card (A.D.). It is not the date you sent the demand notice.', ref: 'The date written by the postman with the remark "refused" on the envelope. It is not the date you sent the demand notice.', unc: 'See the envelope or the tracking report. It is not the date you sent the demand notice.' },
    back: 'If the envelope reached you on a later date, do not file until 15 days from that date are also over.',
    non: 'First get the delivery report from the post office. Without one, the court may presume that the demand notice was served within a reasonable time, which has been taken as up to 30 days from sending. Have the date of the complaint checked by an advocate before you file.',
    from: 'Do not file the complaint before', fromN: 'A complaint filed before the 15 days are over is not maintainable.',
    file: 'Safe last date to file the complaint', fileN: 'One month from the last date for payment. Another way of counting may give one day more, but do not depend on it.',
    gone: 'This date has passed.', goneNotice: 'If the demand notice was not sent in time, the cheque may be presented again while it is still valid.', goneFile: 'If no complaint has been filed, the delay can be condoned for sufficient cause, if asked for.',
    ok: 'Sent in time, within the 30 days.', late: 'Sent after the last date. A complaint based on this demand notice is likely to fail. If the cheque is still valid, it may be presented again and a fresh demand notice sent.',
    sent: "The date you sent the demand notice cannot be before the date on the cheque or of the bank's information. Please check the dates.", order: 'The demand notice cannot reach the drawer before the date you sent it. Please check the dates.',
    sun: 'This is a Sunday. Finish the work before it.', bank: "The date of the bank's information cannot be before the date on the cheque. Please check the dates.", noticeE: "The date of the demand notice reaching the drawer cannot be before the date on the cheque or of the bank's information. Please check the dates.", loc: 'en-IN'
  };
  const show = t => new Date(t).toLocaleDateString(T.loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const f = [...box.querySelectorAll('input')], slot = {}; box.querySelectorAll('.cdo').forEach(e => { slot[e.dataset.k] = e; });
  const how = box.querySelector('select'), lab = box.querySelector('.cdl'), hint = box.querySelector('.cdw .cdh'), wrap = box.querySelector('.cdw');
  const day = t => new Date(t).toLocaleDateString(T.loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const run = () => {
    const k0 = how.value; wrap.hidden = k0 === 'non'; if (k0 !== 'non') { lab.textContent = T.q[k0]; hint.textContent = T.h[k0]; }
    const [c, p, b, s, r0] = f.map(i => ChequeDates.parse(i.value)), r = k0 === 'non' ? null : r0, o = ChequeDates.work(c, b, r, s, p);
    Object.values(slot).forEach(e => { e.textContent = ''; });
    const add = (tag, cls, txt, p) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = txt; p.appendChild(e); return e; };
    if (o.err) { add('p', 'cde', o.err === 'notice' ? T.noticeE : T[o.err], slot[o.err === 'dep' ? 'dep' : o.err === 'depb' || o.err === 'bank' ? 'notice' : o.err === 'sent' || (o.err === 'depn' && s && s < p) ? 'sent' : 'end']); return; }
    if (o.stale) { add('p', 'cde', T.depLate(day(o.present)), slot.dep); return; }
    if (c && p) { add('p', 'cdy', T.depY, slot.dep); if (o.near) add('p', 'cde', T.depNear, slot.dep); }
    const n = new Date(), today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    // Each last date stands just below the date it is worked out from.
    ['present', 'notice', 'pay', 'from', 'file'].forEach(k => {
      if (!o[k]) return;
      const d = add('div', 'cdr' + (k === 'file' ? ' cdk' : ''), '', slot[k] || slot.end);
      add('span', '', T[k], d); add('b', '', show(o[k]), d); add('small', '', k === 'pay' ? T.payN[k0](day(r)) : T[k + 'N'], d);
      if (k === 'from' && k0 !== 'got') add('small', 'cdp', T.back, d);
      const done = (k === 'present' && (b || p)) || (k === 'notice' && (s || r)), past = o[k] < today && k !== 'from';
      if (done) return;
      if (past) add('small', 'cdp', T.gone + (k === 'notice' ? ' ' + T.goneNotice : k === 'file' ? ' ' + T.goneFile : ''), d);
      else if ((k === 'present' || k === 'notice' || k === 'file') && new Date(o[k]).getUTCDay() === 0) add('small', 'cdp', T.sun, d);
    });
    if (b && s) add('p', o.late ? 'cde' : 'cdy', o.late ? T.late : T.ok, slot.sent);
    if (k0 === 'non' && !o.late) add('p', 'cdx', T.non, slot.end);
  };
  how.addEventListener('change', () => { f[4].value = ''; run(); });
  f.forEach(i => { i.addEventListener('input', run); i.addEventListener('change', run); });
  box.querySelector('button').addEventListener('click', () => { f.forEach(i => { i.value = ''; }); how.value = 'got'; run(); f[0].focus(); });
  box.hidden = false; run();
});
