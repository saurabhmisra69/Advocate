/* Readers' comments. A comment reaches the chambers first; only those marked Keep are shown. */
(() => {
  const $ = i => document.getElementById(i), hi = () => document.documentElement.lang === 'hi';
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const M = ['January February March April May June July August September October November December', 'जनवरी फरवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'].map(x => x.split(' '));
  const day = d => { const p = d.split('-'); return p.length === 3 ? +p[2] + ' ' + M[+hi()][p[1] - 1] + ' ' + p[0] : ''; };
  const load = () => Promise.resolve([]);
  const card = (c, line) => {
    const li = el('li'), w = el('div', 'cmw'), d = el('div');
    d.append(el('b', '', c.name), line); w.append(el('i', '', [...c.name][0].toUpperCase()), d); li.append(w, el('p', '', c.text)); return li;
  };

  // Under an article: the comments on it, and the form.
  const box = $('cm');
  if (box) {
    const slug = box.dataset.slug, t = $('cm-t'), n = $('cm-n'), b = box.querySelector('button');
    // The Google form is gone. Until the new system is ready, a comment goes by WhatsApp.
    b.textContent = hi() ? 'टिप्पणी व्हाट्सऐप पर भेजें' : 'Send the comment on WhatsApp'; b.classList.add('wa');
    t.oninput = () => { $('cm-c').textContent = t.value.length + ' / 1000'; };
    $('cm-f').onsubmit = e => {
      e.preventDefault();
      const tidy = v => v.replace(/[|\t]/g, ' ').replace(/\s+/g, ' ').trim(), name = tidy(n.value), text = tidy(t.value), bad = name.length < 2 ? n : text.length < 5 ? t : null;
      $('cm-ok').hidden = $('cm-x').hidden = true;
      $('cm-e1').hidden = bad !== n; $('cm-e2').hidden = bad !== t;
      if (bad) { bad.focus(); return; }
      if ($('cm-h').value) return; // filled only by machines
      const u = 'https://wa.me/919554931312?text=' + encodeURIComponent((hi() ? 'लेख पर टिप्पणी: ' : 'Comment on the article: ') + document.querySelector('h1').textContent.trim() + '\n' + text + '\n' + name);
      const k = el('a', '', hi() ? 'यहाँ दबाएँ' : 'tap here'); k.href = u; k.target = '_blank'; k.rel = 'noopener';
      $('cm-ok').replaceChildren(hi() ? 'टिप्पणी व्हाट्सऐप में लिख दी गई है। कृपया वहाँ भेजें का बटन दबाएँ। व्हाट्सऐप न खुले तो ' : 'Your comment is written in WhatsApp. Please press Send there. If WhatsApp did not open, ', k, hi() ? '।' : '.');
      $('cm-ok').hidden = false; window.open(u, '_blank', 'noopener');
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
