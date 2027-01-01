/* Seven calculators that work on the page itself: nothing typed is saved or sent. The markup is in tools/calculators.py.

   1. MUTUAL DIVORCE DATES (articles/mutual-consent-divorce). Sections 13B and 14, Hindu Marriage Act, 1955 (same periods in
      sections 28 and 29, Special Marriage Act, 1954). One year from the marriage and one year of living apart must be complete
      on the day the petition is filed, so the day after the later anniversary is shown. Second motion: from six months to
      eighteen months after the petition. Six months may be waived (Amardeep Singh, (2017) 8 SCC 746); eighteen months of living
      apart helps but is not a must (Amit Kumar v. Suman Beniwal, (2023) 17 SCC 648: married 10.09.2020, apart 13.09.2020).
   2. MAINTENANCE ARREARS (articles/voluntary-maintenance-adjusted-against-arrears). Section 144 BNSS / 125 Cr.P.C. Full months
      from the date fixed by the order; a broken month in proportion to its days. Amounts under another order for the same months
      are adjusted (Rajnesh v. Neha, (2021) 2 SCC 324). Money sent before the order is shown separately, as the law is not settled.
      One year for a warrant (first proviso to 144(3)): runs from the day the amount became due, and arrears for the time before
      the order become due on the date of the order (Shantha v. B.G. Shivananjappa, (2005) 4 SCC 468; Smt. Sunita v. State of U.P.,
      Criminal Revision Defective No. 1632 of 2026, Allahabad HC, 16.10.2026). Payments are set against the oldest months first.
   3. SHARES WITHOUT A WILL, HINDU MAN (articles/property-without-a-will-daughters-share). Sections 8 to 11, Schedule, Hindu
      Succession Act, 1956. Children of a grandchild who also died are not worked out.
   4. LAST DATE FOR APPEAL OR REVISION (legal-calculators). Period and section are given with each entry of A below. The day of
      the order is left out and the days from the application for the certified copy till it is ready are added, both days
      included (section 12, Limitation Act; India House v. Kishan N. Lalwani, 2002 INSC 558). This holds even when the
      copy was applied for after the period had run out (India House, paras 7 and 10). Family Court: 30 days (Arunoday Singh v. Lee Anne Elton, SLP (C) 10751 of 2021,
      followed in Abhinav Shukla v. Neha Dixit, First Appeal 129 of 2024, Lucknow, 11.07.2024). Victim's appeal: 90 days, 60 in a
      complaint case (Mast Ram Tiwari, Full Bench, 19.01.2018). SC/ST Act: the bar after 180 days was struck down (Full Bench, 2018).
   5. LAST DATE FOR A CONSUMER COMPLAINT (legal-calculators). Section 69, Consumer Protection Act, 2019: two years from the cause
      of action, the day itself left out; delay may be condoned for sufficient cause. Possession not given is treated as a
      continuing wrong (section 22, Limitation Act; Samruddhi Co-operative Housing Society, (2022) 4 SCC 103, on the occupancy
      certificate). Commission by the price paid: Jurisdiction Rules, 2021 (50 lakh, 2 crore).
   6. LAST DATE FOR A WRITTEN STATEMENT (legal-calculators). Civil suit: 30 days, up to 90, Order VIII Rule 1 CPC, directory
      (Kailash v. Nanhku, (2005) 4 SCC 480; Bharat Kalra v. Raj Kishan Chabra, 2022). Commercial suit: 30, up to 120, mandatory
      (SCG Contracts, (2019) 12 SCC 210). Consumer: 30 and 15 more, no further, from receipt of the notice with a copy of the
      complaint (section 38(2)(a) of the 2019 Act; New India Assurance v. Hilli Multipurpose, (2020) 5 SCC 757).
   7. INTEREST ON MONEY DUE (legal-calculators). Simple and compound interest side by side. Simple: P x R x D / (100 x 365),
      actual days, the due date left out. Compound: P x (1 + R / (100 x N))^T - P for the T completed periods counted from the due
      date (N periods a year), then simple interest at days / 365 on the amount then due for the days left over.
      A part payment goes first to interest and then to the principal (Meghraj v. Bayabai, (1969) 2 SCC 274; Gurpreet Singh v.
      Union of India, (2006) 8 SCC 457). In simple interest unpaid interest carries no interest; in
      compound interest it joins the principal at the end of each period. Compound interest needs a contract or a statute
      (section 3(3)(c), Interest Act, 1978; D. Khosla & Co. v. Union of India, 2024 INSC 587; section 16, MSMED Act, 2006). */
