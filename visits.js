/* Counts visits anonymously through GoatCounter. No cookies. Never sends what a visitor types. */
(() => {
  const code = 'saurabhmisra';
  if (location.hostname !== 'saurabhmisra.in') return;
  const queue = [];
  const send = v => window.goatcounter && window.goatcounter.count ? window.goatcounter.count(v) : queue.push(v);
  const event = name => send({ path: name, title: name, event: true });
  window.goatcounter = { no_onload: true, endpoint: 'https://' + code + '.goatcounter.com/count' };

  // Page visits. The home page holds several sections, each counted by its own name.
  const parts = [...document.querySelectorAll('main section.page[data-p]')].map(s => s.dataset.p);
  let last = '';
  const visit = () => {
    let path = location.pathname, title = document.title;
    if (parts.length) {
      const h = location.hash.slice(1), p = parts.includes(h) ? h : 'home';
      path = p === 'home' ? '/' : '/' + p;
      title = p.charAt(0).toUpperCase() + p.slice(1);
    }
    if (path === last) return;
    last = path;
    send({ path, title });
  };
  visit();
  if (parts.length) addEventListener('hashchange', visit);

  // WhatsApp taps, phone and email taps, article downloads.
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.hasAttribute('download')) event('download ' + location.pathname.replace(/^\/articles\//, '').replace(/\/$/, ''));
    else if (a.href.startsWith('https://wa.me/')) event('whatsapp tap');
    else if (a.protocol === 'tel:') event('phone tap');
    else if (a.protocol === 'mailto:') event('email tap');
  }, true);

  // Consultation form: counted only when it actually opens WhatsApp.
  if (document.getElementById('cf')) {
    const open0 = window.open;
    window.open = function (u) {
      if (String(u).startsWith('https://wa.me/')) event(location.hash === '#meeting' ? 'meeting requested' : 'consultation form sent');
      return open0.apply(window, arguments);
    };
  }
  // Suggested topic: counted only after it has been sent.
  const ok = document.getElementById('tq-ok');
  if (ok) new MutationObserver(() => { if (!ok.hidden) event('topic suggested'); }).observe(ok, { attributes: true, attributeFilter: ['hidden'] });

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.onload = () => queue.splice(0).forEach(v => window.goatcounter.count(v));
  document.head.append(s);
})();
