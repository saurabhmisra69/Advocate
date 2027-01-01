/* saurabhmisra.in: topics suggested by readers, and comments on the articles.
   Lives in the Google Sheet "Website topics and comments" (Extensions > Apps Script) in the chambers' Gmail account.
   A name that ends in _ cannot be called from a web page. The two that can, setup and act, are safe to call. */
const OWNER = 'saurabhmisra69@gmail.com', SITE = 'https://saurabhmisra.in', TAB = 'Received';
const COLS = ['id', 'date', 'kind', 'status', 'text', 'name', 'city', 'email', 'lang', 'article', 'emailed'];
const HEAD = ['No.', 'Received on', 'Kind', 'Status', 'Topic or comment', 'Name', 'City', 'Email address', 'Language', 'Article', 'Requester told on'];
const DAY_LIMIT = 60;

function setup() {
  const b = SpreadsheetApp.getActiveSpreadsheet();
  let s = b.getSheetByName(TAB);
  if (!s) { s = b.insertSheet(TAB, 0); s.appendRow(HEAD); s.setFrozenRows(1); }
  key_();
}
function sheet_() { let s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB); if (!s) { setup(); s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB); } return s; }
function key_() { const p = PropertiesService.getScriptProperties(); let k = p.getProperty('KEY'); if (!k) { k = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('KEY', k); } return k; }
function sign_(x) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(String(x), key_())).replace(/=+$/, ''); }
function rows_() {
  const v = sheet_().getDataRange().getValues();
  return v.slice(1).map((r, i) => { const o = { row: i + 2 }; COLS.forEach((c, j) => o[c] = r[j] instanceof Date ? r[j] : String(r[j] == null ? '' : r[j])); return o; }).filter(o => o.id);
}
function safe_(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; } // never let a reader's words run as a formula
function put_(o, c, v) { sheet_().getRange(o.row, COLS.indexOf(c) + 1).setValue(safe_(v)); o[c] = v; }
function tidy_(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
function esc_(v) { return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function day_(d) { return Utilities.formatDate(d, 'Asia/Kolkata', 'yyyy-MM-dd'); }

/* From the website: a topic or a comment. The reader is told "sent" only when this returns ok. */
function doPost(e) {
  let d; try { d = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false, e: 'form' }); }
  if (d.trap) return json_({ ok: true }); // filled only by machines
  const topic = d.kind === 'topic', name = tidy_(d.name, 60), text = tidy_(d.text, topic ? 150 : 1000), lang = d.lang === 'hi' ? 'hi' : 'en';
  const city = topic ? tidy_(d.city, 60) : '', email = topic ? tidy_(d.email, 120) : '', slug = topic ? '' : tidy_(d.slug, 90);
  if (!topic && d.kind !== 'comment') return json_({ ok: false, e: 'form' });
  if (name.length < 2) return json_({ ok: false, e: 'name' });
  if (text.length < 4) return json_({ ok: false, e: 'text' });
  if (topic && !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/.test(email)) return json_({ ok: false, e: 'email' });
  if (topic && city.length < 2) return json_({ ok: false, e: 'city' });
  if (topic && d.agree !== true) return json_({ ok: false, e: 'agree' });
  if (!topic && !/^[a-z0-9-]+$/.test(slug)) return json_({ ok: false, e: 'form' });
  const lock = LockService.getScriptLock(); let o;
  try {
    lock.waitLock(15000);
    const now = new Date(), all = rows_();
    if (all.some(r => r.kind === d.kind && r.text === text && r.name === name && r.email === email && now - new Date(r.date) < 864e5)) return json_({ ok: true }); // sent twice
    if (all.filter(r => day_(new Date(r.date)) === day_(now)).length >= DAY_LIMIT) return json_({ ok: false, e: 'busy' });
    o = { id: Utilities.getUuid().slice(0, 13), date: now, kind: d.kind, status: 'New', text, name, city, email, lang, article: slug, emailed: '' };
    sheet_().appendRow(COLS.map(c => safe_(o[c]))); SpreadsheetApp.flush();
    // a deleted entry is wiped after 30 days
    all.filter(r => r.status === 'Deleted' && now - new Date(r.date) > 30 * 864e5).reverse().forEach(r => sheet_().deleteRow(r.row));
  } catch (x) { return json_({ ok: false, e: 'busy' }); } finally { try { lock.releaseLock(); } catch (x) {} }
  try { tell_(o); } catch (x) { console.error('notice not sent', x); }
  return json_({ ok: true });
}

