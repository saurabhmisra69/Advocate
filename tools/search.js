/* Search on Home and Articles. Built by tools/build.py into /search.js: the items come from the article cards and the
   FAQ in tools/site.html, the words from tools/search-words.txt. It runs on the page: nothing typed is saved or sent.
   A word is tried as typed, then by sound (jamanat, zamanat, jamaanat), then with one or two letters wrong. */
const SiteSearch = (() => {
  const DATA = /*DATA*/{ items: [], groups: [] };
  const NAG = /[\u0900-\u097f]/;
  // One spelling for the ways the same Hindi letters are written.
  const clean = s => s.normalize('NFKD').toLowerCase().replace(/[\u093c\u200b-\u200d]/g, '').replace(/\u0901/g, '\u0902')
    .replace(/[\u0928\u092e\u0919\u091e\u0923]\u094d(?=[\u0915-\u092e])/g, '\u0902').replace(/[\u0300-\u036f'’.]/g, '')
    .replace(/[०-९]/g, d => d.charCodeAt(0) - 0x966).replace(/[^a-z0-9\u0900-\u097f]+/g, ' ').trim()
    .replace(/\b(498|41|143|13)\s([ab])\b/g, '$1$2');
  // The sound of a word typed in English letters.
  const heard = new Map(), sound = w => { let s = heard.get(w); if (s === undefined) heard.set(w, s = sound1(w)); return s; };
  const sound1 = w => /\d/.test(w) || NAG.test(w) ? w : w.replace(/ph/g, 'f').replace(/w/g, 'v').replace(/z/g, 'j').replace(/x/g, 'ks')
    .replace(/chh?/g, 'C').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k').replace(/sh/g, 's').replace(/([kgtdbj])h/g, '$1')
    .replace(/ee|ea|ie|y|e/g, 'i').replace(/oo|ou|u|o/g, 'u').replace(/a+/g, 'a').replace(/(.)\1+/g, '$1').replace(/(.{3,})[ah]$/, '$1');
  const STOP = new Set(clean(`a an the of in on at to for from by with and or is are was am be been do does did can could should would will_ my me i we our you your he she his her
    it its this that what which who whom how when where why if not no have has had get got give given take make want need please help about after before under against file filed
    ka ke ki ko se me mein mai main par pe hai hain he ho hoga hogi tha thi the kya kaise kese kaisa kaun kon kab kahan kaha kyu kyon kis kisi kitna kitne kitni agar to bhi hi aur ya
    mera mere meri mujhe mujhko hum hame hamara hamare hamari apna apne apni uska uski uske unka unki iska iski ye yeh wo woh vo koi kuch sab bahut nahi nahin nhi na mat
    karana karani karane karwana karwani karwane karvana karvani karwa kara karaye karaya karaen kar karna karne karo kare karen karein karta karti karte kiya kiye karu karun kr krna raha rahi rahe gaya gayi gaye diya di diye dena dene deta deti dete lena lene liya le de
    chahiye chahte chahta sakta sakti sakte hota hoti hote hua hui hue hone jaye jata jati jaata batao bataye bataiye bata sir ji plz pls sahab
    का के की को से में पर है हैं हो होगा होगी था थी थे क्या कैसे कैसा कौन कब कहाँ क्यों किस किसी कितना कितने कितनी अगर तो भी ही और या मेरा मेरे मेरी मुझे हम हमें हमारा हमारे हमारी अपना अपने अपनी
    उसका उसकी उसके इसका ये यह वह वो कोई कुछ सब बहुत नहीं न मत कराना करानी कराने करवाना करवानी करवाने कर करना करने करें करे करता करती करते किया किए रहा रही रहे गया गई गए दिया दी दिए देना देने देता देती लेना लिया ले दे चाहिए सकता सकती सकते होता होती हुआ हुई होने जाए जाता बताएं बताइए`).split(' '));
  STOP.delete('will'); STOP.delete('will_');
  // Letters wrong, left out, extra or swapped; stops at the limit.
  const near = (a, b, lim) => {
    if (Math.abs(a.length - b.length) > lim) return 9;
    let p2, p = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const c = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
        low = Math.min(low, c[j]);
      }
      if (low > lim) return 9; p2 = p; p = c;
    }
    return p[b.length];
  };
  const words = [], phrases = [], byWord = new Map(), bySound = new Map();
  const add = (m, k, v) => { const a = m.get(k); a ? a.includes(v) || a.push(v) : m.set(k, [v]); };
  DATA.groups.forEach((g, n) => g[2].split(',').forEach(x => {
    const t = clean(x).split(' '); if (!t[0]) return;
    if (t.length > 1) { phrases.push([t, t.filter(w => !STOP.has(w)), n]); return; }
    add(byWord, t[0], n); if (t[0].length > 3) add(bySound, sound(t[0]), n); words.push(t[0]);
  }));
  const sounds = [...bySound.keys()];
  DATA.items.forEach(it => { it.set = new Set(clean(it.k).split(' ').filter(w => w.length > 2 && !STOP.has(w))); });
  const same = (q, w, last) => q === w || (last && q.length > 2 && w.startsWith(q)) ||
    (w.length > 3 && q.length > 3 && !/\d/.test(w + q) && (sound(q) === sound(w) || (NAG.test(w) && NAG.test(q) && (q.startsWith(w) || w.startsWith(q)))));
  const groupsFor = (q, last) => {
    let r = byWord.get(q); if (r) return r;
    if (/^\d/.test(q)) return [];
    const from = (list, map, test) => { const o = []; for (const w of list) if (test(w)) for (const n of map.get(w)) o.includes(n) || o.push(n); return o; };
    if (q.length > 3 && (r = bySound.get(sound(q)))) return r;
    if (NAG.test(q) && q.length > 3 && (r = from(words, byWord, w => w.length > 3 && NAG.test(w) && (q.startsWith(w) || w.startsWith(q)))).length) return r;
    if (last && q.length > 2 && (r = from(words, byWord, w => w.startsWith(q))).length) return r;
    if (last && q.length > 3 && !NAG.test(q) && (r = from(sounds, bySound, w => w.startsWith(sound(q)))).length) return r;
    if (q.length < 6) return [];
    const s = sound(q), lim = q.length > 8 ? 2 : 1;
    let best = lim + 1, o = [];
    for (const w of NAG.test(q) ? words : sounds) {
      if (w[0] !== s[0] || w.length < 4) continue;
      const d = near(s, w, lim); if (d > lim || d > best) continue;
      if (d < best) { best = d; o = []; }
      for (const n of (NAG.test(q) ? byWord : bySound).get(w)) o.includes(n) || o.push(n);
    }
    return o;
  };
  const find = text => {
    const all = clean(text).split(' ').filter(Boolean), score = new Map(), hit = new Map();
    if (!all.length) return null;
    if (all.length > 2 && all[0] === 'will') all.shift();   // "Will I get bail" is not about a will
    const used = new Set();
    const main = all.map((w, i) => [w, i]).filter(x => !STOP.has(x[0])), end = all.length - 1;
    for (const [t, core, n] of phrases) {
      let at = null, v = 1 + t.length * .8;
      for (let i = 0; i + t.length <= all.length && !at; i++) if (t.every((w, j) => same(all[i + j], w, i + j === end && all[i + j].length > 2))) at = t.map((_, j) => i + j);
      // The main words of a phrase also count in another order, or with a word or two between them.
      if (!at && core.length > 1) for (let i = 0; i < main.length && !at; i++) {
        const win = main.slice(i, i + core.length + 2), got = core.map(w => (win.find(x => same(x[0], w, false)) || [])[1]);
        if (got.every(x => x !== undefined) && new Set(got).size === core.length) { at = got; v = .8 + core.length * .7; }
      }
      if (at) { hit.set(n, Math.max(hit.get(n) || 0, v)); at.forEach(i => { if (!STOP.has(all[i])) used.add(i); }); }
    }
    const rest = []; let asked = 0;
    all.forEach((q, i) => {
      const last = i === all.length - 1;
      if (STOP.has(q) && !byWord.has(q)) return;
      asked++; rest.push([q, last]);
      if (q.length < 2) return;
      const g = groupsFor(q, last && !/\s$/.test(text));
      g.forEach(n => hit.set(n, (hit.get(n) || 0) + (used.has(i) ? .5 : 1) / (g.length > 3 ? 1.6 : 1)));
    });
    hit.forEach((v, n) => { const [weak, ids] = DATA.groups[n]; ids.forEach((id, r) => score.set(id, (score.get(id) || 0) + v * (weak ? .35 : 1) * (1 - Math.min(r, 5) * .13))); });
    // A word in an article's or a question's own text also counts, so a new article is found before its words are added above.
    for (const [q, last] of rest) {
      const m = DATA.items.filter(it => it.set.has(q) || (q.length > 3 && !/^\d/.test(q) && [...it.set].some(w => w.startsWith(q))));
      if (m.length && m.length <= 14) m.forEach(it => score.set(it.id, score.has(it.id) ? score.get(it.id) + .06 : .12 + .2 / m.length));
    }
    if (!asked) return null;
    const top = Math.max(0, ...score.values());
    return DATA.items.filter(it => (score.get(it.id) || 0) > Math.max(top * .3, .1)).sort((a, b) => score.get(b.id) - score.get(a.id));
  };
  return { find, items: DATA.items };
})();
if (typeof module !== 'undefined') module.exports = SiteSearch;
if (typeof document !== 'undefined') document.querySelectorAll('.ss').forEach(box => {
  const hi = document.documentElement.lang === 'hi', $ = s => box.querySelector(s), inp = $('input'), out = $('.sr'), say = $('.sv');
  const T = hi ? { a: 'लेख', q: 'प्रश्न', p: 'कार्यक्षेत्र', g: 'पृष्ठ', more: n => 'बाकी ' + n + ' भी देखें', n: n => n + ' परिणाम', none: 'इस शब्द से कुछ नहीं मिला। दूसरा शब्द लिखकर देखें, या यहाँ से चुनें:', sug: 'इस विषय पर लेख का सुझाव दें' }
    : { a: 'Article', q: 'Question', p: 'Area of practice', g: 'Page', more: n => 'Show ' + n + ' more', n: n => n + (n === 1 ? ' result' : ' results'), none: 'Nothing was found for this. Try another word, or choose from here:', sug: 'Suggest this topic for an article' };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const row = it => {
    const a = el('a'), v = hi ? it.hi : it.en; a.href = it.u[hi ? 1 : 0];
    a.append(el('small', '', T[it.t] + (v[2] ? ' · ' + v[2] : '')), el('b', '', v[0])); if (v[1]) a.append(el('span', '', v[1]));
    const li = el('li'); li.append(a); return li;
  };
  let tm;
  const close = () => { out.hidden = true; inp.setAttribute('aria-expanded', 'false'); };
  const show = () => {
    const r = SiteSearch.find(inp.value); out.textContent = '';
    if (!r || inp.value.trim().length < 2) { close(); say.textContent = ''; return; }
    const ul = el('ul'); out.append(ul);
    if (r.length) {
      r.slice(0, 5).forEach(x => ul.append(row(x)));
      if (r.length > 5) { const b = el('button', '', T.more(r.length - 5)); b.type = 'button'; b.onclick = () => { b.remove(); const f = r.slice(5).map(row); ul.append(...f); f[0].firstChild.focus(); }; out.append(b); }
    } else {
      out.prepend(el('p', '', T.none));
      SiteSearch.items.filter(x => x.t === 'p').slice(0, 8).forEach(x => ul.append(row(x)));
      const a = el('a', 'sg', T.sug); a.href = (hi ? '/articles/hi/' : '/articles/') + '#tq'; out.append(a);
    }
    out.hidden = false; inp.setAttribute('aria-expanded', 'true');
    clearTimeout(tm); tm = setTimeout(() => { say.textContent = r.length ? T.n(r.length) : T.none; }, 500);
  };
  inp.addEventListener('input', show); inp.addEventListener('focus', () => { if (out.hidden) show(); });
  box.addEventListener('submit', e => { e.preventDefault(); show(); const a = out.querySelector('a'); if (a) a.focus(); });
  box.addEventListener('keydown', e => {
    const a = [...out.querySelectorAll('a,button')], i = a.indexOf(document.activeElement);
    if (e.key === 'Escape') { close(); inp.focus(); close(); }
    else if (e.key === 'ArrowDown' && !out.hidden && a.length) { e.preventDefault(); a[Math.min(i + 1, a.length - 1)].focus(); }
    else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (i ? a[i - 1] : inp).focus(); }
  });
  document.addEventListener('pointerdown', e => { if (!box.contains(e.target)) close(); });
});