const Calc = (() => {
  const D = 864e5, iso = t => new Date(t).toISOString().slice(0, 10);
  const parse = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); if (!m) return null; const t = Date.UTC(+m[1], m[2] - 1, +m[3]); return iso(t) === s && +m[1] > 1899 && +m[1] < 2100 ? t : null; };
  const months = (t, n) => { const d = new Date(t), y = d.getUTCFullYear(), m = d.getUTCMonth() + n; return Date.UTC(y, m, Math.min(d.getUTCDate(), new Date(Date.UTC(y, m + 1, 0)).getUTCDate())); };
  const num = s => { const x = String(s || '').replace(/[०-९]/g, c => c.charCodeAt(0) - 2406).replace(/[,\s₹]/g, ''); return /^\d+(\.\d+)?$/.test(x) ? +x : x ? NaN : 0; };

  const divorce = (m, s, p, today) => {
    if (m > today) return { err: 'mFuture' }; if (s && s > today) return { err: 'sFuture' }; if (s && s < m) return { err: 'sEarly' };
    const o = { y1: months(m, 12) }; if (!s) return o;
    o.y2 = months(s, 12); o.from = Math.max(o.y1, o.y2) + D; o.y18 = months(s, 18);
    if (p) { if (p < m) return { err: 'pEarly' }; o.short14 = p < o.y1; o.short13 = p < o.y2; o.edge = p === o.y1 || p === o.y2; }
    o.base = p || Math.max(o.from, today); o.now = !p && o.from <= today; o.second = months(o.base, 6); o.limit = months(o.base, 18); return o;
  };

  const arrears = a => {
    if (a.from > a.upto) return { err: 'upto' }; if (a.order > a.today) return { err: 'order' };
    const it = []; let total = 0;
    for (let i = 0; i < 1200; i++) {
      const st = months(a.from, i), en = months(a.from, i + 1) - D; if (st > a.upto) break;
      const full = en <= a.upto, amt = full ? a.rate : a.rate * ((a.upto - st) / D + 1) / ((en - st) / D + 1);
      it.push({ amt, due: Math.max(full ? en : a.upto, a.order), full, days: full ? 0 : (a.upto - st) / D + 1 }); total += amt;
    }
    const o = { months: it.filter(x => x.full).length, days: it.reduce((n, x) => n + x.days, 0), total: Math.round(total) };
    o.balance = o.total - a.paid - a.other; o.afterVol = Math.max(0, o.balance - a.vol);
    let left = a.paid + a.other, old = 0, next = null, nextAmt = 0;
    it.forEach(x => { const r = Math.max(0, x.amt - left); left = Math.max(0, left - x.amt); if (r < .5) return;
      const end = months(x.due, 12); if (a.today > end) old += r; else if (next === null || end === next) { next = end; nextAmt += r; } });
    o.old = Math.round(old); o.next = next; o.nextAmt = Math.round(nextAmt); return o;
  };

  // f: wife, mother, father (true/false), sons, daus, bs (numbers), ps: [{ w, c }], pd: [number of children]
  const shares = f => {
    const ps = f.ps.filter(b => b.w || b.c), pd = f.pd.filter(c => c), u = f.wife + f.mother + f.sons + f.daus + ps.length + pd.length, r = [];
    if (u) {
      if (f.wife) r.push({ k: 'wife', n: 1, d: u }); if (f.mother) r.push({ k: 'mother', n: 1, d: u });
      if (f.sons) r.push({ k: 'son', n: f.sons, d: u }); if (f.daus) r.push({ k: 'dau', n: f.daus, d: u });
      f.ps.forEach((b, i) => { const q = b.w + b.c; if (b.w) r.push({ k: 'psw', i, n: 1, d: u * q }); if (b.c) r.push({ k: 'psc', i, n: b.c, d: u * q }); });
      f.pd.forEach((c, i) => { if (c) r.push({ k: 'pdc', i, n: c, d: u * c }); });
      return { cls: 1, rows: r, units: u };
    }
    if (f.father) return { cls: 2, rows: [{ k: 'father', n: 1, d: 1 }] };
    if (f.bs) return { cls: 2, rows: [{ k: 'bs', n: f.bs, d: f.bs }] };
    return { cls: 0, rows: [] };
  };

  // days; start: o = date of the order, r = date received, k = decree or knowledge, x = date of dismissal (copy time is added only for o)
  const A = { c1: [30, 'o'], c2: [60, 'o'], c0: [30, 'o'], c3: [90, 'o'], c4: [60, 'o'], c5: [90, 'o'], c6: [90, 'o'], c7: [30, 'r'],
    f1: [30, 'o'], f2: [90, 'o'], v1: [30, 'o'], v2: [90, 'o'], v3: [90, 'o'], v4: [30, 'o'], v5: [30, 'k'], v6: [30, 'x'], v7: [30, 'o'], s1: [90, 'o'],
    r1: [30, 'o'], r2: [30, 'o'], r3: [90, 'o'], r4: [60, 'o'], o1: [45, 'o'], o2: [30, 'o'], o3: [60, 'r'], o4: [60, 'r'], o5: [30, 'o'], o6: [90, 'o'] };
  const appeal = (k, d, ap, rd, today) => {
    if (d > today) return { err: 'future' }; const [n, start] = A[k], o = { days: n, base: d + n * D, excl: 0 };
    if (start === 'o' && ap) {
      if (ap < d) return { err: 'apEarly' }; if (ap > today) return { err: 'apFuture' };
      if (rd && rd < ap) return { err: 'rdEarly' }; if (rd && rd > today) return { err: 'rdFuture' };
      if (ap > o.base) o.lateCopy = true; if (rd) o.excl = (rd - ap) / D + 1 - (ap === d ? 1 : 0); else o.wait = true;
    }
    o.last = o.base + o.excl * D; return o;
  };
  const consumer = (d, price, today) => d > today ? { err: 'future' } : { last: months(d, 24), forum: !price ? '' : price <= 5e6 ? 'd' : price <= 2e7 ? 's' : 'n' };
  const R = { c: 90, m: 120, u: 45 };
  const reply = (k, d, today) => d > today ? { err: 'future' } : { first: d + 30 * D, last: d + R[k] * D, max: R[k] };
  // a: sum, rate (per cent a year), from, upto, pays: [{ amt, d }]
  const interest = a => {
    let p = a.sum, due = 0, total = 0, paid = 0, at = a.from, over = 0;
    const run = to => { const i = p * a.rate / 100 * (to - at) / D / 365; due += i; total += i; at = to; };
    a.pays.filter(x => x.amt && x.d <= a.upto).sort((x, y) => x.d - y.d).forEach(x => { run(x.d); paid += x.amt; const i = Math.min(due, x.amt); due -= i; const q = Math.min(p, x.amt - i); p -= q; over += x.amt - i - q; });
    run(a.upto); return { days: (a.upto - a.from) / D, total, paid, principal: p, due, balance: p + due, over, daily: p * a.rate / 36500 };
  };
  // the same, and n: how many times a year unpaid interest is added to the principal (1, 2, 4 or 12)
  const compound = a => {
    const step = 12 / a.n, r = a.rate / 100, pays = a.pays.filter(x => x.amt && x.d <= a.upto).sort((x, y) => x.d - y.d);
    let p = a.sum, due = 0, total = 0, over = 0, at = a.from, k = 0, used = 0, j = 0;
    const add = f => { const i = p * r * f; due += i; total += i; used += f; }, pay = x => { const i = Math.min(due, x); due -= i; const q = Math.min(p, x - i); p -= q; over += x - i - q; };
    const run = to => { add(Math.max(0, Math.min((to - at) / D / 365, 1 / a.n - used))); at = to; };
    for (;;) {
      const end = months(a.from, step * (k + 1)), stop = Math.min(end, a.upto);
      while (j < pays.length && pays[j].d < stop) { run(pays[j].d); pay(pays[j++].amt); }
      if (end > a.upto) break;
      add(1 / a.n - used); p += due; due = 0; used = 0; at = end; k++;
    }
    run(a.upto); while (j < pays.length) pay(pays[j++].amt);
    return { total, balance: p + due, over, periods: k, left: (a.upto - months(a.from, step * k)) / D, daily: p * r / 365 };
  };
  return { D, parse, months, num, divorce, arrears, shares, A, appeal, consumer, reply, interest, compound };
})();
if (typeof module !== 'undefined') module.exports = Calc;
if (typeof document !== 'undefined') {
  // Helpers shared by the boxes, also used by ipc-bns.js
  Calc.box = (name, set) => document.querySelectorAll('.cqc[data-c="' + name + '"]').forEach(box => {
    const hi = document.documentElement.lang === 'hi', t = (e, h) => hi ? h : e, loc = hi ? 'hi-IN-u-nu-latn' : 'en-IN', n = new Date();
    const add = (p, tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; p.appendChild(e); return e; };
    const u = { box, hi, t, add, today: Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()),
      f: k => box.querySelector('[data-f="' + k + '"]'), date: k => Calc.parse(u.f(k).value), part: k => box.querySelector('[data-p="' + k + '"]'), out: k => box.querySelector('.cdo[data-k="' + k + '"]'),
      long: x => new Date(x).toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
      day: x => new Date(x).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
      rs: x => '₹' + Math.round(x).toLocaleString('en-IN'),
      err: (k, m) => add(u.out(k), 'p', 'cde', m), note: (m, k) => add(u.out(k || 'end'), 'p', 'cdx', m),
      card: (label, val, notes, key) => { const d = add(u.out('end'), 'div', 'cdr' + (key ? ' cdk' : '')); add(d, 'span', '', label); add(d, 'b', '', val); (notes || []).filter(Boolean).forEach(x => x[0] === '!' ? add(d, 'small', 'cdp', x.slice(1)) : add(d, 'small', '', x)); return d; } };
    const work = set(u), run = () => { box.querySelectorAll('.cdo').forEach(e => { e.textContent = ''; }); work(); }, all = [...box.querySelectorAll('[data-f]')];
    all.forEach(i => { i.addEventListener('input', run); i.addEventListener('change', run); });
    box.querySelector('.cqr').addEventListener('click', () => { all.forEach(i => { if (i.tagName === 'SELECT') i.selectedIndex = 0; else i.value = ''; }); run(); all[0].focus(); });
    box.hidden = false; run();
    if (location.hash && location.hash.slice(1) === box.id) box.scrollIntoView();
  });

  Calc.box('divorce', u => () => {
    const t = u.t, m = u.date('m'), s = u.date('s'), p = u.date('p'); if (!m) return;
    const o = Calc.divorce(m, s, p, u.today);
    if (o.err) { u.err(o.err[0], { mFuture: t('The date of the marriage cannot be after today.', 'विवाह की तारीख आज के बाद की नहीं हो सकती।'), sFuture: t('This date cannot be after today.', 'यह तारीख आज के बाद की नहीं हो सकती।'), sEarly: t('This date is before the marriage. Please check both dates.', 'यह तारीख विवाह से पहले की है। कृपया दोनों तारीखें जाँच लें।'), pEarly: t('This date is before the marriage. Please check it.', 'यह तारीख विवाह से पहले की है। कृपया जाँच लें।') }[o.err]); return; }
    u.card(t('One year of marriage is complete on', 'विवाह का एक वर्ष पूरा होने की तारीख'), u.long(o.y1), [t('Before this, no petition for divorce is taken up without the leave of the court, which is given only for exceptional hardship or depravity.', 'इससे पहले तलाक की याचिका न्यायालय की अनुमति के बिना नहीं सुनी जाती। अनुमति केवल असाधारण कष्ट या दुराचार पर मिलती है।')]);
    if (!s) return;
    u.card(t('One year of living apart is complete on', 'एक वर्ष अलग रहना पूरा होने की तारीख'), u.long(o.y2), [t('This year must ordinarily be complete. The Lucknow Bench allowed an earlier joint petition only on exceptional grounds (Angad Soni v. Arpita Yadav, 2025).', 'सामान्यतः यह एक वर्ष पूरा होना आवश्यक है। लखनऊ पीठ ने इससे पहले की संयुक्त याचिका केवल असाधारण आधार पर स्वीकार की है (अंगद सोनी बनाम अर्पिता यादव, 2025)।')]);
    if (p) {
      if (o.short14 || o.short13) u.note(t('A petition filed on this date is too early. ', 'इस तारीख को दायर याचिका समय से पहले है। ') + (o.short13 ? t('One year of living apart was not complete.', 'तब तक एक वर्ष का अलग रहना पूरा नहीं हुआ था।') : t('One year from the marriage was not complete, so leave of the court is needed.', 'तब तक विवाह को एक वर्ष पूरा नहीं हुआ था, इसलिए न्यायालय की अनुमति आवश्यक है।')), 'p');
      else if (o.edge) u.note(t('The year becomes complete on this very day. It is safer to file on the next day.', 'एक वर्ष ठीक इसी दिन पूरा हो रहा है। अगले दिन दायर करना अधिक सुरक्षित है।'), 'p');
    }
    u.card(t('The joint petition can be filed from', 'संयुक्त याचिका इस दिन से दायर की जा सकती है'), u.long(o.from), [o.from > u.today ? t('Both must agree on that day, and on the day of the decree.', 'उस दिन और डिक्री के दिन, दोनों की सहमति होनी चाहिए।') : t('Both periods are already complete.', 'दोनों अवधियाँ पूरी हो चुकी हैं।')], true);
    u.card(p ? t('Second motion: from', 'दूसरा प्रस्ताव (सेकंड मोशन): इस दिन से') : o.now ? t('If filed today, second motion from', 'आज दायर हो, तो दूसरा प्रस्ताव (सेकंड मोशन) इस दिन से') : t('If filed on that day, second motion from', 'उसी दिन दायर हो, तो दूसरा प्रस्ताव (सेकंड मोशन) इस दिन से'), u.long(o.second), [t('Six months after the petition. The court may waive this wait on an application by both.', 'याचिका के छह महीने बाद। दोनों के आवेदन पर न्यायालय यह प्रतीक्षा माफ कर सकता है।')]);
    u.card(t('And not later than', 'और इस दिन तक'), u.long(o.limit), [t('Eighteen months after the petition. If it is already past, the Allahabad High Court has still allowed the second motion where both continued to agree (Rohitash Singh v. Ruchi, 2026).', 'याचिका के अठारह महीने बाद। यह बीत भी जाए, तो जहाँ दोनों की सहमति बनी रही, वहाँ इलाहाबाद उच्च न्यायालय ने दूसरा प्रस्ताव स्वीकार किया है (रोहिताश सिंह बनाम रुचि, 2026)।')]);
    u.note(t('For waiver of the six months, it helps if the two have lived apart for eighteen months. That is complete on ', 'छह महीने की प्रतीक्षा माफ कराने में यह सहायक है कि दोनों अठारह महीने से अलग रह रहे हों। यह अवधि ') + u.day(o.y18) + t('. It is not a must (Amit Kumar v. Suman Beniwal). The application is usually made a week or more after the first motion.', ' को पूरी होती है। यह अनिवार्य नहीं है (अमित कुमार बनाम सुमन बेनीवाल)। आवेदन प्रायः पहले प्रस्ताव के एक सप्ताह या उससे अधिक समय बाद दिया जाता है।'));
  });

  Calc.box('arrears', u => () => {
    const t = u.t, v = k => Calc.num(u.f(k).value), from = u.date('from'), order = u.date('order'), upto = u.date('upto') || u.today, code = u.f('kind').value === 'a';
    const bad = ['rate', 'paid', 'other', 'vol'].filter(k => isNaN(v(k)));
    if (bad.length) { bad.forEach(k => u.err(k, t('Please write only the amount in figures.', 'कृपया केवल अंकों में राशि लिखें।'))); return; }
    if (order && order > u.today) { u.err('order', t('The date of the order cannot be after today.', 'आदेश की तारीख आज के बाद की नहीं हो सकती।')); return; }
    if (from && from > upto) { u.err('upto', t('This date is before maintenance begins. Please check both dates.', 'यह तारीख भरण-पोषण शुरू होने से पहले की है। कृपया दोनों तारीखें जाँच लें।')); return; }
    if (!v('rate') || !from || !order) return;
    const o = Calc.arrears({ rate: v('rate'), from, order, upto, paid: v('paid'), other: v('other'), vol: v('vol'), today: u.today });
    const span = o.months + ' ' + t(o.months === 1 ? 'month' : 'months', 'महीने') + (o.days ? t(' and ', ' और ') + o.days + ' ' + t(o.days === 1 ? 'day' : 'days', 'दिन') : '');
    u.card(t('Total payable up to ', 'कुल देय, ') + u.day(upto) + t('', ' तक'), u.rs(o.total), [span + t(' at ', ', ') + u.rs(v('rate')) + t(' a month.', ' प्रतिमाह की दर से।') + (o.days ? t(' The days of the last, incomplete month are counted in proportion.', ' अंतिम अधूरे महीने की राशि दिनों के अनुपात में है।') : '')]);
    const less = v('paid') + v('other');
    if (o.balance < 0) { u.note(t('More has been paid than was payable up to this date, by ', 'इस तारीख तक देय राशि से अधिक भुगतान हो चुका है। अधिक राशि: ') + u.rs(-o.balance) + t('.', '।')); return; }
    u.card(t('Balance due', 'बकाया राशि'), u.rs(o.balance), less ? [t('After taking off ', '') + u.rs(less) + t(' already received.', ' घटाने के बाद, जो मिल चुके हैं।')] : [], true);
    if (v('vol')) { u.card(t('If the money sent before the order is also deducted', 'यदि आदेश से पहले भेजी राशि भी घटाई जाए'), u.rs(o.afterVol)); u.note(t('Courts do not agree on this deduction. The husband has to ask for it and prove each payment. The article on this page explains the question.', 'इस कटौती पर न्यायालयों का मत एक नहीं है। पति को यह माँग रखनी होगी और हर भुगतान सिद्ध करना होगा। इसी पृष्ठ का लेख यह प्रश्न समझाता है।')); }
    if (code && o.balance > 0) {
      if (o.next !== null) u.card(t('Apply for recovery on or before', 'वसूली का आवेदन इस तारीख तक दें'), u.long(o.next), [t('One year from the day the amount became due. After it, a warrant is not issued for ', 'राशि देय होने के दिन से एक वर्ष। इसके बाद ') + u.rs(o.nextAmt) + t(' of the balance, and each later month has its own year.', ' के लिए वारंट जारी नहीं होता। आगे के हर महीने का अपना एक वर्ष है।')]);
      if (o.old) u.note(t('Of the balance, ', 'बकाया में से ') + u.rs(o.old) + t(' became due more than one year ago. If an application for recovery was made within that year and is still pending, this amount is covered by it. If not, a warrant or jail cannot be asked for it, but the right to it is not lost and it can be recovered by civil proceedings (Smt. Sunita v. State of U.P., Allahabad High Court, 16 October 2026).', ' एक वर्ष से अधिक पहले देय हो चुके थे। यदि उसी एक वर्ष में वसूली का आवेदन दिया गया था और वह अभी लंबित है, तो यह राशि उसमें आ जाती है। यदि नहीं, तो इसके लिए वारंट या जेल की माँग नहीं हो सकती, पर इस राशि का अधिकार समाप्त नहीं होता और इसे दीवानी कार्यवाही से वसूला जा सकता है (श्रीमती सुनीता बनाम उत्तर प्रदेश राज्य, इलाहाबाद उच्च न्यायालय, 16 अक्टूबर 2026)।'));
    }
  });

  Calc.box('shares', u => {
    const ord = [u.t('first', 'पहले'), u.t('second', 'दूसरे'), u.t('third', 'तीसरे')];
    return () => {
      const t = u.t, n = k => +u.f(k).value || 0, y = k => u.f(k).value === 'y' ? 1 : 0, ps = [], pd = [];
      for (let i = 0; i < 3; i++) { u.part('ps' + i).hidden = i >= n('psn'); u.part('pd' + i).hidden = i >= n('pdn'); if (i < n('psn')) ps.push({ w: y('psw' + i), c: n('psc' + i) }); if (i < n('pdn')) pd.push(n('pdc' + i)); }
      const f = { wife: y('wife'), mother: y('mother'), sons: n('sons'), daus: n('daus'), ps, pd, father: 0, bs: 0 }, near = Calc.shares(f).cls === 1;
      u.part('far').hidden = near || !u.f('wife').value || !u.f('mother').value; f.father = y('father'); f.bs = n('bs'); u.part('bs').hidden = !u.f('father').value || !!f.father;
      const val = Calc.num(u.f('val').value); if (isNaN(val)) { u.err('val', t('Please write only the value in figures.', 'कृपया केवल अंकों में मूल्य लिखें।')); return; }
      if (!u.f('wife').value || !u.f('mother').value) return;
      const o = Calc.shares(f), many = (k, a, b) => k === 1 ? a : b.replace('#', k);
      const name = r => ({
        wife: t('Wife', 'पत्नी'), mother: t('Mother', 'माता'), father: t('Father', 'पिता'),
        son: many(r.n, t('Son', 'पुत्र'), t('Each of the # sons', '# पुत्रों में से प्रत्येक')), dau: many(r.n, t('Daughter', 'पुत्री'), t('Each of the # daughters', '# पुत्रियों में से प्रत्येक')),
        psw: t('Widow of the ' + (n('psn') > 1 ? ord[r.i] + ' ' : '') + 'son who died earlier', 'पहले गुजर चुके ' + (n('psn') > 1 ? ord[r.i] + ' ' : '') + 'पुत्र की विधवा'),
        psc: many(r.n, t('Child of the ' + (n('psn') > 1 ? ord[r.i] + ' ' : '') + 'son who died earlier', 'पहले गुजर चुके ' + (n('psn') > 1 ? ord[r.i] + ' ' : '') + 'पुत्र की संतान'), t('Each of the # children of the ' + (n('psn') > 1 ? ord[r.i] + ' ' : '') + 'son who died earlier', 'पहले गुजर चुके ' + (n('psn') > 1 ? ord[r.i] + ' ' : '') + 'पुत्र की # संतानों में से प्रत्येक')),
        pdc: many(r.n, t('Child of the ' + (n('pdn') > 1 ? ord[r.i] + ' ' : '') + 'daughter who died earlier', 'पहले गुजर चुकी ' + (n('pdn') > 1 ? ord[r.i].replace('े', 'ी') + ' ' : '') + 'पुत्री की संतान'), t('Each of the # children of the ' + (n('pdn') > 1 ? ord[r.i] + ' ' : '') + 'daughter who died earlier', 'पहले गुजर चुकी ' + (n('pdn') > 1 ? ord[r.i].replace('े', 'ी') + ' ' : '') + 'पुत्री की # संतानों में से प्रत्येक')),
        bs: many(r.n, t('Brother or sister', 'भाई या बहन'), t('Each of the # brothers and sisters', '# भाई-बहनों में से प्रत्येक')) })[r.k];
      if (!o.cls) { if (y('father') || (u.f('father').value && !u.part('bs').hidden)) { u.note(t('None of these relatives is living. The property then goes to more distant relatives, such as nephews and nieces, in the order fixed by the Schedule to the Act. This needs to be worked out from the family tree.', 'इनमें से कोई नातेदार जीवित नहीं है। तब संपत्ति भतीजे-भतीजी, भांजे-भांजी जैसे दूर के नातेदारों को, अधिनियम की अनुसूची में दिए क्रम से, जाती है। यह वंश-वृक्ष देखकर ही निकाला जा सकता है।')); } return; }
      o.rows.forEach(r => { const pc = 100 / r.d; u.card(name(r), (r.d === 1 ? t('The whole', 'पूरी संपत्ति') : '1/' + r.d) + (val ? '  ·  ' + u.rs(val / r.d) : ''), r.d === 1 ? [] : [(Number.isInteger(pc) ? '' : t('about ', 'लगभग ')) + (Math.round(pc * 100) / 100) + '%']); });
      if (o.cls === 1) u.note(t('A married daughter takes the same share as a son.', 'विवाहित पुत्री का हिस्सा पुत्र के बराबर है।') + ' ' + t('The father, brothers and sisters of the deceased get nothing when any of these heirs is living.', 'इनमें से कोई भी वारिस हो, तो मृतक के पिता, भाई और बहन को कुछ नहीं मिलता।'));
      if (o.cls === 2 && f.bs) u.note(t('Full brothers and sisters come before half brothers and sisters.', 'सगे भाई-बहन, सौतेले भाई-बहनों से पहले आते हैं।'));
      if (f.ps.concat(f.pd.map(c => ({ w: 0, c }))).some(b => !b.w && !b.c)) u.note(t('A son who died earlier without leaving a widow or child, or a daughter who left no child, is not counted.', 'जो पुत्र पहले गुजर गया और जिसकी विधवा या संतान नहीं है, या जिस पुत्री की संतान नहीं है, उसका हिस्सा नहीं गिना जाता।'));
    };
  });

  const APPEAL = {
    c0: ['the High Court', 'उच्च न्यायालय', 'Article 115(a), Limitation Act, 1963', 'अनुच्छेद 115(क), परिसीमा अधिनियम, 1963', '', ''],
    c1: ['the Court of Session', 'सेशन न्यायालय', 'Section 415(3) BNSS and Article 115(b), Limitation Act', 'धारा 415(3) बीएनएसएस और अनुच्छेद 115(ख), परिसीमा अधिनियम', 'In a cheque bounce case the appellate court may order a deposit of at least 20 per cent of the fine or compensation.', 'चेक बाउंस के मामले में अपील न्यायालय जुर्माने या प्रतिकर का कम से कम 20 प्रतिशत जमा कराने का आदेश दे सकता है।'],
    c2: ['the High Court', 'उच्च न्यायालय', 'Section 415(2) BNSS and Article 115(b), Limitation Act', 'धारा 415(2) बीएनएसएस और अनुच्छेद 115(ख), परिसीमा अधिनियम', 'A prayer to suspend the sentence and for bail is usually filed with the appeal.', 'सजा निलंबित करने और जमानत की प्रार्थना प्रायः अपील के साथ ही दी जाती है।'],
    c3: ['the court to which an appeal from a conviction would have gone', 'वही न्यायालय जहाँ दोषसिद्धि की अपील जाती', 'Proviso to section 413 BNSS; Mast Ram Tiwari v. State of U.P., Full Bench, Allahabad High Court, 2018', 'धारा 413 बीएनएसएस का परंतुक; मस्त राम तिवारी बनाम उत्तर प्रदेश राज्य, पूर्णपीठ, इलाहाबाद उच्च न्यायालय, 2018', 'The section itself gives no period. Some High Courts take it as 60 days, so do not wait for the last date. The same right is there against a conviction for a lesser offence or too little compensation.', 'धारा में कोई अवधि नहीं लिखी है। कुछ उच्च न्यायालय इसे 60 दिन मानते हैं, इसलिए अंतिम तारीख की प्रतीक्षा न करें। यही अधिकार तब भी है जब दोषसिद्धि छोटे अपराध में हुई हो या प्रतिकर कम मिला हो।'],
    c4: ['the Court of Session or the High Court, depending on the case', 'मामले के अनुसार सेशन न्यायालय या उच्च न्यायालय', 'Section 419(5) BNSS; Mast Ram Tiwari, Full Bench, 2018', 'धारा 419(5) बीएनएसएस; मस्त राम तिवारी, पूर्णपीठ, 2018', "A complainant who is also the victim, as in a cheque case, can appeal under the proviso to section 413 without special leave (Celestium Financial v. A. Gnanasekaran, 2025 INSC 804). Any other complainant asks the High Court for special leave. A public servant has six months for that.", 'जो परिवादी स्वयं पीड़ित भी है, जैसे चेक के मामले में, वह धारा 413 के परंतुक में विशेष अनुमति के बिना अपील कर सकता है (सेलेस्टियम फाइनेंशियल बनाम ए. ज्ञानशेखरन, 2025 INSC 804)। कोई दूसरा परिवादी उच्च न्यायालय से विशेष अनुमति माँगता है। लोक सेवक के लिए वह अवधि छह महीने है।'],
    c5: ['the Sessions Judge or the High Court, not both', 'सेशन न्यायाधीश या उच्च न्यायालय, दोनों में नहीं', 'Sections 438 and 442 BNSS and Article 131, Limitation Act', 'धारा 438 और 442 बीएनएसएस और अनुच्छेद 131, परिसीमा अधिनियम', 'A revision does not lie against an interlocutory order.', 'अंतर्वर्ती आदेश के विरुद्ध निगरानी नहीं होती।'],
    c6: ['the High Court', 'उच्च न्यायालय', 'Section 14A, SC/ST (Prevention of Atrocities) Act, 1989', 'धारा 14A, अनुसूचित जाति और अनुसूचित जनजाति (अत्याचार निवारण) अधिनियम, 1989', 'Orders granting or refusing bail are covered too. The Act bars an appeal after 180 days, but a Full Bench of the Allahabad High Court struck that down in 2018.', 'जमानत देने या अस्वीकार करने के आदेश भी इसमें आते हैं। अधिनियम 180 दिन के बाद अपील रोकता है, पर इलाहाबाद उच्च न्यायालय की पूर्णपीठ ने 2018 में यह रोक समाप्त कर दी।'],
    c7: ['the Court of Session', 'सेशन न्यायालय', 'Section 29, Protection of Women from Domestic Violence Act, 2005', 'धारा 29, घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम, 2005', 'The Act counts from the day the order was served.', 'अधिनियम में अवधि आदेश की तामील के दिन से गिनी जाती है।'],
    f1: ['the High Court', 'उच्च न्यायालय', 'Section 19(3), Family Courts Act, 1984; Arunoday Singh v. Lee Anne Elton', 'धारा 19(3), कुटुम्ब न्यायालय अधिनियम, 1984; अरुणोदय सिंह बनाम ली ऐनी एल्टन', 'The Hindu Marriage Act says 90 days, but for a decree of the Family Court the period is 30 (Abhinav Shukla v. Neha Dixit, Lucknow Bench, 11 July 2024). There is no appeal from a decree by consent or from an interlocutory order.', 'हिंदू विवाह अधिनियम में 90 दिन लिखे हैं, पर परिवार न्यायालय की डिक्री के लिए अवधि 30 दिन है (अभिनव शुक्ला बनाम नेहा दीक्षित, लखनऊ पीठ, 11 जुलाई 2024)। सहमति की डिक्री या अंतर्वर्ती आदेश के विरुद्ध अपील नहीं होती।'],
    f2: ['the High Court', 'उच्च न्यायालय', 'Section 19(4), Family Courts Act and Article 131, Limitation Act', 'धारा 19(4), कुटुम्ब न्यायालय अधिनियम और अनुच्छेद 131, परिसीमा अधिनियम', 'This is for an order under section 144 BNSS (old section 125). Filing a revision does not by itself stop the payment.', 'यह धारा 144 बीएनएसएस (पुरानी धारा 125) के आदेश के लिए है। केवल निगरानी दायर करने से भुगतान नहीं रुकता।'],
    v1: ['the District Judge', 'जिला न्यायाधीश', 'Article 116(b), Limitation Act', 'अनुच्छेद 116(ख), परिसीमा अधिनियम', 'Whether the appeal goes to the District Judge or the High Court depends on the value of the suit.', 'अपील जिला न्यायाधीश के यहाँ जाएगी या उच्च न्यायालय में, यह वाद के मूल्यांकन पर निर्भर है।'],
    v2: ['the High Court', 'उच्च न्यायालय', 'Article 116(a), Limitation Act', 'अनुच्छेद 116(क), परिसीमा अधिनियम', 'This covers a first appeal, a second appeal and an appeal from an order, where the Code allows one.', 'इसमें प्रथम अपील, द्वितीय अपील और आदेश के विरुद्ध अपील आती है, जहाँ संहिता उसकी अनुमति देती है।'],
    v3: ['the court having power of revision', 'निगरानी का अधिकार रखने वाला न्यायालय', 'Section 115 C.P.C. and Article 131, Limitation Act', 'धारा 115 सी.पी.सी. और अनुच्छेद 131, परिसीमा अधिनियम', '', ''],
    v4: ['the same court', 'वही न्यायालय', 'Order 47 C.P.C. and Article 124, Limitation Act', 'आदेश 47 सी.पी.सी. और अनुच्छेद 124, परिसीमा अधिनियम', 'If an appeal is also being thought of, keep its last date in view. A review does not stop that time.', 'यदि अपील का भी विचार हो, तो उसकी अंतिम तारीख ध्यान में रखें। पुनर्विलोकन से वह समय नहीं रुकता।'],
    v5: ['the court that passed the decree', 'डिक्री देने वाला न्यायालय', 'Order 9 Rule 13 C.P.C. and Article 123, Limitation Act', 'आदेश 9 नियम 13 सी.पी.सी. और अनुच्छेद 123, परिसीमा अधिनियम', 'If the summons was not duly served, the time runs from the day you came to know of the decree.', 'यदि समन की विधिवत तामील नहीं हुई थी, तो अवधि उस दिन से चलती है जब आपको डिक्री का पता चला।'],
    v6: ['the same court', 'वही न्यायालय', 'Article 122, Limitation Act', 'अनुच्छेद 122, परिसीमा अधिनियम', '', ''],
    v7: ['a Division Bench of the High Court', 'उच्च न्यायालय की खंडपीठ', 'Article 117, Limitation Act', 'अनुच्छेद 117, परिसीमा अधिनियम', 'A special appeal does not lie from every order of a Single Judge. Have that checked first.', 'एकल न्यायाधीश के हर आदेश के विरुद्ध विशेष अपील नहीं होती। पहले यह जँचवा लें।'],
    s1: ["the Hon'ble Supreme Court", 'माननीय उच्चतम न्यायालय', 'Article 136 of the Constitution and Article 133(c), Limitation Act', 'संविधान का अनुच्छेद 136 और अनुच्छेद 133(ग), परिसीमा अधिनियम', 'It is 60 days in a death sentence case, and 60 days from the refusal where the High Court has refused leave or a certificate to appeal.', 'मृत्युदंड के मामले में यह 60 दिन है। जहाँ उच्च न्यायालय ने अपील की अनुमति या प्रमाणपत्र देने से इनकार किया हो, वहाँ इनकार के दिन से 60 दिन।'],
    r1: ['the Sub-Divisional Officer', 'उप जिलाधिकारी', 'Section 35(2), U.P. Revenue Code, 2006', 'धारा 35(2), उत्तर प्रदेश राजस्व संहिता, 2006', 'Mutation is for the record and for land revenue. It does not decide ownership.', 'दाखिल खारिज केवल अभिलेख और मालगुजारी के लिए है। इससे स्वामित्व तय नहीं होता।'],
    r2: ['the officer named in the Third Schedule to the Code', 'संहिता की तीसरी अनुसूची में बताया गया अधिकारी', 'Section 207(3), U.P. Revenue Code', 'धारा 207(3), उत्तर प्रदेश राजस्व संहिता', '', ''],
    r3: ['the court named in the Third Schedule to the Code', 'संहिता की तीसरी अनुसूची में बताया गया न्यायालय', 'Section 208(3), U.P. Revenue Code', 'धारा 208(3), उत्तर प्रदेश राजस्व संहिता', 'It is heard only on a substantial question of law.', 'यह केवल विधि के सारवान प्रश्न पर सुनी जाती है।'],
    r4: ['the Commissioner or the Board of Revenue, not both', 'आयुक्त या राजस्व परिषद, दोनों में नहीं', 'Section 210(3), U.P. Revenue Code', 'धारा 210(3), उत्तर प्रदेश राजस्व संहिता', 'It is for cases in which no appeal lies.', 'यह उन मामलों के लिए है जिनमें अपील नहीं होती।'],
    o1: ['the State Consumer Commission', 'राज्य उपभोक्ता आयोग', 'Section 41, Consumer Protection Act, 2019', 'धारा 41, उपभोक्ता संरक्षण अधिनियम, 2019', 'A party ordered to pay must first deposit half of the amount.', 'जिसे भुगतान का आदेश हुआ है, उसे पहले आधी राशि जमा करनी होगी।'],
    o2: ['the National Consumer Commission', 'राष्ट्रीय उपभोक्ता आयोग', 'Section 51, Consumer Protection Act, 2019', 'धारा 51, उपभोक्ता संरक्षण अधिनियम, 2019', 'This is for an order in a complaint filed before the State Commission itself. A party ordered to pay must first deposit half of the amount.', 'यह उस आदेश के लिए है जो सीधे राज्य आयोग में दायर परिवाद में हुआ हो। जिसे भुगतान का आदेश हुआ है, उसे पहले आधी राशि जमा करनी होगी।'],
    o3: ['the Real Estate Appellate Tribunal', 'रियल एस्टेट अपीलीय अधिकरण', 'Section 44(2), Real Estate (Regulation and Development) Act, 2016', 'धारा 44(2), भू-संपदा (विनियमन और विकास) अधिनियम, 2016', 'A builder must first deposit the amount payable to the allottee.', 'बिल्डर को पहले आवंटी को देय राशि जमा करनी होगी।'],
    o4: ['the High Court', 'उच्च न्यायालय', 'Section 58, Real Estate (Regulation and Development) Act, 2016', 'धारा 58, भू-संपदा (विनियमन और विकास) अधिनियम, 2016', 'Only on the grounds of a second appeal, that is, a substantial question of law.', 'केवल द्वितीय अपील के आधारों पर, यानी विधि के सारवान प्रश्न पर।'],
    o5: ['the Rent Tribunal', 'किराया अधिकरण', 'Section 35(1), U.P. Regulation of Urban Premises Tenancy Act, 2021', 'धारा 35(1), उत्तर प्रदेश नगरीय परिसर किरायेदारी विनियमन अधिनियम, 2021', 'Half of the amount payable under the order must be deposited within the time for appeal, with the Rent Tribunal or with the Rent Authority, and the proof filed with the appeal (Mohd Nasir v. Anupam Vijay, Allahabad High Court, 23 April 2026). Parts of this Act are under challenge before the Hon\'ble Supreme Court.', 'आदेश में देय राशि का आधा अपील की अवधि के भीतर किराया अधिकरण या किराया प्राधिकारी के पास जमा करना होगा और उसका प्रमाण अपील के साथ लगाना होगा (मो. नासिर बनाम अनुपम विजय, इलाहाबाद उच्च न्यायालय, 23 अप्रैल 2026)। इस अधिनियम के कुछ भाग माननीय उच्चतम न्यायालय के समक्ष चुनौती में हैं।'],
    o6: ['the High Court', 'उच्च न्यायालय', 'Section 173, Motor Vehicles Act, 1988', 'धारा 173, मोटर यान अधिनियम, 1988', 'The party ordered to pay deposits Rs. 25,000 or half the award, whichever is less. No appeal lies if the amount in dispute is below one lakh rupees.', 'जिसे भुगतान का आदेश हुआ है, वह ₹25,000 या आधी राशि, जो कम हो, जमा करता है। विवादित राशि एक लाख रुपये से कम हो, तो अपील नहीं होती।']
  };
  Calc.box('appeal', u => () => {
    const t = u.t, k = u.f('kind').value, st = k ? Calc.A[k][1] : 'o'; ['o', 'r', 'k', 'x'].forEach(x => { u.part('h' + x).hidden = x !== st; });
    u.part('copy').hidden = st !== 'o'; const d = u.date('d'), ap = st === 'o' ? u.date('ap') : null, rd = ap ? u.date('rd') : null; if (!k || !d) return;
    const o = Calc.appeal(k, d, ap, rd, u.today), a = APPEAL[k], L = u.hi ? 1 : 0;
    if (o.err) { u.err({ future: 'd', apEarly: 'ap', apFuture: 'ap', rdEarly: 'rd', rdFuture: 'rd' }[o.err], { future: t('This date cannot be after today.', 'यह तारीख आज के बाद की नहीं हो सकती।'), apEarly: t('This date is before the judgment or order. Please check it.', 'यह तारीख निर्णय या आदेश से पहले की है। कृपया जाँच लें।'), rdEarly: t('This date is before the application for the copy. Please check it.', 'यह तारीख नकल के आवेदन से पहले की है। कृपया जाँच लें।') }[o.err.replace('apFuture', 'future').replace('rdFuture', 'future')]); return; }
    const past = u.today > o.last, left = Math.round((o.last - u.today) / Calc.D);
    u.card(t('Last date', 'अंतिम तारीख'), u.long(o.last), [
      o.days + t(' days', ' दिन') + (o.excl ? t(' and ', ' और नकल के ') + o.excl + t(o.excl === 1 ? ' day for the copy.' : ' days for the copy.', ' दिन।') : t('.', '।')),
      new Date(o.last).getUTCDay() === 0 ? '!' + t('This is a Sunday. It can be filed on the next day the court is open.', 'इस दिन रविवार है। अगले दिन, जब न्यायालय खुले, दायर हो सकता है।') : '',
      past ? '!' + t('This date has passed.', 'यह तारीख बीत चुकी है।') : left === 0 ? '!' + t('This is today.', 'यह तारीख आज ही है।') : left + t(left === 1 ? ' day left.' : ' days left.', ' दिन शेष।')], true);
    u.card(t('Goes to', 'कहाँ जाएगा'), a[L], [a[2 + L]]);
    if (o.wait) u.note(t('The copy is not ready yet. Every day from the application till the day it is ready will be added to this date.', 'नकल अभी तैयार नहीं है। आवेदन के दिन से नकल तैयार होने तक का हर दिन इस तारीख में जुड़ेगा।'));
    if (o.lateCopy) u.note(t('The copy was applied for after the period had run out. The days taken for the copy are still left out of the count (India House v. Kishan N. Lalwani, 2002), but the days lost before applying for it are not. File at once.', 'नकल का आवेदन अवधि बीत जाने के बाद दिया गया। नकल में लगे दिन तब भी गिनती से बाहर रहते हैं (इंडिया हाउस बनाम किशन एन. लालवानी, 2002), पर आवेदन से पहले बीते दिन बाहर नहीं रहते। तुरंत दायर करें।'));
    if (past) u.note(t('It can still be filed, with an application to condone the delay. The reason for the delay has to be explained and supported by an affidavit, and the court may or may not accept it.', 'देरी माफ करने के आवेदन के साथ इसे अब भी दायर किया जा सकता है। देरी का कारण शपथपत्र के साथ बताना होगा। न्यायालय उसे स्वीकार कर भी सकता है और नहीं भी।'));
    if (a[4 + L]) u.note(a[4 + L]);
  });

  const sunday = (u, x) => new Date(x).getUTCDay() === 0 ? '!' + u.t('This is a Sunday. File before it.', 'इस दिन रविवार है। इससे पहले दायर करें।') : '';
  const left = (u, x) => { const n = Math.round((x - u.today) / Calc.D); return n < 0 ? '!' + u.t('This date has passed.', 'यह तारीख बीत चुकी है।') : n === 0 ? '!' + u.t('This is today.', 'यह तारीख आज ही है।') : n + u.t(n === 1 ? ' day left.' : ' days left.', ' दिन शेष।'); };

  Calc.box('consumer', u => () => {
    const t = u.t, k = u.f('kind').value, d = u.date('d'), price = Calc.num(u.f('price').value); ['o', 'g', 's', 'r', 'p'].forEach(x => { u.part('h' + x).hidden = x !== (k || 'o'); });
    if (isNaN(price)) { u.err('price', t('Please write only the price in figures.', 'कृपया केवल अंकों में कीमत लिखें।')); return; }
    if (!k || !d) return; const o = Calc.consumer(d, price, u.today);
    if (o.err && k === 'p') { u.note(t('The promised date has not come yet. The two years begin only when possession is not given on that date.', 'तय तारीख अभी नहीं आई है। उस तारीख पर कब्ज़ा न मिलने पर ही दो वर्ष शुरू होते हैं।')); return; }
    if (o.err) { u.err('d', t('This date cannot be after today.', 'यह तारीख आज के बाद की नहीं हो सकती।')); return; }
    const past = u.today > o.last;
    u.card(t('File the complaint on or before', 'परिवाद इस तारीख तक दायर करें'), u.long(o.last), [t('Two years. Section 69, Consumer Protection Act, 2019.', 'दो वर्ष। धारा 69, उपभोक्ता संरक्षण अधिनियम, 2019।'), sunday(u, o.last), left(u, o.last)], true);
    if (k === 'p') u.note(t('As long as possession is not given, the wrong is treated as continuing, so a complaint after this date is usually still in time. Once possession is taken, or the money is refunded, this no longer helps. It is safer to file within the date shown.', 'जब तक कब्ज़ा नहीं मिलता, इसे जारी रहने वाली चूक माना जाता है। इसलिए इस तारीख के बाद का परिवाद भी प्रायः समय के भीतर माना जाता है। कब्ज़ा ले लेने या पैसा वापस मिल जाने के बाद यह आधार नहीं रहता। दिखाई गई तारीख के भीतर दायर करना अधिक सुरक्षित है।'));
    else if (past) u.note(t('It can still be filed, with an application explaining the delay. The Commission will take it up only if it finds the reason sufficient, and it has to record its reasons.', 'देरी का कारण बताने वाले आवेदन के साथ इसे अब भी दायर किया जा सकता है। आयोग कारण पर्याप्त पाए, तभी इसे सुनेगा, और उसे अपने कारण लिखने होते हैं।'));
    if (o.forum) u.card(t('Goes to', 'कहाँ जाएगा'), { d: t('District Consumer Commission', 'जिला उपभोक्ता आयोग'), s: t('State Consumer Commission', 'राज्य उपभोक्ता आयोग'), n: t('National Consumer Commission', 'राष्ट्रीय उपभोक्ता आयोग') }[o.forum], [{ d: t('Price paid up to ₹50 lakh.', 'चुकाई गई कीमत ₹50 लाख तक।'), s: t('Price paid above ₹50 lakh and up to ₹2 crore.', 'चुकाई गई कीमत ₹50 लाख से अधिक और ₹2 करोड़ तक।'), n: t('Price paid above ₹2 crore.', 'चुकाई गई कीमत ₹2 करोड़ से अधिक।') }[o.forum], t('It can be filed where you live or work.', 'इसे वहाँ दायर किया जा सकता है जहाँ आप रहते या काम करते हैं।')]);
  });

  Calc.box('reply', u => () => {
    const t = u.t, k = u.f('kind').value, d = u.date('d'); if (!k || !d) return; const o = Calc.reply(k, d, u.today);
    if (o.err) { u.err('d', t('This date cannot be after today.', 'यह तारीख आज के बाद की नहीं हो सकती।')); return; }
    u.card(t('File the written statement on or before', 'लिखित कथन इस तारीख तक दाखिल करें'), u.long(o.first), [t('30 days from the day you received it.', 'मिलने के दिन से 30 दिन।'), sunday(u, o.first), left(u, o.first)], true);
    u.card(t('With the leave of the court, up to', 'न्यायालय की अनुमति से, इस तारीख तक').replace(k === 'u' ? t('the court', 'न्यायालय') : '\u0000', t('the Commission', 'आयोग')), u.long(o.last), [o.max + t(' days in all. ', ' दिन कुल। ') + { c: t('Order VIII Rule 1, Code of Civil Procedure.', 'आदेश 8 नियम 1, सिविल प्रक्रिया संहिता।'), m: t('Order VIII Rule 1, as it applies to commercial suits.', 'आदेश 8 नियम 1, जैसा वाणिज्यिक वादों पर लागू है।'), u: t('Section 38, Consumer Protection Act, 2019.', 'धारा 38, उपभोक्ता संरक्षण अधिनियम, 2019।') }[k], u.today > o.first ? left(u, o.last) : '']);
    if (u.today > o.first || k !== 'u') u.note({ c: t('After 30 days the reason for the delay has to be explained. After 90 days the court may still accept it, but only in an exceptional case (Kailash v. Nanhku, 2005).', '30 दिन के बाद देरी का कारण बताना होता है। 90 दिन के बाद भी न्यायालय उसे स्वीकार कर सकता है, पर केवल असाधारण मामले में (कैलाश बनाम नन्हकू, 2005)।'), m: t('After 120 days the right is lost and the court cannot extend the time (SCG Contracts v. K.S. Chamankar, 2019). For the days after the first 30, costs may be ordered.', '120 दिन के बाद यह अधिकार समाप्त हो जाता है और न्यायालय समय नहीं बढ़ा सकता (एससीजी कॉन्ट्रैक्ट्स बनाम के.एस. चमनकर, 2019)। पहले 30 दिन के बाद के लिए खर्चा देने का आदेश हो सकता है।'), u: '' }[k] || t('Ask for the extra 15 days before the 30 days are over.', '30 दिन पूरे होने से पहले अतिरिक्त 15 दिन की माँग करें।'));
    if (k === 'u') u.note(t('After 45 days the Commission has no power to accept it (New India Assurance v. Hilli Multipurpose, 2020). The days run from receipt of the notice with a copy of the complaint. If the copy did not come with it, say so in writing at once.', '45 दिन के बाद उसे स्वीकार करने की शक्ति आयोग को नहीं है (न्यू इंडिया एश्योरेंस बनाम हिल्ली मल्टीपर्पज़, 2020)। दिन परिवाद की प्रति सहित नोटिस मिलने से गिने जाते हैं। प्रति साथ न आई हो, तो तुरंत लिखित में बताएँ।'));
    if (u.today > o.last && k === 'c') u.note(t('File it at once, with an application to condone the delay and an affidavit.', 'देरी माफ करने के आवेदन और शपथपत्र के साथ इसे तुरंत दाखिल करें।'));
  });

  Calc.box('interest', u => () => {
    const t = u.t, v = k => Calc.num(u.f(k).value), from = u.date('from'), upto = u.date('upto') || u.today, F = ['sum', 'rate', 'a0', 'a1', 'a2', 'a3'];
    for (let i = 1; i < 4; i++) u.part('p' + i).hidden = !(v('a' + (i - 1)) && u.date('d' + (i - 1))) && !u.f('a' + i).value;
    const bad = F.filter(k => isNaN(v(k))); if (bad.length) { bad.forEach(k => u.err(k, t('Please write only figures.', 'कृपया केवल अंक लिखें।'))); return; }
    if (from && from > upto) { u.err('upto', t('This date is before the money became due. Please check both dates.', 'यह तारीख रकम बकाया होने से पहले की है। कृपया दोनों तारीखें जाँच लें।')); return; }
    if (!v('sum') || !v('rate') || !from) return;
    const pays = []; let stop = false;
    for (let i = 0; i < 4; i++) { const amt = v('a' + i), d = u.date('d' + i); if (!amt) continue; if (!d) { u.err('d' + i, t('Give the date of this payment.', 'इस भुगतान की तारीख भरें।')); stop = true; } else if (d < from) { u.err('d' + i, t('This is before the money became due. Take it off the amount due instead.', 'यह रकम बकाया होने से पहले की है। इसे ऊपर की बकाया रकम में से घटा दें।')); stop = true; } else if (d > upto) { u.err('d' + i, t('This is after the date up to which you are calculating.', 'यह उस तारीख के बाद की है, जिस तक का हिसाब हो रहा है।')); stop = true; } else pays.push({ amt, d }); }
    if (stop) return;
    const yearly = v('rate') * (u.f('per').value === 'm' ? 12 : 1), n = +u.f('n').value, q = { sum: v('sum'), rate: yearly, from, upto, pays, n }, o = Calc.interest(q), c = Calc.compound(q);
    const R = String(Math.round(yearly * 1e4) / 1e4), P = Math.round(q.sum * 100) / 100, amt = '₹' + P.toLocaleString('en-IN'), days = x => x + ' ' + t(x === 1 ? 'day' : 'days', 'दिन');
    const every = { 1: t('year', 'वर्ष'), 2: t('six months', 'छह महीने'), 4: t('three months', 'तीन महीने'), 12: t('month', 'महीने') }[n];
    const due = (label, x) => x.over > .5 ? u.card(label, u.rs(0), [t('Everything has been paid. Paid in excess: ', 'पूरी रकम चुक गई है। अधिक भुगतान: ') + u.rs(x.over) + t('.', '।')], true)
      : u.card(label, u.rs(x.balance), x.balance > .5 ? [t('Interest for each further day: ', 'आगे के हर दिन का ब्याज: ') + u.rs(x.daily) + t('.', '।')] : [], true);
    u.card(t('Simple interest up to ', 'साधारण ब्याज, ') + u.day(upto) + t('', ' तक'), u.rs(o.total), [days(o.days) + t(' at ', ', ') + R + t('% a year.', '% वार्षिक की दर से।'), pays.length ? t('Worked out by the formula on the principal left after each payment.', 'हर भुगतान के बाद बचे मूलधन पर इसी सूत्र से निकाला गया।') : amt + ' × ' + R + ' × ' + o.days + ' ÷ (100 × 365) = ' + u.rs(o.total)]);
    due(t('Total due with simple interest', 'साधारण ब्याज सहित कुल देय'), o);
    const cd = u.card(t('Compound interest up to ', 'चक्रवृद्धि ब्याज, ') + u.day(upto) + t('', ' तक'), u.rs(c.total), [t('Interest added to the principal every ', 'ब्याज हर ') + every + t('. Completed periods: ', ' में मूलधन में जोड़ा गया। पूरी हुई अवधियाँ: ') + c.periods + (c.left ? t(', and ', ', और ') + days(c.left) : '') + t('.', '।')]);
    if (pays.length) u.add(cd, 'small', '', t('Worked out by the formula on the balance left after each payment.', 'हर भुगतान के बाद बची रकम पर इसी सूत्र से निकाला गया।'));
    else {
      const whole = q.sum * Math.pow(1 + yearly / 100 / n, c.periods);
      if (c.periods) { const w = u.add(cd, 'small', '', amt + ' × (1 + ' + R + ' ÷ ' + (n === 1 ? '100' : '(100 × ' + n + ')') + ')'); u.add(w, 'sup', '', String(c.periods)); w.append(' = ' + u.rs(whole)); }
      if (c.left) u.add(cd, 'small', '', t('For the last ', 'अंतिम ') + days(c.left) + ': ' + u.rs(whole) + ' × ' + R + ' × ' + c.left + ' ÷ (100 × 365) = ' + u.rs(c.balance - whole));
    }
    due(t('Total due with compound interest', 'चक्रवृद्धि ब्याज सहित कुल देय'), c);
    if (o.total > c.total + .5) u.note(t('Simple interest is counted on the actual days and compound interest on completed periods. For a short time the simple interest can therefore come a little higher.', 'साधारण ब्याज वास्तविक दिनों पर और चक्रवृद्धि ब्याज पूरी हुई अवधियों पर गिना जाता है। इसलिए कम समय में साधारण ब्याज थोड़ा अधिक आ सकता है।'));
    if (pays.length) u.note(t('Each payment has been set first against the interest due on that day and then against the principal. This is the ordinary rule when nothing else was agreed.', 'हर भुगतान पहले उस दिन तक के ब्याज में और फिर मूलधन में घटाया गया है। कुछ और तय न हुआ हो, तो सामान्य नियम यही है।'));
    if (yearly > 24) u.note(t('This rate is above 24 per cent a year. A court may not allow it in full.', 'यह दर 24 प्रतिशत वार्षिक से अधिक है। हो सकता है न्यायालय इसे पूरा न दे।'));
  });
}
