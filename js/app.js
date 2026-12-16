/* Akshat Saraf — portfolio interactions. Content lives in js/content.js. */
{
const S = window.SITE || {};
// Missing elements return a harmless stand-in, so a browser holding an older
// cached index.html never ends up with a blank page after an update.
const $ = (s, r = document) => r.querySelector(s) || document.createElement('div');
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DRAFT = !!S.draftMode;
const live = a => (a || []).filter(x => DRAFT || !x.placeholder);
const wait = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const P = S.person || {}, C = S.contact || {};
const store = { get(k) { try { return sessionStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { sessionStorage.setItem(k, v) } catch (e) {} } };

/* ---------- icons ---------- */
const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const I = {
  out: sv('<path d="M7 17L17 7M8 7h9v9"/>'),
  arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  left: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  right: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  close: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  doc: sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  quote: sv('<path d="M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6"/>'),
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 19l5-6 4 3 7-9"/></svg>',
  compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',
  approved: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9"/></svg>'
};

/* ---------- small helpers ---------- */
const toastEl = $('#toast');
let toastT;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600) }

function letters(el, text) {
  el.setAttribute('aria-label', text);
  el.innerHTML = [...text].map((ch, i) => ch === ' '
    ? `<span class="lg" aria-hidden="true"><span class="lg-t"> </span></span>`
    : `<span class="lg" aria-hidden="true"><i class="shape shape-${i % 5}"></i><span class="lg-t">${esc(ch)}</span></span>`).join('');
}
function typeLetters(el, delay = 0, step = 55) {
  const g = $$('.lg', el);
  if (RM) { g.forEach(x => x.className = 'lg'); return 0 }
  g.forEach(x => { x.className = 'lg is-hidden' });
  g.forEach((x, i) => {
    setTimeout(() => { x.className = 'lg is-shape' }, delay + i * step);
    setTimeout(() => { x.className = 'lg' }, delay + i * step + 170);
  });
  return delay + g.length * step + 170;
}

/* contact links: only real values are published; placeholders show in draft only */
function links(kind) {
  const out = [];
  const li = C.linkedin, em = C.email;
  if (li) out.push({ k: 'linkedin', label: 'LinkedIn', href: li, ext: true });
  else if (DRAFT) out.push({ k: 'linkedin', label: 'LinkedIn', ph: 'Add your LinkedIn URL in js/content.js → contact.linkedin' });
  if (em) out.push({ k: 'email', label: 'Email me', href: 'mailto:' + em, ext: true, text: em });
  else if (DRAFT && kind !== 'gate') out.push({ k: 'email', label: 'Email me', ph: 'Add an approved email in js/content.js → contact.email' });
  return out;
}
const pillHTML = l => l.ph
  ? `<button type="button" class="pill pill-ph" data-ph="${esc(l.ph)}">${esc(l.label)} ${I.out}</button>`
  : `<a class="pill" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ${I.out}</a>`;
document.addEventListener('click', e => {
  const ph = e.target.closest('[data-ph]'); if (ph) { e.preventDefault(); toast(ph.dataset.ph) }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'resume') openResume();
  if (act === 'about') openAbout(a);
  if (act === 'home') goHome();
  if (act === 'portfolio') enterGallery(a);
  if (act === 'about-articles') openAbout(a, 'a-articles');
});

/* =========================================================
   HOME / GATE
   ========================================================= */
const gate = $('#gate');
function renderGate() {
  document.title = S.meta?.title || document.title;
  $('#portrait').src = P.portrait; $('#portrait').alt = P.fullName || '';
  letters($('#greeting'), `Hi, I’m ${P.firstName}.`);
  $('#role').textContent = P.role || '';
  $('#blurb').textContent = P.blurb || '';
  $('#gate-nav').innerHTML = links('gate').map(pillHTML).join('');
  $('#role').style.setProperty('--d', '2.0s');
  $('#blurb').style.setProperty('--d', '2.1s');
  $('#access').style.setProperty('--d', '2.22s');
  $('#gate-peers').style.setProperty('--d', '2.4s');
  $('#gate-footer').style.setProperty('--d', '2.5s');

  const row = $('#access-row');
  const go = `<button class="go" type="submit">View portfolio ${I.arrow}</button>`;
  if (S.gate?.passwordHash) {
    row.innerHTML = `<div class="field"><input id="pw" type="password" placeholder=" " autocomplete="current-password"><label for="pw">Please enter the password</label></div>${go}`;
  } else {
    row.innerHTML = `<button class="soft-btn" type="button" data-act="resume"><span><small>Prefer a one-pager?</small>Read my résumé</span>${I.doc}</button>${go}`;
  }
  $('#access').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = e.submitter || $('.go', row);
    if (!S.gate?.passwordHash || store.get('unlocked') === '1') return enterGallery(btn);
    const val = $('#pw').value;
    if (val && await hashPassword(val) === S.gate.passwordHash) { store.set('unlocked', '1'); $('#access-error').textContent = ''; enterGallery(btn) }
    else { $('#access-error').textContent = val ? 'That password didn’t work. Try again?' : 'Please enter the password.'; row.classList.remove('shake'); void row.offsetWidth; row.classList.add('shake') }
  });

  mountPeers($('#gate-peers'), { heading: 'From the people I’ve worked with' });
  $('#gate-footer').innerHTML = footerHTML('gate');
}
window.hashPassword = async p => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p)))].map(b => b.toString(16).padStart(2, '0')).join('');

