/* Readers' comments and suggested topics. Each reaches the chambers first; only those approved are shown.
   API is the address of the Google Apps Script in tools/google/Code.gs. */
(() => {
  const API = window.READERS_API || 'https://script.google.com/macros/s/AKfycbxQm42yAtfJrLX5lIxHqTLveQyZuDbf14migVHeCxEORO4WGyDyRhDqoR8JYegIX02Yhw/exec';
  const $ = i => document.getElementById(i), hi = () => document.documentElement.lang === 'hi';
  const send = async d => { // true only when the entry has been saved
    const stop = new AbortController(), w = setTimeout(() => stop.abort(), 25000);
    try { const r = await fetch(API, { method: 'POST', credentials: 'omit', signal: stop.signal, body: JSON.stringify({ ...d, lang: hi() ? 'hi' : 'en' }) }); return await r.json(); }
    catch (x) { return { ok: false }; } finally { clearTimeout(w); }
  };
  let got; const list = () => got = got || fetch(API, { credentials: 'omit' }).then(r => r.json()).catch(() => ({}));
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const M = ['January February March April May June July August September October November December', 'जनवरी फरवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'].map(x => x.split(' '));
  const day = d => { const p = d.split('-'); return p.length === 3 ? +p[2] + ' ' + M[+hi()][p[1] - 1] + ' ' + p[0] : ''; };
  const load = () => list().then(x => x.comments || []);
  const card = (c, line) => {
    const li = el('li'), w = el('div', 'cmw'), d = el('div');
    d.append(el('b', '', c.name), line); w.append(el('i', '', [...c.name][0].toUpperCase()), d); li.append(w, el('p', '', c.text)); return li;
  };

  // Under an article: the comments on it, and the form.
  const box = $('cm');
  if (box) {
    const slug = box.dataset.slug, t = $('cm-t'), n = $('cm-n'), b = box.querySelector('button');
    load().then(a => { a = a.filter(c => c.slug === slug); if (!a.length) return; a.forEach(c => $('cm-l').append(card(c, el('small', '', day(c.date))))); $('cm-0').hidden = true; });
    t.oninput = () => { $('cm-c').textContent = t.value.length + ' / 1000'; };
    $('cm-f').onsubmit = async e => {
      e.preventDefault();
      const tidy = v => v.replace(/[|\t]/g, ' ').replace(/\s+/g, ' ').trim(), name = tidy(n.value), text = tidy(t.value), bad = name.length < 2 ? n : text.length < 5 ? t : null;
      $('cm-ok').hidden = $('cm-x').hidden = true;
      $('cm-e1').hidden = bad !== n; $('cm-e2').hidden = bad !== t;
      if (bad) { bad.focus(); return; }
      if ($('cm-h').value) return; // filled only by machines
      b.disabled = true;
      const r = await send({ kind: 'comment', slug, name, text });
      if (r.ok) { t.value = ''; $('cm-c').textContent = '0 / 1000'; $('cm-ok').hidden = false; } else $('cm-x').hidden = false;
      b.disabled = false;
    };
  }

  // Home page: approved comments, below the article cards.
  const home = $('rc');
  if (home) {
    let all = [];
    const draw = () => {
      const l = $('rc-l'); l.textContent = '';
      all.slice(0, 9).forEach(c => {
        const a = document.querySelector('.cards a.al[href*="/articles/' + c.slug + '/"]'); if (!a) return;
        const s = el('small'), k = el('a', '', a.textContent); k.href = a.href; s.append(k); l.append(card(c, s));
      });
      home.hidden = !l.children.length;
    };
    const go = () => load().then(a => { all = a; draw(); new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); });
    if (window.IntersectionObserver) { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { o.disconnect(); go(); } }, { rootMargin: '600px' }); o.observe(document.querySelector('.cards')); } else go();
  }

  // Articles page and Home: the topic box, and the approved topics.
  const f = $('tq');
  if (f) {
    const K = ['text', 'name', 'city', 'email'], home = document.body.dataset.at === 'home', b = f.querySelector('button');
    list().then(x => {
      const a = x.topics || []; if (!a.length) return;
      a.slice(0, home ? 5 : 60).forEach(y => {
        const li = el('li'); li.append(el('b', '', y.text), el('small', '', hi() ? 'सुझाव: ' + y.name + ', ' + y.city : 'Suggested by ' + y.name + ', ' + y.city));
        if (/^[a-z0-9-]+$/.test(y.article)) { const k = el('a', '', hi() ? 'लेख आ गया है: पढ़ें' : 'Article posted: read it'); k.href = '/articles/' + y.article + '/' + (hi() ? 'hi/' : ''); li.append(el('br'), k); }
        $('tl-u').append(li);
      });
      $('tl-m').hidden = !(home && a.length > 5); $('tl').hidden = false;
    });
    f.onsubmit = async e => {
      e.preventDefault(); const d = { kind: 'topic', agree: $('tq-agree').checked, trap: $('tq-trap').value };
      K.forEach(k => d[k] = $('tq-' + k).value.replace(/\s+/g, ' ').trim());
      const bad = { text: d.text.length < 4, name: d.name.length < 2, city: d.city.length < 2, email: !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/.test(d.email), agree: !d.agree };
      const show = () => { let one; [...K, 'agree'].forEach(k => { $('tq-e-' + k).hidden = !bad[k]; $('tq-' + k).setAttribute('aria-invalid', !!bad[k]); if (bad[k]) one = one || $('tq-' + k); }); if (one) one.focus(); return one; };
      $('tq-ok').hidden = $('tq-x').hidden = true; if (show()) return;
      b.disabled = true; const r = await send(d); b.disabled = false;
      if (r.ok) { K.forEach(k => $('tq-' + k).value = ''); $('tq-agree').checked = false; $('tq-ok').hidden = false; $('tq-ok').scrollIntoView({ block: 'center' }); return; }
      if (r.e in bad) { bad[r.e] = true; show(); return; }
      $('tq-w').href = 'https://wa.me/919554931312?text=' + encodeURIComponent((hi() ? 'लेख के लिए विषय का सुझाव: ' : 'Suggested topic for an article: ') + d.text + '\n' + d.name + ', ' + d.city); $('tq-x').hidden = false;
    };
  }
})();
