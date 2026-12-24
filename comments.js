/* Readers' comments. A comment reaches the chambers first; only those marked Keep are shown. */
(() => {
  const G = 'https://docs.google.com/', $ = i => document.getElementById(i), hi = () => document.documentElement.lang === 'hi';
  const LIST = window.CM_TEST || G + 'spreadsheets/d/e/2PACX-1vRyCD0TQOgrVg861R1VYckY9Ih_SNFrj5V9-AtAalFbHTaQyq2EMcvt6NcX4MHrupM0fWkXbhZAysuf/pub?gid=777001&single=true&output=tsv';
  const FORM = G + 'forms/d/e/1FAIpQLSfF2mIHfyFE1KhW2zbUVC_w52XBHhCmzE39mhDPtov-gheDVw/formResponse';
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const M = ['January February March April May June July August September October November December', 'जनवरी फरवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'].map(x => x.split(' '));
  const day = d => { const p = d.split('-'); return p.length === 3 ? +p[2] + ' ' + M[+hi()][p[1] - 1] + ' ' + p[0] : ''; };
  const load = () => fetch(LIST, { credentials: 'omit' }).then(r => r.ok ? r.text() : '').then(x => /^\s*</.test(x) ? [] :
    x.split(/\r?\n/).slice(1).map(l => l.split('\t')).filter(c => /^[a-z0-9-]+$/.test(c[1] || '') && (c[4] || '').trim())
      .map(c => ({ slug: c[1], date: c[2], name: c[3].trim().slice(0, 60), text: c[4].trim().slice(0, 1000) }))).catch(() => []);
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
      try {
        await fetch(FORM, { method: 'POST', mode: 'no-cors', credentials: 'omit', body: new URLSearchParams({ 'entry.1168879194': 'Comment | ' + slug + ' | ' + name + ' | ' + text }) });
        t.value = ''; $('cm-c').textContent = '0 / 1000'; $('cm-ok').hidden = false;
      } catch (x) { $('cm-x').hidden = false; }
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
})();