function footerHTML(where) {
  const l = links(where).filter(x => !x.ph);
  return `<span>© ${new Date().getFullYear()} ${esc(P.fullName)}</span>`
    + (where === 'gallery' ? `<div><button type="button" data-act="home">Home</button><button type="button" data-act="about">About</button><button type="button" data-act="resume">Résumé</button>${l.map(x => `<a href="${esc(x.href)}" target="_blank" rel="noopener">${esc(x.label)} ${I.out}</a>`).join('')}</div>`
      : `<button type="button" data-act="resume">Résumé</button>${l.map(x => `<a href="${esc(x.href)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join('')}`);
}

/* ---- paint-spill intro ---- */
const spill = $('.gate-spill');
function blob(r, seed) {
  const n = 22, pts = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2;
    const k = 1 + .07 * Math.sin(a * 3 + seed) + .05 * Math.sin(a * 5 - seed * 1.7);
    pts.push([Math.cos(a) * r * k, Math.sin(a) * r * k]);
  }
  let d = '';
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    d += i === 0 ? `M${m[0].toFixed(1)},${m[1].toFixed(1)}` : '';
    d += ` Q${q[0].toFixed(1)},${q[1].toFixed(1)} ${((q[0] + pts[(i + 2) % n][0]) / 2).toFixed(1)},${((q[1] + pts[(i + 2) % n][1]) / 2).toFixed(1)}`;
  });
  return d + 'Z';
}
async function runSpill() {
  const w = innerWidth, h = innerHeight;
  const pr = $('#portrait-btn').getBoundingClientRect();
  const cx = pr.left + pr.width / 2, cy = pr.top + pr.height / 2;
  const R = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.25;
  const cols = ['#DCE3EA', '#8FA3B8', '#45617D', '#142D4E'];
  spill.setAttribute('viewBox', `0 0 ${w} ${h}`);
  spill.innerHTML = cols.map((c, i) => `<g transform="translate(${cx} ${cy})"><path fill="${c}" d="${blob(R, i * 1.9 + Math.random())}"/></g>`).join('');
  spill.style.visibility = 'visible'; spill.style.opacity = 1;
  const anims = $$('path', spill).map((p, i) => p.animate(
    [{ transform: 'scale(0) rotate(-25deg)' }, { transform: 'scale(1) rotate(0deg)' }],
    { duration: 1050, delay: i * 190, easing: 'cubic-bezier(.62,0,.2,1)', fill: 'both' }));
  await anims[anims.length - 1].finished;
  gate.classList.remove('nobg');
  spill.style.visibility = 'hidden'; spill.innerHTML = '';
}
let introRunning = false;
async function runIntro() {
  if (introRunning) return; introRunning = true;
  gate.classList.remove('pre');
  if (RM) { gate.classList.remove('nobg', 'arriving'); typeLetters($('#greeting')); introRunning = false; return }
  gate.classList.remove('arriving'); void gate.offsetWidth;
  gate.classList.add('arriving', 'nobg');
  $$('.lg', $('#greeting')).forEach(x => x.className = 'lg is-hidden');
  await wait(550);
  const sp = runSpill();
  typeLetters($('#greeting'), 380, 60);
  await sp;
  introRunning = false;
}
$('#portrait-btn').addEventListener('click', runIntro);
$('#greeting').addEventListener('click', () => { if (!introRunning) typeLetters($('#greeting'), 0, 50) });
$$('#greeting .lg').forEach(() => {});

/* =========================================================
   TESTIMONIALS (carousel + drag)
   ========================================================= */
