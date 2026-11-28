/* RUBA core — global state, localisation, pricing, chrome (nav/footer), router, modals.
   Country lives in memory only (refresh / new tab → United States). Demo account data lives in
   sessionStorage so it survives in-site navigation but never leaves this browser tab. */
window.R = (function () {
  const D = window.RUBA_DATA, I = window.RUBA_I18N;
  const TODAY = '2026-11-29';

  /* ---------- storage (may be unavailable inside sandboxed viewers) ---------- */
  const store = {
    get(k, d) { try { const v = sessionStorage.getItem('ruba.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { sessionStorage.setItem('ruba.' + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { sessionStorage.removeItem('ruba.' + k); } catch (e) {} }
  };

  /* ---------- global state ---------- */
  const S = {
    market: 'US',                                  // never persisted
    auth: store.get('auth', null),                 // {name, email, method, since}
    carts: store.get('carts', { US: [], TW: [], SG: [] }),
    codes: store.get('codes', { US: null, TW: null, SG: null }),
    memberBenefit: store.get('memberBenefit', true),
    userOrders: store.get('userOrders', []),       // demo orders created while signed in
    guestOrders: store.get('guestOrders', []),
    userDevices: store.get('userDevices', []),
    sessions: store.get('sessions', 0),
    claimed: store.get('claimed', []),
    wish: store.get('wish', []),
    qna: store.get('qna', []),
    svc: store.get('svc', []),
    profile: store.get('profile', null),
    co: store.get('co', null),                     // checkout draft (no card data)
    lock: store.get('lock', null),                 // {market, total} while paying
    after: null, processing: false, signup: null, q: ''
  };
  const PERSIST = ['auth', 'carts', 'codes', 'memberBenefit', 'userOrders', 'guestOrders', 'userDevices', 'sessions', 'claimed', 'wish', 'qna', 'svc', 'profile', 'co', 'lock'];
  function save() { PERSIST.forEach(k => store.set(k, S[k])); }

  /* ---------- localisation ---------- */
  const M = () => D.MARKETS[S.market];
  const lang = () => M().lang;
  const zh = () => lang() === 'zh';
  function t(key, vars) {
    const e = I[key];
    let s = e == null ? key : (zh() ? e[1] : (S.market === 'SG' && e[2] ? e[2] : e[0]));
    if (s === '' && e) s = e[0] || e[1];
    if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, k) => vars[k] != null ? vars[k] : '');
    return s;
  }
  const L = (o) => o == null ? '' : (typeof o === 'string' ? o : (zh() ? (o.zh || o.en) : ((S.market === 'SG' && o.sg) || o.en || o.zh)));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mname = (code) => L(D.MARKETS[code].name);

  function money(v, cur) {
    const mk = Object.values(D.MARKETS).find(m => m.currency === (cur || M().currency));
    const n = Number(v || 0).toLocaleString(mk.locale, { minimumFractionDigits: mk.dec, maximumFractionDigits: mk.dec });
    return (v < 0 ? '−' : '') + mk.symbol + n.replace('-', '');
  }
  const round = (v, cur) => { const mk = Object.values(D.MARKETS).find(m => m.currency === (cur || M().currency)); const f = Math.pow(10, mk.dec); return Math.round(v * f) / f; };
  function fdate(iso, opt) {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    if (zh()) return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
    return d.toLocaleDateString(M().locale, Object.assign({ year: 'numeric', month: 'short', day: 'numeric' }, opt || {}));
  }
  function addBiz(iso, n) { const d = new Date(iso + 'T12:00:00'); let c = 0; while (c < n) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w && w < 6) c++; } return d.toISOString().slice(0, 10); }

  /* ---------- catalog ---------- */
  const products = (m) => D.PRODUCTS.filter(p => p.market === (m || S.market));
  const product = (id) => D.PRODUCTS.find(p => p.id === id);
  const HOVER = { 'us-custom': 'img/cheek.jpg', 'us-routine': 'img/work.jpg', 'us-gift': 'img/models.jpg', 'us-starter': 'img/rest.jpg', 'us-refill': 'img/review1.jpg', 'sg-travel': 'img/work.jpg', 'sg-premium': 'img/cheek.jpg', 'sg-starter': 'img/rest.jpg', 'sg-gift': 'img/models.jpg', 'sg-refill': 'img/review1.jpg', 'tw-value': 'img/rest.jpg', 'tw-family': 'img/models.jpg', 'tw-duo': 'img/review2.jpg', 'tw-starter': 'img/cheek.jpg', 'tw-gift': 'img/models.jpg', 'tw-refill': 'img/review1.jpg' };
  D.PRODUCTS.forEach(p => { p.hover = HOVER[p.id] || HOVER[p.base] || 'img/cheek.jpg'; });

  /* ---------- cart & pricing ---------- */
  const cart = (m) => S.carts[m || S.market] || (S.carts[m || S.market] = []);
  const cartCount = (m) => cart(m).reduce((a, i) => a + i.qty, 0);
  function addToCart(id, qty) {
    const p = product(id); if (!p || p.market !== S.market) return;
    const c = cart(); const ex = c.find(i => i.id === id);
    if (ex) ex.qty = Math.min(10, ex.qty + (qty || 1)); else c.push({ id, qty: Math.min(10, qty || 1) });
    save(); chrome(); bumpBadge();
    toast(`${t('toast.added')} · ${esc(L(p.name))} × ${qty || 1}`, { href: '#cart', label: t('nav.cart') });
  }
  function setQty(id, q) { const c = cart(); const it = c.find(i => i.id === id); if (!it) return; it.qty = Math.max(1, Math.min(10, q)); save(); chrome(); }
  function removeItem(id) { S.carts[S.market] = cart().filter(i => i.id !== id); if (!cart().length) { S.codes[S.market] = null; S.lock = null; } save(); chrome(); }
  const isMember = () => !!S.auth;

  /* totals(market, items, {ship, state}) — one function feeds cart, checkout, order complete */
  function totals(m, items, o) {
    o = o || {};
    const mk = D.MARKETS[m], pol = D.POLICY[m], cur = mk.currency;
    const lines = items.map(i => { const p = product(i.id); return { p, qty: i.qty, line: round(p.price * i.qty, cur) }; });
    const subtotal = round(lines.reduce((a, l) => a + l.line, 0), cur);
    const code = S.codes[m]; const cp = code && D.COUPONS[code];
    const discount = cp ? round(subtotal * cp.pct / 100, cur) : 0;
    const method = pol.shipping.find(s => s.id === (o.ship || 'std'));
    const memberFree = isMember() && S.memberBenefit && pol.memberFreeShipping && method.id === 'std';
    const shipping = memberFree ? 0 : method.price;
    const memberSave = memberFree ? method.price : 0;
    const base = Math.max(0, subtotal - discount);
    let tax = 0, taxKey = '', taxKnown = true;
    if (pol.tax.type === 'sales') {
      taxKey = 'cart.tax.sales';
      if (o.state) { const r = pol.tax.byState[o.state] != null ? pol.tax.byState[o.state] : pol.tax.fallback; tax = round(base * r / 100, cur); }
      else taxKnown = false;
    } else if (pol.tax.type === 'tw-import') {
      taxKey = 'cart.tax.tw'; tax = base > pol.tax.threshold ? round((base + shipping) * pol.tax.rate / 100, cur) : 0;
    } else { taxKey = 'cart.tax.gst'; tax = round((base + shipping) * pol.tax.rate / 100, cur); }
    const total = round(base + shipping + (taxKnown ? tax : 0), cur);
    return { lines, subtotal, discount, code: cp ? code : null, shipping, memberSave, method, tax, taxKey, taxKnown, total, cur, eta: method.days };
  }

  /* ---------- icons ---------- */
  const ICON = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>', user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.3-3.6 4-5 7-5s5.7 1.4 7 5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 6 6 6-6 6"/>', left: '<path d="m15 6-6 6 6 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.6 3.6 5.4 3.6 8.5s-1.2 5.9-3.6 8.5c-2.4-2.6-3.6-5.4-3.6-8.5S9.6 6.1 12 3.5z"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.2 2.9 7.8 7 9.5 4.1-1.7 7-5.3 7-9.5V6z"/><path d="m9 12 2 2 4-4"/>', truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>', box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    gift: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13"/><path d="M12 7c-2-3-5.5-2.5-5-.5S10 7 12 7zM12 7c2-3 5.5-2.5 5-.5S14 7 12 7z"/>', percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.2"/><circle cx="17" cy="17" r="2.2"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3z"/><path d="M14.5 6.5 17 4l3 3-2.5 2.5"/>', doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>', headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1z"/>',
    out: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>', card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>', lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    map: '<path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11z"/><circle cx="12" cy="10" r="2.3"/>', play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M8 5v14M16 5v14"/>', info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>', star: '<path d="m12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7z"/>',
    device: '<rect x="6" y="6" width="12" height="12" rx="4" transform="rotate(45 12 12)"/>', alert: '<path d="M12 4 2.8 20h18.4z"/><path d="M12 10v4M12 17h.01"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>'
  };
  const ic = (n, cls) => `<svg class="icon ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;
  const FLAG = {
    US: '<svg class="flag" viewBox="0 0 36 26" aria-hidden="true"><rect width="36" height="26" fill="#fff"/>' + [0, 4, 8, 12, 16, 20, 24].map(y => `<rect y="${y}" width="36" height="2" fill="#B22234"/>`).join('') + '<rect width="16" height="14" fill="#3C3B6E"/></svg>',
    TW: '<svg class="flag" viewBox="0 0 36 26" aria-hidden="true"><rect width="36" height="26" fill="#FE0000"/><rect width="18" height="13" fill="#000095"/><circle cx="9" cy="6.5" r="3.2" fill="#fff"/></svg>',
    SG: '<svg class="flag" viewBox="0 0 36 26" aria-hidden="true"><rect width="36" height="13" fill="#EF3340"/><rect y="13" width="36" height="13" fill="#fff"/><circle cx="8" cy="6.5" r="4" fill="#fff"/><circle cx="9.6" cy="6.5" r="3.6" fill="#EF3340"/></svg>'
  };
  const LOGO = '<svg viewBox="0 0 86 26" aria-label="RUBA" role="img"><text x="0" y="22.5" font-family="DM Sans, sans-serif" font-size="27" letter-spacing="2" fill="currentColor" font-weight="400" textLength="60" lengthAdjust="spacingAndGlyphs">RUB</text><path d="M64 23 73 3.5l9 19.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';

  /* ---------- toast / modal ---------- */
  function toast(msg, link) {
    const box = document.getElementById('toasts');
    const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
    el.innerHTML = `${ic('check')}<span>${msg}</span>${link ? ` <a href="${link.href}">${esc(link.label)}</a>` : ''}`;
    box.appendChild(el); setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3600);
  }
  let lastFocus = null;
  function modal(html, opts) {
    closeModal(); lastFocus = document.activeElement;
    const back = document.createElement('div'); back.className = 'modal-back'; back.id = 'modal';
    back.innerHTML = `<div class="modal ${opts && opts.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="mt"><button class="x" data-act="close-modal" aria-label="${t('common.close')}">${ic('x')}</button>${html}</div>`;
    back.addEventListener('mousedown', e => { if (e.target === back) closeModal(); });
    document.body.appendChild(back);
    const f = back.querySelector('input,select,textarea,button:not(.x)') || back.querySelector('.x'); f && f.focus();
    return back;
  }
  function closeModal() { const m = document.getElementById('modal'); if (m) { m.remove(); lastFocus && lastFocus.focus && lastFocus.focus(); } }

  /* ---------- navigation bar & footer (one shared component) ---------- */
  const MENU = [
    { k: 'shop', href: '#shop', label: 'nav.shop', sub: [['#shop', 'nav.kits'], ['#shop-refills', 'nav.refills'], ['#shop-plans', 'nav.plans']] },
    { k: 'about', href: '#about', label: 'nav.about', sub: [['#about', 'nav.story'], ['#news', 'nav.news']] },
    { k: 'tech', href: '#technology', label: 'nav.tech', sub: [['#technology', 'nav.interaction'], ['#clinical', 'nav.clinical']] },
    { k: 'support', href: '#notice', label: 'nav.support', sub: [['#notice', 'nav.notice'], ['#how-to-use', 'nav.howto'], ['#warranty', 'nav.warranty'], ['#shipping', 'nav.shipping'], ['#faq', 'nav.faq']] }
  ];
  let section = '';
  function chrome() {
    document.documentElement.lang = M().locale;
    document.title = zh() ? 'RUBA 官方全球商城' : 'RUBA Official Global Store';
    const n = cartCount();
    const nav = document.getElementById('nav');
    nav.innerHTML = `
      <div class="navbar">
        <a class="logo" href="#home" aria-label="RUBA ${t('common.home')}">${LOGO}</a>
        <ul class="menu" role="list">${MENU.map(m => `<li data-menu="${m.k}" class="${section === m.k ? 'active' : ''}"><a href="${m.href}" aria-haspopup="true" aria-expanded="false">${t(m.label)}</a></li>`).join('')}</ul>
        <div class="tools">
          ${S.auth ? `<span class="who" title="${esc(S.auth.name)}">${esc(S.auth.name)}</span>` : ''}
          <button class="tool" data-act="search-toggle" aria-label="${t('nav.search')}" aria-expanded="false">${ic('search')}</button>
          <a class="tool" href="#cart" aria-label="${t('nav.cart')} (${n})">${ic('bag')}<span class="badge" id="cartBadge" ${n ? '' : 'hidden'}>${n}</span></a>
          <a class="tool" href="${S.auth ? '#passport' : '#account'}" aria-label="${S.auth ? 'RUBA Passport' : t('nav.account')}">${ic('user')}</a>
          <button class="mkt-btn" data-act="mkt-toggle" aria-label="${t('nav.market')}: ${mname(S.market)} ${M().short}" aria-expanded="false" ${S.processing ? 'disabled' : ''}>${M().short}${ic('down')}</button>
        </div>
      </div>
      <div class="subnav" id="subnav" role="menu"></div>
      <div class="mkt-pop" id="mktPop" role="dialog" aria-label="${t('nav.market')}">
        <h3 class="h3" style="font-size:17px">${t('market.title')}</h3>
        <p class="xs muted" style="margin:6px 0 4px">${t('market.desc')}</p>
        <div role="radiogroup">${Object.values(D.MARKETS).map(m => `<button class="mkt-opt" role="radio" aria-checked="${m.code === S.market}" data-act="set-market" data-m="${m.code}">${FLAG[m.code]}<span><b>${L(m.name)}</b><br><small class="muted">${m.code === 'TW' ? '繁體中文' : m.code === 'SG' ? 'English (Singapore)' : 'English (US)'}</small></span><span class="small">${m.symbol} ${m.currency}</span></button>`).join('')}</div>
        <p class="xs muted" style="margin:12px 0 0">${t('market.note')}</p>
      </div>
      <div class="search-pop" id="searchPop" role="dialog" aria-label="${t('nav.search')}">
        <form class="search-field" data-form="search">${ic('search')}<input id="searchInput" type="search" autocomplete="off" placeholder="${t('se.ph')}" aria-label="${t('se.ph')}"><button class="btn btn-primary btn-sm" type="submit">${t('nav.search')}</button></form>
        <div id="searchLive" style="margin-top:14px"></div>
      </div>`;
    bindNav();
    renderFooter();
    const strip = document.getElementById('demoStrip');
    strip.innerHTML = `<b>${t('demo.badge')}</b><span class="ds-more">${t('demo.banner')} · ${FLAG[S.market].replace('class="flag"', 'class="flag" style="width:20px;height:14px"')} ${M().short}${S.auth ? ' · ' + esc(S.auth.name) : ''}</span>`;
  }
  function bindNav() {
    const nav = document.getElementById('nav'), sub = document.getElementById('subnav');
    let timer;
    const open = (k, li) => {
      clearTimeout(timer);
      const m = MENU.find(x => x.k === k); const cur = location.hash || '#home';
      sub.innerHTML = m.sub.map(([h, l]) => `<a role="menuitem" href="${h}" class="${cur === h ? 'cur' : ''}">${t(l)}</a>`).join('');
      sub.classList.add('show');
      nav.querySelectorAll('.menu>li').forEach(x => { x.classList.toggle('open', x === li); x.firstElementChild.setAttribute('aria-expanded', x === li); });
    };
    const close = () => { timer = setTimeout(() => { sub.classList.remove('show'); nav.querySelectorAll('.menu>li').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); }); }, 160); };
    nav.querySelectorAll('.menu>li').forEach(li => {
      li.addEventListener('mouseenter', () => open(li.dataset.menu, li));
      li.firstElementChild.addEventListener('focus', () => open(li.dataset.menu, li));
    });
    sub.addEventListener('mouseenter', () => clearTimeout(timer));
    nav.querySelector('.navbar .tools').addEventListener('mouseenter', close);
    nav.addEventListener('mouseleave', close);
    sub.addEventListener('focusout', e => { if (!nav.contains(e.relatedTarget)) close(); });
    sub.addEventListener('click', () => { sub.classList.remove('show'); });
    const si = document.getElementById('searchInput');
    si.addEventListener('input', () => liveSearch(si.value));
  }
  function liveSearch(q) {
    const box = document.getElementById('searchLive'); if (!box) return;
    const r = window.P && window.P.searchAll ? window.P.searchAll(q) : null;
    if (!q.trim()) { box.innerHTML = `<p class="xs muted" style="margin:0 0 8px">${t('se.popular')}</p><div class="row wrap-row" style="gap:8px">${t('se.pop').map(w => `<button class="chip" data-act="search-term" data-q="${esc(w)}">${esc(w)}</button>`).join('')}</div>`; return; }
    if (!r || (!r.products.length && !r.pages.length && !r.faq.length)) { box.innerHTML = `<p class="small muted">${t('se.none', { q: esc(q) })}</p>`; return; }
    box.innerHTML = `${r.products.slice(0, 3).map(p => `<a href="#product-${p.id}" class="row" style="padding:8px 4px;text-decoration:none"><img src="${p.img}" alt="" style="width:48px;height:46px;border-radius:8px;object-fit:cover"><span style="flex:1">${esc(L(p.name))}<br><small class="muted">${esc(L(p.contents))}</small></span><b class="price">${money(p.price)}</b></a>`).join('')}
      ${r.pages.slice(0, 3).map(pg => `<a href="${pg.href}" class="row" style="padding:8px 4px;text-decoration:none">${ic('doc')}<span>${esc(pg.title)}</span></a>`).join('')}
      <a class="link small" href="#search" data-act="search-go" style="display:inline-block;margin-top:8px">${t('common.viewAll')} →</a>`;
  }
  function renderFooter() {
    const col = (h, items) => `<div><h4>${h}</h4><ul>${items.map(([href, l]) => `<li><a href="${href}">${t(l)}</a></li>`).join('')}</ul></div>`;
    const starter = products().find(p => /starter/.test(p.id));
    document.getElementById('footer').innerHTML = `<div class="wrap"><div class="ft">
      <div class="ft-brand"><a class="logo" href="#home" style="color:#fff" aria-label="RUBA">${LOGO}</a><p>${t('ft.tag')}<br>${t('ft.tag2')}</p><p>${t('ft.support')}<br>company.asen@gmail.com</p></div>
      ${col(t('nav.shop'), [['#shop', 'nav.allProducts'], ['#product-' + (starter ? starter.id : 'us-starter'), 'ft.starter'], ['#shop-refills', 'ft.refill'], ['#cart', 'ft.cart']])}
      ${col(t('nav.tech'), [['#technology', 'ft.interaction'], ['#technology-structure', 'ft.structure'], ['#technology-microcurrent', 'ft.micro'], ['#technology-skin', 'ft.skin'], ['#clinical', 'ft.clinical']])}
      ${col(t('nav.about'), [['#about', 'ft.story'], ['#about-philosophy', 'ft.philosophy'], ['#about-technology', 'ft.techstory'], ['#about-info', 'ft.info'], ['#news', 'nav.news']])}
      ${col(t('nav.support'), [['#notice', 'nav.notice'], ['#how-to-use', 'nav.howto'], ['#shipping', 'nav.shipping'], ['#warranty', 'nav.warranty'], ['#faq', 'ft.faq'], ['#faq-qna', 'ft.qna']])}
      ${col(t('ft.passport'), [['#passport', 'ft.membership'], ['#passport-devices', 'ft.devices'], ['#passport-benefits', 'ft.benefits'], ['#passport-orders', 'ft.orders']])}
    </div><div class="ft-bottom"><span>${t('ft.copy')}</span><button data-act="proto-notes">${t('ft.shipTo', { m: mname(S.market), c: M().currency })}</button></div></div>`;
  }
  function bumpBadge() { const b = document.getElementById('cartBadge'); if (b) { b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 250); } }

  /* ---------- market switching ---------- */
  function setMarket(code, silent) {
    if (S.processing) { toast(t('market.locked')); return; }
    if (!D.MARKETS[code] || code === S.market) { togglePop('mktPop', false); return; }
    const from = S.market; const hadItems = cartCount(from) > 0;
    S.market = code;
    togglePop('mktPop', false);
    chrome();
    // product pages: same product family in the new market, otherwise go to that market's shop
    const h = location.hash.replace('#', '');
    if (h.startsWith('product-')) {
      const p = product(h.slice(8));
      if (p && p.market !== code) {
        const fam = p.id.split('-')[1]; const same = product(code.toLowerCase() + '-' + fam);
        if (same) { location.replace('#product-' + same.id); }
        else { toast(t('pdp.notAvail', { m: mname(code) })); location.replace('#shop'); }
        return;
      }
    }
    if (h === 'checkout' && !cart().length) { location.replace('#cart'); return; }
    window.P.route();
    if (!silent) toast(t('market.switched', { m: mname(code), c: M().currency }) + (hadItems ? '<br><small>' + t('market.cartWarn', { from: mname(from) }) + '</small>' : ''));
  }
  function togglePop(id, force) {
    const el = document.getElementById(id); if (!el) return;
    const show = force == null ? !el.classList.contains('show') : force;
    ['mktPop', 'searchPop'].forEach(x => { if (x !== id) { const o = document.getElementById(x); o && o.classList.remove('show'); } });
    el.classList.toggle('show', show);
    const btn = document.querySelector(id === 'mktPop' ? '[data-act="mkt-toggle"]' : '[data-act="search-toggle"]');
    btn && btn.setAttribute('aria-expanded', show);
    if (show && id === 'searchPop') { const i = document.getElementById('searchInput'); i.value = S.q || ''; liveSearch(i.value); setTimeout(() => i.focus(), 30); }
    if (show && id === 'mktPop') { const c = el.querySelector('[aria-checked="true"]'); c && c.focus(); }
  }

  /* ---------- auth & demo reset ---------- */
  function clearDemo() {
    S.carts = { US: [], TW: [], SG: [] }; S.codes = { US: null, TW: null, SG: null }; S.userOrders = []; S.guestOrders = []; S.userDevices = [];
    S.sessions = 0; S.claimed = []; S.wish = []; S.qna = []; S.svc = []; S.profile = null; S.co = null; S.lock = null; S.memberBenefit = true;
  }
  function signIn(method, email) {
    // Fresh sign-in restores TINO's default sample data and drops data added in an earlier demo session.
    const keepCart = JSON.parse(JSON.stringify(S.carts));
    S.userOrders = []; S.userDevices = []; S.sessions = 0; S.claimed = []; S.profile = null; S.svc = []; S.memberBenefit = true;
    S.carts = keepCart; // items added as a guest in *this* visit stay
    S.auth = { name: D.TINO.profile.name, email: email || D.TINO.profile.email, method, at: Date.now() };
    save(); chrome();
  }
  function signOut() { clearDemo(); S.auth = null; save(); chrome(); toast(t('pp.signedOut')); location.hash = '#home'; }
  const profile = () => Object.assign({}, D.TINO.profile, S.profile || {}, S.auth ? { email: S.auth.email } : {});

  /* ---------- orders & devices ---------- */
  function allOrders() { return S.auth ? [...S.userOrders, ...D.TINO.orders].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)) : []; }
  function findOrder(id) { return [...S.userOrders, ...S.guestOrders, ...(S.auth ? D.TINO.orders : [])].find(o => o.id === id); }
  function devices() { return S.auth ? [...D.TINO.devices, ...S.userDevices] : []; }

  return { D, I, S, store, save, t, L, esc, M, lang, zh, mname, money, round, fdate, addBiz, TODAY, products, product, cart, cartCount, addToCart, setQty, removeItem, totals, isMember,
    ic, FLAG, LOGO, toast, modal, closeModal, chrome, setSection: (s) => { section = s; }, setMarket, togglePop, signIn, signOut, clearDemo, profile, allOrders, findOrder, devices, liveSearch };
})();
