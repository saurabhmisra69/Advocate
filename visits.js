/* Counts visits anonymously through GoatCounter. No cookies. Never sends what a visitor types. */
(() => {
  const code = 'saurabhmisra';
  if (location.hostname !== 'saurabhmisra.in') return;
  const queue = [];
  const send = v => window.goatcounter && window.goatcounter.count ? window.goatcounter.count(v) : queue.push(v);
  const event = name => send({ path: name, title: name, event: true });
  window.goatcounter = { no_onload: true, endpoint: 'https://' + code + '.goatcounter.com/count' };

  // Page visits. Site pages keep the short names used before (/profile, /form); Hindi pages end in /hi.
  const part = document.body.dataset.at, hindi = document.documentElement.lang === 'hi' ? '/hi' : '';
  if (part) send({ path: (part === 'home' ? '' : '/' + part) + hindi || '/', title: document.title });
  else send({ path: location.pathname, title: document.title });

  // WhatsApp taps, phone and email taps, article downloads.
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.hasAttribute('download')) event('download ' + location.pathname.replace(/^\/articles\//, '').replace(/\/$/, ''));
    else if (a.href.startsWith('https://wa.me/')) event('whatsapp tap');
    else if (a.protocol === 'tel:') event('phone tap');
    else if (a.protocol === 'mailto:') event('email tap');
  }, true);

  // Consultation and meeting forms: counted only when it actually opens WhatsApp.
  if (document.getElementById('cf') || document.getElementById('mf')) {
    const open0 = window.open;
    window.open = function (u) {
      if (String(u).startsWith('https://wa.me/')) event(part === 'meeting' ? 'meeting requested' : 'consultation form sent');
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