/* The notice to the chambers. The buttons open a page; nothing changes until a button is pressed there. */
function tell_(o) {
  const u = ScriptApp.getService().getUrl(), one = u + '?id=' + o.id + '&k=' + sign_(o.id), all = u + '?all=1&k=' + sign_('all'), t = o.kind === 'topic';
  const line = (a, b) => b ? '<tr><td style="padding:6px 14px 6px 0;color:#4a5674;vertical-align:top">' + a + '</td><td style="padding:6px 0"><b>' + esc_(b) + '</b></td></tr>' : '';
  const btn = (h, x, c) => '<a href="' + h + '" style="display:inline-block;margin:0 10px 10px 0;padding:13px 26px;border-radius:4px;font-weight:700;text-decoration:none;' + c + '">' + x + '</a>';
  MailApp.sendEmail({
    to: OWNER, name: 'Website, saurabhmisra.in', subject: (t ? 'New topic for an article: ' : 'New comment on an article: ') + o.text.slice(0, 90),
    body: (t ? 'Topic: ' : 'Comment: ') + o.text + '\nName: ' + o.name + (t ? '\nCity: ' + o.city + '\nEmail: ' + o.email : '\nArticle: ' + SITE + '/articles/' + o.article + '/') + '\n\nApprove or delete: ' + one + '\nAll topics and comments: ' + all,
    htmlBody: '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#12284a;max-width:560px"><p style="margin:0 0 10px">' + (t ? 'A reader has suggested a topic on your website.' : 'A reader has written a comment on your website.') + '</p><table style="border-collapse:collapse;font-size:16px;margin:0 0 18px">'
      + line(t ? 'Topic' : 'Comment', o.text) + line('Name', o.name) + line('City', o.city) + line('Email', o.email) + line('Article', t ? '' : o.article.replace(/-/g, ' ')) + '</table>'
      + btn(one + '&do=approve', 'Approve', 'background:#12284a;color:#fff') + btn(one + '&do=delete', 'Delete', 'background:#fff;color:#12284a;border:1px solid #12284a')
      + '<p style="margin:8px 0 0;font-size:14px;color:#4a5674">Nothing is shown on the website until you approve it. <a href="' + all + '">See all topics and comments</a></p></div>'
  });
}

/* With no key: the approved list, for the website. No email address ever goes out here. With a key: the chambers' page. */
function doGet(e) {
  const p = (e && e.parameter) || {}, all = p.all && p.k === sign_('all');
  if (!p.k) {
    const a = rows_().filter(r => r.status === 'Approved' || r.status === 'Posted').reverse();
    return json_({ topics: a.filter(r => r.kind === 'topic').slice(0, 60).map(r => ({ text: r.text, name: r.name, city: r.city, article: r.status === 'Posted' ? r.article : '' })),
      comments: a.filter(r => r.kind === 'comment').slice(0, 300).map(r => ({ slug: r.article, date: day_(new Date(r.date)), name: r.name, text: r.text })) });
  }
  const list = all ? rows_().filter(r => r.status !== 'Deleted').reverse() : rows_().filter(r => r.id === p.id && p.k === sign_(p.id));
  return HtmlService.createHtmlOutput(page_(list.map(view_), p.k, p.do === 'approve' || p.do === 'delete' ? p.do : '')).setTitle('Topics and comments').addMetaTag('viewport', 'width=device-width,initial-scale=1');
}
function view_(r) { return { id: r.id, day: day_(new Date(r.date)), kind: r.kind, status: r.status, text: r.text, name: r.name, city: r.city, email: r.email, lang: r.lang, article: r.article, emailed: r.emailed ? day_(new Date(r.emailed)) : '' }; }

/* The letter to the requester. */
function letter_(r, url) {
  const u = SITE + '/articles/' + url + '/' + (r.lang === 'hi' ? 'hi/' : '');
  return r.lang === 'hi'
    ? { subject: 'आपके सुझाए विषय पर लेख प्रकाशित हो गया है', text: 'नमस्ते ' + r.name + ',\n\nआपने saurabhmisra.in पर इस विषय पर लेख का सुझाव दिया था: ' + r.text + '\n\nयह लेख अब वेबसाइट पर है:\n' + u + '\n\nसुझाव के लिए धन्यवाद। लेख सामान्य जानकारी के लिए है, विधिक राय नहीं। आपका ईमेल पता केवल यह सूचना देने के लिए लिया गया था और अब हमारी सूची से हटा दिया गया है।\n\nसौरभ मिश्रा, अधिवक्ता\nलखनऊ' }
    : { subject: 'The article you suggested is now on the website', text: 'Dear ' + r.name + ',\n\nYou had suggested an article on saurabhmisra.in on this topic: ' + r.text + '\n\nThe article is now on the website:\n' + u + '\n\nThank you for the suggestion. The article is for general information and is not legal advice. Your email address was taken only to send you this notice, and it has now been removed from our list.\n\nSaurabh Misra, Advocate\nLucknow' };
}