function mountPeers(host, { heading, light } = {}) {
  const list = live(S.testimonials);
  if (!list.length) { host.innerHTML = ''; host.hidden = true; return }
  host.hidden = false;
  host.innerHTML = `<section class="peers" aria-label="Recommendations">
    <h2>${esc(heading || 'From the people I’ve worked with')}</h2>
    <div class="peer-row" tabindex="0" aria-label="Recommendations, drag or use arrow keys">
      ${list.map((t, i) => `<div class="peer-slot" data-i="${i}" data-active="${i === 0}"><figure class="peer-card${t.placeholder ? ' is-ph' : ''}">
        <span class="peer-label">${I.approved}<span>${esc(t.placeholder ? 'placeholder' : (t.label || 'recommended'))}</span></span>
        <blockquote>“${esc(t.quote)}”${t.placeholder ? '<span class="ph-tag">Draft only</span>' : ''}</blockquote>
        <figcaption><span>${esc([t.title, t.relation].filter(Boolean).join(' · '))}</span><strong>${esc([t.name, t.org].filter(Boolean).join(', '))}</strong></figcaption>
      </figure></div>`).join('')}
    </div>
    <div class="peer-controls">
      <button type="button" data-dir="-1" aria-label="Previous recommendation">${I.left}</button>
      <button type="button" class="peer-count" aria-label="Next recommendation" data-dir="1">${I.quote}<span>1 / ${list.length}</span></button>
      <button type="button" data-dir="1" aria-label="Next recommendation">${I.right}</button>
    </div></section>`;
  const row = $('.peer-row', host), slots = $$('.peer-slot', host), count = $('.peer-count span', host);
  let idx = 0;
  const center = i => { const s = slots[i]; row.scrollTo({ left: s.offsetLeft - (row.clientWidth - s.offsetWidth) / 2, behavior: RM ? 'auto' : 'smooth' }) };
  const sync = () => {
    const mid = row.scrollLeft + row.clientWidth / 2;
    let best = 0, bd = 1e9;
    slots.forEach((s, i) => { const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i } });
    if (best !== idx || !slots[best].dataset.active) { idx = best; slots.forEach((s, i) => s.dataset.active = i === idx); count.textContent = `${idx + 1} / ${slots.length}` }
  };
  row.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  $$('[data-dir]', host).forEach(b => b.addEventListener('click', () => center((idx + +b.dataset.dir + slots.length) % slots.length)));
  row.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); center(clamp(idx + (e.key === 'ArrowRight' ? 1 : -1), 0, slots.length - 1)) } });
  slots.forEach((s, i) => s.addEventListener('click', () => { if (!moved && i !== idx) center(i) }));
  // drag with mouse (touch scrolls natively)
  let down = false, sx = 0, sl = 0, moved = false;
  row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = row.scrollLeft; row.classList.add('dragging') });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; row.scrollLeft = sl - dx });
  addEventListener('pointerup', () => { if (!down) return; down = false; row.classList.remove('dragging'); sync(); center(idx); setTimeout(() => moved = false, 0) });
  // gentle tilt on the active card
  slots.forEach(s => {
    const card = $('.peer-card', s);
    s.addEventListener('pointermove', e => { if (RM || s.dataset.active !== 'true' || down) return; const r = s.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; card.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)` });
    s.addEventListener('pointerleave', () => card.style.transform = '');
  });
  requestAnimationFrame(() => { center(0); sync() });
}

/* =========================================================
   GALLERY
   ========================================================= */
const gallery = $('#gallery');
const motifs = {
  flask: '<path d="M80 20h40M90 20v50L50 160a12 12 0 0 0 10 18h80a12 12 0 0 0 10-18L110 70V20"/><path d="M64 130h72"/><circle cx="90" cy="150" r="6"/><circle cx="112" cy="142" r="4"/><circle cx="160" cy="60" r="10"/><circle cx="178" cy="92" r="5"/>',
  candles: '<path d="M30 150V90M30 140h0"/><rect x="22" y="100" width="16" height="34" rx="2"/><path d="M70 160V70"/><rect x="62" y="84" width="16" height="50" rx="2"/><path d="M110 130V40"/><rect x="102" y="52" width="16" height="46" rx="2"/><path d="M150 110V20"/><rect x="142" y="30" width="16" height="40" rx="2"/><path d="M190 90V10"/><rect x="182" y="18" width="16" height="36" rx="2"/>',
  rings: '<circle cx="110" cy="100" r="30"/><circle cx="110" cy="100" r="55"/><circle cx="110" cy="100" r="80"/><circle cx="110" cy="45" r="7" fill="currentColor"/>',
  globe: '<circle cx="70" cy="110" r="42"/><ellipse cx="70" cy="110" rx="18" ry="42"/><path d="M28 110h84"/><circle cx="170" cy="70" r="26"/><path d="M100 80c20-30 45-35 60-30" stroke-dasharray="4 6"/>',
  dots: Array.from({ length: 30 }, (_, i) => `<circle cx="${20 + (i % 6) * 36}" cy="${30 + Math.floor(i / 6) * 34}" r="${[3, 9, 6, 3, 12, 5][i % 6]}" ${i % 4 === 0 ? 'fill="currentColor"' : ''}/>`).join(''),
  steps: '<path d="M10 180h40v-35h40v-35h40V75h40V40h40"/><circle cx="210" cy="22" r="8" fill="currentColor"/>',
  book: '<path d="M110 50c-25-14-55-16-85-10v120c30-6 60-4 85 10 25-14 55-16 85-10V40c-30-6-60-4-85 10z"/><path d="M110 50v120"/>',
  pages: '<rect x="96" y="14" width="92" height="120" rx="8" transform="rotate(8 142 74)"/><rect x="60" y="30" width="96" height="128" rx="8" fill="currentColor" fill-opacity=".08"/><path d="M76 54h48M76 70h64M76 84h64M76 98h40M76 120h28"/><circle cx="132" cy="122" r="9"/>'
};
const deckItems = (S.deck || []);
function art(d) {
  return `<div class="art t-${esc(d.tone || 'navy')}">
    <span class="art-meta">${esc(d.sub)}</span>
    <div class="art-big">${esc(d.big)}<small>${esc(d.small)}</small></div>
    <svg class="motif" viewBox="0 0 220 190" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".32" aria-hidden="true">${motifs[d.motif] || ''}</svg>
  </div>`;
}

function renderGallery() {
  letters($('#signature'), P.fullName);
  $('#avatar').src = P.portrait;
  $('#avatar-bubble').innerHTML = `<span class="bb-long">Hi, I’m ${esc(P.firstName)} — about me</span><span class="bb-short">About me</span>`;
  $('#finale-portrait').src = P.portrait;
  $('#finale-title').textContent = S.finale?.statement || '';
  $('#finale-note').textContent = S.finale?.note || '';
  $('#finale-actions').innerHTML = `<button class="btn" type="button" data-act="about">About me ${I.arrow}</button><button class="btn ghost" type="button" data-act="resume">Résumé ${I.doc}</button>`
    + links('gallery').filter(l => !l.ph && l.k === 'linkedin').map(l => `<a class="btn ghost" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ${I.out}</a>`).join('');
  $('#folio-footer').innerHTML = footerHTML('gallery');

  // opening: seals + rotating headline
  const words = (S.opening?.lead || '').split(' ');
  const rot = S.opening?.words || [];
  $('#opening-title').innerHTML = words.map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span> `).join('')
    + (rot.length ? `<span class="rot" style="--i:${words.length}"><span class="rot-ic" aria-hidden="true">${I[rot[0].icon] || I.check}</span><span class="rot-w"><span>${esc(rot[0].word)}</span></span></span>` : '');
  $('#opening-sub').textContent = S.opening?.sub || '';
  startRotator(rot);
  renderSeals();

  // deck
  const deck = $('#deck');
  deck.innerHTML = deckItems.map((d, i) => `<div class="card" data-i="${i}">
    <button class="card-btn" type="button" aria-label="Open ${esc(d.title)}">
      <div class="tilt">${art(d)}<span class="shine"></span><span class="open-ic">${I.out}</span></div>
    </button><div class="grid-label">${esc(d.title)}<span>${esc(d.sub)}</span></div></div>`).join('');
  $('#deck-dots').innerHTML = deckItems.map((d, i) => `<button type="button" aria-label="Go to ${esc(d.title)}" data-i="${i}"></button>`).join('');
  $('#scrolly').style.setProperty('--n', deckItems.length);
  $$('.card', deck).forEach(c => {
    const i = +c.dataset.i, t = $('.tilt', c), b = $('.card-btn', c);
    b.addEventListener('click', () => openItem(i));
    b.addEventListener('pointermove', e => {
      if (RM || e.pointerType !== 'mouse') return;
      const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.style.transform = `rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg)`;
      t.style.setProperty('--sx', x * 100 + '%'); t.style.setProperty('--sy', y * 100 + '%');
    });
    b.addEventListener('pointerleave', () => t.style.transform = '');
  });
  $('#deck-open').addEventListener('click', () => openItem(curCard));
  $$('#deck-dots button').forEach(b => b.addEventListener('click', () => goCard(+b.dataset.i)));
  $('#view-toggle').addEventListener('click', toggleGrid);

  mountPeers($('#gallery-peers'), { heading: 'From the people I’ve worked with' });

  // grain texture
  const c = document.createElement('canvas'); c.width = c.height = 140;
  const x = c.getContext('2d'), im = x.createImageData(140, 140);
  for (let i = 0; i < im.data.length; i += 4) { const v = 120 + Math.random() * 135; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255 }
  x.putImageData(im, 0, 0); $('.grain').style.backgroundImage = `url(${c.toDataURL()})`;

  $('#signature').addEventListener('click', () => scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }));
  $('#about-btn').addEventListener('click', e => { stopAvatarHint(); openAbout(e.currentTarget) });
}

