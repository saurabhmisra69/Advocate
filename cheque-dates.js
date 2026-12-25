/* Cheque bounce date calculator, section 138 NI Act. Works on the page itself: nothing typed is saved or sent.
   Counting: the starting day is left out. Three months from the cheque date (Rameshchandra Ambalal Joshi, 2014);
   notice by day 30 after the bank's information (day 31 is late: Sivakumar v. Natarajan, 2009);
   payment by day 15 after receipt (Saketh India, 1999; Econ Antri, 2013). For the complaint the earlier, safer
   day is shown: one month from the last day for payment (Simranpal Singh Suri, Delhi HC, 2021). */
const ChequeDates = (() => {
  const D = 864e5, parse = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); if (!m) return null; const t = Date.UTC(+m[1], m[2] - 1, +m[3]); return new Date(t).toISOString().slice(0, 10) === s && +m[1] > 1999 && +m[1] < 2100 ? t : null; };
  const days = (t, n) => t + n * D;
  const months = (t, n) => { const d = new Date(t), y = d.getUTCFullYear(), m = d.getUTCMonth() + n, last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return Date.UTC(y, m, Math.min(d.getUTCDate(), last)); };
  const work = (c, b, r) => {
    const o = { err: null };
    if (c && b && b < c) o.err = 'bank'; else if (b && r && r < b) o.err = 'notice'; else if (c && r && r < c) o.err = 'notice';
    if (o.err) return o;
    if (c) o.present = months(c, 3);
    if (b) o.notice = days(b, 30);
    if (r) { o.pay = days(r, 15); o.from = days(r, 16); o.file = months(o.pay, 1); }
    return o;
  };
  return { parse, work };
})();
if (typeof module !== 'undefined') module.exports = ChequeDates;
if (typeof document !== 'undefined') document.querySelectorAll('.cdc').forEach(box => {
  const hi = (box.lang || document.documentElement.lang) === 'hi', T = hi ? {
    present: 'चेक प्रस्तुत करने की अंतिम तारीख', presentN: 'चेक की वैधता इससे कम हो, तो उसी के भीतर।',
    notice: 'नोटिस भेजने की अंतिम तारीख', noticeN: 'बैंक से सूचना मिलने के 30 दिन के भीतर।',
    pay: 'चेक देने वाले के लिए भुगतान की अंतिम तारीख', payN: 'नोटिस मिलने के 15 दिन के भीतर।',
    from: 'परिवाद इस तारीख से पहले दायर न करें', fromN: '15 दिन पूरे होने से पहले दायर परिवाद पोषणीय नहीं है।',
    file: 'परिवाद दायर करने की सुरक्षित अंतिम तारीख', fileN: 'भुगतान की अंतिम तारीख से एक माह। गिनती के दूसरे तरीके से एक दिन और मिल सकता है, पर उस पर निर्भर न रहें।',
    gone: 'यह तारीख निकल चुकी है।', goneNotice: 'यदि नोटिस समय पर नहीं भेजा गया, तो चेक वैध रहने तक उसे फिर प्रस्तुत किया जा सकता है।', goneFile: 'यदि परिवाद दायर नहीं हुआ है, तो पर्याप्त कारण बताकर विलंब क्षमा माँगा जा सकता है।',
    sun: 'इस दिन रविवार है। काम इससे पहले पूरा कर लें।', bank: 'बैंक की सूचना की तारीख चेक की तारीख से पहले की नहीं हो सकती। कृपया तारीखें जाँच लें।', noticeE: 'नोटिस मिलने की तारीख चेक या बैंक की सूचना की तारीख से पहले की नहीं हो सकती। कृपया तारीखें जाँच लें।', loc: 'hi-IN-u-nu-latn'
  } : {
    present: 'Last date to present the cheque', presentN: 'Or within its validity, if that is shorter.',
    notice: 'Last date to send the notice', noticeN: 'Within 30 days of the information from the bank.',
    pay: 'Last date for the drawer to pay', payN: 'Within 15 days of receiving the notice.',
    from: 'Do not file the complaint before', fromN: 'A complaint filed before the 15 days are over is not maintainable.',
    file: 'Safe last date to file the complaint', fileN: 'One month from the last date for payment. Another way of counting may give one day more, but do not depend on it.',
    gone: 'This date has passed.', goneNotice: 'If the notice was not sent in time, the cheque may be presented again while it is still valid.', goneFile: 'If no complaint has been filed, the delay can be condoned for sufficient cause, if asked for.',
    sun: 'This is a Sunday. Finish the work before it.', bank: "The date of the bank's information cannot be before the date on the cheque. Please check the dates.", noticeE: "The date the notice was received cannot be before the date on the cheque or of the bank's information. Please check the dates.", loc: 'en-IN'
  };
  const show = t => new Date(t).toLocaleDateString(T.loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const f = [...box.querySelectorAll('input')], out = box.querySelector('.cdo');
  const run = () => {
    const [c, b, r] = f.map(i => ChequeDates.parse(i.value)), o = ChequeDates.work(c, b, r);
    out.textContent = '';
    const add = (tag, cls, txt, p) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = txt; (p || out).appendChild(e); return e; };
    if (o.err) { add('p', 'cde', o.err === 'bank' ? T.bank : T.noticeE); return; }
    const n = new Date(), today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    ['present', 'notice', 'pay', 'from', 'file'].forEach(k => {
      if (!o[k]) return;
      const d = add('div', 'cdr' + (k === 'file' ? ' cdk' : ''), ''), past = o[k] < today && k !== 'from';
      add('span', '', T[k], d); add('b', '', show(o[k]), d); add('small', '', T[k + 'N'], d);
      if (past) add('small', 'cdp', T.gone + (k === 'notice' ? ' ' + T.goneNotice : k === 'file' ? ' ' + T.goneFile : ''), d);
      else if ((k === 'present' || k === 'notice' || k === 'file') && new Date(o[k]).getUTCDay() === 0) add('small', 'cdp', T.sun, d);
    });
  };
  f.forEach(i => { i.addEventListener('input', run); i.addEventListener('change', run); });
  box.querySelector('button').addEventListener('click', () => { f.forEach(i => { i.value = ''; }); run(); f[0].focus(); });
  box.hidden = false; run();
});