/* The buttons on the chambers' page. Works only with the key from the email. */
function act(id, k, what, text, article) {
  if (k !== sign_(id) && k !== sign_('all')) return { ok: false, msg: 'This link is not valid.' };
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const r = rows_().find(x => x.id === id); if (!r) return { ok: false, msg: 'This entry is no longer in the list.' };
    if (what === 'approve') {
      const t = tidy_(text, 1000); if (t.length < 4) return { ok: false, msg: 'Please write the words to be shown.' };
      if (r.status === 'Posted') return { ok: false, msg: 'The article is already marked as posted.' };
      if (t !== r.text) put_(r, 'text', t); put_(r, 'status', 'Approved');
      return { ok: true, msg: 'Approved. It will show on the website within a minute.', item: view_(r) };
    }
    if (what === 'delete') { put_(r, 'status', 'Deleted'); return { ok: true, msg: 'Deleted. It is not on the website.', item: view_(r) }; }
    if (what === 'article') { // a wrongly chosen article is corrected, or its link taken off
      const a = String(article || ''); if (r.kind !== 'topic' || r.status !== 'Posted') return { ok: false, msg: 'This topic has no article yet.' };
      if (a && !/^[a-z0-9-]+$/.test(a)) return { ok: false, msg: 'Please choose the article again.' };
      put_(r, 'article', a); if (!a) put_(r, 'status', 'Approved');
      return { ok: true, msg: a ? 'The article is corrected on the website. No email was sent.' : 'The link is taken off. The topic stays on the website.', item: view_(r) };
    }
    if (what === 'letter' || what === 'post' || what === 'send') {
      const a = String(article || ''); if (r.kind !== 'topic' || r.status !== 'Approved') return { ok: false, msg: 'Approve the topic first.' };
      if (!/^[a-z0-9-]+$/.test(a)) return { ok: false, msg: 'Please choose the article first.' };
      const m = letter_(r, a);
      if (what === 'letter') return { ok: true, letter: m, to: r.email };
      if (what === 'send') {
        if (!r.email) return { ok: false, msg: 'There is no email address for this topic.' };
        MailApp.sendEmail({ to: r.email, replyTo: OWNER, name: 'Saurabh Misra, Advocate', subject: m.subject, body: m.text });
        put_(r, 'emailed', new Date());
      }
      put_(r, 'article', a); put_(r, 'status', 'Posted'); put_(r, 'email', '');
      return { ok: true, msg: what === 'send' ? 'Email sent to ' + r.name + '. The topic is marked as posted.' : 'Marked as posted. No email was sent.', item: view_(r) };
    }
    return { ok: false, msg: 'Not understood.' };
  } finally { lock.releaseLock(); }
}

