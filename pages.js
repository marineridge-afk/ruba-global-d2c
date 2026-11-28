/* RUBA pages — router + every page. Reads/writes only through R (shared state & data). */
window.P = (function () {
  const { D, S, t, L, esc, money, fdate, ic, FLAG } = R;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const tA = (k) => { const v = t(k); return Array.isArray(v) ? v : []; };
  const proto = (txt) => `<span class="proto">${R.ic('info')}${txt || t('demo.badge')}</span>`;
  const qtyLabel = (p) => p.devices ? t(p.devices > 1 ? 'shop.devices' : 'shop.device', { n: p.devices }) : '';
  const stars = (r) => `<span class="stars" aria-label="${r} / 5">★★★★★</span>`;
  const status = (s) => `<span class="tag ${s === 'delivered' ? 'ok' : s === 'shipped' ? 'warn' : ''}">${t('st.' + s)}</span>`;
  const back = (href, label) => `<a class="link small" href="${href}" style="display:inline-flex;gap:6px;align-items:center">${ic('back')}${label}</a>`;
  const etaText = (d) => `${d[0]}–${d[1]}`;

  /* =========================== HOME =========================== */
  function home() {
    const kits = R.products().filter(p => p.cat === 'kit').slice(0, 4);
    const C = D.CLINICAL.items;
    const faqCats = [['product', 'fq.cat.product'], ['order', 'fq.cat.order'], ['returns', 'fq.cat.returns'], ['warranty', 'fq.cat.warranty']];
    return `
    <section class="home-hero" aria-labelledby="h-hero">
      <img src="img/hero.jpg" alt="${R.zh() ? '臉頰貼著 RUBA 美容儀的女性' : 'Woman wearing two RUBA pods on her cheek'}" fetchpriority="high">
      <div class="wrap">
        <div><h1 id="h-hero">${t('home.hero.t')}</h1><p>${t('home.hero.s')}</p>
          <div class="row"><a class="btn btn-light" href="#shop">${t('home.hero.cta')}</a><a class="btn btn-line" href="#technology">${t('home.hero.cta2')}</a></div></div>
        <a class="dev-card" href="#technology"><img src="img/device-side.jpg" alt=""><b>${t('home.device')}</b></a>
      </div>
    </section>

    <section class="tan-band band" aria-labelledby="h-s1">
      <div class="wrap">
        <div class="slider" data-slider>
          <div class="slides" tabindex="0" aria-label="RUBA">${[['img/skin.jpg', 0], ['img/flow.jpg', 1], ['img/cheek.jpg', 2]].map(([src], i) => `
            <div class="slide"><div class="grid2" style="align-items:center;gap:48px">
              <div class="media" style="aspect-ratio:626/307"><img src="${src}" alt="${i === 0 ? (R.zh() ? 'RUBA 貼於肌膚層次示意' : 'Illustration of RUBA on the skin layers') : i === 1 ? (R.zh() ? '微電流於貼片中流動' : 'Microcurrent flowing across the patch') : (R.zh() ? 'RUBA 貼於臉頰' : 'RUBA attached to a cheek')}" loading="lazy"></div>
              <div><p class="eyebrow">${t('home.s1.eyebrow')}</p><h2 class="h2" id="${i ? '' : 'h-s1'}" style="color:#fff">${t('home.s1.t')}</h2>
                <p class="small" style="margin:18px 0 0;opacity:.9">${t('home.s1.s')}</p>
                <ul class="checks">${C.map(c => `<li>${esc(L(c.name))}</li>`).join('')}</ul>
                <a class="btn btn-light" href="#technology">${t('home.s1.cta')}</a></div>
            </div></div>`).join('')}</div>
          <div class="dots" role="tablist">${[0, 1, 2].map(i => `<button class="dot ${i ? '' : 'on'}" role="tab" aria-label="${i + 1} / 3" data-act="slide" data-i="${i}"></button>`).join('')}</div>
        </div>
      </div>
    </section>

    <section class="life band" aria-labelledby="h-life">
      <div class="wrap life-grid">
        <div class="reveal"><p class="eyebrow">${t('home.life.eyebrow')}</p><h2 class="h1" id="h-life">${t('home.life.t')}</h2><p class="lead">${t('home.life.s')}</p>
          <div class="arrows" style="margin-top:28px"><button class="arrow" data-act="life-scroll" data-d="-1" aria-label="${t('common.prev')}">${ic('left')}</button><button class="arrow" data-act="life-scroll" data-d="1" aria-label="${t('common.next')}">${ic('right')}</button></div></div>
        <div class="life-cards" id="lifeCards">
          ${[['work', 'img/work.jpg'], ['rest', 'img/rest.jpg'], ['move', 'img/review2.jpg']].map(([k, src]) => `<a class="life-card" href="#how-to-use"><img src="${src}" alt="" loading="lazy"><div><h3>${t('home.life.' + k)}</h3><p>${t('home.life.' + k + 'S')}</p></div></a>`).join('')}
        </div>
      </div>
    </section>

    <section class="kit-band band" aria-labelledby="h-kits">
      <div class="wrap">
        <h2 class="h1" id="h-kits" style="color:#fff">${t('home.kits.t')}</h2><p class="lead" style="color:#fff;opacity:.9">${t('home.kits.s')}</p>
        <div class="grid4" style="margin-top:40px">${kits.map(p => `<a class="mini-kit reveal" href="#product-${p.id}"><img src="${p.img}" alt="${esc(L(p.name))}" loading="lazy"><div><span>${esc(L(p.name))}</span><b class="price">${money(p.price)}</b></div></a>`).join('')}</div>
        <div style="margin-top:32px"><a class="btn btn-light" href="#shop">${t('nav.allProducts')}</a></div>
      </div>
    </section>

    <section class="band" aria-labelledby="h-ba">
      <div class="wrap">
        <h2 class="h1 reveal" id="h-ba">${t('home.ba.t')}</h2><p class="lead">${t('home.ba.s')}</p>
        <div class="grid2" style="margin-top:40px;align-items:center;gap:56px">
          ${baSlider()}
          <div id="homeResult">${homeResult(2)}</div>
        </div>
        <p class="xs muted" style="margin-top:14px">${t('home.ba.note')} ${esc(L(D.CLINICAL.disclaimer))}</p>
      </div>
    </section>

    <section class="band" style="padding-top:24px" aria-labelledby="h-rev">
      <div class="wrap" style="display:grid;grid-template-columns:320px 1fr;gap:48px;align-items:center">
        <div><h2 class="h1" id="h-rev">${t('home.rev.t')}</h2><p class="lead small">${t('home.rev.s')}</p><a class="btn btn-primary" href="#faq-qna" style="margin-top:20px">${t('home.rev.cta')}</a></div>
        <div class="grid2">
          <figure class="review reveal" style="margin:0"><img src="img/review1.jpg" alt="${R.zh() ? '顧客分享的 RUBA 使用照片' : 'Customer photo wearing RUBA'}" loading="lazy"><figcaption><div style="font:600 40px/1 Georgia,serif;color:var(--tan)">“</div><p style="margin:0 0 10px">${t('home.rev1')}</p>${stars(5)}<p class="small" style="margin:6px 0 0"><b>Jessica K.</b><br><span class="muted">4 Weeks · Cheeks</span></p></figcaption></figure>
          <figure class="review reveal" style="margin:0"><img src="img/review2.jpg" alt="${R.zh() ? '顧客分享的 RUBA 使用照片' : 'Customer photo wearing RUBA outdoors'}" loading="lazy"><figcaption><p class="small muted">${t('home.rev.note')}</p></figcaption></figure>
        </div>
      </div>
    </section>

    <section class="band sm" aria-labelledby="h-pp">
      <div class="wrap"><a class="promo-card dark" href="${S.auth ? '#passport' : '#account'}" style="grid-template-columns:1fr 420px;min-height:260px">
        <div style="padding:40px 48px"><p class="eyebrow" style="color:#F6E1D5">RUBA Passport</p><h2 class="h2" id="h-pp" style="color:#fff">${t('home.passport.t')}</h2><p style="opacity:.9;max-width:520px">${t('home.passport.s')}</p><span class="btn btn-light" style="margin-top:12px">${t('home.passport.cta')}</span></div>
        <img src="img/passport-hero.jpg" alt="" loading="lazy"></a></div>
    </section>

    <section class="band" style="padding-top:24px" aria-labelledby="h-faq">
      <div class="wrap"><h2 class="h1" id="h-faq">${t('home.faq.t')}</h2>
        ${faqCats.map(([c, l]) => { const items = D.FAQ.filter(f => f.c === c); return `<div class="acc"><button aria-expanded="false" data-act="acc">${t(l)}${ic('down')}</button><div class="acc-body"><div>${items.map(f => `<p><b>${esc(L(f.q))}</b><br>${esc(L(f.a))}</p>`).join('')}<p><a class="link" href="#faq">${t('common.viewAll')}</a></p></div></div></div>`; }).join('')}
      </div>
    </section>`;
  }
  function baSlider() {
    return `<div class="ba" style="--x:50%"><img src="img/before.jpg" alt="${t('home.ba.before')}"><img class="ba-after" src="img/after.jpg" alt="${t('home.ba.after')}">
      <span class="ba-line"></span><span class="ba-knob" aria-hidden="true">${ic('left')}${ic('right')}</span>
      <span class="ba-lab" style="left:16px">${t('home.ba.before').toUpperCase()}</span><span class="ba-lab" style="right:16px">${t('home.ba.after').toUpperCase()}</span>
      <input type="range" min="0" max="100" value="50" aria-label="${t('home.ba.drag')}" data-ba></div>`;
  }
  function homeResult(i) {
    const C = D.CLINICAL.items, c = C[i];
    return `<p class="eyebrow">${String(i + 1).padStart(2, '0')} / ${esc(L(c.name)).toUpperCase()}</p><h3 class="h2">${esc(L(c.name))} <span class="big-val" style="font-size:34px;color:var(--brown)">${c.v}</span></h3>
      <p class="lead small">${t('shop.cond')}</p><div class="bar" style="margin:18px 0 26px"><i style="width:${c.w}%"></i></div>
      <div class="row between"><a class="btn btn-primary" href="#clinical">${t('home.ba.cta')}</a>
      <div class="row" style="gap:8px"><button class="arrow" data-act="home-res" data-i="${(i + C.length - 1) % C.length}" aria-label="${t('common.prev')}">${ic('left')}</button><span class="small muted">${i + 1} / ${C.length}</span><button class="arrow" data-act="home-res" data-i="${(i + 1) % C.length}" aria-label="${t('common.next')}">${ic('right')}</button></div></div>`;
  }

  /* =========================== SHOP =========================== */
  let shopSort = 'rec';
  function pcard(p) {
    const w = S.wish.includes(p.id);
    return `<article class="pcard reveal">
      <div style="position:relative"><a class="pimg" href="#product-${p.id}" aria-label="${esc(L(p.name))}"><img src="${p.img}" alt="${esc(L(p.name))} — ${esc(L(p.contents))}" loading="lazy"><img class="h" src="${p.hover}" alt="" loading="lazy"></a>
      <button class="wish" data-act="wish" data-id="${p.id}" aria-pressed="${w}" aria-label="${t('shop.wish')}: ${esc(L(p.name))}">${ic('heart')}</button></div>
      <div class="pbody"><h3 class="pname"><a href="#product-${p.id}"><b>${esc(L(p.name))}</b> [${t('shop.totalPatches', { n: p.patches })}]</a></h3>
      <p class="pmeta">${p.devices ? qtyLabel(p) + ` <small>[${esc(L(p.contents))}]</small>` : esc(L(p.contents))}</p>
      <div class="pfoot"><div><div class="pprice price">${money(p.price)}</div><div class="prate">☆ ${p.rating.toFixed(1)} | ${t('shop.review', { n: p.reviews })}</div>${p.proto ? `<div style="margin-top:6px">${proto(t('shop.protoPrice'))}</div>` : ''}</div>
      <button class="add" data-act="add" data-id="${p.id}" aria-label="${t('shop.addCart')}: ${esc(L(p.name))}">${ic('bag')}</button></div></div></article>`;
  }
  function shop(tab) {
    tab = tab || 'kits';
    const cat = { kits: 'kit', refills: 'refill', plans: 'plan' }[tab];
    let list = R.products().filter(p => p.cat === cat);
    if (shopSort === 'low') list.sort((a, b) => a.price - b.price); else if (shopSort === 'high') list.sort((a, b) => b.price - a.price); else if (shopSort === 'patch') list.sort((a, b) => b.patches - a.patches);
    const title = S.market === 'TW' ? t('shop.tw') : t('shop.t');
    return `<div class="page-top"><div class="wrap">
      <h1 class="h-display" style="text-align:center;color:var(--btn)">${title}</h1>
      <p class="lead" style="text-align:center;margin:12px auto 0">${t('shop.s', { m: R.mname(S.market) })}</p>
      <div class="tabs-center" role="tablist">${[['kits', 'nav.kits', '#shop'], ['refills', 'nav.refills', '#shop-refills'], ['plans', 'nav.plans', '#shop-plans']].map(([k, l, h]) => `<a class="chip ${k === tab ? 'on' : ''}" role="tab" aria-selected="${k === tab}" href="${h}">${t(l)}</a>`).join('')}</div>
      <div class="row between" style="margin-bottom:24px"><p class="small muted" style="margin:0">${list.length} ${R.zh() ? '件商品' : 'products'}</p>
        <label class="row small" style="gap:10px">${t('shop.sort')}<select class="input" style="height:40px;width:auto" data-act="sort">${['rec', 'low', 'high', 'patch'].map(s => `<option value="${s}" ${s === shopSort ? 'selected' : ''}>${t('shop.sort.' + s)}</option>`).join('')}</select></label></div>
      ${tab === 'plans' ? `<div class="alert warn" style="margin-bottom:28px">${ic('info')}<span>${t('shop.planNote')}</span></div>` : ''}
      <div class="grid3" style="gap:48px 32px">${list.map(pcard).join('')}</div>
      <section class="explore-band" aria-labelledby="h-exp">${clinicalWidget('shop', 2)}</section>
    </div></div><div style="height:96px"></div>`;
  }
  function clinicalWidget(id, i) {
    const C = D.CLINICAL.items, c = C[i];
    return `<div class="media" style="aspect-ratio:1/0.75"><img src="img/models.jpg" alt="${R.zh() ? '三位使用 RUBA 的模特兒' : 'Three models wearing RUBA on the cheek'}" style="object-position:50% 30%" loading="lazy"></div>
      <div data-clin="${id}"><h2 class="h2" id="h-exp">${t('shop.explore')}</h2><p class="small muted" style="margin:6px 0 18px">${t('shop.exploreS')}</p>
        <div class="area-tabs" role="tablist">${C.map((x, j) => `<button role="tab" aria-pressed="${j === i}" data-act="clin" data-w="${id}" data-i="${j}">${esc(L(x.area))}</button>`).join('')}</div>
        <div style="margin-top:24px"><h3 class="h3">${t('shop.results', { a: esc(L(c.area)) })}</h3><p class="small" style="margin:4px 0 14px">${t('shop.cond')}</p>
        <div class="row" style="gap:20px"><div class="bar" style="flex:1;height:14px"><i style="width:${c.w}%"></i></div><span class="big-val">${c.v}</span></div>
        <p class="small muted">${esc(L(c.name))} ${t('shop.after4')}</p>
        <p class="xs muted" style="margin-top:16px">${esc(L(D.CLINICAL.meta))}<br>${esc(L(D.CLINICAL.disclaimer))}</p></div></div>`;
  }

  /* =========================== PRODUCT DETAIL =========================== */
  let pdpQty = 1;
  function pdp(id) {
    const p = R.product(id);
    if (!p) return notFound();
    if (p.market !== S.market) { setTimeout(() => { const fam = p.id.split('-')[1]; const same = R.product(S.market.toLowerCase() + '-' + fam); location.replace(same ? '#product-' + same.id : '#shop'); if (!same) R.toast(t('pdp.notAvail', { m: R.mname(S.market) })); }); return '<div class="page-top"></div>'; }
    pdpQty = 1;
    const sib = R.products().filter(x => x.cat === p.cat);
    const pol = D.POLICY[S.market];
    const gal = [p.img, p.hover, 'img/flow.jpg', 'img/skin.jpg'];
    const steps = tA('hu.steps');
    const catLabel = { kit: 'nav.kits', refill: 'nav.refills', plan: 'nav.plans' }[p.cat];
    return `<div class="page-top"><div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb"><a href="#home">${t('common.home')}</a>${ic('right')}<a href="${p.cat === 'kit' ? '#shop' : p.cat === 'refill' ? '#shop-refills' : '#shop-plans'}">${t(catLabel)}</a>${ic('right')}<span aria-current="page">${esc(L(p.name))}</span></nav>
      <div class="pdp">
        <div><div class="gallery-main" id="galMain"><img src="${p.img}" alt="${esc(L(p.name))} — ${esc(L(p.contents))}" data-act="zoom"></div>
          <div class="thumbs">${gal.map((g, i) => `<button data-act="thumb" data-src="${g}" aria-current="${i === 0}" aria-label="${i + 1} / ${gal.length}"><img src="${g}" alt=""></button>`).join('')}</div></div>
        <aside class="buy" aria-labelledby="h-pdp">
          ${p.proto ? proto(p.cat === 'plan' ? t('shop.planNote') : t('shop.protoPrice')) : ''}
          <h1 class="h2" id="h-pdp" style="margin-top:8px">${esc(L(p.name))} <span style="font-weight:400;font-size:20px">[${t('shop.totalPatches', { n: p.patches })}]</span></h1>
          <p class="muted" style="margin:6px 0 0">${p.devices ? qtyLabel(p) + ' · ' : ''}${esc(L(p.contents))}</p>
          <p class="small" style="margin:8px 0 0">${stars(5)} <span class="muted">${p.rating.toFixed(1)} · ${t('shop.review', { n: p.reviews })}</span></p>
          <p class="pprice price" style="font-size:30px;margin:16px 0 4px">${money(p.price)}</p>
          <p class="small" style="color:var(--ink2)">${esc(L(p.desc))}</p>
          ${sib.length > 1 ? `<div style="margin-top:20px"><span class="label" id="kitLbl">${t('pdp.kit')}</span><div class="kit-opts" role="radiogroup" aria-labelledby="kitLbl">${sib.map(s => `<button class="kit-opt" role="radio" aria-checked="${s.id === p.id}" data-act="pdp-kit" data-id="${s.id}"><b>${esc(L(s.name))}</b><span>${s.patches} ${R.zh() ? '片' : 'patches'} · ${money(s.price)}</span></button>`).join('')}</div></div>` : ''}
          <div class="row between" style="margin-top:22px"><span class="label">${t('pdp.qty')}</span>
            <div class="qty"><button data-act="pdp-qty" data-d="-1" aria-label="${t('cart.dec')}" disabled>${ic('minus')}</button><output id="pdpQty" aria-live="polite">1</output><button data-act="pdp-qty" data-d="1" aria-label="${t('cart.inc')}">${ic('plus')}</button></div></div>
          <div class="row between" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line)"><span>${t('pdp.total')}</span><b class="price" id="pdpTotal" style="font-size:20px" data-price="${p.price}">${money(p.price)}</b></div>
          <div class="grid2" style="gap:10px;margin-top:18px"><button class="btn btn-ghost" data-act="pdp-add" data-id="${p.id}">${t('pdp.add')}</button><button class="btn btn-primary" data-act="pdp-buy" data-id="${p.id}">${t('pdp.buy')}</button></div>
          <ul class="perks">
            <li>${ic('truck')}${t('pdp.ship', { d: etaText(pol.shipping[0].days) })}</li>
            <li>${ic('user')}${t('pdp.member')}</li>
            <li>${ic('box')}${t('pdp.returns', { n: pol.returnDays })} ${proto()}</li>
            ${p.devices ? `<li>${ic('shield')}${t('pdp.warranty', { n: pol.warrantyYears })}</li>` : ''}
          </ul>
        </aside>
      </div>
      <nav class="sticky-tabs" aria-label="${esc(L(p.name))}">${[['ov', 'pdp.tab.overview'], ['tech', 'pdp.tab.tech'], ['res', 'pdp.tab.results'], ['use', 'pdp.tab.use'], ['box', 'pdp.tab.box']].map(([k, l], i) => `<a href="#product-${p.id}" data-act="jump" data-to="pd-${k}" class="${i ? '' : 'on'}">${t(l)}</a>`).join('')}</nav>
      <section class="detail-sec" id="pd-ov"><div class="grid2" style="align-items:center;gap:56px"><div class="media" style="aspect-ratio:2/1"><img src="img/cheek.jpg" alt="" loading="lazy"></div><div><p class="eyebrow">RUBA™</p><h2 class="h1">${t('pdp.intro.t')}</h2><p class="lead">${t('pdp.intro.s')}</p></div></div>
        <div class="grid2" style="margin-top:56px;gap:48px"><div class="panel"><h3 class="h3">${t('pdp.why.t')}</h3><p style="color:var(--ink2)">${t('pdp.why.s')}</p></div><div class="panel"><h3 class="h3">${t('pdp.who.t')}</h3><ul style="padding-left:18px;color:var(--ink2);margin:10px 0 0">${tA('pdp.who').map(x => `<li style="margin:6px 0">${x}</li>`).join('')}</ul></div></div></section>
      <section class="detail-sec" id="pd-tech"><div class="grid2" style="gap:56px;align-items:center"><div><p class="eyebrow">${t('nav.tech')}</p><h2 class="h1">${t('te.micro.t')}</h2><p class="lead">${t('te.micro.s')}</p>
        <ul class="perks">${tA('te.parts').map(([a, b]) => `<li style="align-items:flex-start">${ic('check')}<span><b>${a}</b> — ${b}</span></li>`).join('')}</ul><a class="btn btn-ghost" href="#technology" style="margin-top:16px">${t('common.learnMore')}</a></div>
        <div class="hotspot-wrap"><img src="img/flow.jpg" alt="${R.zh() ? '微電流於貼片四瓣中流動' : 'Microcurrent flow across the four leaves of the patch'}" loading="lazy"></div></div></section>
      <section class="detail-sec" id="pd-res"><h2 class="h1">${t('cl.t')}</h2><p class="lead">${esc(L(D.CLINICAL.meta))}</p>
        <div class="grid2" style="margin-top:36px;gap:56px;align-items:center">${baSlider()}<div>${D.CLINICAL.items.map(c => `<div style="margin-bottom:18px"><div class="row between small"><span><b>${esc(L(c.name))}</b> <span class="muted">${t('shop.after4')}</span></span><b class="price">${c.v}</b></div><div class="bar" style="margin-top:6px"><i style="width:${c.w}%" data-w="${c.w}"></i></div></div>`).join('')}</div></div>
        <p class="xs muted" style="margin-top:18px">${esc(L(D.CLINICAL.disclaimer))}</p></section>
      <section class="detail-sec" id="pd-use"><h2 class="h1">${t('hu.t')}</h2><p class="lead">${t('hu.s')}</p>
        <ol class="grid3" style="list-style:none;padding:0;margin:32px 0 0;grid-template-columns:repeat(5,1fr)">${steps.map(([a, b], i) => `<li class="card" style="padding:22px"><span class="tag">${i + 1}</span><h3 class="h3" style="margin:12px 0 6px;font-size:17px">${a}</h3><p class="small" style="margin:0;color:var(--ink2)">${b}</p></li>`).join('')}</ol>
        <a class="btn btn-ghost" href="#how-to-use" style="margin-top:24px">${t('nav.howto')}</a></section>
      <section class="detail-sec" id="pd-box" style="border:0"><div class="grid2" style="gap:56px;align-items:center"><div class="media" style="aspect-ratio:385/365"><img src="${p.img}" alt="${esc(L(p.name))}" loading="lazy"></div>
        <div><h2 class="h1">${t('pdp.inbox')}</h2><ul class="perks" style="font-size:16px">${(L(p.inbox) || []).map(x => `<li>${ic('check')}${esc(x)}</li>`).join('')}</ul>
        <div class="panel" style="margin-top:24px;padding:22px"><h3 class="h3" style="font-size:17px">${t('pdp.safety.t')}</h3><p class="small" style="margin:6px 0 0;color:var(--ink2)">${t('pdp.safety.s')}</p></div></div></div></section>
    </div></div>`;
  }

  /* =========================== TECHNOLOGY / CLINICAL =========================== */
  function tech() {
    const parts = tA('te.parts'), layers = tA('te.layers'), cmp = tA('te.cmp');
    const spots = [[24, 40], [24, 22], [72, 60], [30.8, 46.5]];
    return `<section class="hero-band" style="min-height:560px"><img src="img/cheek.jpg" alt=""><div class="wrap"><p class="eyebrow" style="color:#F6E1D5">${t('nav.tech')}</p><h1 class="h-display">${t('te.hero.t')}</h1><p class="lead">${t('te.hero.s')}</p></div></section>
    <section class="band" id="interaction" aria-labelledby="h-act"><div class="wrap grid2" style="align-items:center;gap:56px">
      <div><h2 class="h1" id="h-act">${t('te.activate')}</h2><p class="lead">${t('te.activateS')}</p><button class="btn btn-primary" data-act="activate" aria-pressed="false" style="margin-top:24px">${ic('play')}<span>${t('te.off')}</span></button></div>
      <div class="hotspot-wrap off" id="actWrap"><img src="img/flow.jpg" alt="${R.zh() ? 'RUBA 貼片兩種角度，微電流點亮四瓣' : 'Two views of the RUBA device on its patch with microcurrent flow lit across the four leaves'}"></div></div></section>
    <section class="band" id="structure" style="background:var(--cream)" aria-labelledby="h-st"><div class="wrap">
      <h2 class="h1" id="h-st">${t('te.struct.t')}</h2>
      <div class="grid2" style="margin-top:36px;gap:48px;align-items:center">
        <div class="hotspot-wrap" style="background:#fff"><img src="img/flow.jpg" alt="">${spots.map(([x, y], i) => `<button class="hs" style="left:${x}%;top:${y}%" data-act="hs" data-i="${i}" aria-pressed="${i === 0}" aria-label="${parts[i][0]}">${i + 1}</button>`).join('')}</div>
        <div><div class="card" id="hsInfo" aria-live="polite"><span class="tag">1</span><h3 class="h2" style="margin:12px 0 8px">${parts[0][0]}</h3><p style="color:var(--ink2);margin:0">${parts[0][1]}</p></div>
          <ol style="margin:20px 0 0;padding-left:20px;color:var(--ink2)">${parts.map(p => `<li style="margin:6px 0">${p[0]}</li>`).join('')}</ol></div>
      </div></div></section>
    <section class="band" id="microcurrent" aria-labelledby="h-mc"><div class="wrap grid2" style="gap:56px;align-items:center">
      <div class="media" style="aspect-ratio:420/317;background:#fff"><img src="img/device-side.jpg" alt="${R.zh() ? 'RUBA 主機與貼片側面' : 'RUBA device on its patch, side view'}" style="object-fit:contain" loading="lazy"></div>
      <div><h2 class="h1" id="h-mc">${t('te.micro.t')}</h2><p class="lead">${t('te.micro.s')}</p></div></div></section>
    <section class="band" id="skin" style="background:var(--sand)" aria-labelledby="h-sk"><div class="wrap">
      <h2 class="h1" id="h-sk">${t('te.skin.t')}</h2><p class="lead">${t('te.skin.s')}</p>
      <div class="grid2" style="margin-top:36px;gap:40px;align-items:center;grid-template-columns:1.4fr 1fr">
        <div class="skin-vis"><img src="img/skin.jpg" alt="${R.zh() ? '肌膚層次示意圖' : 'Illustration of skin layers under the RUBA device'}" style="width:100%"><span class="glow" id="skinGlow" style="top:36%;height:20%"></span></div>
        <div class="layer-btns">${layers.map(([a, b], i) => `<button data-act="layer" data-i="${i}" aria-pressed="${i === 0}"><b>${a}</b><br><span class="small muted">${b}</span></button>`).join('')}</div>
      </div></div></section>
    <section class="band" aria-labelledby="h-cmp"><div class="wrap"><h2 class="h1" id="h-cmp">${t('te.cmp.t')}</h2>
      <table class="cmp" style="margin-top:32px"><thead><tr>${cmp[0].map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${cmp.slice(1).map(r => `<tr><th scope="row" style="background:#fff">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
      <div class="row" style="margin-top:32px"><a class="btn btn-primary" href="#clinical">${t('te.cta')}</a><a class="btn btn-ghost" href="#shop">${t('home.hero.cta')}</a></div></div></section>`;
  }
  function clinical() {
    return `<div class="page-top"><div class="wrap">
      <nav class="crumb"><a href="#technology">${t('nav.tech')}</a>${ic('right')}<span aria-current="page">${t('cl.t')}</span></nav>
      <h1 class="h-display">${t('cl.t')}</h1><p class="lead">${t('cl.s')} ${esc(L(D.CLINICAL.meta))}</p>
      <section class="explore-band" style="margin-top:40px" aria-labelledby="h-exp">${clinicalWidget('cl', 0)}</section>
      <section class="band"><h2 class="h2">${t('cl.ba')}</h2><div class="grid2" style="margin-top:28px;gap:56px;align-items:center">${baSlider()}
        <div>${D.CLINICAL.items.map(c => `<div style="margin-bottom:18px"><div class="row between small"><span><b>${esc(L(c.name))}</b> <span class="muted">${t('shop.after4')}</span></span><b class="price">${c.v}</b></div><div class="bar" style="margin-top:6px"><i data-w="${c.w}"></i></div></div>`).join('')}</div></div>
        <div class="alert info" style="margin-top:32px">${ic('info')}<span>${esc(L(D.CLINICAL.disclaimer))}</span></div>
        <div class="row" style="margin-top:28px"><a class="btn btn-primary" href="#shop">${t('home.hero.cta')}</a><a class="btn btn-ghost" href="#how-to-use">${t('nav.howto')}</a></div></section>
    </div></div>`;
  }

  /* =========================== ABOUT / NEWS =========================== */
  function about() {
    const vals = tA('ab.vals'), info = tA('ab.info');
    return `<section class="hero-band" style="min-height:600px;background:#efe6df"><img src="img/models.jpg" alt="${R.zh() ? '三位不同膚色的模特兒臉頰貼著 RUBA' : 'Three models with different skin tones wearing RUBA'}" style="object-position:50% 25%"><div class="wrap"><p class="eyebrow" style="color:#F6E1D5">${t('nav.story')}</p><h1 class="h-display">${t('ab.hero.t')}</h1><p class="lead">${t('ab.hero.s')}</p></div></section>
    <section class="band" id="story"><div class="wrap grid2" style="gap:64px;align-items:center"><div class="reveal"><h2 class="h1">${t('ab.why.t')}</h2><p class="lead">${t('ab.why.s')}</p></div><div class="media reveal" style="aspect-ratio:332/400"><img src="img/work.jpg" alt="" loading="lazy"></div></div></section>
    <section class="band" id="philosophy" style="background:var(--cream)"><div class="wrap"><p class="eyebrow">Effortless · Everyday · Confident</p><h2 class="h1">${t('ab.phil.t')}</h2>
      <div class="grid3" style="margin-top:36px">${vals.map(([a, b], i) => `<div class="card reveal"><span class="tag">${['✦', '◐', '✓'][i]}</span><h3 class="h2" style="margin:14px 0 8px">${a}</h3><p style="color:var(--ink2);margin:0">${b}</p></div>`).join('')}</div></div></section>
    <section class="band" id="technology"><div class="wrap grid2" style="gap:64px;align-items:center"><div class="hotspot-wrap reveal"><img src="img/flow.jpg" alt="" loading="lazy"></div><div class="reveal"><h2 class="h1">${t('ab.tech.t')}</h2><p class="lead">${t('ab.tech.s')}</p><a class="btn btn-ghost" href="#technology" style="margin-top:20px">${t('nav.tech')}</a></div></div></section>
    <section class="band" style="background:var(--tan);color:#fff"><div class="wrap grid2" style="gap:64px;align-items:center"><div><h2 class="h1" style="color:#fff">${t('ab.diverse.t')}</h2><p class="lead" style="color:#fff;opacity:.9">${t('ab.diverse.s')}</p></div><div class="row wrap-row" style="gap:12px">${Object.values(D.MARKETS).map(m => `<span class="tag" style="background:rgba(255,255,255,.2);color:#fff;font-size:15px;padding:10px 16px">${FLAG[m.code]} ${L(m.name)}</span>`).join('')}</div></div></section>
    <section class="band" id="info"><div class="wrap"><h2 class="h1">${t('ab.info.t')}</h2><table class="tbl" style="margin-top:28px"><tbody>${info.map(([a, b]) => `<tr><th scope="row" style="width:240px">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>
      <div class="row" style="margin-top:28px"><a class="btn btn-primary" href="#news">${t('nav.news')}</a><a class="btn btn-ghost" href="#shop">${t('home.hero.cta')}</a></div></div></section>`;
  }
  let newsCat = 'all', newsQ = '', newsPage = 1;
  function news() {
    return `<section class="hero-band" style="min-height:420px"><img src="img/skin.jpg" alt=""><div class="wrap"><h1 class="h-display">${t('news.t')}</h1><p class="lead">${t('news.s')}</p></div></section>
      <div class="wrap band sm"><div class="row between wrap-row" style="gap:20px">
        <div class="row wrap-row" style="gap:8px" role="tablist">${['all', 'brand', 'tech', 'awards', 'events'].map(c => `<button class="chip" data-act="news-cat" data-c="${c}" aria-pressed="${c === newsCat}">${t('news.cat.' + c)}</button>`).join('')}</div>
        <form class="search-field" data-form="news" style="width:380px;height:46px">${ic('search')}<input id="newsQ" type="search" value="${esc(newsQ)}" placeholder="${t('news.search')}" aria-label="${t('news.search')}"><button class="btn btn-primary btn-sm" type="submit">${t('nav.search')}</button></form></div>
        <p class="xs muted" style="margin:18px 0 0">${t('news.note')}</p>
        <div id="newsList">${newsList()}</div></div>`;
  }
  function newsList() {
    const q = newsQ.trim().toLowerCase();
    const list = D.NEWS.filter(n => (newsCat === 'all' || n.cat === newsCat) && (!q || [n.t.en, n.t.zh, n.s.en, n.s.zh, 'ruba asen'].join(' ').toLowerCase().includes(q)));
    const per = 5, pages = Math.max(1, Math.ceil(list.length / per)); newsPage = Math.min(newsPage, pages);
    if (!list.length) return `<div class="empty"><div class="ico">${ic('search')}</div><p>${t('news.empty')}</p><button class="btn btn-ghost" data-act="news-clear">${t('news.clear')}</button></div>`;
    return list.slice((newsPage - 1) * per, newsPage * per).map(n => `<article class="news-row"><div class="thumb"><img src="${n.img}" alt="" loading="lazy"></div><div>
        <span class="tag">${t('news.cat.' + n.cat)}</span><h3>${esc(L(n.t))}</h3><p class="small" style="margin:0;color:var(--ink2)">${esc(L(n.s))}</p>
        <p class="xs muted" style="margin:10px 0 0">${t('news.src')} · <span class="tag warn">${t('news.pending')}</span></p></div></article>`).join('')
      + `<nav class="pager" aria-label="Pagination"><button data-act="news-page" data-p="${newsPage - 1}" ${newsPage === 1 ? 'disabled' : ''} aria-label="${t('common.prev')}">${ic('left')}</button>${Array.from({ length: pages }, (_, i) => `<button data-act="news-page" data-p="${i + 1}" ${i + 1 === newsPage ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('')}<button data-act="news-page" data-p="${newsPage + 1}" ${newsPage === pages ? 'disabled' : ''} aria-label="${t('common.next')}">${ic('right')}</button></nav>`;
  }

  /* =========================== SUPPORT =========================== */
  function supHead(active, title, sub) {
    const tabs = [['notice', '#notice', 'nav.notice'], ['howto', '#how-to-use', 'nav.howto'], ['warranty', '#warranty', 'nav.warranty'], ['shipping', '#shipping', 'nav.shipping'], ['faq', '#faq', 'nav.faq']];
    return `<div class="page-top" style="background:var(--cream);padding-bottom:40px"><div class="wrap"><nav class="crumb"><a href="#notice">${t('sp.t')}</a>${ic('right')}<span aria-current="page">${title}</span></nav>
      <h1 class="h-display">${title}</h1><p class="lead">${sub}</p>
      <nav class="sp-tabs" style="margin:28px 0 0" aria-label="${t('sp.t')}">${tabs.map(([k, h, l]) => `<a class="chip ${k === active ? 'on' : ''}" href="${h}" ${k === active ? 'aria-current="page"' : ''}>${t(l)}</a>`).join('')}</nav></div></div>`;
  }
  function contactCard() {
    return `<div class="panel row between wrap-row" style="margin-top:56px"><div><h2 class="h3">${t('sp.contact.t')}</h2><p class="small" style="margin:6px 0 0;color:var(--ink2)">${t('sp.contact.s')}</p></div><button class="btn btn-primary" data-act="contact">${ic('headset')}${t('pp.contact')}</button></div>`;
  }
  let noticeType = 'all', noticeQ = '';
  function noticeState(n) { return n.end < R.TODAY ? 'ended' : n.start > R.TODAY ? 'upcoming' : 'ongoing'; }
  function notice() {
    return supHead('notice', t('no.t'), t('no.s')) + `<div class="wrap band sm">
      <div class="row between wrap-row" style="gap:16px"><div class="row wrap-row" style="gap:8px">${['all', 'promo', 'event', 'member', 'service'].map(c => `<button class="chip" data-act="notice-type" data-c="${c}" aria-pressed="${c === noticeType}">${t('no.type.' + c)}</button>`).join('')}</div>
      <form class="search-field" data-form="notice" style="width:340px;height:46px">${ic('search')}<input id="noticeQ" type="search" value="${esc(noticeQ)}" placeholder="${t('no.search')}" aria-label="${t('no.search')}"></form></div>
      <div class="alert warn" style="margin-top:20px">${ic('info')}<span>${t('no.proto')}</span></div>
      <div id="noticeList">${noticeList()}</div>${contactCard()}</div>`;
  }
  function noticeList() {
    const q = noticeQ.trim().toLowerCase();
    const order = { ongoing: 0, upcoming: 1, ended: 2 };
    const list = D.NOTICES.filter(n => (noticeType === 'all' || n.type === noticeType) && (!q || (n.t.en + n.t.zh + n.s.en + n.s.zh).toLowerCase().includes(q)))
      .sort((a, b) => order[noticeState(a)] - order[noticeState(b)] || (a.market === S.market ? -1 : 0) - (b.market === S.market ? -1 : 0) || a.start.localeCompare(b.start));
    if (!list.length) return `<div class="empty"><div class="ico">${ic('search')}</div><p>${t('news.empty')}</p></div>`;
    return list.map(n => { const st = noticeState(n); const here = n.market === 'ALL' || n.market === S.market;
      return `<article class="notice-row ${st}"><div class="notice-date">${fdate(n.start)}<br>– ${fdate(n.end)}</div><div>
        <div class="row wrap-row" style="gap:6px"><span class="tag ${st === 'ongoing' ? 'ok' : st === 'ended' ? '' : 'warn'}">${t('common.' + st)}</span><span class="tag">${t('no.type.' + n.type)}</span><span class="tag">${n.market === 'ALL' ? t('common.global') : R.mname(n.market)}</span></div>
        <h3 class="h3" style="margin:8px 0 4px">${esc(L(n.t))}</h3><p class="small" style="margin:0;color:var(--ink2)">${esc(L(n.s))}</p>
        ${!here ? `<p class="xs muted" style="margin:6px 0 0">${t('no.otherMarket', { m: R.mname(n.market) })}</p>` : ''}</div>
        <div>${n.cta && here && st !== 'ended' ? `<a class="btn btn-ghost btn-sm" href="#${n.cta}">${t('no.view')}</a>` : n.cta ? `<button class="btn btn-ghost btn-sm" disabled>${t('no.view')}</button>` : ''}</div></article>`; }).join('');
  }
  let huStep = 0, huTimer = null;
  const HU_IMG = ['img/kit-starter.jpg', 'img/cheek.jpg', 'img/device-side.jpg', 'img/flow.jpg', 'img/rest.jpg'];
  function howto() {
    const steps = tA('hu.steps');
    return supHead('howto', t('hu.t'), t('hu.s')) + `<div class="wrap band sm">
      <div class="step-player"><div><div class="step-vis" id="huVis">${HU_IMG.map((s, i) => `<img src="${s}" alt="${esc(steps[i][0])}" class="${i === huStep ? 'on' : ''}" loading="lazy">`).join('')}<span class="num" id="huNum">${t('hu.stepOf', { n: huStep + 1 })}</span></div>
        <div class="row between" style="margin-top:14px"><button class="btn btn-ghost btn-sm" data-act="hu-play" aria-pressed="false">${ic('play')}<span>${t('hu.video')}</span></button><span class="xs muted">${steps.length} steps · 20 min</span></div><div class="progress"><i id="huProg"></i></div></div>
        <ol class="step-list">${steps.map(([a, b], i) => `<li><button data-act="hu-step" data-i="${i}" aria-current="${i === huStep}"><span><b>${a}</b><span>${b}</span></span></button></li>`).join('')}</ol></div>
      <section class="band sm"><h2 class="h2">${t('hu.tips.t')}</h2><div class="grid4" style="margin-top:24px">${tA('hu.tips').map(x => `<div class="card" style="padding:22px">${ic('info')}<p class="small" style="margin:10px 0 0">${x}</p></div>`).join('')}</div></section>
      <div class="row wrap-row"><a class="btn btn-primary" href="${S.auth ? '#passport-devices' : '#account'}">${t('pp.register')}</a><a class="btn btn-ghost" href="#warranty">${t('nav.warranty')}</a><a class="btn btn-ghost" href="#faq">${t('nav.faq')}</a></div>
      ${contactCard()}</div>`;
  }
  function warranty() {
    const pol = D.POLICY[S.market];
    return supHead('warranty', t('wa.t'), t('wa.s')) + `<div class="wrap band sm">
      <div class="grid2" style="gap:24px"><div class="card"><div class="row" style="gap:10px">${ic('shield')}<h2 class="h3">${t('wa.policy')}</h2></div><p style="color:var(--ink2)">${t('wa.policyS', { n: pol.warrantyYears })}</p>
        <div class="row wrap-row"><button class="btn btn-primary" data-act="svc">${ic('wrench')}${t('wa.req')}</button><a class="btn btn-ghost" href="${S.auth ? '#passport-devices' : '#account'}">${t('wa.passport')}</a></div></div>
        <div class="card"><h2 class="h3">${t('wa.check')}</h2><form data-form="wcheck" class="code-row" style="margin-top:14px"><input class="input" id="wId" placeholder="${t('wa.checkPh')}" aria-label="${t('wa.checkPh')}"><button class="btn btn-primary" type="submit">${t('sr.trackBtn')}</button></form><div id="wOut" aria-live="polite" style="margin-top:14px"></div></div></div>
      <section class="band sm"><h2 class="h2">${t('wa.flow')}</h2><ol class="grid4" style="list-style:none;padding:0;margin:24px 0 0">${tA('wa.flowSteps').map((s, i) => `<li class="panel" style="padding:24px"><span class="tag dark">${i + 1}</span><p style="margin:12px 0 0;font-weight:600">${s}</p></li>`).join('')}</ol></section>
      <section><h2 class="h2">${t('wa.trouble')}</h2>${tA('wa.troubles').map(([q, a]) => `<div class="acc"><button aria-expanded="false" data-act="acc">${q}${ic('down')}</button><div class="acc-body"><div><p>${a}</p></div></div></div>`).join('')}</section>
      ${contactCard()}</div>`;
  }
  function shipping() {
    const pol = D.POLICY[S.market];
    return supHead('shipping', t('sr.t'), t('sr.s', { m: R.mname(S.market) })) + `<div class="wrap band sm">
      <h2 class="h2">${t('sr.ship')} ${proto()}</h2>
      <table class="tbl" style="margin-top:20px"><thead><tr><th>${t('sr.method')}</th><th>${t('sr.time')}</th><th>${t('sr.cost')}</th></tr></thead><tbody>${pol.shipping.map(s => `<tr><td><b>${esc(L(s.name))}</b><br><span class="xs muted">${esc(L(s.carrier))}</span></td><td>${t('cart.eta', { d: etaText(s.days) })}</td><td class="price">${money(s.price)}${s.id === 'std' ? `<br><span class="xs" style="color:var(--ok)">${t('sr.memberFree')}</span>` : ''}</td></tr>`).join('')}</tbody></table>
      <div class="grid2" style="margin-top:40px;gap:24px"><div class="card" id="customs"><div class="row" style="gap:10px">${ic('doc')}<h2 class="h3">${t('sr.customs')}</h2></div><p style="color:var(--ink2)">${t('sr.customs.' + S.market)}</p>${S.market === 'TW' ? `<a class="link" href="https://ezway.customs.gov.tw/" target="_blank" rel="noopener">EZ WAY 易利委 ↗</a>` : ''}</div>
        <div class="card"><div class="row" style="gap:10px">${ic('box')}<h2 class="h3">${t('sr.returns')}</h2></div><p style="color:var(--ink2)">${t('sr.returnsS', { n: pol.returnDays })}</p><a class="btn btn-ghost" href="${S.auth ? '#passport-orders' : '#account'}">${t('sr.returnReq')}</a></div></div>
      <div class="card" style="margin-top:24px"><h2 class="h3">${t('sr.track')}</h2><form class="code-row" data-form="track" style="margin-top:14px;max-width:560px"><input class="input" id="trackId" placeholder="${t('sr.trackPh')}" aria-label="${t('sr.trackPh')}"><button class="btn btn-primary" type="submit">${t('sr.trackBtn')}</button></form><div id="trackOut" aria-live="polite" style="margin-top:14px"></div></div>
      ${contactCard()}</div>`;
  }
  let faqCat = 'all', faqQ = '', qaMarket = null;
  function faq(anchor) {
    qaMarket = qaMarket || S.market;
    return supHead('faq', t('fq.t'), t('fq.s')) + `<div class="wrap band sm">
      <form class="search-field" data-form="faq" style="max-width:640px">${ic('search')}<input id="faqQ" type="search" value="${esc(faqQ)}" placeholder="${t('fq.search')}" aria-label="${t('fq.search')}"></form>
      <div class="row wrap-row" style="gap:8px;margin-top:20px">${['all', 'product', 'use', 'order', 'shipping', 'returns', 'warranty', 'membership'].map(c => `<button class="chip" data-act="faq-cat" data-c="${c}" aria-pressed="${c === faqCat}">${t('fq.cat.' + c)}</button>`).join('')}</div>
      <div id="faqList" style="margin-top:28px">${faqList()}</div>
      <section class="band sm" id="qna" aria-labelledby="h-qa"><div class="row between wrap-row"><h2 class="h1" id="h-qa">${t('qa.t')}</h2>
        <label class="row small" style="gap:10px">${t('qa.filter')}<select class="input" style="height:40px;width:auto" data-act="qa-market">${['US', 'TW', 'SG', 'ALL'].map(m => `<option value="${m}" ${m === qaMarket ? 'selected' : ''}>${m === 'ALL' ? t('common.all') : R.mname(m)}</option>`).join('')}</select></label></div>
        <div id="qaList">${qaList()}</div>
        <form class="card" data-form="ask" style="margin-top:24px"><label class="label" for="askQ">${t('qa.ask')}</label><div class="code-row"><input class="input" id="askQ" placeholder="${t('qa.askPh')}" maxlength="200"><button class="btn btn-primary" type="submit">${t('common.submit')}</button></div><p class="err" id="askErr" hidden></p></form></section>
      ${contactCard()}</div>`;
  }
  function faqList() {
    const q = faqQ.trim().toLowerCase(); const pri = D.FAQ_PRIORITY[S.market];
    let list = D.FAQ.filter(f => (faqCat === 'all' || f.c === faqCat) && (!q || (L(f.q) + ' ' + L(f.a)).toLowerCase().includes(q)));
    list.sort((a, b) => (pri.indexOf(a.c) + 1 || 9) - (pri.indexOf(b.c) + 1 || 9));
    if (!list.length) return `<div class="empty"><div class="ico">${ic('search')}</div><p>${t('fq.none')}</p></div>`;
    return `${faqCat === 'all' && !q ? `<p class="small muted">${t('fq.top', { m: R.mname(S.market) })}</p>` : ''}` + list.map(f => `<div class="acc"><button aria-expanded="false" data-act="acc"><span><span class="tag" style="margin-right:10px">${t('fq.cat.' + f.c)}</span>${esc(L(f.q))}</span>${ic('down')}</button><div class="acc-body"><div><p>${esc(L(f.a))}</p></div></div></div>`).join('');
  }
  function qaList() {
    const list = [...S.qna, ...D.QNA].filter(x => qaMarket === 'ALL' || x.m === qaMarket);
    if (!list.length) return `<p class="muted">${t('fq.none')}</p>`;
    return list.map(x => `<div class="qa"><div class="row between"><b>Q. ${esc(L(x.q))}</b><span class="xs muted">${esc(x.u)} · ${R.mname(x.m)} · ${fdate(x.d)}</span></div>${x.a ? `<div class="a"><b>${t('qa.answer')}</b> — ${esc(L(x.a))}</div>` : `<div class="a"><span class="tag warn">${t('qa.pending')}</span></div>`}</div>`).join('');
  }

  /* =========================== ACCOUNT / AUTH =========================== */
  function authShell(inner, img) {
    return `<div class="auth"><div class="auth-visual"><img src="${img || 'img/models.jpg'}" alt="" style="object-position:50% 25%"><div class="cap"><p class="eyebrow" style="color:#F6E1D5">RUBA Passport</p><h2 class="h1" style="color:#fff">${t('ob.benefits.t')}</h2><ul>${tA('ob.benefits').map(b => `<li>${ic('check')}${b}</li>`).join('')}</ul></div></div><div class="auth-form">${inner}</div></div>`;
  }
  function account() {
    if (S.auth) { setTimeout(() => location.replace('#passport')); return ''; }
    return authShell(`<p class="eyebrow">${t('nav.account')}</p><h1 class="h1">${t('ob.t')}</h1><p class="lead">${t('ob.s')}</p>
      <div class="mkt-cards" role="radiogroup" aria-label="${t('market.title')}">${Object.values(D.MARKETS).map(m => `<button class="mkt-card" role="radio" aria-checked="${m.code === S.market}" data-act="ob-market" data-m="${m.code}">${FLAG[m.code]}<b>${L(m.name)}</b><span class="xs muted">${m.code === 'TW' ? '繁體中文' : m.code === 'SG' ? 'English (SG)' : 'English (US)'} · ${m.currency}</span></button>`).join('')}</div>
      <p class="xs muted" style="margin:14px 0 0">${t('market.note')}</p>
      <a class="btn btn-primary btn-block" href="#login" style="margin-top:28px">${t('ob.cta')}</a>
      <p class="small" style="margin-top:20px;text-align:center">${t('li.noAcct')} <a class="link" href="#signup">${t('li.create')}</a></p>`);
  }
  function login() {
    if (S.auth) { setTimeout(() => location.replace(S.after || '#passport')); return ''; }
    const methods = S.market === 'TW' ? ['line', 'google'] : ['google', 'apple'];
    return authShell(`
      <div class="row between small" style="margin-bottom:20px"><span>${t('li.market')} <b>${FLAG[S.market].replace('class="flag"', 'class="flag" style="width:22px;height:16px;vertical-align:-3px"')} ${R.mname(S.market)} · ${R.M().currency}</b></span><a class="link" href="#account">${t('li.change')}</a></div>
      <h1 class="h1">${S.market === 'TW' ? '歡迎來到 RUBA' : 'Welcome to RUBA'}</h1><p class="lead">${t('li.s.' + S.market)}</p>
      <div class="social" style="margin-top:28px">${methods.map(m => `<button class="sbtn ${m}" data-act="social" data-p="${m}">${m === 'line' ? '<b>LINE</b>' : m === 'apple' ? '' : '<b style="color:#4285F4">G</b>'} ${t('li.' + m)}</button>`).join('')}</div>
      <div class="or">${t('li.withEmail')}</div>
      <form data-form="login" novalidate class="stack">
        <div class="field"><label for="liEmail">${t('li.email')}</label><input class="input" id="liEmail" type="email" autocomplete="username" inputmode="email"><p class="err" id="liEmailErr" hidden></p></div>
        <div class="field"><label for="liPw">${t('li.pw')}</label><div class="pw-wrap"><input class="input" id="liPw" type="password" autocomplete="current-password"><button type="button" data-act="pw-toggle" data-for="liPw">${t('li.show')}</button></div><p class="err" id="liPwErr" hidden></p></div>
        <div class="row between small"><label class="check"><input type="checkbox" checked> ${t('li.remember')}</label><button type="button" class="link small" data-act="forgot">${t('li.forgot')}</button></div>
        <div class="alert err" id="liErr" hidden></div>
        <button class="btn btn-primary btn-block" type="submit" id="liBtn">${t('li.submit')}</button>
      </form>
      <div class="alert info" style="margin-top:20px">${ic('lock')}<span><b>${t('li.demo.t')}</b><br>${t('li.demo.s')}<br><button class="link small" data-act="fill-test" style="margin-top:6px">${t('li.fill')}</button></span></div>
      <p class="small" style="margin-top:20px;text-align:center">${t('li.noAcct')} <a class="link" href="#signup">${t('li.create')}</a></p>`);
  }
  function signup() {
    return authShell(`<div class="row between small" style="margin-bottom:20px"><span>${t('li.market')} <b>${R.mname(S.market)} · ${R.M().currency}</b></span><a class="link" href="#account">${t('li.change')}</a></div>
      <h1 class="h1">${t('su.t')}</h1><p class="lead">${t('su.s')}</p>
      <form data-form="signup" novalidate class="form-grid" style="margin-top:28px">
        <div class="field full"><label for="suName">${t('su.name')}</label><input class="input" id="suName" autocomplete="nickname"><p class="err" hidden></p></div>
        <div class="field full"><label for="suEmail">${t('li.email')}</label><input class="input" id="suEmail" type="email" autocomplete="email"><p class="err" hidden></p></div>
        <div class="field"><label for="suPw">${t('li.pw')}</label><input class="input" id="suPw" type="password" autocomplete="new-password"><p class="err" hidden></p></div>
        <div class="field"><label for="suPw2">${t('su.pw2')}</label><input class="input" id="suPw2" type="password" autocomplete="new-password"><p class="err" hidden></p></div>
        <div class="field"><label for="suCountry">${t('co.country')}</label><select class="input" id="suCountry" data-act="su-country">${Object.values(D.MARKETS).map(m => `<option value="${m.code}" ${m.code === S.market ? 'selected' : ''}>${L(m.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="suLang">${t('su.lang')}</label><select class="input" id="suLang"><option>${R.M().code === 'TW' ? '繁體中文' : 'English'}</option></select></div>
        <label class="check full"><input type="checkbox" id="suTos"> ${t('su.tos')}</label><p class="err full" id="suTosErr" hidden></p>
        <label class="check full"><input type="checkbox"> ${t('su.mkt')} <span class="muted">(${t('common.optional')})</span></label>
        <button class="btn btn-primary btn-block full" type="submit">${t('su.submit')}</button>
      </form><div class="alert info" style="margin-top:18px">${ic('lock')}<span>${t('li.demo.s')}</span></div>
      <p class="small" style="margin-top:20px;text-align:center">${t('su.have')} <a class="link" href="#login">${t('li.submit')}</a></p>`, 'img/rest.jpg');
  }
  function verify() {
    if (!S.signup) { setTimeout(() => location.replace('#signup')); return ''; }
    return authShell(`<h1 class="h1">${t('ve.t')}</h1><p class="lead">${t('ve.s', { e: esc(S.signup.email) })}</p>
      <form data-form="verify" novalidate style="margin-top:28px"><div class="code-inputs" role="group" aria-label="${t('ve.t')}">${[0, 1, 2, 3, 4, 5].map(i => `<input inputmode="numeric" maxlength="1" aria-label="${i + 1}" data-code="${i}">`).join('')}</div>
      <p class="err" id="veErr" hidden></p><button class="btn btn-primary btn-block" type="submit" style="margin-top:24px">${t('ve.submit')}</button></form>
      <button class="link small" data-act="resend" style="margin-top:16px">${t('ve.resend')}</button>`, 'img/rest.jpg');
  }
  function welcome() {
    return authShell(`<div class="ico" style="width:72px;height:72px;border-radius:50%;background:var(--okbg);color:var(--ok);display:grid;place-items:center;margin-bottom:20px">${ic('check')}</div><h1 class="h1">${t('ac.t')}</h1><p class="lead">${t('ac.s')}</p>
      <div class="row" style="margin-top:28px"><a class="btn btn-primary" href="#passport">${t('ac.passport')}</a><a class="btn btn-ghost" href="#shop">${t('ac.shop')}</a></div>`, 'img/rest.jpg');
  }

  /* =========================== PASSPORT =========================== */
  function ppShell(active, inner) {
    if (!S.auth) {
      S.after = location.hash;
      return `<section class="pp-hero"><img src="img/passport-hero.jpg" alt=""><div class="wrap"><h1 class="h-display">${t('pp.hero.t')}</h1><p class="lead" style="color:#fff">${t('pp.hero.s')}</p></div></section>
        <div class="wrap band"><div class="empty"><img src="img/passport-book.jpg" alt="" style="width:150px;margin:0 auto 24px;border-radius:10px"><h2 class="h2">${t('pp.gate.t')}</h2><p class="lead" style="margin:10px auto 24px">${t('pp.gate.s')}</p><div class="row" style="justify-content:center"><a class="btn btn-primary" href="#login">${t('li.submit')}</a><a class="btn btn-ghost" href="#signup">${t('li.create')}</a></div></div></div>`;
    }
    const nav = [['passport', 'user', 'pp.membership'], ['passport-devices', 'device', 'pp.devices'], ['passport-orders', 'box', 'pp.orders'], ['passport-benefits', 'gift', 'pp.benefits']];
    return `<section class="pp-hero"><img src="img/passport-hero.jpg" alt=""><div class="wrap"><h1 class="h-display">${t('pp.hero.t')}</h1><p class="lead" style="color:#fff">${t('pp.hero.s')}</p></div></section>
      <div class="wrap pp-layout"><aside class="pp-side"><img class="pp-book" src="img/passport-book.jpg" alt="RUBA Passport">
        <nav class="pp-nav" aria-label="RUBA Passport">${nav.map(([h, i, l]) => `<a href="#${h}" ${h === active ? 'aria-current="page"' : ''}>${ic(i)}${t(l)}</a>`).join('')}</nav>
        <hr class="divider"><button class="btn btn-ghost btn-block" data-act="signout" style="border:0">${ic('out')}${t('pp.signout')}</button>
        <div style="margin-top:20px"><p style="margin:0;font-weight:500">${t('pp.help')}</p><p class="xs muted" style="margin:2px 0 10px">${t('pp.helpS')}</p><button class="btn btn-ghost btn-sm" data-act="contact">${t('pp.contact')} →</button></div></aside>
        <div class="pp-main">${inner}</div></div>`;
  }
  function passport(sub) {
    if (sub === 'devices') return ppShell('passport-devices', ppDevices());
    if (sub === 'benefits') return ppShell('passport-benefits', ppBenefits());
    if (sub === 'orders') return ppShell('passport-orders', ppOrders());
    if (!S.auth) return ppShell('passport', '');
    const pr = R.profile();
    const mrz1 = `P<RUBA<<${pr.name}<<${'<'.repeat(30)}`.slice(0, 44), mrz2 = `${pr.memberId}${pr.region}A${pr.since.replace(/-/g, '').slice(2)}F${pr.validThru.replace(/-/g, '').slice(2)}${'<'.repeat(20)}`.slice(0, 44);
    return ppShell('passport', `
      <div class="pass-card" aria-label="RUBA Passport card">
        <div class="pass-head"><span class="logo">${R.LOGO}</span><span class="sep"></span><span><b style="letter-spacing:.08em">${t('pp.card')}</b><br><small style="letter-spacing:.22em;font-size:10px">${t('pp.cardSub')}</small></span><span style="margin-left:auto;font-size:10px;letter-spacing:.2em">${t('pp.journey')}</span></div>
        <div class="pass-body"><div class="pass-photo" aria-hidden="true">${esc(pr.name.slice(0, 2))}</div>
          <div class="pass-f"><small>${t('pp.mName')}</small><b>${esc(pr.name)}${pr.nameKo ? ` <span style="font-weight:400">(${esc(pr.nameKo)})</span>` : ''}</b></div><div class="pass-f"><small>${t('pp.mId')}</small><b>${pr.memberId}</b></div>
          <div class="pass-stamp">RUBA<br>PASSPORT<br>✈</div>
          <div class="pass-f"><small>${t('pp.mTier')}</small><span class="tier-pill">${pr.tier.toUpperCase()} MEMBER</span></div><div class="pass-f"><small>${t('pp.region')}</small><b>${R.mname(pr.region).toUpperCase()}</b></div>
          <div class="pass-f"><small>${t('pp.since')}</small><b>${fdate(pr.since)}</b></div><div class="pass-f"><small>${t('pp.valid')}</small><b>${fdate(pr.validThru)}</b></div></div>
        <div class="mrz" aria-hidden="true">${esc(mrz1)}<br>${esc(mrz2)}</div></div>
      <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="link small" data-act="edit-profile">${t('common.edit')}</button></div>
      <h2 class="h2" style="margin:28px 0 16px">${t('pp.acct')}</h2>
      <div class="list-card">
        <button data-act="edit-profile">${ic('user')}<span>${t('pp.personal')}<small>${esc(pr.email)} · ${esc(pr.phone)}</small></span>${ic('right')}</button>
        <button data-act="mkt-toggle">${ic('globe')}<span>${t('pp.prefs')}<small>${t('pp.prefsS', { m: R.mname(S.market), l: S.market === 'TW' ? '繁體中文' : S.market === 'SG' ? 'English (SG)' : 'English (US)' })}</small></span>${ic('right')}</button>
        <button data-act="demo-info" data-k="pp.pw">${ic('lock')}<span>${t('pp.pw')}<small>${t('pp.pwS')}</small></span>${ic('right')}</button>
        <button data-act="demo-info" data-k="pp.privacy">${ic('shield')}<span>${t('pp.privacy')}<small>${t('pp.privacyS')}</small></span>${ic('right')}</button></div>
      <h2 class="h2" style="margin:32px 0 16px">${t('pp.addr')}</h2>
      <div class="list-card"><div class="li">${ic('map')}<span>${esc(D.TINO.address.first)} ${esc(D.TINO.address.last)} <span class="tag">${t('pp.default')}</span><small>${esc(D.TINO.address.street)}, ${esc(D.TINO.address.apt)}, ${esc(D.TINO.address.city)}, ${D.TINO.address.state} ${D.TINO.address.zip} · ${R.mname('US')}</small></span><span></span></div></div>
      <p class="xs muted" style="margin-top:16px">${t('demo.banner')}</p>`);
  }
  function ppDevices() {
    const devs = R.devices(); const d0 = devs[0]; const pol = D.POLICY[S.market];
    const stampN = (k) => { const r = D.TINO.devices[0].routine.find(x => x.k === k); return Math.min(r.of, r.n + (k === 'daily' ? S.sessions : Math.floor(S.sessions / 2))); };
    return `<h2 class="h2" style="margin-bottom:20px">${t('pp.dev.t')}</h2>
      ${devs.map((d, i) => { const p = R.product(d.productId) || {}; const active = d.warrantyUntil >= R.TODAY; return `<div class="${i ? 'card' : ''}" style="${i ? 'margin-top:16px;padding:22px' : ''}"><div class="dev-hero" style="${i ? 'grid-template-columns:160px 1fr' : ''}"><img src="${p.img || 'img/kit-starter.jpg'}" alt="${esc(L(d.name))}">
        <div><h3 class="h2" style="font-size:${i ? 20 : 26}px">${esc(L(d.name))} ${d.demo ? `<span class="tag warn">${t('pp.ord.new')}</span>` : ''}</h3><p class="small muted" style="margin:10px 0 2px">${t('pp.dev.pid')}</p><p style="margin:0;font-size:20px;font-weight:600;letter-spacing:.04em">${esc(d.id)}</p>
        <p class="small muted" style="margin:8px 0">${t('pp.dev.bought')}: ${fdate(d.purchased)}</p><span class="tag ${active ? 'ok' : 'err'}">${ic('check')}${t(active ? 'pp.dev.active' : 'pp.dev.expired')}</span>
        <div class="row wrap-row" style="margin-top:14px"><button class="btn btn-primary btn-sm" data-act="cert" data-id="${esc(d.id)}">${t('pp.dev.viewCert')}</button><button class="btn btn-ghost btn-sm" data-act="svc" data-id="${esc(d.id)}">${t('pp.serviceReq')}</button></div></div></div></div>`; }).join('')}
      ${d0 ? `<div class="warranty-box">${ic('shield')}<div><b>${t('pp.dev.cert')}</b><br><span class="small muted">${t('pp.dev.valid')} <b style="color:var(--ink)">${fdate(d0.warrantyUntil)}</b> · ${t('pp.dev.years', { n: pol.warrantyYears })}</span></div><button class="link small" data-act="cert" data-id="${esc(d0.id)}">${t('pp.dev.viewCert')} →</button></div>` : ''}
      <div class="row between" style="margin:40px 0 6px"><h2 class="h2">${t('pp.routine')}</h2><button class="btn btn-ghost btn-sm" data-act="log-session">${ic('plus')}${t('pp.logSession')}</button></div><p class="small muted" style="margin:0 0 20px">${t('pp.routineS')}</p>
      <div class="stamps"><div class="stamp"><div><small>RUBA ROUTINE</small><br><b>${t('pp.stamp.daily')}</b><br><span>${stampN('daily')} / 15</span></div></div><div class="stamp"><div><small>RUBA ROUTINE</small><br><b>${t('pp.stamp.glow')}</b><br><span>${stampN('glow')} / 20</span></div></div><div class="stamp next"><div><small>✧</small><br>${t('pp.stamp.next')}<br><small>RUBA ROUTINE</small></div></div></div>
      <h2 class="h2" style="margin:40px 0 6px">${t('pp.service')}</h2>
      <div class="svc-grid" style="margin-top:16px"><button class="svc" data-act="svc">${ic('wrench')}<b>${t('pp.serviceReq')}</b><span class="xs muted">${t('pp.serviceReqS')}</span></button><button class="svc" data-act="svc-history">${ic('doc')}<b>${t('pp.history')}</b><span class="xs muted">${t('pp.historyS')}</span></button><button class="svc" data-act="contact">${ic('headset')}<b>${t('pp.contact')}</b><span class="xs muted">${t('pp.contactS')}</span></button></div>
      <div class="grid2" style="margin-top:16px;gap:16px"><button class="promo-card dark" data-act="register" style="border:0;text-align:left"><div><b style="font-size:18px">${t('pp.register')}</b><p class="small" style="margin:6px 0 10px;opacity:.9">${t('pp.registerS')}</p><span class="small">${t('common.continue')} →</span></div><img src="img/device-side.jpg" alt=""></button>
        <a class="promo-card light" href="#how-to-use"><div><b style="font-size:18px">${t('pp.guide')}</b><p class="small" style="margin:6px 0 10px;color:var(--ink2)">${t('pp.guideS')}</p><span class="small">${t('nav.howto')} →</span></div><img src="img/kit-starter.jpg" alt=""></a></div>`;
  }
  let ordFilter = 'all';
  function ppOrders() {
    const all = R.allOrders();
    const isRefill = (o) => o.items.every(i => { const p = R.product(i.id); return p && p.cat !== 'kit'; });
    const list = all.filter(o => ordFilter === 'all' || (ordFilter === 'refill' ? isRefill(o) : !isRefill(o)));
    return `<h2 class="h2">${t('pp.ord.t')}</h2><p class="small muted" style="margin:4px 0 20px">${t('pp.ord.s')}</p>
      <div class="row wrap-row" style="gap:8px">${[['all', 'pp.ord.all'], ['refill', 'pp.ord.refill'], ['devices', 'pp.ord.devices']].map(([k, l]) => `<button class="chip" data-act="ord-filter" data-c="${k}" aria-pressed="${k === ordFilter}">${t(l)}</button>`).join('')}</div>
      <div class="card" style="margin-top:20px;padding:6px 28px">${list.length ? list.map(o => { const p = R.product(o.items[0].id) || {}; const n = o.items.reduce((a, i) => a + i.qty, 0); return `<div class="order-row"><img src="${p.img || 'img/kit-refill.jpg'}" alt=""><div><p class="small" style="margin:0"><b>${fdate(o.date)}</b> ${o.demo ? `<span class="tag warn">${t('pp.ord.new')}</span>` : ''}</p><h3 class="h3" style="margin:6px 0 2px">${esc(o.items[0].name)}${o.items.length > 1 ? ` +${o.items.length - 1}` : ''}</h3><p class="xs muted" style="margin:0">#${o.id} · ${t(n > 1 ? 'cart.items' : 'cart.item', { n })}</p><p style="margin:6px 0 0;font-weight:600" class="price">${money(o.totals.total, o.currency)}</p></div>
          <div style="text-align:right"><a class="link small" href="#order-${o.id}">${t('oc.details')} →</a><div style="margin-top:20px">${status(o.status)}</div></div></div>`; }).join('') : `<div class="empty"><p>${t('pp.ord.none')}</p></div>`}</div>
      <a class="promo-card dark" href="#shop-refills" style="margin-top:24px;grid-template-columns:1fr 260px"><div><h3 class="h2" style="color:#fff">${t('pp.refill.t')}</h3><p style="opacity:.9">${t('pp.refill.s')}</p><span class="btn btn-line btn-sm">${t('pp.refill.cta')} →</span></div><img src="img/kit-refill.jpg" alt=""></a>`;
  }
  function ppBenefits() {
    const b = D.TINO.benefits; const used = b.used; const pr = R.profile();
    const items = [['percent', 'b1', 'coupon'], ['wrench', 'b2', 'carekit'], ['gift', 'b3', 'gift'], ['truck', 'b4', 'ship']];
    return `<div class="tier-card"><p class="small" style="margin:0">${t('pp.ben.tier')}</p><p style="font:600 44px/1.1 var(--f-display);margin:4px 0 18px;color:var(--brown)">${pr.tier}</p>
      <div class="row between small"><span>${t('pp.ben.month')}</span><b>${used} / ${b.of}</b></div><div class="bar" style="margin:8px 0"><i data-w="${used / b.of * 100}"></i></div><p class="xs muted" style="margin:0">${t('pp.ben.toNext', { n: b.of - used, t: b.next })}</p>
      <hr class="divider" style="margin:16px 0"><div class="row between"><span class="small"><span class="tag dark">${t('pp.ben.nextTier')}</span> <b style="margin-left:6px">${b.next}</b></span><button class="link small" data-act="tiers">${t('pp.ben.viewTiers')} →</button></div></div>
      <h2 class="h2" style="margin:40px 0 16px">${t('pp.ben.avail')}</h2>
      <div class="ben-grid">${items.map(([i, k, id]) => { const c = S.claimed.includes(id); const auto = id === 'ship' || id === 'coupon'; return `<div class="ben"><div class="ico">${ic(i)}</div><b>${t('pp.ben.' + k)}</b><span class="xs muted">${t('pp.ben.' + k + 's')}</span><button class="link small" style="margin-top:auto;text-align:left" data-act="${id === 'coupon' ? 'use-coupon' : id === 'ship' ? 'go-cart' : 'claim'}" data-id="${id}" ${c ? 'disabled' : ''}>${c ? t('pp.ben.claimed') : auto ? (id === 'coupon' ? 'RUBA10 →' : t('nav.cart') + ' →') : t('pp.ben.claim') + ' →'}</button></div>`; }).join('')}</div>
      <p class="xs muted" style="margin:10px 0 0">${proto()} ${t('pp.ben.tiersT')}</p>
      <h2 class="h2" style="margin:40px 0 16px">${t('pp.ben.hist')}</h2>
      <div class="card"><div class="timeline">${[...S.claimed.map(k => ({ date: R.TODAY, k, demo: true })), ...b.history].map(h => `<div class="tl done"><div class="row between"><b>${h.k === 'gift' ? t('pp.ben.b3') : t('pp.ben.h.' + h.k)}</b><span class="tag ok">${ic('check')}${t('pp.ben.used')}</span></div><span class="xs muted">${fdate(h.date)}${h.demo ? ' · ' + t('demo.badge') : ''}</span></div>`).join('')}</div></div>`;
  }

  /* =========================== CART =========================== */
  function cartPage() {
    const c = R.cart();
    if (!c.length) return `<div class="page-top"><div class="wrap"><h1 class="h-display">${t('cart.t')}</h1><div class="empty"><div class="ico">${ic('bag')}</div><h2 class="h2">${t('cart.empty')}</h2><p class="lead" style="margin:10px auto 24px">${t('cart.emptyS')}</p><a class="btn btn-primary" href="#shop">${t('cart.shopNow')}</a></div>
      ${otherCarts()}</div></div><div style="height:80px"></div>`;
    const state = S.auth && S.market === 'US' ? D.TINO.address.state : (S.co && S.co.addr && S.co.addr.state) || null;
    const T = R.totals(S.market, c, { ship: 'std', state });
    return `<div class="page-top"><div class="wrap">
      <nav class="crumb"><span aria-current="page">${t('co.crumb')[0]}</span>${ic('right')}<span>${t('co.crumb')[1]}</span>${ic('right')}<span>${t('co.crumb')[2]}</span></nav>
      <h1 class="h-display">${t('cart.t')} <span class="muted" style="font-size:22px;font-weight:400">${t(R.cartCount() > 1 ? 'cart.items' : 'cart.item', { n: R.cartCount() })}</span></h1>
      <div class="two-col" style="margin-top:32px"><div>
        <div class="alert ${S.auth ? 'ok' : 'info'}">${ic(S.auth ? 'check' : 'user')}<span>${S.auth ? t('cart.memberOn', { n: esc(S.auth.name) }) : t('cart.memberOff')} ${S.auth ? '' : `<a class="link" href="#login" data-act="after" data-to="#cart">${t('cart.signin')}</a>`}</span></div>
        <div id="cartItems">${c.map(i => { const p = R.product(i.id); return `<div class="citem" data-row="${p.id}"><a href="#product-${p.id}"><img src="${p.img}" alt="${esc(L(p.name))}"></a>
          <div><h3><a href="#product-${p.id}" style="text-decoration:none">${esc(L(p.name))}</a></h3><p class="small muted" style="margin:4px 0 10px">${p.devices ? qtyLabel(p) + ' · ' : ''}${esc(L(p.contents))} · ${t('cart.each', { p: money(p.price) })}</p>
            <div class="row"><div class="qty"><button data-act="cq" data-id="${p.id}" data-d="-1" aria-label="${t('cart.dec')}" ${i.qty <= 1 ? 'disabled' : ''}>${ic('minus')}</button><output aria-live="polite">${i.qty}</output><button data-act="cq" data-id="${p.id}" data-d="1" aria-label="${t('cart.inc')}" ${i.qty >= 10 ? 'disabled' : ''}>${ic('plus')}</button></div><button class="link small" data-act="cdel" data-id="${p.id}">${t('cart.remove')}</button></div></div>
          <b class="price" style="font-size:18px">${money(p.price * i.qty)}</b></div>`; }).join('')}</div>
        <div class="card" style="margin-top:24px"><form data-form="code"><label class="label" for="codeIn">${t('cart.code')}</label><div class="code-row"><input class="input" id="codeIn" placeholder="${t('cart.codePh')}" value="${esc(S.codes[S.market] || '')}" autocomplete="off" ${S.codes[S.market] ? 'class="input ok"' : ''}><button class="btn btn-ghost" type="submit">${t('common.apply')}</button>${S.codes[S.market] ? `<button class="btn btn-ghost" type="button" data-act="code-clear">${t('common.remove')}</button>` : ''}</div></form>
          <p class="err" id="codeErr" hidden></p>${T.code ? `<p class="small" style="color:var(--ok);margin:8px 0 0">${ic('check')} ${t('cart.codeOk', { c: T.code, d: L(D.COUPONS[T.code].label) })}</p>` : ''}</div>
        <a class="link small" href="#shop" style="display:inline-block;margin-top:20px">← ${t('cart.continue')}</a>
      </div>${summary(T, 'cart')}</div></div></div><div style="height:96px"></div>`;
  }
  function otherCarts() {
    const others = Object.keys(S.carts).filter(m => m !== S.market && R.cartCount(m));
    return others.length ? `<div class="alert info" style="max-width:640px;margin:0 auto">${ic('info')}<span>${others.map(m => `${R.mname(m)}: ${t(R.cartCount(m) > 1 ? 'cart.items' : 'cart.item', { n: R.cartCount(m) })} <button class="link" data-act="set-market" data-m="${m}">${R.mname(m)} →</button>`).join('<br>')}</span></div>` : '';
  }
  function summary(T, mode, items) {
    const lines = (items || R.cart()).map(i => { const p = R.product(i.id); return `<div class="row" style="padding:8px 0;gap:12px"><img src="${p.img}" alt="" style="width:52px;height:50px;border-radius:10px;object-fit:cover"><span style="flex:1" class="small"><b>${esc(L(p.name))}</b><br><span class="muted">× ${i.qty}</span></span><span class="small price">${money(p.price * i.qty, T.cur)}</span></div>`; }).join('');
    const dutyKey = { US: 'cart.duty.us', TW: 'cart.duty.tw', SG: 'cart.duty.sg' }[S.market];
    return `<aside class="summary" aria-labelledby="h-sum"><div class="row between"><h2 class="h3" id="h-sum">${t('cart.summary')}</h2>${mode === 'checkout' ? `<a class="link small" href="#cart">${t('common.edit')}</a>` : ''}</div>
      ${mode !== 'cart' ? `<div style="margin:12px 0;border-bottom:1px solid var(--line);padding-bottom:8px">${lines}</div>` : '<div style="height:12px"></div>'}
      <div class="sum-row"><span>${t('cart.subtotal')}</span><span>${money(T.subtotal, T.cur)}</span></div>
      ${T.discount ? `<div class="sum-row" style="color:var(--ok)"><span>${t('cart.discount')} · ${T.code}</span><span>${money(-T.discount, T.cur)}</span></div>` : ''}
      <div class="sum-row"><span>${t('cart.shipping')}<br><span class="dim">${esc(L(T.method.name))}</span></span><span>${T.shipping ? money(T.shipping, T.cur) : `<s class="dim">${money(T.method.price, T.cur)}</s> ${t('cart.free')}`}</span></div>
      ${T.memberSave ? `<div class="sum-row" style="color:var(--ok)"><span>${t('cart.member')}</span><span>${money(-T.memberSave, T.cur)}</span></div>` : ''}
      <div class="sum-row"><span>${t(T.taxKey)} <span class="tag" style="font-size:10px">${t('common.sample')}</span></span><span>${T.taxKnown ? money(T.tax, T.cur) : `<span class="dim">${t('cart.taxAfterAddr')}</span>`}</span></div>
      <div class="sum-row"><span>${t(dutyKey)}</span><span class="dim">${t('cart.dutyVal')}</span></div>
      <div class="sum-row total"><span>${t('cart.total')}</span><span>${money(T.total, T.cur)}</span></div>
      <p class="xs muted" style="margin:2px 0 12px;text-align:right">${t('cart.chargedIn', { c: T.cur })}</p>
      <div class="alert info xs" style="font-size:12px">${t('cart.taxNote.' + S.market)}</div>
      <p class="small" style="margin:12px 0 0">${ic('truck')} ${t('cart.eta', { d: etaText(T.eta) })}</p>
      ${mode === 'cart' ? `<a class="btn btn-primary btn-block" href="#checkout" style="margin-top:18px">${t('cart.checkout')}</a>` : ''}</aside>`;
  }

  /* =========================== CHECKOUT =========================== */
  function coInit() {
    if (!S.co || S.co.market !== S.market) {
      const a = S.auth && S.market === 'US' ? D.TINO.address : {};
      S.co = { market: S.market, step: 1, email: S.auth ? R.profile().email : '', phone: S.auth && S.market === 'US' ? D.TINO.address.phone : '', addr: Object.assign({}, a), ship: 'std', pay: null, terms: false, err: {} };
    }
    if (S.auth && !S.co.email) S.co.email = R.profile().email;
    return S.co;
  }
  function field(id, label, val, o) {
    o = o || {};
    const err = S.co.err[id];
    const input = o.options ? `<select class="input" id="f-${id}" data-co="${id}" ${err ? 'aria-invalid="true"' : ''} aria-describedby="e-${id}"><option value="">${t('co.select')}</option>${o.options.map(v => `<option ${v === val ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`
      : `<input class="input" id="f-${id}" data-co="${id}" value="${esc(val || '')}" ${o.type ? `type="${o.type}"` : ''} ${o.ac ? `autocomplete="${o.ac}"` : ''} ${o.im ? `inputmode="${o.im}"` : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''} ${err ? 'aria-invalid="true"' : ''} aria-describedby="e-${id}">`;
    return `<div class="field ${o.full ? 'full' : ''}"><label for="f-${id}">${label}${o.opt ? `<span class="opt">${t('common.optional')}</span>` : ''}</label>${input}${o.help ? `<span class="help">${o.help}</span>` : ''}<p class="err" id="e-${id}" ${err ? '' : 'hidden'}>${ic('alert')}${err ? t(err) : ''}</p></div>`;
  }
  function addressForm(a) {
    const m = S.market, pol = D.POLICY[m];
    if (m === 'US') return `<div class="form-grid">${field('first', t('co.first'), a.first, { ac: 'given-name' })}${field('last', t('co.last'), a.last, { ac: 'family-name' })}${field('street', t('co.street'), a.street, { full: 1, ac: 'address-line1', help: R.zh() ? '' : 'We can’t ship to P.O. boxes for this product (to confirm).' })}${field('apt', t('co.apt'), a.apt, { full: 1, opt: 1, ac: 'address-line2' })}</div>
      <div class="form-grid g3" style="margin-top:18px">${field('city', t('co.city'), a.city, { ac: 'address-level2' })}${field('state', t('co.state'), a.state, { options: pol.states })}${field('zip', t('co.zip'), a.zip, { im: 'numeric', ac: 'postal-code', ph: '12345' })}</div>`;
    if (m === 'TW') return `<div class="form-grid">${field('name', t('co.tw.name'), a.name, { ac: 'name' })}${field('mobile', t('co.tw.mobile'), a.mobile, { im: 'tel', ph: '0912 345 678' })}${field('city', t('co.tw.city'), a.city, { options: pol.cities })}${field('district', t('co.tw.district'), a.district, { ph: '大安區' })}${field('zip', t('co.tw.zip'), a.zip, { im: 'numeric', ph: '106' })}${field('street', t('co.tw.addr'), a.street, { full: 1, ph: '忠孝東路四段 1 號 5 樓' })}</div>`;
    return `<div class="form-grid">${field('name', t('co.sg.name'), a.name, { full: 1, ac: 'name' })}${field('mobile', t('co.sg.mobile'), a.mobile, { im: 'tel', ph: '8123 4567', help: '+65' })}${field('postal', t('co.sg.postal'), a.postal, { im: 'numeric', ph: '238859' })}${field('street', t('co.sg.street'), a.street, { full: 1, ph: 'Blk 1 Orchard Road' })}${field('unit', t('co.sg.unit'), a.unit, { opt: 1, ph: '#05-12' })}${field('building', t('co.sg.building'), a.building, { opt: 1 })}</div>`;
  }
  function checkout() {
    if (!R.cart().length) { setTimeout(() => location.replace('#cart')); return ''; }
    const co = coInit(); const pol = D.POLICY[S.market];
    const T = R.totals(S.market, R.cart(), { ship: co.ship, state: S.market === 'US' ? co.addr.state : null });
    const stepCls = (n) => n === co.step ? 'on' : n < co.step ? 'done' : '';
    const errs = Object.keys(co.err).length;
    let body = '';
    if (co.step === 1) {
      body = `${!S.auth ? `<div class="sec row between" style="background:transparent;border:1px solid var(--line2)"><div><b>${t('co.haveAcct')}</b><p class="small muted" style="margin:4px 0 0">${t('co.haveAcctS')}</p></div><a class="btn btn-ghost btn-sm" href="#login" data-act="after" data-to="#checkout">${t('li.submit')}</a></div>` : ''}
        <section class="sec"><h2>${t('co.contact')}</h2><p class="small muted" style="margin:0 0 18px">${t('co.contactS')}</p><div class="form-grid">${field('email', t('co.email'), co.email, { type: 'email', ac: 'email', ph: 'name@example.com' })}${S.market === 'US' ? field('phone', t('co.phone'), co.phone, { im: 'tel', ac: 'tel', ph: '(555) 123-4567' }) : ''}</div>
          <label class="check" style="margin-top:16px"><input type="checkbox" data-co="optin" ${co.optin ? 'checked' : ''}> ${t('co.optin')} <span class="muted">(${t('common.optional')})</span></label></section>
        <section class="sec"><h2>${t('co.address')}</h2><p class="small muted" style="margin:0 0 18px">${t('co.addrS')}</p>
          <div class="field" style="margin-bottom:18px"><label>${t('co.country')}</label><div class="input row" style="background:var(--cream)">${FLAG[S.market].replace('class="flag"', 'class="flag" style="width:24px;height:17px"')} ${R.mname(S.market)} · ${R.M().currency}</div><span class="help">${t('co.countryS')}</span></div>
          ${addressForm(co.addr)}
          ${S.market === 'TW' ? `<div class="alert warn" style="margin-top:20px">${ic('info')}<span><b>${t('co.ezway.t')}</b><br>${t('co.ezway.s')}<br><a class="link" href="#shipping">${t('co.ezway.cta')}</a></span></div>` : ''}</section>
        <section class="sec"><h2>${t('co.delivery')}</h2><p class="small muted" style="margin:0">${t('co.deliveryS')}</p>
          ${pol.shipping.map(s => { const free = s.id === 'std' && S.auth && S.memberBenefit; return `<label class="opt-card"><input type="radio" name="ship" value="${s.id}" data-co="ship" ${co.ship === s.id ? 'checked' : ''}><span><b>${esc(L(s.name))}</b><br><span class="small muted">${esc(L(s.carrier))} · ${t('co.days', { d: etaText(s.days), date: fdate(R.addBiz(R.TODAY, s.days[1])) })}</span></span><span class="price">${free ? `<s class="muted small">${money(s.price)}</s> <b style="color:var(--ok)">${t('cart.free')}</b>` : money(s.price)} <span class="tag" style="font-size:10px">${t('common.sample')}</span></span></label>`; }).join('')}
          ${S.market === 'SG' ? `<div class="alert info" style="margin-top:16px">${ic('info')}<span><b>${t('co.gst.t')}</b><br>${t('co.gst.s')}</span></div>` : ''}</section>
        <div class="row between"><a class="link" href="#cart">← ${t('co.backCart')}</a><button class="btn btn-primary" data-act="co-next">${t('co.toPayment')}</button></div>`;
    } else if (co.step === 2) {
      const methods = pol.pay;
      body = `<section class="sec"><h2>${t('co.express')}</h2><div class="xbtns" style="margin-top:14px">${pol.express.map(x => `<button class="xbtn ${x}" data-act="express" data-p="${x}">${t('pay.' + x)}</button>`).join('')}</div></section>
        <section class="sec"><h2>${t('co.payment')}</h2><p class="small muted" style="margin:0">${t('co.paymentS')}</p>
          ${co.declined ? `<div class="alert err" style="margin-top:16px">${ic('alert')}<span><b>${t('co.declined.t')}</b><br>${t('co.declined.s')}</span></div>` : ''}
          ${methods.map(pm => `<label class="opt-card ${pm.on ? '' : 'disabled'}"><input type="radio" name="pay" value="${pm.id}" data-co="pay" ${co.pay === pm.id ? 'checked' : ''} ${pm.on ? '' : 'disabled'}><span><b>${t('pay.' + pm.id)}</b>${pm.on ? '' : `<br><span class="xs muted">${t('pay.unavail')}</span>`}</span><span>${pm.id === 'card' ? ic('card') : ''}</span>
            ${pm.id === 'card' ? `<div class="reveal-area"><div class="form-grid" style="margin-top:6px">${field('cardno', t('pay.cardNo'), '', { full: 1, im: 'numeric', ac: 'off', ph: '4242 4242 4242 4242' })}${field('exp', t('pay.exp'), '', { ph: '12/28', ac: 'off' })}${field('cvc', t('pay.cvc'), '', { im: 'numeric', ph: '123', ac: 'off' })}${field('holder', t('pay.holder'), '', { full: 1, ac: 'off' })}</div><p class="xs muted" style="margin:10px 0 0">${t('pay.testHint')}</p></div>` : ''}
            ${pm.id === 'paynow' ? `<div class="reveal-area"><div class="paynow-box"><div class="paynow-qr">PayNow<br>DEMO<br>— not payable —</div><p class="small" style="margin:0">${t('pay.paynowNote')}</p></div></div>` : ''}
            ${['paypal', 'applepay', 'linepay'].includes(pm.id) ? `<div class="reveal-area"><p class="small muted" style="margin:0">${t('pay.wallet', { w: t('pay.' + pm.id) })}</p></div>` : ''}</label>`).join('')}
          <p class="err" id="e-pay" ${co.err.pay ? '' : 'hidden'}>${ic('alert')}${t('co.err.pay')}</p>
          <label class="check" style="margin-top:18px"><input type="checkbox" checked> ${t('co.billing')}</label></section>
        <div class="row between"><button class="link" data-act="co-step" data-s="1">← ${t('co.backShip')}</button><button class="btn btn-primary" data-act="co-next">${t('co.toReview')}</button></div>`;
    } else {
      body = `<section class="sec"><h2>${t('co.review')}</h2><div class="list-card" style="margin-top:18px">
          <div class="li">${ic('map')}<span><b>${t('co.shipTo')}</b><small>${esc(addrLine(co.addr))} · ${esc(co.email)}</small></span><button class="link small" data-act="co-step" data-s="1">${t('common.edit')}</button></div>
          <div class="li">${ic('truck')}<span><b>${t('co.method')}</b><small>${esc(L(T.method.name))} · ${t('cart.eta', { d: etaText(T.eta) })}</small></span><button class="link small" data-act="co-step" data-s="1">${t('common.edit')}</button></div>
          <div class="li">${ic('card')}<span><b>${t('co.payWith')}</b><small>${payLabel(co)}</small></span><button class="link small" data-act="co-step" data-s="2">${t('common.edit')}</button></div></div>
          ${S.market === 'TW' ? `<div class="alert warn" style="margin-top:16px">${ic('info')}<span><b>${t('co.ezway.t')}</b><br>${t('co.ezway.s')}</span></div>` : ''}
          <label class="check" style="margin-top:20px"><input type="checkbox" data-co="terms" ${co.terms ? 'checked' : ''} aria-describedby="e-terms"> ${t('co.terms')}</label><p class="err" id="e-terms" ${co.err.terms ? '' : 'hidden'}>${ic('alert')}${t('co.err.terms')}</p>
          <p class="small muted" style="margin:14px 0 0">${ic('lock')} ${t('co.lockNote', { c: T.cur })}</p></section>
        <div class="row between"><button class="link" data-act="co-step" data-s="2">← ${t('co.backPay')}</button><button class="btn btn-primary" data-act="place" style="min-width:240px">${t('co.pay', { a: money(T.total) })}</button></div>`;
    }
    return `<div class="page-top"><div class="wrap">
      <nav class="crumb"><a href="#cart">${t('co.crumb')[0]}</a>${ic('right')}<span aria-current="page">${t('co.crumb')[1]}</span>${ic('right')}<span>${t('co.crumb')[2]}</span></nav>
      <div class="row between wrap-row" style="align-items:flex-end"><div><h1 class="h-display">${t('co.t')}</h1><p class="small muted" style="margin:8px 0 0">${S.auth ? t('co.signed', { n: esc(S.auth.name) }) : t('co.guest')}</p></div>
        <ol class="steps" style="list-style:none;padding:0;margin:0">${t('co.steps').map((s, i) => `<li data-n="${i + 1}" class="${stepCls(i + 1)}">${s}</li>`).join('')}</ol></div>
      ${errs ? `<div class="alert err" role="alert" style="margin-top:24px">${ic('alert')}<span>${t('co.errSummary')}</span></div>` : ''}
      <div class="two-col" style="margin-top:28px"><div>${body}</div>${summary(T, 'checkout')}</div>
    </div></div><div style="height:96px"></div>`;
  }
  function addrLine(a) {
    if (S.market === 'US') return [a.first + ' ' + a.last, a.street, a.apt, a.city, a.state + ' ' + a.zip].filter(x => x && x.trim()).join(', ');
    if (S.market === 'TW') return [a.name, a.zip + ' ' + a.city + a.district + a.street, a.mobile].filter(Boolean).join('，');
    return [a.name, a.street, a.unit, a.building, 'Singapore ' + a.postal, '+65 ' + a.mobile].filter(Boolean).join(', ');
  }
  function payLabel(co) { if (co.pay === 'card') return `${t('pay.card')} •••• ${co.last4 || '••••'}`; return t('pay.' + co.pay); }
  function validateStep(co) {
    const e = {}; const a = co.addr; const req = (k, v) => { if (!v || !String(v).trim()) e[k] = 'co.err.req'; };
    if (co.step === 1) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(co.email || '')) e.email = 'co.err.email';
      if (S.market === 'US') { if (co.phone && (co.phone.replace(/\D/g, '').length !== 10)) e.phone = 'co.err.phone'; req('phone', co.phone); ['first', 'last', 'street', 'city', 'state'].forEach(k => req(k, a[k])); if (!/^\d{5}$/.test(a.zip || '')) e.zip = 'co.err.zip'; }
      if (S.market === 'TW') { ['name', 'city', 'district', 'street'].forEach(k => req(k, a[k])); if (!/^09\d{8}$/.test((a.mobile || '').replace(/\D/g, ''))) e.mobile = 'co.err.twmobile'; if (!/^\d{3,6}$/.test(a.zip || '')) e.zip = 'co.err.twzip'; }
      if (S.market === 'SG') { ['name', 'street'].forEach(k => req(k, a[k])); if (!/^[3689]\d{7}$/.test((a.mobile || '').replace(/\D/g, ''))) e.mobile = 'co.err.sgmobile'; if (!/^\d{6}$/.test(a.postal || '')) e.postal = 'co.err.sgpostal'; }
    } else if (co.step === 2) {
      co.declineTest = false;
      if (!co.pay) e.pay = 'co.err.pay';
      if (co.pay === 'card') {
        const n = ($('#f-cardno') || {}).value || '', x = ($('#f-exp') || {}).value || '', c = ($('#f-cvc') || {}).value || '', h = ($('#f-holder') || {}).value || '';
        if (n.replace(/\D/g, '').length !== 16) e.cardno = 'co.err.card';
        const m = x.match(/^(\d{2})\s*\/\s*(\d{2})$/); if (!m || +m[1] < 1 || +m[1] > 12 || (2000 + +m[2]) * 100 + +m[1] < 202611) e.exp = 'co.err.exp';
        if (!/^\d{3,4}$/.test(c)) e.cvc = 'co.err.cvc'; if (!h.trim()) e.holder = 'co.err.req';
        if (!Object.keys(e).length) { co.last4 = n.replace(/\D/g, '').slice(-4); co.declineTest = n.replace(/\D/g, '') === '4000000000000002'; }
      }
    } else if (!co.terms) e.terms = 'co.err.terms';
    co.err = e; return !Object.keys(e).length;
  }
  function placeOrder() {
    const co = S.co;
    const m = S.market, items = R.cart().map(i => Object.assign({}, i));
    const T = R.totals(m, items, { ship: co.ship, state: m === 'US' ? co.addr.state : null });
    S.processing = true; S.lock = { market: m, total: T.total, cur: T.cur, at: Date.now() }; R.save(); R.chrome();
    const ov = document.createElement('div'); ov.className = 'overlay-proc'; ov.setAttribute('role', 'alert'); ov.innerHTML = `<div style="text-align:center"><div class="spinner"></div><p style="font-weight:600">${t('co.processing')}</p><p class="small muted">${money(T.total)} · ${t('co.lockNote', { c: T.cur })}</p></div>`;
    document.body.appendChild(ov);
    setTimeout(() => {
      ov.remove(); S.processing = false;
      if (co.declineTest) { co.step = 2; co.declined = true; co.pay = null; S.lock = null; R.save(); R.chrome(); route(); return; }
      const ymd = R.TODAY.replace(/-/g, ''); const all = [...S.userOrders, ...S.guestOrders];
      const id = 'RUBA' + ymd + String(all.length + 1).padStart(2, '0');
      const order = { id, date: R.TODAY, market: m, currency: T.cur, lang: R.lang(), status: 'processing', demo: true, guest: !S.auth,
        items: items.map(i => { const p = R.product(i.id); return { id: i.id, name: L(p.name), qty: i.qty, price: p.price }; }),
        totals: { subtotal: T.subtotal, discount: T.discount, code: T.code, shipping: T.shipping, memberSave: T.memberSave, tax: T.tax, taxKey: T.taxKey, total: T.total },
        pay: payLabel(co), ship: co.ship, shipName: L(T.method.name), addr: addrLine(co.addr), email: co.email, eta: R.addBiz(R.TODAY, T.eta[1]), etaRange: T.eta };
      (S.auth ? S.userOrders : S.guestOrders).unshift(order);
      S.carts[m] = []; S.codes[m] = null; S.co = null; S.lock = null; R.save(); R.chrome();
      location.hash = '#complete-' + id;
    }, 1700);
  }

  /* =========================== ORDER COMPLETE / DETAILS =========================== */
  function complete(id) {
    const o = R.findOrder(id); if (!o) return notFound(t('od.notFound'));
    const hasKit = o.items.some(i => { const p = R.product(i.id); return p && p.cat === 'kit'; });
    return `<div class="page-top"><div class="wrap" style="max-width:980px">
      <div style="text-align:center"><div style="width:76px;height:76px;margin:0 auto 20px;border-radius:50%;background:var(--okbg);color:var(--ok);display:grid;place-items:center">${ic('check')}</div>
      <h1 class="h-display">${t('oc.t', { n: esc(S.auth ? S.auth.name : (o.addr.split(/[ ,，]/)[0] || '')) })}</h1><p class="lead" style="margin:12px auto 0">${t('oc.s')}</p></div>
      <div class="card grid4" style="margin-top:40px;gap:20px">${[['oc.no', '#' + o.id], ['oc.date', fdate(o.date)], ['oc.eta', fdate(o.eta)], ['oc.paid', money(o.totals.total, o.currency)]].map(([k, v]) => `<div><p class="xs muted" style="margin:0">${t(k)}</p><p style="margin:4px 0 0;font-weight:600" class="price">${v}</p></div>`).join('')}</div>
      <div class="card" style="margin-top:16px"><h2 class="h3">${t('oc.next')}</h2><ol class="grid4" style="list-style:none;padding:0;margin:20px 0 0">${['oc.next1', 'oc.next2', 'oc.next3', 'oc.next4'].map((k, i) => `<li><span class="tag ${i === 0 ? 'ok' : ''}">${i === 0 ? ic('check') : i + 1}</span><p class="small" style="margin:8px 0 0">${t(k)}</p></li>`).join('')}</ol></div>
      <div class="row wrap-row" style="justify-content:center;margin-top:32px"><a class="btn btn-primary" href="#order-${o.id}">${t('oc.details')}</a>${S.auth ? `<a class="btn btn-ghost" href="#passport-orders">${t('oc.passport')}</a>` : ''}${hasKit && S.auth ? `<button class="btn btn-ghost" data-act="register" data-order="${o.id}">${t('oc.register')}</button>` : ''}<a class="btn btn-ghost" href="#how-to-use">${t('oc.howto')}</a></div>
      ${!S.auth ? `<div class="promo-card dark" style="margin-top:32px;grid-template-columns:1fr 220px"><div><h2 class="h3" style="color:#fff">${t('oc.guestT')}</h2><p class="small" style="opacity:.9">${t('oc.guestS')}</p><a class="btn btn-light btn-sm" href="#signup">${t('li.create')}</a></div><img src="img/passport-book.jpg" alt="" style="object-fit:contain;padding:16px"></div>` : ''}
      <p style="text-align:center;margin-top:24px"><a class="link" href="#shop">${t('oc.shop')}</a></p></div></div><div style="height:80px"></div>`;
  }
  function orderDetail(id) {
    const o = R.findOrder(id);
    if (!o) return `<div class="page-top"><div class="wrap"><div class="empty"><div class="ico">${ic('box')}</div><h1 class="h2">${t('od.notFound')}</h1><p class="lead" style="margin:10px auto 20px">${S.auth ? '' : t('pp.gate.s')}</p><a class="btn btn-primary" href="${S.auth ? '#passport-orders' : '#login'}">${S.auth ? t('pp.orders') : t('li.submit')}</a></div></div></div>`;
    const stages = ['placed', 'packed', 'transit', 'delivered']; const cur = o.status === 'delivered' ? 3 : o.status === 'shipped' ? 2 : 0;
    const mk = Object.values(D.MARKETS).find(m => m.currency === o.currency);
    const tot = o.totals;
    return `<div class="page-top"><div class="wrap">
      <nav class="crumb">${S.auth ? `<a href="#passport">RUBA Passport</a>${ic('right')}<a href="#passport-orders">${t('pp.orders')}</a>${ic('right')}` : ''}<span aria-current="page">#${o.id}</span></nav>
      <div class="row between wrap-row"><div><h1 class="h1">${t('od.t')}</h1><p class="small muted" style="margin:6px 0 0">#${o.id} · ${fdate(o.date)} · ${L(mk.name)}</p></div>${status(o.status)}</div>
      <div class="two-col" style="margin-top:32px"><div>
        <section class="sec"><h2>${t('od.status')}</h2><div class="timeline" style="margin-top:18px">${stages.map((s, i) => `<div class="tl ${i < cur ? 'done' : i === cur ? 'cur' : ''}"><b>${t('st.' + s)}</b><br><span class="xs muted">${i === 0 ? fdate(o.date) : i === 3 ? (o.delivered ? fdate(o.delivered) : t('oc.eta') + ' ' + fdate(o.eta)) : i <= cur ? '✓' : ''}</span></div>`).join('')}</div>
          ${o.tracking ? `<p class="small">${t('od.tracking')}: <b>${o.tracking}</b></p>` : ''}</section>
        <section class="sec"><h2>${t('od.items')}</h2>${o.items.map(i => { const p = R.product(i.id) || {}; return `<div class="citem" style="grid-template-columns:90px 1fr auto"><img src="${p.img || ''}" alt="" style="width:90px;height:86px"><div><h3>${esc(i.name)}</h3><p class="small muted" style="margin:4px 0 0">× ${i.qty} · ${money(i.price, o.currency)}</p></div><b class="price">${money(i.price * i.qty, o.currency)}</b></div>`; }).join('')}</section>
        <section class="sec"><div class="grid2"><div><p class="xs muted" style="margin:0">${t('co.shipTo')}</p><p style="margin:4px 0 0">${esc(o.addr)}</p></div><div><p class="xs muted" style="margin:0">${t('co.payWith')}</p><p style="margin:4px 0 0">${esc(o.pay)}</p><p class="xs muted" style="margin:10px 0 0">${t('co.method')}</p><p style="margin:4px 0 0">${esc(o.shipName || L(D.POLICY[o.market].shipping.find(s => s.id === o.ship).name))}</p></div></div></section>
        <div class="row wrap-row"><button class="btn btn-ghost btn-sm" data-act="track" data-id="${o.id}">${ic('truck')}${t('od.track')}</button><button class="btn btn-ghost btn-sm" data-act="return" data-id="${o.id}">${ic('box')}${t('od.return')}</button><button class="btn btn-ghost btn-sm" data-act="buy-again" data-id="${o.id}">${ic('bag')}${t('od.buyAgain')}</button><button class="btn btn-ghost btn-sm" data-act="contact">${ic('headset')}${t('od.support')}</button>${S.auth && o.items.some(i => (R.product(i.id) || {}).cat === 'kit') ? `<button class="btn btn-primary btn-sm" data-act="register" data-order="${o.id}">${t('oc.register')}</button>` : ''}</div>
      </div>
      <aside class="summary"><h2 class="h3">${t('cart.summary')}</h2><div style="height:10px"></div>
        <div class="sum-row"><span>${t('cart.subtotal')}</span><span>${money(tot.subtotal, o.currency)}</span></div>
        ${tot.discount ? `<div class="sum-row" style="color:var(--ok)"><span>${t('cart.discount')}${tot.code ? ' · ' + tot.code : ''}</span><span>${money(-tot.discount, o.currency)}</span></div>` : ''}
        <div class="sum-row"><span>${t('cart.shipping')}</span><span>${tot.shipping ? money(tot.shipping, o.currency) : t('cart.free')}</span></div>
        <div class="sum-row"><span>${t(tot.taxKey || 'cart.tax.sales')}</span><span>${money(tot.tax, o.currency)}</span></div>
        <div class="sum-row total"><span>${t('cart.total')}</span><span>${money(tot.total, o.currency)}</span></div>
        <p class="xs muted" style="margin:8px 0 0">${t('od.paidIn', { c: o.currency })}</p>
        ${S.auth ? `<a class="btn btn-ghost btn-block" href="#passport-orders" style="margin-top:18px">${t('pp.orders')}</a>` : ''}</aside></div></div></div><div style="height:80px"></div>`;
  }

  /* =========================== SEARCH =========================== */
  const PAGES = [
    ['#shop', 'nav.allProducts', 'shop kit buy 商城 組合'], ['#shop-refills', 'nav.refills', 'refill patch 貼片 替換'], ['#how-to-use', 'nav.howto', 'how to use attach start guide 使用 指南'], ['#warranty', 'nav.warranty', 'warranty repair service a/s 保固 維修'],
    ['#shipping', 'nav.shipping', 'shipping delivery customs tax duty return ezway gst 配送 退貨 關稅'], ['#faq', 'nav.faq', 'faq question help 問題'], ['#technology', 'nav.tech', 'technology microcurrent structure 技術 微電流'], ['#clinical', 'nav.clinical', 'clinical result study 臨床'],
    ['#about', 'nav.story', 'about brand asen story 品牌'], ['#news', 'nav.news', 'news press media 新聞'], ['#notice', 'nav.notice', 'notice event promotion sale 公告 活動 優惠'], ['#passport', 'ft.passport', 'passport account member order device 會員 訂單 裝置']
  ];
  function searchAll(q) {
    q = (q || '').trim().toLowerCase(); if (!q) return { products: [], pages: [], faq: [] };
    const words = q.split(/\s+/);
    const hit = (s) => words.every(w => s.toLowerCase().includes(w));
    return {
      products: R.products().filter(p => hit([L(p.name), L(p.contents), L(p.desc), p.cat, p.id].join(' '))),
      pages: PAGES.filter(([h, l, k]) => hit(t(l) + ' ' + k)).map(([href, l]) => ({ href, title: t(l) })),
      faq: D.FAQ.filter(f => hit(L(f.q) + ' ' + L(f.a)))
    };
  }
  function search() {
    const r = searchAll(S.q);
    const total = r.products.length + r.pages.length + r.faq.length;
    return `<div class="page-top"><div class="wrap"><h1 class="h-display">${t('se.t')}</h1>
      <form class="search-field" data-form="search-page" style="max-width:720px;margin-top:24px">${ic('search')}<input id="sp" type="search" value="${esc(S.q)}" placeholder="${t('se.ph')}" aria-label="${t('se.ph')}"><button class="btn btn-primary btn-sm" type="submit">${t('nav.search')}</button></form>
      ${S.q && !total ? `<div class="empty"><div class="ico">${ic('search')}</div><p>${t('se.none', { q: esc(S.q) })}</p><div class="row wrap-row" style="justify-content:center;gap:8px">${tA('se.pop').map(w => `<button class="chip" data-act="search-term" data-q="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>` : ''}
      ${r.products.length ? `<h2 class="h2" style="margin:48px 0 24px">${t('se.products')} (${r.products.length})</h2><div class="grid3" style="gap:40px 32px">${r.products.map(pcard).join('')}</div>` : ''}
      ${r.pages.length ? `<h2 class="h2" style="margin:48px 0 16px">${t('se.pages')}</h2><div class="list-card">${r.pages.map(p => `<a href="${p.href}">${ic('doc')}<span>${esc(p.title)}</span>${ic('right')}</a>`).join('')}</div>` : ''}
      ${r.faq.length ? `<h2 class="h2" style="margin:48px 0 8px">${t('se.faq')}</h2>${r.faq.map(f => `<div class="acc"><button aria-expanded="false" data-act="acc">${esc(L(f.q))}${ic('down')}</button><div class="acc-body"><div><p>${esc(L(f.a))}</p></div></div></div>`).join('')}` : ''}
      ${!S.q ? `<p class="small muted" style="margin-top:24px">${t('se.popular')}</p><div class="row wrap-row" style="gap:8px">${tA('se.pop').map(w => `<button class="chip" data-act="search-term" data-q="${esc(w)}">${esc(w)}</button>`).join('')}</div>` : ''}
    </div></div><div style="height:96px"></div>`;
  }
  function notFound(msg) { return `<div class="page-top"><div class="wrap"><div class="empty"><div class="ico">${ic('search')}</div><h1 class="h2">${msg || t('nf.t')}</h1><p class="lead" style="margin:10px auto 24px">${t('nf.s')}</p><a class="btn btn-primary" href="#home">${t('common.home')}</a></div></div></div>`; }

  /* =========================== ROUTER =========================== */
  const ROUTES = [
    [/^(home)?$/, () => home(), ''], [/^shop(?:-(refills|plans))?$/, (m) => shop(m[1]), 'shop'], [/^product-(.+)$/, (m) => pdp(m[1]), 'shop'],
    [/^about(?:-(philosophy|technology|info))?$/, () => about(), 'about', (m) => m[1]], [/^news$/, () => news(), 'about'],
    [/^technology(?:-(structure|microcurrent|skin))?$/, () => tech(), 'tech', (m) => m[1]], [/^clinical$/, () => clinical(), 'tech'],
    [/^notice$/, () => notice(), 'support'], [/^how-to-use$/, () => howto(), 'support'], [/^warranty$/, () => warranty(), 'support'], [/^shipping$/, () => shipping(), 'support'], [/^faq(?:-(qna))?$/, () => faq(), 'support', (m) => m[1]],
    [/^account$/, () => account(), ''], [/^login$/, () => login(), ''], [/^signup$/, () => signup(), ''], [/^verify$/, () => verify(), ''], [/^welcome$/, () => welcome(), ''],
    [/^passport(?:-(devices|benefits|orders))?$/, (m) => passport(m[1]), ''], [/^order-(.+)$/, (m) => orderDetail(m[1]), ''], [/^complete-(.+)$/, (m) => complete(m[1]), ''],
    [/^cart$/, () => cartPage(), ''], [/^checkout$/, () => checkout(), ''], [/^search$/, () => search(), '']
  ];
  let lastHash = null;
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ''));
    let html = null, sec = '', anchor = null;
    for (const [re, fn, s, an] of ROUTES) { const m = h.match(re); if (m) { html = fn(m); sec = s; anchor = an ? an(m) : null; break; } }
    if (html == null) html = notFound();
    if (h !== 'how-to-use') stopHu();
    R.setSection(sec); R.chrome();
    const main = document.getElementById('main');
    main.innerHTML = html;
    const same = lastHash === h; lastHash = h;
    if (anchor) { const map = { qna: 'qna', philosophy: 'philosophy', technology: 'technology', info: 'info', structure: 'structure', microcurrent: 'microcurrent', skin: 'skin' }; setTimeout(() => { const el = document.getElementById(map[anchor]); el && el.scrollIntoView({ behavior: 'smooth' }); }, 60); }
    else if (!same) window.scrollTo(0, 0);
    after();
  }
  function after() {
    // reveal on scroll + animate bars
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    $$('.reveal').forEach(el => io.observe(el));
    const bio = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { const i = e.target; if (i.dataset.w) i.style.width = i.dataset.w + '%'; bio.unobserve(i); } }), { threshold: .2 });
    $$('.bar i[data-w]').forEach(el => bio.observe(el));
    // slider dots follow scroll
    $$('[data-slider] .slides').forEach(sl => sl.addEventListener('scroll', () => { const i = Math.round(sl.scrollLeft / sl.clientWidth); $$('.dot', sl.parentElement).forEach((d, j) => d.classList.toggle('on', i === j)); }, { passive: true }));
    // pdp tab highlighting
    const tabs = $$('.sticky-tabs a');
    if (tabs.length) { const tio = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) tabs.forEach(a => a.classList.toggle('on', a.dataset.to === e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' }); tabs.forEach(a => { const s = document.getElementById(a.dataset.to); s && tio.observe(s); }); }
    // checkout resume notice once after a reload
    if (!after.booted) { after.booted = true; } else return; if (S.lock && S.lock.market !== S.market) { const L0 = S.lock; R.modal(`<h2 id="mt">${t('co.resumeT')}</h2><p>${t('co.resumeS', { m: R.mname(L0.market), a: R.money(L0.total, L0.cur) })}</p><div class="row" style="margin-top:20px"><button class="btn btn-primary" data-act="resume" data-m="${L0.market}">${t('co.resume', { m: R.mname(L0.market) })}</button><button class="btn btn-ghost" data-act="close-modal">${t('common.close')}</button></div>`); }
  }

  /* =========================== EVENTS =========================== */
  function stopHu() { clearInterval(huTimer); huTimer = null; }
  function setHu(i) {
    huStep = i; const steps = tA('hu.steps');
    $$('#huVis img').forEach((im, j) => im.classList.toggle('on', j === i));
    const n = $('#huNum'); if (n) n.textContent = t('hu.stepOf', { n: i + 1 });
    $$('[data-act="hu-step"]').forEach((b, j) => b.setAttribute('aria-current', j === i));
    const pr = $('#huProg'); if (pr) pr.style.width = ((i + 1) / steps.length * 100) + '%';
  }
  function demoInfo(title, body) { R.modal(`<h2 id="mt">${title}</h2><p style="color:var(--ink2)">${body}</p><button class="btn btn-primary" data-act="close-modal" style="margin-top:12px">${t('common.close')}</button>`); }
  function registerModal(orderId) {
    const o = orderId && R.findOrder(orderId); const kit = o && o.items.map(i => R.product(i.id)).find(p => p && p.cat === 'kit');
    const kits = R.products().filter(p => p.cat === 'kit');
    R.modal(`<h2 id="mt">${t('pp.reg.t')}</h2>${o ? `<p class="small muted">${t('pp.reg.order')} #${o.id}</p>` : ''}
      <form data-form="register" class="stack" novalidate style="margin-top:16px">
        <div class="field"><label for="rgProd">${t('pp.svc.dev')}</label><select class="input" id="rgProd">${kits.map(p => `<option value="${p.id}" ${kit && kit.id === p.id ? 'selected' : ''}>RUBA ${esc(L(p.name))}</option>`).join('')}</select></div>
        <div class="field"><label for="rgId">${t('pp.reg.serial')}</label><div class="code-row" style="margin:0"><input class="input" id="rgId" placeholder="${t('pp.reg.serialPh')}" autocomplete="off"><button type="button" class="btn btn-ghost" data-act="rg-demo">Demo</button></div><p class="err" id="rgErr" hidden></p></div>
        <div class="field"><label for="rgDate">${t('pp.reg.date')}</label><input class="input" id="rgDate" type="date" value="${o ? o.date : R.TODAY}" max="${R.TODAY}"></div>
        <div class="field"><label for="rgFrom">${t('pp.reg.from')}</label><select class="input" id="rgFrom"><option>${t('pp.reg.official')}</option><option>${t('pp.reg.other')}</option></select></div>
        <button class="btn btn-primary btn-block" type="submit">${t('pp.register')}</button></form>`);
  }
  function svcModal(devId) {
    if (!S.auth) { S.after = location.hash; location.hash = '#login'; return; }
    const devs = R.devices();
    R.modal(`<h2 id="mt">${t('pp.svc.t')}</h2><form data-form="svc" class="stack" style="margin-top:16px" novalidate>
      <div class="field"><label for="svDev">${t('pp.svc.dev')}</label><select class="input" id="svDev">${devs.map(d => `<option value="${esc(d.id)}" ${d.id === devId ? 'selected' : ''}>${esc(L(d.name))} · ${esc(d.id)}</option>`).join('')}</select></div>
      <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="label">${t('pp.svc.issue')}</legend>${tA('pp.svc.issues').map((x, i) => `<label class="check" style="margin-top:8px"><input type="radio" name="sv" value="${esc(x)}" ${i ? '' : 'checked'}> ${x}</label>`).join('')}</fieldset>
      <div class="field"><label for="svDesc">${t('pp.svc.desc')} <span class="opt">${t('common.optional')}</span></label><textarea class="input" id="svDesc"></textarea></div>
      <button class="btn btn-primary btn-block" type="submit">${t('common.submit')}</button></form>`);
  }
  function certModal(id) {
    const d = R.devices().find(x => x.id === id); if (!d) return;
    const pr = R.profile();
    R.modal(`<div style="border:2px solid var(--tan);border-radius:18px;padding:28px;background:linear-gradient(135deg,#FFF8F3,#F6E7DD);text-align:center">
      <span class="logo" style="color:var(--ink)">${R.LOGO}</span><h2 id="mt" style="margin:14px 0 4px;font-family:Georgia,serif;font-weight:500">${t('pp.dev.cert')}</h2><p class="xs muted" style="letter-spacing:.2em;margin:0">DIGITAL WARRANTY CERTIFICATE</p>
      <table class="tbl" style="margin-top:20px;text-align:left"><tbody>${[['pp.svc.dev', L(d.name)], ['pp.dev.pid', d.id], ['pp.mName', pr.name], ['pp.dev.bought', fdate(d.purchased)], ['pp.dev.valid', fdate(d.warrantyUntil)]].map(([k, v]) => `<tr><th scope="row">${t(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      <p class="tag ok" style="margin-top:16px">${ic('check')}${t('pp.dev.active')}</p><p class="xs muted">${proto()} ${t('wa.policyS', { n: D.POLICY[S.market].warrantyYears })}</p></div>`);
  }
  function profileModal() {
    const pr = R.profile();
    R.modal(`<h2 id="mt">${t('pp.personal')}</h2><form data-form="profile" class="stack" style="margin-top:16px" novalidate>
      <div class="field"><label for="pfName">${t('su.name')}</label><input class="input" id="pfName" value="${esc(pr.name)}"></div>
      <div class="field"><label for="pfEmail">${t('li.email')}</label><input class="input" id="pfEmail" type="email" value="${esc(pr.email)}"><p class="err" id="pfErr" hidden></p></div>
      <div class="field"><label for="pfPhone">${t('co.phone')}</label><input class="input" id="pfPhone" value="${esc(pr.phone)}"></div>
      <button class="btn btn-primary btn-block" type="submit">${t('common.save')}</button><p class="xs muted">${t('pp.edit.saved')}</p></form>`);
  }
  function contactModal() {
    R.modal(`<h2 id="mt">${t('sp.contact.t')}</h2><p class="small" style="color:var(--ink2)">${t('sp.contact.s')}</p><form data-form="contact" class="stack" novalidate>
      <div class="field"><label for="ctEmail">${t('li.email')}</label><input class="input" id="ctEmail" type="email" value="${esc(S.auth ? R.profile().email : '')}"></div>
      <div class="field"><label for="ctMsg">${t('sp.contact.msg')}</label><textarea class="input" id="ctMsg"></textarea><p class="err" id="ctErr" hidden></p></div>
      <button class="btn btn-primary btn-block" type="submit">${t('common.submit')}</button></form>`);
  }
  function markErrors(err) {
    $$('[data-co]').forEach(i => { if (i.type !== 'radio' && i.type !== 'checkbox') i.removeAttribute('aria-invalid'); });
    $$('.err[id^="e-"]').forEach(p => { p.hidden = true; });
    Object.keys(err).forEach(k => { const i = document.getElementById('f-' + k); if (i) i.setAttribute('aria-invalid', 'true'); showErr('e-' + k, t(err[k])); });
    let box = $('#coErr'); if (!box) { box = document.createElement('div'); box.id = 'coErr'; box.className = 'alert err'; box.setAttribute('role', 'alert'); const host = $('.two-col'); host && host.parentElement.insertBefore(box, host); }
    box.innerHTML = ic('alert') + '<span>' + t('co.errSummary') + '</span>';
    const f = $('[aria-invalid="true"]') || $('#e-pay') || $('#e-terms'); f && f.focus && f.focus(); f && f.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function showErr(id, msg) { const e = document.getElementById(id); if (!e) return; e.hidden = !msg; e.innerHTML = msg ? ic('alert') + msg : ''; }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    // close popovers when clicking outside
    if (!e.target.closest('#mktPop,[data-act="mkt-toggle"],#searchPop,[data-act="search-toggle"]')) { R.togglePop('mktPop', false); R.togglePop('searchPop', false); }
    if (!el) return;
    const a = el.dataset.act, id = el.dataset.id;
    switch (a) {
      case 'mkt-toggle': e.preventDefault(); if (!document.getElementById('mktPop').classList.contains('show')) window.scrollTo({ top: 0 }); R.togglePop('mktPop'); break;
      case 'search-toggle': R.togglePop('searchPop'); break;
      case 'set-market': R.setMarket(el.dataset.m); break;
      case 'resume': R.closeModal(); R.setMarket(el.dataset.m, true); location.hash = '#checkout'; break;
      case 'search-term': S.q = el.dataset.q; R.togglePop('searchPop', false); location.hash === '#search' ? route() : (location.hash = '#search'); break;
      case 'search-go': S.q = ($('#searchInput') || {}).value || ''; R.togglePop('searchPop', false); if (location.hash === '#search') { e.preventDefault(); route(); } break;
      case 'close-modal': R.closeModal(); break;
      case 'proto-notes': demoInfo(t('demo.badge'), `${t('demo.banner')}<br><br>${esc(D.EXCHANGE.note)}<br>${t('market.note')}`); break;
      case 'acc': { const box = el.parentElement; const o = box.classList.toggle('open'); el.setAttribute('aria-expanded', o); break; }
      case 'slide': { const sl = el.closest('[data-slider]').querySelector('.slides'); sl.scrollTo({ left: sl.clientWidth * +el.dataset.i, behavior: 'smooth' }); break; }
      case 'life-scroll': { const c = $('#lifeCards'); c.scrollBy({ left: 354 * +el.dataset.d, behavior: 'smooth' }); break; }
      case 'home-res': $('#homeResult').innerHTML = homeResult(+el.dataset.i); break;
      case 'clin': { const w = el.dataset.w; const host = el.closest('.explore-band'); host.innerHTML = clinicalWidget(w, +el.dataset.i); const b = host.querySelector(`[data-act="clin"][data-i="${el.dataset.i}"]`); b && b.focus(); break; }
      case 'wish': { const on = !S.wish.includes(id); S.wish = on ? [...S.wish, id] : S.wish.filter(x => x !== id); R.save(); el.setAttribute('aria-pressed', on); R.toast(t(on ? 'toast.wish' : 'toast.unwish')); break; }
      case 'add': R.addToCart(id, 1); break;
      case 'pdp-kit': location.hash = '#product-' + id; break;
      case 'pdp-qty': { pdpQty = Math.max(1, Math.min(10, pdpQty + +el.dataset.d)); $('#pdpQty').textContent = pdpQty; const tp = $('#pdpTotal'); tp.textContent = money(+tp.dataset.price * pdpQty); $$('[data-act="pdp-qty"]').forEach(b => b.disabled = (+b.dataset.d < 0 && pdpQty <= 1) || (+b.dataset.d > 0 && pdpQty >= 10)); break; }
      case 'pdp-add': R.addToCart(id, pdpQty); break;
      case 'pdp-buy': R.addToCart(id, pdpQty); location.hash = '#checkout'; break;
      case 'thumb': { const m = $('#galMain img'); m.src = el.dataset.src; $('#galMain').classList.remove('zoom'); $$('[data-act="thumb"]').forEach(b => b.setAttribute('aria-current', b === el)); break; }
      case 'zoom': { const g = $('#galMain'); g.classList.toggle('zoom'); break; }
      case 'jump': { e.preventDefault(); const s = document.getElementById(el.dataset.to); s && s.scrollIntoView({ behavior: 'smooth' }); break; }
      case 'activate': { const w = $('#actWrap'); const on = w.classList.toggle('off') === false; el.setAttribute('aria-pressed', on); el.innerHTML = `${ic(on ? 'pause' : 'play')}<span>${t(on ? 'te.on' : 'te.off')}</span>`; break; }
      case 'hs': { const parts = tA('te.parts'), i = +el.dataset.i; $$('[data-act="hs"]').forEach(b => b.setAttribute('aria-pressed', b === el)); $('#hsInfo').innerHTML = `<span class="tag">${i + 1}</span><h3 class="h2" style="margin:12px 0 8px">${parts[i][0]}</h3><p style="color:var(--ink2);margin:0">${parts[i][1]}</p>`; break; }
      case 'layer': { const pos = [[36, 20], [56, 24], [78, 20]][+el.dataset.i]; const g = $('#skinGlow'); g.style.top = pos[0] + '%'; g.style.height = pos[1] + '%'; $$('[data-act="layer"]').forEach(b => b.setAttribute('aria-pressed', b === el)); break; }
      case 'news-cat': newsCat = el.dataset.c; newsPage = 1; $$('[data-act="news-cat"]').forEach(b => b.setAttribute('aria-pressed', b === el)); $('#newsList').innerHTML = newsList(); break;
      case 'news-page': newsPage = +el.dataset.p; $('#newsList').innerHTML = newsList(); $('#newsList').scrollIntoView({ behavior: 'smooth' }); break;
      case 'news-clear': newsQ = ''; newsCat = 'all'; newsPage = 1; route(); break;
      case 'notice-type': noticeType = el.dataset.c; $$('[data-act="notice-type"]').forEach(b => b.setAttribute('aria-pressed', b === el)); $('#noticeList').innerHTML = noticeList(); break;
      case 'faq-cat': faqCat = el.dataset.c; $$('[data-act="faq-cat"]').forEach(b => b.setAttribute('aria-pressed', b === el)); $('#faqList').innerHTML = faqList(); break;
      case 'hu-step': { stopHu(); const pb = $('[data-act="hu-play"]'); if (pb) { pb.setAttribute('aria-pressed', 'false'); pb.innerHTML = `${ic('play')}<span>${t('hu.video')}</span>`; } setHu(+el.dataset.i); break; }
      case 'hu-play': { if (huTimer) { stopHu(); el.setAttribute('aria-pressed', 'false'); el.innerHTML = `${ic('play')}<span>${t('hu.video')}</span>`; } else { el.setAttribute('aria-pressed', 'true'); el.innerHTML = `${ic('pause')}<span>${t('hu.pause')}</span>`; setHu(huStep); huTimer = setInterval(() => setHu((huStep + 1) % 5), 2600); } break; }
      case 'svc': svcModal(id); break;
      case 'svc-history': demoInfo(t('pp.history'), S.svc.length ? S.svc.map(s => `• ${esc(s.date)} — ${esc(s.dev)} — ${esc(s.issue)} <span class="tag warn">${t('demo.badge')}</span>`).join('<br>') : t('pp.noHistory')); break;
      case 'contact': contactModal(); break;
      case 'cert': certModal(id); break;
      case 'register': registerModal(el.dataset.order); break;
      case 'rg-demo': { const i = $('#rgId'); i.value = 'RU247-' + String(10000 + Math.floor(Math.random() * 89999)); break; }
      case 'log-session': S.sessions++; R.save(); route(); R.toast(t('pp.logged')); break;
      case 'claim': if (!S.claimed.includes(id)) { S.claimed.push(id); R.save(); route(); R.toast(t('pp.ben.claimed')); } break;
      case 'use-coupon': S.codes[S.market] = 'RUBA10'; R.save(); R.toast(t('cart.codeOk', { c: 'RUBA10', d: L(D.COUPONS.RUBA10.label) }), { href: '#cart', label: t('nav.cart') }); break;
      case 'go-cart': location.hash = '#cart'; break;
      case 'tiers': demoInfo(t('pp.ben.tiersT'), tA('pp.ben.tierDesc').map(x => '• ' + x).join('<br>')); break;
      case 'edit-profile': profileModal(); break;
      case 'demo-info': demoInfo(t(el.dataset.k), t('li.forgot.s')); break;
      case 'ord-filter': ordFilter = el.dataset.c; route(); break;
      case 'signout': R.signOut(); break;
      case 'ob-market': R.setMarket(el.dataset.m, true); break;
      case 'social': { const p = { google: 'Google', apple: 'Apple', line: 'LINE' }[el.dataset.p]; R.modal(`<h2 id="mt">${t('li.social.t')}</h2><p style="color:var(--ink2)">${t('li.social.s', { p })}</p><div class="row" style="margin-top:20px"><button class="btn btn-primary" data-act="social-go" data-p="${el.dataset.p}">${t('li.social.go')}</button><button class="btn btn-ghost" data-act="close-modal">${t('common.cancel')}</button></div>`); break; }
      case 'social-go': R.closeModal(); doLogin('demo-' + el.dataset.p, null); break;
      case 'fill-test': $('#liEmail').value = 'tino.demo@ruba-demo.test'; $('#liPw').value = 'demo1234'; showErr('liEmailErr'); showErr('liPwErr'); break;
      case 'forgot': demoInfo(t('li.forgot.t'), t('li.forgot.s')); break;
      case 'pw-toggle': { const i = document.getElementById(el.dataset.for); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; el.textContent = t(show ? 'li.hide' : 'li.show'); break; }
      case 'resend': R.toast(t('ve.s', { e: esc(S.signup ? S.signup.email : '') })); break;
      case 'after': S.after = el.dataset.to; break;
      case 'cq': { const it = R.cart().find(x => x.id === id); R.setQty(id, it.qty + +el.dataset.d); route(); break; }
      case 'cdel': { const row = el.closest('.citem'); row.classList.add('leaving'); setTimeout(() => { R.removeItem(id); route(); R.toast(t('toast.removed')); }, 280); break; }
      case 'code-clear': S.codes[S.market] = null; R.save(); route(); break;
      case 'co-next': { const co = S.co; if (validateStep(co)) { co.step++; co.declined = false; if (co.step === 3) S.lock = { market: S.market, total: R.totals(S.market, R.cart(), { ship: co.ship, state: co.addr.state }).total, cur: R.M().currency }; R.save(); route(); window.scrollTo(0, 0); } else { R.save(); markErrors(co.err); } break; }
      case 'co-step': S.co.step = +el.dataset.s; S.co.err = {}; R.save(); route(); break;
      case 'express': { S.co.pay = el.dataset.p; S.co.declineTest = false; S.co.err = {}; S.co.step = 3; S.lock = { market: S.market, total: R.totals(S.market, R.cart(), { ship: S.co.ship, state: S.co.addr.state }).total, cur: R.M().currency }; R.save(); route(); window.scrollTo(0, 0); break; }
      case 'place': if (!validateStep(S.co)) { R.save(); markErrors(S.co.err); } else placeOrder(); break;
      case 'track': { const o = R.findOrder(id); demoInfo(t('od.track'), `${o.tracking ? t('od.tracking') + ': <b>' + o.tracking + '</b><br>' : ''}${t('st.' + o.status)} · ${t('oc.eta')} ${fdate(o.eta || o.delivered)}<br><br><span class="small muted">${t('od.demoTrack')}</span>`); break; }
      case 'return': demoInfo(t('od.return'), `${t('sr.returnsS', { n: D.POLICY[R.findOrder(id).market].returnDays })}<br><br><span class="tag warn">${t('demo.badge')}</span> ${t('sr.returnOk')}`); break;
      case 'buy-again': { const o = R.findOrder(id); if (o.market !== S.market) R.setMarket(o.market, true); o.items.forEach(i => R.product(i.id) && R.addToCart(i.id, i.qty)); location.hash = '#cart'; break; }
    }
  });
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.ba != null) el.parentElement.style.setProperty('--x', el.value + '%');
    if (el.dataset.co && S.co) { const k = el.dataset.co; const v = el.type === 'checkbox' ? el.checked : el.value; if (['email', 'phone', 'optin', 'terms'].includes(k)) S.co[k] = v; else if (['cardno', 'exp', 'cvc', 'holder'].includes(k)) { if (k === 'cardno') el.value = el.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '); } else if (k !== 'ship' && k !== 'pay') S.co.addr[k] = v; if (S.co.err[k]) { delete S.co.err[k]; el.removeAttribute('aria-invalid'); showErr('e-' + k); } R.save(); }
    if (el.id === 'noticeQ') { noticeQ = el.value; $('#noticeList').innerHTML = noticeList(); }
    if (el.id === 'faqQ') { faqQ = el.value; $('#faqList').innerHTML = faqList(); }
    if (el.dataset.code != null) { el.value = el.value.replace(/\D/g, ''); if (el.value && el.nextElementSibling) el.nextElementSibling.focus(); }
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.act === 'sort') { shopSort = el.value; route(); }
    if (el.dataset.act === 'qa-market') { qaMarket = el.value; $('#qaList').innerHTML = qaList(); }
    if (el.dataset.act === 'su-country') R.setMarket(el.value, true);
    if (el.dataset.co && S.co) {
      const k = el.dataset.co;
      if (k === 'ship') { S.co.ship = el.value; R.save(); route(); }
      else if (k === 'pay') { S.co.pay = el.value; delete S.co.err.pay; showErr('e-pay'); R.save(); }
      else if (k === 'state') { S.co.addr.state = el.value; R.save(); const T = R.totals(S.market, R.cart(), { ship: S.co.ship, state: el.value }); const sum = $('.summary'); if (sum) sum.outerHTML = summary(T, 'checkout'); }
      else if (el.tagName === 'SELECT') { S.co.addr[k] = el.value; R.save(); }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { R.closeModal(); R.togglePop('mktPop', false); R.togglePop('searchPop', false); $('#subnav') && $('#subnav').classList.remove('show'); }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.classList && e.target.classList.contains('slides')) { const sl = e.target; sl.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * sl.clientWidth, behavior: 'smooth' }); }
    if (e.key === 'Backspace' && e.target.dataset && e.target.dataset.code != null && !e.target.value && e.target.previousElementSibling) e.target.previousElementSibling.focus();
  });
  function doLogin(method, email) {
    const btn = $('#liBtn'); if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spinner" style="width:18px;height:18px;margin:0;border-width:2px"></span>${t('li.signing')}`; }
    setTimeout(() => { R.signIn(method, email); R.toast(t('pp.welcome', { n: S.auth.name })); const to = S.after && !/login|account|signup/.test(S.after) ? S.after : '#passport'; S.after = null; location.hash = to; }, 800);
  }
  document.addEventListener('submit', (e) => {
    const f = e.target; const k = f.dataset.form; if (!k) return; e.preventDefault();
    const val = (id) => (document.getElementById(id) || {}).value || '';
    const email = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
    if (k === 'search' || k === 'search-page') { S.q = val(k === 'search' ? 'searchInput' : 'sp').trim(); R.togglePop('searchPop', false); location.hash === '#search' ? route() : (location.hash = '#search'); }
    if (k === 'news') { newsQ = val('newsQ'); newsPage = 1; $('#newsList').innerHTML = newsList(); }
    if (k === 'login') {
      const em = val('liEmail'), pw = val('liPw'); let ok = true;
      showErr('liErr'); $('#liErr').hidden = true;
      if (!em || !pw) { const b = $('#liErr'); b.hidden = false; b.innerHTML = ic('alert') + t('li.err.req'); ok = false; }
      if (em && !email(em)) { showErr('liEmailErr', t('li.err.email')); $('#liEmail').setAttribute('aria-invalid', 'true'); ok = false; } else { showErr('liEmailErr'); $('#liEmail').removeAttribute('aria-invalid'); }
      if (pw && pw.length < 6) { showErr('liPwErr', t('li.err.pw')); $('#liPw').setAttribute('aria-invalid', 'true'); ok = false; } else { showErr('liPwErr'); $('#liPw').removeAttribute('aria-invalid'); }
      if (ok) { $('#liPw').value = ''; doLogin('email', em.trim()); }  // password is never stored or sent
    }
    if (k === 'signup') {
      const errs = []; const set = (id, msg) => { const i = document.getElementById(id); const p = i.closest('.field').querySelector('.err'); p.hidden = !msg; p.innerHTML = msg ? ic('alert') + msg : ''; msg ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); if (msg) errs.push(i); };
      set('suName', val('suName').trim() ? '' : t('su.err.name')); set('suEmail', email(val('suEmail')) ? '' : t('li.err.email')); set('suPw', val('suPw').length >= 6 ? '' : t('li.err.pw')); set('suPw2', val('suPw2') && val('suPw2') === val('suPw') ? '' : t('su.err.match'));
      const tos = $('#suTos').checked; showErr('suTosErr', tos ? '' : t('su.err.tos'));
      if (!errs.length && tos) { S.signup = { name: val('suName').trim(), email: val('suEmail').trim() }; location.hash = '#verify'; } else (errs[0] || $('#suTos')).focus();
    }
    if (k === 'verify') { const code = $$('[data-code]').map(i => i.value).join(''); if (code.length !== 6) { showErr('veErr', t('ve.err')); return; } R.signIn('signup', S.signup.email); S.signup = null; location.hash = '#welcome'; }
    if (k === 'code') {
      const c = val('codeIn').trim().toUpperCase();
      if (!c) { showErr('codeErr', t('cart.codeEmpty')); return; }
      if (!D.COUPONS[c]) { showErr('codeErr', t('cart.codeBad')); $('#codeIn').setAttribute('aria-invalid', 'true'); return; }
      S.codes[S.market] = c; R.save(); route(); R.toast(t('cart.codeOk', { c, d: L(D.COUPONS[c].label) }));
    }
    if (k === 'register') {
      const id = val('rgId').trim().toUpperCase();
      if (!/^RU\d{3}-\d{5}$/.test(id)) { showErr('rgErr', t('pp.reg.err')); $('#rgId').setAttribute('aria-invalid', 'true'); return; }
      if (R.devices().some(d => d.id === id)) { showErr('rgErr', t('pp.reg.dup')); return; }
      const p = R.product(val('rgProd')); const date = val('rgDate') || R.TODAY; const until = new Date(date + 'T12:00:00'); until.setFullYear(until.getFullYear() + D.POLICY[S.market].warrantyYears);
      S.userDevices.unshift({ id, productId: p.id, name: { en: 'RUBA ' + (p.name.en || p.name.zh), zh: 'RUBA ' + (p.name.zh || p.name.en) }, purchased: date, warrantyUntil: until.toISOString().slice(0, 10), status: 'active', demo: true });
      R.save(); R.closeModal(); R.toast(t('pp.reg.ok'), { href: '#passport-devices', label: t('pp.devices') }); if (location.hash === '#passport-devices') route();
    }
    if (k === 'svc') { const d = val('svDev'); const iss = (f.querySelector('[name="sv"]:checked') || {}).value; S.svc.unshift({ date: R.TODAY, dev: d, issue: iss }); R.save(); R.closeModal(); demoInfo(t('pp.svc.t'), t('pp.svc.ok')); }
    if (k === 'profile') { const em = val('pfEmail'); if (!email(em)) { showErr('pfErr', t('li.err.email')); return; } S.profile = { name: val('pfName').trim() || 'TINO', phone: val('pfPhone') }; S.auth.email = em.trim(); S.auth.name = S.profile.name; R.save(); R.closeModal(); R.chrome(); route(); R.toast(t('pp.edit.saved')); }
    if (k === 'contact') { if (!val('ctMsg').trim()) { showErr('ctErr', t('co.err.req')); return; } R.closeModal(); R.toast(t('sp.contact.ok')); }
    if (k === 'ask') { if (!S.auth) { showErr('askErr', `${t('qa.signin')} <a class="link" href="#login">${t('li.submit')}</a>`); S.after = '#faq-qna'; return; } const q = val('askQ').trim(); if (!q) { showErr('askErr', t('co.err.req')); return; } S.qna.unshift({ m: S.market, u: S.auth.name, d: R.TODAY, q: { en: q, zh: q }, a: null }); qaMarket = S.market; R.save(); $('#qaList').innerHTML = qaList(); $('#askQ').value = ''; showErr('askErr'); R.toast(t('qa.askOk')); }
    if (k === 'track') { const id = val('trackId').trim().toUpperCase().replace('#', ''); const o = R.findOrder(id) || (D.TINO.orders.find(x => x.id === id) && S.auth ? D.TINO.orders.find(x => x.id === id) : null); $('#trackOut').innerHTML = o ? `<div class="alert ok">${ic('truck')}<span><b>#${o.id}</b> · ${t('st.' + o.status)} · ${t('oc.eta')} ${fdate(o.eta || o.delivered)} <a class="link" href="#order-${o.id}">${t('oc.details')}</a></span></div>` : `<div class="alert err">${ic('alert')}<span>${t('sr.trackNo')}${S.auth ? '' : ' ' + t('pp.gate.t')}</span></div>`; }
    if (k === 'wcheck') { const id = val('wId').trim().toUpperCase(); const d = R.devices().find(x => x.id === id); $('#wOut').innerHTML = d ? `<div class="alert ok">${ic('shield')}<span>${t('wa.checkOk', { id: esc(id), d: fdate(d.warrantyUntil) })}</span></div>` : `<div class="alert warn">${ic('info')}<span>${t('wa.checkNo', { id: esc(id || '—') })}${S.auth ? '' : ` <a class="link" href="#login">${t('li.submit')}</a>`}</span></div>`; }
  });

  return { route, searchAll };
})();

/* boot */
(function () {
  window.addEventListener('hashchange', P.route);
  R.chrome();
  P.route();
})();