let rotT;
function startRotator(rot) {
  clearInterval(rotT);
  if (rot.length < 2 || RM) return;
  let k = 0;
  const wrap = $('.rot-w'), ic = $('.rot-ic');
  const fit = () => { const s = wrap.firstElementChild; wrap.style.width = s.offsetWidth + 'px' };
  requestAnimationFrame(fit);
  rotT = setInterval(async () => {
    if (gallery.hidden || document.hidden) return;
    k = (k + 1) % rot.length;
    const old = wrap.firstElementChild; old.className = 'out';
    await wait(320);
    const n = document.createElement('span'); n.className = 'in'; n.textContent = rot[k].word;
    wrap.replaceChildren(n); fit();
    ic.innerHTML = I[rot[k].icon] || I.check; ic.classList.remove('swap'); void ic.offsetWidth; ic.classList.add('swap');
  }, 2600);
}

function renderSeals() {
  const list = live(S.testimonials).slice(0, 4);
  const host = $('#seals');
  if (!list.length) { host.hidden = true; return }
  const cols = ['#142D4E', '#45617D', '#6E8BAA', '#2A2F36'];
  host.innerHTML = list.map((t, i) => `<button class="seal" type="button" aria-expanded="false" data-i="${i}" aria-label="Read recommendation ${i + 1}">
    <svg viewBox="0 0 40 40"><path fill="${cols[i % 4]}" d="${Array.from({ length: 24 }, (_, k) => { const a = k / 24 * Math.PI * 2, r = k % 2 ? 17.5 : 20; return `${k ? 'L' : 'M'}${(20 + Math.cos(a) * r).toFixed(2)},${(20 + Math.sin(a) * r).toFixed(2)}` }).join('')}Z"/>
    <circle cx="20" cy="20" r="12.5" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1" stroke-dasharray="2 2"/>
    <path d="M14.5 20.5l3.6 3.6 7.4-8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('')
    + `<div class="pop" role="dialog" aria-label="Recommendation"><button class="x" type="button" aria-label="Close">${I.close}</button><blockquote></blockquote><footer><div><span class="pop-rel"></span><strong class="pop-name"></strong></div><span class="peer-label">${I.approved}<span>peer approved</span></span></footer></div>`;
  const pop = $('.pop', host), seals = $$('.seal', host);
  let openI = -1, hideT;
  const show = i => {
    clearTimeout(hideT); openI = i; const t = list[i];
    $('blockquote', pop).innerHTML = `“${esc(t.quote)}”${t.placeholder ? '<span class="ph-tag">Draft only</span>' : ''}`;
    $('.pop-rel', pop).textContent = [t.title, t.relation].filter(Boolean).join(' · ');
    $('.pop-name', pop).textContent = [t.name, t.org].filter(Boolean).join(', ');
    $('.peer-label span', pop).textContent = t.placeholder ? 'placeholder' : (t.label || 'peer approved');
    seals.forEach((s, k) => s.setAttribute('aria-expanded', k === i));
    pop.classList.add('show');
  };
  const hide = () => { openI = -1; pop.classList.remove('show'); seals.forEach(s => s.setAttribute('aria-expanded', 'false')) };
  seals.forEach((s, i) => {
    s.addEventListener('click', () => openI === i ? hide() : show(i));
    s.addEventListener('mouseenter', e => { if (matchMedia('(hover:hover)').matches) show(i) });
  });
  host.addEventListener('mouseleave', () => { hideT = setTimeout(hide, 350) });
  pop.addEventListener('mouseenter', () => clearTimeout(hideT));
  $('.x', pop).addEventListener('click', hide);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide() });
}

/* ---- scroll-driven deck ---- */
let curCard = 0, gridMode = false;
function layoutDeck() {
  if (gallery.hidden || gridMode) return;
  const sc = $('#scrolly'), vh = innerHeight;
  const top = sc.getBoundingClientRect().top;
  const p = clamp(-top / vh, 0, deckItems.length);
  const box = $('#deck-box'), op = $('#opening');
  const t = ease(clamp(p, 0, 1));
  // intro: card rises from a peek at the bottom; headline lifts away
  const bh = box.offsetHeight;
  const peek = vh / 2 + bh / 2 - Math.min(150, vh * .2);
  box.style.transform = `translate(-50%, calc(-50% + ${(1 - t) * peek}px)) scale(${.9 + .1 * t})`;
  op.style.transform = `translateY(${-t * vh * .35}px)`;
  op.style.opacity = clamp(1 - t * 1.6, 0, 1);
  op.style.pointerEvents = t > .5 ? 'none' : '';
  $('#deck-caption').style.opacity = clamp((t - .6) / .4, 0, 1);
  $('#deck-dots').style.opacity = clamp((t - .6) / .4, 0, 1);
  const vt = $('#view-toggle'); vt.style.opacity = clamp((t - .8) / .2, 0, 1); vt.style.visibility = t > .8 ? 'visible' : 'hidden';
  // swaps: hold each card for most of its scroll, then crossfade to the next
  const k = clamp(p - 1, 0, deckItems.length - 1);
  const i = Math.min(Math.floor(k), deckItems.length - 1);
  const f = i >= deckItems.length - 1 ? 0 : ease(clamp((k - i - .3) / .55, 0, 1));
  $$('.card').forEach((c, j) => {
    let tf, o;
    if (j < i) { tf = 'translateY(-6%) scale(.9)'; o = 0 }
    else if (j === i) { tf = `translateY(${-f * 6}%) scale(${1 - f * .1})`; o = 1 - f }
    else if (j === i + 1) { tf = `translateY(${(1 - f) * 22}%) scale(${.94 + f * .06})`; o = f }
    else { tf = 'translateY(22%) scale(.94)'; o = 0 }
    c.style.transform = tf; c.style.opacity = o; c.style.zIndex = j === i + 1 ? 3 : j === i ? 2 : 1;
    c.style.visibility = o < .01 ? 'hidden' : 'visible';
    c.style.pointerEvents = (j === i && f < .5) || (j === i + 1 && f >= .5) ? 'auto' : 'none';
  });
  const active = f >= .5 ? i + 1 : i;
  if (active !== curCard || !$('#deck-title').innerHTML) setCaption(active);
}
function setCaption(i) {
  curCard = i; const d = deckItems[i]; if (!d) return;
  $('#deck-title').innerHTML = `<span class="swap">${esc(d.title)}<span>${esc(d.sub)}</span></span>`;
  $$('#deck-dots button').forEach((b, k) => b.classList.toggle('on', k === i));
}
function goCard(i) {
  const sc = $('#scrolly'); const y = sc.getBoundingClientRect().top + scrollY + (i + 1) * innerHeight;
  scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
}
/* grid as the fixed layout (content.js → cardLayout: "grid") */
function initGridLayout() {
  gridMode = true;
  const sc = $('#scrolly');
  sc.classList.add('grid-mode', 'fixed-grid');
  $$('.card').forEach(c => { c.style.cssText = '' });
  if (RM || !('IntersectionObserver' in window)) return;
  const cards = $$('.card');
  cards.forEach(c => c.classList.add('g-in'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const col = cards.indexOf(e.target) % (innerWidth > 900 ? 3 : innerWidth > 700 ? 2 : 1);
    e.target.style.transitionDelay = col * 90 + 'ms';
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { threshold: .15 });
  cards.forEach(c => io.observe(c));
}
function toggleGrid() {
  const sc = $('#scrolly'), btn = $('#view-toggle');
  const cards = $$('.card'), first = cards.map(c => c.getBoundingClientRect());
  gridMode = !gridMode;
  sc.classList.toggle('grid-mode', gridMode);
  btn.setAttribute('aria-pressed', gridMode); btn.setAttribute('aria-label', gridMode ? 'Back to the card deck' : 'Show all as a grid');
  btn.innerHTML = gridMode
    ? '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="3"/><path d="M7 3.5h10"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>';
  if (gridMode) {
    cards.forEach(c => { c.style.cssText = '' });
    btn.style.opacity = 1; btn.style.visibility = 'visible';
    const target = $('#deck-box').getBoundingClientRect().top + scrollY - 90;
    scrollTo({ top: target, behavior: 'auto' });
    if (!RM) cards.forEach((c, i) => {
      const r = c.getBoundingClientRect(), a = first[i];
      if (!a.width) return;
      c.animate([{ transform: `translate(${a.left - r.left}px,${a.top - r.top}px) scale(${a.width / r.width})`, opacity: +(i === curCard) || .2 },
        { transform: 'none', opacity: 1 }], { duration: 700, delay: i * 40, easing: 'cubic-bezier(.22,1,.36,1)' });
    });
  } else {
    goCard(curCard); requestAnimationFrame(layoutDeck);
  }
}
addEventListener('scroll', () => {
  requestAnimationFrame(layoutDeck);
  gallery.classList.toggle('scrolled', scrollY > 40);
}, { passive: true });
addEventListener('resize', () => requestAnimationFrame(layoutDeck));

/* While scrolling, point visitors to the photo button (until they open About) */
const scrollHintAt = [0.18, 0.5, 0.82];
let scrollHintIdx = 0, scrollHintT = 0;
function showScrollHint() {
  const h = $('#scroll-hint');
  h.hidden = false; h.classList.remove('show'); void h.offsetWidth; h.classList.add('show');
  nudgeAvatar();
  clearTimeout(scrollHintT);
  scrollHintT = setTimeout(hideScrollHint, 4800);
}
function hideScrollHint() {
  const h = $('#scroll-hint'); h.classList.remove('show');
  setTimeout(() => { if (!h.classList.contains('show')) h.hidden = true }, 400);
}
/* End of page: a paper plane flies from the bottom of the screen to the photo button */
let planeBusy = false, planeLast = 0;
function flyPlane() {
  const btn = $('#about-btn'), plane = $('#plane'), path = $('#plane-path'), trail = $('#plane-trail'), note = $('#plane-note');
  if (planeBusy || gallery.hidden || about.open) return;
  planeBusy = true; planeLast = Date.now();
  const r = btn.getBoundingClientRect();
  const W = innerWidth, H = innerHeight;
  const p0 = { x: W * 0.18, y: H - 90 };                          // start low on the left
  const p3 = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; // the photo
  const c1 = { x: W * 0.78, y: H * 0.95 }, c2 = { x: W * 0.15, y: H * 0.25 };
  const pt = t => { const u = 1 - t; return {
    x: u*u*u*p0.x + 3*u*u*t*c1.x + 3*u*t*t*c2.x + t*t*t*p3.x,
    y: u*u*u*p0.y + 3*u*u*t*c1.y + 3*u*t*t*c2.y + t*t*t*p3.y } };
  const done = () => {
    plane.classList.remove('flying'); note.classList.remove('show');
    btn.classList.add('landed'); nudgeAvatar();
    setTimeout(() => btn.classList.remove('landed'), 1600);
    trail.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 700, fill: 'forwards' });
    setTimeout(() => { planeBusy = false }, 1700);
  };
  if (RM) { done(); return }
  path.setAttribute('d', `M${p0.x} ${p0.y}C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p3.x} ${p3.y}`);
  trail.getAnimations().forEach(a => a.cancel());
  const len = path.getTotalLength();
  const frames = [], N = 48;
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = pt(t), b = pt(Math.min(1, t + .01)), c = pt(Math.max(0, t - .01));
    const ang = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI + 45;   // plane art points up-right
    const s = t > .88 ? 1 - (t - .88) * 4.5 : 1;
    frames.push({ transform: `translate(${a.x - 22}px,${a.y - 22}px) rotate(${ang}deg) scale(${s})`, offset: t });
  }
  note.style.left = p0.x + 'px'; note.style.top = (p0.y - 64) + 'px';
  note.classList.add('show');
  plane.classList.add('flying');
  const dur = 2400;
  trail.style.opacity = 1;
  // the trail draws itself behind the plane
  path.getAnimations().forEach(a => a.cancel());
  path.animate([{ strokeDasharray: `0 ${len}` }, { strokeDasharray: `${len} 0` }], { duration: dur, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
  plane.animate(frames, { duration: dur, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' }).finished.then(done);
}
addEventListener('scroll', () => {
  if (gallery.hidden || planeBusy || Date.now() - planeLast < 9000) return;
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 60) flyPlane();
}, { passive: true });

addEventListener('scroll', () => {
  if (gallery.hidden || store.get('seenAbout') === '1' || scrollHintIdx >= scrollHintAt.length) return;
  const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  if (p >= scrollHintAt[scrollHintIdx]) {
    while (scrollHintIdx < scrollHintAt.length && p >= scrollHintAt[scrollHintIdx]) scrollHintIdx++;
    showScrollHint();
  }
}, { passive: true });

/* =========================================================
   SHEETS
   ========================================================= */
const sheet = $('#sheet');
function closeSheet(d) {
  if (!d.open) return;
  if (RM) return d.close();
  d.classList.add('closing');
  setTimeout(() => { d.classList.remove('closing'); d.close() }, 330);
}
$$('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target.closest('[data-close]')) d === $('#about') ? closeAbout() : closeSheet(d) });
  d.addEventListener('cancel', e => { e.preventDefault(); d === $('#about') ? closeAbout() : closeSheet(d) });
});
const blk = (title, val) => {
  const empty = !val || (Array.isArray(val) && !val.length);
  if (empty) return DRAFT ? `<div class="block"><h3>${esc(title)}</h3><p class="todo">To add — fill this in js/content.js</p></div>` : '';
  if (Array.isArray(val)) return `<div class="block"><h3>${esc(title)}</h3><ul>${val.map(v => `<li>${esc(v)}</li>`).join('')}</ul></div>`;
  return `<div class="block"><h3>${esc(title)}</h3><p>${esc(val)}</p></div>`;
};
const tagBlk = (title, arr) => (arr && arr.length) ? `<div class="block"><h3>${esc(title)}</h3><ul class="tags">${arr.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : (DRAFT ? blk(title, '') : '');
const facts = pairs => `<dl class="facts">${pairs.filter(p => p[1]).map(p => `<div><dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd></div>`).join('')}</dl>`;

function itemBody(o) {
  if (o.type === 'experience') {
    const x = (S.experience || []).find(e => e.id === o.id) || {};
    return { kicker: 'Experience', html: `<p class="eyebrow">${esc(x.dates)}</p><h2 id="sheet-title">${esc(x.role)}</h2><p class="lede">${esc(x.summary)}</p>${facts([['Organisation', x.org], ['Duration', x.length], ['Location', x.place]])}${blk('What I did', x.points)}${blk('Achievements', x.achievements)}${tagBlk('Skills developed', x.skills)}` };
  }
  if (o.type === 'project') {
    const x = (S.projects || []).find(e => e.id === o.id) || {};
    const docs = (x.documents || []).length ? `<div class="block"><h3>Supporting documents</h3><div class="btn-row">${x.documents.map(d => `<a class="btn ghost" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.label)} ${I.out}</a>`).join('')}</div></div>` : (DRAFT ? blk('Supporting documents', '') : '');
    return { kicker: 'Project', html: `<p class="eyebrow">${esc(x.context)}</p><h2 id="sheet-title">${esc(x.title)}</h2>${blk('Objective', x.objective)}${blk('Background and context', x.background)}${blk('Methodology', x.methodology)}${tagBlk('Tools used', x.tools)}${blk('Analysis', x.analysis)}${blk('Key findings', x.findings)}${tagBlk('Skills demonstrated', x.skills)}${docs}` };
  }
  if (o.type === 'certification') {
    const x = (S.certifications || [])[o.index] || {};
    return { kicker: 'Credential', html: `<p class="eyebrow">${esc(x.issuer)}</p><h2 id="sheet-title">${esc(x.name)}</h2>${facts([['Issuer', x.issuer], ['Status', x.status]])}${blk('Notes', x.detail)}` };
  }
  if (o.type === 'education') {
    const x = (S.education || [])[o.index] || {};
    return { kicker: 'Education', html: `<p class="eyebrow">${esc(x.dates)}</p><h2 id="sheet-title">${esc(x.degree)}</h2>${facts([['Institution', x.school], ['Location', x.place], ['Dates', x.dates]])}${blk('Highlights', x.notes)}` };
  }
  if (o.type === 'impact') {
    const x = (S.impact || [])[o.index] || {};
    return { kicker: 'Leadership & impact', html: `<p class="eyebrow">${esc(x.dates)}</p><h2 id="sheet-title">${esc(x.role)}, ${esc(x.org)}</h2>${facts([['Organisation', x.org], ['Role', x.role], ['Duration', x.length]])}${blk('What I did', x.points)}` };
  }
  return { kicker: '', html: '' };
}
function openItem(i) {
  const d = deckItems[i]; if (!d) return;
  const { kicker, html } = itemBody(d.open || {});
  const nx = deckItems[(i + 1) % deckItems.length];
  $('#sheet-kicker').textContent = kicker;
  $('#sheet-body').innerHTML = `<div class="sheet-hero">${art(d)}</div>${html}
    <button class="next-card" type="button" data-next="${(i + 1) % deckItems.length}"><span><small>Next</small><strong>${esc(nx.title)}</strong></span>${I.arrow}</button>`;
  $('[data-next]', sheet).addEventListener('click', e => { sheet.scrollTo({ top: 0 }); openItem(+e.currentTarget.dataset.next) });
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}
function openProject(id) {
  const { kicker, html } = itemBody({ type: 'project', id });
  $('#sheet-kicker').textContent = kicker;
  $('#sheet-body').innerHTML = html;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}