function page_(items, k, go) {
  return '<style>.ad{font:16px/1.5 Arial,sans-serif;color:#12284a;max-width:640px;margin:0 auto;padding:14px}.ad h1{font-size:22px;margin:0 0 14px}.ad .c{background:#fff;border:1px solid #c9a44c;border-left-width:5px;border-radius:4px;padding:16px;margin:0 0 16px}.ad .c p{margin:0 0 8px}.ad small{color:#4a5674;font-size:14px}.ad textarea,.ad select{width:100%;box-sizing:border-box;font:inherit;color:inherit;padding:10px;border:1px solid #8d7a45;border-radius:4px;background:#fff;min-height:46px;margin:4px 0 12px}.ad button{font:inherit;font-weight:700;min-height:46px;padding:8px 22px;margin:0 10px 10px 0;border-radius:4px;border:1px solid #12284a;background:#fff;color:#12284a;cursor:pointer}.ad button.m{background:#12284a;color:#fff}.ad button:disabled{opacity:.5}.ad .g{font-weight:700}.ad pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;background:#fbf8f1;padding:12px;margin:0 0 12px}</style>'
    + '<div class="ad"><h1>Topics and comments</h1><div id="ad"></div></div><script>(' + client_ + ')(' + JSON.stringify([items, k, go, SITE]).replace(/</g, '\\u003c').slice(1, -1) + ')</script>';
}
/* Runs in the chambers' browser. */
function client_(items, k, go, site) {
  const root = document.getElementById('ad'), el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
  let arts = {};
  const call = (box, b, a, done) => {
    box.querySelectorAll('button').forEach(x => x.disabled = true); const s = box.querySelector('.g'); s.textContent = 'Please wait...';
    const end = r => { box.querySelectorAll('button').forEach(x => x.disabled = false); s.textContent = r.msg || ''; if (r.ok) done(r); };
    google.script.run.withSuccessHandler(end).withFailureHandler(() => end({ msg: 'It did not go through. Please try again.' })).act(...a);
  };
  const card = it => {
    const c = el('div', null, 'c'), t = it.kind === 'topic', msg = el('p', '', 'g'); msg.setAttribute('role', 'status');
    const again = r => { const n = card(r.item); n.querySelector('.g').textContent = r.msg; c.replaceWith(n); };
    c.append(el('small', (t ? 'Topic' : 'Comment on: ' + it.article.replace(/-/g, ' ')) + ' | ' + it.day.split('-').reverse().join('.') + ' | ' + ({ New: 'Waiting for you', Approved: 'On the website', Posted: 'Article posted', Deleted: 'Deleted' })[it.status]));
    if (it.status === 'Posted') { c.append(el('p', it.text), el('small', it.name + ', ' + it.city + (it.emailed ? ' | told by email on ' + it.emailed.split('-').reverse().join('.') : '')));
      const s = el('select'), h = el('label', 'Article shown with it'), sv = el('button', 'Save the article', 'm'), x = el('button', 'Remove from the website');
      s.append(new Option('No article yet (take off the link)', '')); Object.keys(arts).forEach(a => s.append(new Option(arts[a][0], a))); if (!arts[it.article]) s.append(new Option(it.article, it.article)); s.value = it.article; h.append(s);
      sv.onclick = () => call(c, sv, [it.id, k, 'article', '', s.value], again); x.onclick = () => call(c, x, [it.id, k, 'delete'], again); c.append(el('br'), h, sv, x); }
    else {
      const l = el('label', t ? 'Words to be shown (you may correct them)' : 'Comment (you may shorten it)'), w = el('textarea'); w.value = it.text; w.rows = t ? 2 : 4; l.append(w); c.append(el('br'), l, el('p', it.name + (it.city ? ', ' + it.city : '')));
      if (it.email) c.append(el('p', it.email));
      const ok = el('button', it.status === 'Approved' ? 'Save the words' : 'Approve', 'm'); ok.onclick = () => call(c, ok, [it.id, k, 'approve', w.value], again); c.append(ok);
      if (it.status !== 'Deleted') { const x = el('button', it.status === 'Approved' ? 'Remove from the website' : 'Delete'); if (go === 'delete' && it.status === 'New') { ok.className = ''; x.className = 'm'; } x.onclick = () => call(c, x, [it.id, k, 'delete'], again); c.append(x); }
      if (t && it.status === 'Approved') {
        const d = el('div'), s = el('select'), z = el('div'); s.append(new Option('Choose the article', '')); Object.keys(arts).forEach(a => s.append(new Option(arts[a][0], a)));
        const h = el('label', 'When the article is posted'); h.append(s); const v = el('button', 'See the email'); d.append(h, v, z);
        s.onchange = () => { z.textContent = ''; };
        v.onclick = () => call(c, v, [it.id, k, 'letter', '', s.value], r => {
          z.textContent = ''; const a = s.value, snd = el('button', 'Send', 'm'), no = el('button', 'Mark as posted without email');
          z.append(el('p', 'To: ' + r.to), el('p', 'Subject: ' + r.letter.subject), el('pre', r.letter.text), snd, no);
          snd.onclick = () => call(c, snd, [it.id, k, 'send', '', a], again); no.onclick = () => call(c, no, [it.id, k, 'post', '', a], again);
        }); c.append(d);
      }
    }
    c.append(msg); return c;
  };
  const draw = () => { root.textContent = ''; items.forEach(i => root.append(card(i))); if (!items.length) root.append(el('p', 'Nothing is waiting here.')); };
  fetch(site + '/articles/list.json').then(r => r.json()).then(j => { arts = j; }).catch(() => {}).finally(draw);
}