/* ---- résumé ---- */
function openResume() {
  const inFrame = (() => { try { return window.self !== window.top } catch (e) { return true } })();
  const ent = (h, s, list) => `<div class="ent"><div class="ent-h">${esc(h)}<span>${esc(s)}</span></div>${list && list.length ? `<ul>${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
  $('#sheet-kicker').textContent = 'Résumé';
  $('#sheet-body').innerHTML = `<div class="cv">
    <h2 id="sheet-title">${esc(P.fullName)}</h2><p class="cv-sub">${esc(P.role)}</p>
    <div class="btn-row" style="margin-bottom:26px">
      ${S.resume?.pdfUrl ? `<a class="btn" href="${esc(S.resume.pdfUrl)}" target="_blank" rel="noopener" download>Download PDF ${I.doc}</a>` : (DRAFT ? `<button class="btn ghost" type="button" data-ph="Add an approved public PDF in js/content.js → resume.pdfUrl">Download PDF (add file) ${I.doc}</button>` : '')}
      ${!inFrame ? `<button class="btn ghost" type="button" id="cv-print">Print / save as PDF</button>` : ''}
    </div>
    <section><h3>Summary</h3><p>MBA candidate with more than two years of professional experience in sales and operations, skilled in negotiating with suppliers and clients. CFA Level II candidate with experience preparing research reports.</p></section>
    <section><h3>Education</h3>${(S.education || []).map(e => ent(`${e.degree} — ${e.school}`, e.dates, e.notes)).join('')}</section>
    <section><h3>Experience</h3>${(S.experience || []).map(e => ent(`${e.role} — ${e.org}`, `${e.dates} · ${e.place}`, e.points)).join('')}</section>
    <section><h3>Leadership & volunteering</h3>${(S.impact || []).map(e => ent(`${e.role} — ${e.org}`, e.dates, e.points)).join('')}</section>
    <section><h3>Credentials</h3>${(S.certifications || []).map(c => ent(c.name, c.status, [])).join('')}</section>
    <section><h3>Additional</h3><p>Technical skills: Excel · Languages: ${esc((S.about?.languages || []).join(', '))} · Interests: ${esc((S.about?.interests || []).join(', '))}</p></section>
  </div>`;
  const pr = $('#cv-print'); if (pr) pr.addEventListener('click', () => { try { print() } catch (e) {} });
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}

/* ---- about (full-screen flood) ---- */
const about = $('#about');
function renderAbout() {
  const A = S.about || {};
  $('#about-pills').innerHTML = links('about').map(pillHTML).join('') + `<button class="pill" type="button" data-act="resume">Résumé ${I.out}</button>`;
  const lead = esc(A.lead || '').replace(/\*(.+?)\*/g, '<u>$1</u>');
  const xps = (S.experience || []).map(x => `<details class="xp"><summary><span class="mono">${esc(x.org.split(' ').map(w => w[0]).join('').slice(0, 3))}</span><span><h3>${esc(x.role)}</h3><p class="sub">${esc(x.org)} · ${esc(x.place)}</p></span><span><span class="when">${esc(x.dates)}</span><span class="plus">${I.plus}</span></span></summary>
      <div class="xp-body"><p>${esc(x.summary)}</p><ul>${x.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>${x.achievements?.length ? `<span class="label">Achievements</span><ul>${x.achievements.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}<span class="label">Skills developed</span><ul class="tags">${x.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div></details>`).join('');
  const projs = live(S.projects).map(p => `<button type="button" class="proj${p.placeholder ? ' is-ph' : ''}" data-proj="${esc(p.id)}"><small>${esc(p.context)}</small><strong>${esc(p.title)}</strong>${p.placeholder ? '<span class="ph-tag" style="align-self:flex-start;margin:6px 0 0">Draft only</span>' : ''}<span class="open-ic">${I.out}</span></button>`).join('');
  const arts = (S.articles || []).length
    ? S.articles.map(a => `<a class="article" href="${esc(a.url)}" target="_blank" rel="noopener"><small>${esc(a.topic)} · ${esc(a.date)}</small><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></a>`).join('')
    : `<p>I’m starting to write about ${esc((S.articleTopics || []).join(', ').toLowerCase())}. The first pieces will appear here soon.</p>`;
  $('#about-body').innerHTML = `
    <div class="about-opening">
      <img src="${esc(P.casualPhoto || P.portrait)}" alt="${esc(P.fullName)}">
      <h2 class="about-hi" id="about-hi"></h2>
      <p class="about-lead">${lead}</p>
      <button class="about-scroll" type="button" aria-label="Read more" id="about-more">${I.arrow}</button>
    </div>
    <div class="a-block first ab-in" id="a-story"><h3>My story</h3><p class="big">${esc(A.summary)}</p>${(A.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="a-block ab-in"><h3>What motivates me</h3><ul>${(A.motivations || []).map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>
    <div class="a-block ab-in"><h3>Experience</h3><div class="chapter-body">${xps}</div></div>
    <div class="a-block ab-in"><h3>Education</h3><div class="xp-list">${(S.education || []).map(e => `<div class="xl"><span class="mono">${esc(e.short)}</span><strong>${esc(e.school)}</strong><span>${esc(e.dates)}</span><em>${esc(e.degree)} · ${esc(e.place)}${e.notes?.length ? '<br>' + e.notes.map(esc).join('<br>') : ''}</em></div>`).join('')}</div></div>
    <div class="a-block ab-in"><h3>Credentials</h3><div class="xp-list">${(S.certifications || []).map(c => `<div class="xl"><span class="mono">${esc(c.issuer.split(' ').map(w => w[0]).join('').slice(0, 3))}</span><strong>${esc(c.name)}</strong><span>${esc(c.status)}</span>${c.detail ? `<em>${esc(c.detail)}</em>` : ''}</div>`).join('')}</div></div>
    <div class="a-block ab-in"><h3>Projects & research</h3><div class="proj-grid">${projs}</div></div>
    <div class="a-block ab-in"><h3>Skills & expertise</h3><div class="skill-grid">${(S.skills || []).map(g => `<div><h3>${esc(g.group)}</h3><ul class="tags">${g.items.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}</div></div>
    <div class="a-block ab-in"><h3>Leadership & social impact</h3><div class="xp-list">${(S.impact || []).map(x => `<div class="xl"><span class="mono">${esc(x.short || x.org.split(' ').map(w => w[0]).join('').slice(0, 3))}</span><strong>${esc(x.role)}, ${esc(x.org)}</strong><span>${esc(x.dates)}</span><em>${x.points.map(esc).join(' ')}</em></div>`).join('')}</div></div>
    ${(S.articles || []).length ? `<div class="a-block ab-in" id="a-articles"><h3>Articles & insights</h3>${arts}</div>` : ''}
    <div class="a-block ab-in"><h3>Outside work</h3><ul class="tags">${[...(A.interests || []), ...(A.languages || []).map(l => 'Speaks ' + l)].map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
    <div class="about-peers" id="about-peers"></div>
    <div class="about-cta ab-in"><h3>${esc(S.finale?.statement || '')}</h3><p>${esc(S.finale?.note || '')}</p><div class="btn-row">${links('about').map(l => l.ph ? `<button class="btn ghost" type="button" data-ph="${esc(l.ph)}">${esc(l.label)} ${I.out}</button>` : `<a class="btn" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ${I.out}</a>`).join('')}<button class="btn ghost" type="button" data-act="resume">Résumé ${I.doc}</button></div>${C.email ? `<p class="contact-line">${esc(C.email)}</p>` : ''}</div>`;
  letters($('#about-hi'), `Hi, I’m ${P.firstName}.`);
  mountPeers($('#about-peers'), { heading: 'From the people I’ve worked with' });
  $$('[data-proj]', about).forEach(b => b.addEventListener('click', () => openProject(b.dataset.proj)));
  $('#about-more').addEventListener('click', () => $('#a-story').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }));
}
let aboutIO;
async function openAbout(from, anchor) {
  if (!about.innerHTML.includes('about-opening')) renderAbout();
  if (!$('#about-body').innerHTML) renderAbout();
  if (sheet.open) sheet.close();
  const r = (from && from.getBoundingClientRect) ? from.getBoundingClientRect() : { left: innerWidth - 50, top: 40, width: 0, height: 0 };
  const sp = $('#about-spill');
  sp.style.setProperty('--ox', r.left + r.width / 2 + 'px'); sp.style.setProperty('--oy', r.top + r.height / 2 + 'px');
  about.showModal(); about.scrollTop = 0;
  const inner = $('.sheet-inner', about);
  if (!RM) {
    inner.style.opacity = 0;
    const R = Math.hypot(innerWidth, innerHeight);
    await sp.animate([{ clipPath: `circle(0px at ${r.left + r.width / 2}px ${r.top + r.height / 2}px)` }, { clipPath: `circle(${R}px at ${r.left + r.width / 2}px ${r.top + r.height / 2}px)` }], { duration: 750, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' }).finished;
    inner.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'ease-out', fill: 'forwards' });
    inner.style.opacity = '';
  } else sp.style.clipPath = 'circle(150% at 50% 50%)';
  typeLetters($('#about-hi'), RM ? 0 : 150, 55);
  aboutIO && aboutIO.disconnect();
  aboutIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); aboutIO.unobserve(e.target) } }), { root: about, threshold: .12 });
  $$('.ab-in', about).forEach(el => aboutIO.observe(el));
  if (anchor) setTimeout(() => $('#' + anchor)?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }), RM ? 0 : 250);
}
async function closeAbout() {
  if (!about.open) return;
  if (!RM) {
    const inner = $('.sheet-inner', about), sp = $('#about-spill');
    await inner.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }).finished;
    const ox = sp.style.getPropertyValue('--ox'), oy = sp.style.getPropertyValue('--oy');
    await sp.animate([{ clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${ox} ${oy})` }, { clipPath: `circle(0px at ${ox} ${oy})` }], { duration: 550, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' }).finished;
    inner.getAnimations().forEach(a => a.cancel()); sp.getAnimations().forEach(a => a.cancel());
  }
  about.close();
}

/* =========================================================
   ROUTING + TRANSITIONS
   ========================================================= */
const unlocked = () => !S.gate?.passwordHash || store.get('unlocked') === '1';
function showGallery(animate) {
  gate.hidden = true; gallery.hidden = false;
  scrollTo(0, 0);
  if (animate && !RM) { gallery.classList.remove('enter'); void gallery.offsetWidth; gallery.classList.add('enter') }
  requestAnimationFrame(layoutDeck);
  startAvatarHint();
}
/* Nudge visitors toward the photo button until they open the About page */
let hintTimer = 0;
function nudgeAvatar() {
  const b = $('#about-btn');
  if (gallery.hidden || about.open) return;
  b.classList.remove('nudge'); void b.offsetWidth;
  b.classList.add('greet', 'nudge');
  setTimeout(() => b.classList.remove('greet', 'nudge'), 2600);
}
function startAvatarHint() {
  const b = $('#about-btn');
  clearInterval(hintTimer);
  if (store.get('seenAbout') === '1') { b.classList.remove('hint'); return }
  b.classList.add('hint');
  setTimeout(nudgeAvatar, 1200);
  if (!RM) hintTimer = setInterval(nudgeAvatar, 7000);
}
function stopAvatarHint() {
  store.set('seenAbout', '1'); clearInterval(hintTimer); hideScrollHint();
  $('#about-btn').classList.remove('hint', 'nudge', 'greet');
}
async function enterGallery(from) {
  if (!unlocked()) { $('#pw')?.focus(); return }
  const w = $('#wipe');
  if (!RM && from) {
    const r = from.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    w.style.visibility = 'visible';
    await w.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)` }], { duration: 800, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' }).finished;
  }
  skipRoute = true; location.hash = 'portfolio';
  showGallery(true);
  if (!RM && from) { await w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).finished; w.getAnimations().forEach(a => a.cancel()); w.style.visibility = 'hidden' }
}
function goHome() {
  if (about.open) about.close(); if (sheet.open) sheet.close();
  skipRoute = true; history.pushState('', '', location.pathname + location.search);
  gallery.hidden = true; gate.hidden = false; scrollTo(0, 0); runIntro();
}
let skipRoute = false;
function route() {
  if (skipRoute) { skipRoute = false; return }
  const h = location.hash.slice(1);
  if ((h === 'portfolio' || h === 'about') && unlocked()) {
    showGallery(true);
    if (h === 'about') setTimeout(() => openAbout($('#about-btn')), 400);
  } else if (!gate.hidden && gallery.hidden) { /* already home */ }
  else { gallery.hidden = true; gate.hidden = false; scrollTo(0, 0); runIntro() }
}
addEventListener('hashchange', route);

/* ---------- boot ---------- */
renderGate();
renderGallery();
if ((S.cardLayout || 'grid') === 'grid') initGridLayout();
if (DRAFT) {
  const n = document.createElement('div'); n.className = 'draft-note';
  n.textContent = 'Draft mode: placeholders are visible. Set draftMode to false in js/content.js before publishing.';
  document.body.appendChild(n);
}
const h0 = location.hash.slice(1);
if ((h0 === 'portfolio' || h0 === 'about') && unlocked()) { gate.classList.remove('pre'); route() }
else { $('#portrait').decode?.().catch(() => {}).finally(runIntro) ?? runIntro() }
}
