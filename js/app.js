/* =====================================================================
   RASHMA — site behaviour (header, cart, shop, booking, checkout)
   Business settings live in js/config.js
   ===================================================================== */
(function () {
  'use strict';

  const C = window.RASHMA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const page = document.body.dataset.page || '';
  const qs = new URLSearchParams(location.search);
  const JEWELRY_PAGES = ['shop', 'product', 'cart', 'checkout', 'order'];

  /* ------------------------------ Storage ------------------------------ */
  const mem = {};
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) { /* storage blocked */ }
      return k in mem ? mem[k] : d;
    },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } },
    del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) { /* storage blocked */ } }
  };

  /* ------------------------------- Icons ------------------------------- */
  const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const I = {
    bag: sv('<path d="M5.5 8h13l-1.1 12.2a1 1 0 0 1-1 .8H7.6a1 1 0 0 1-1-.8L5.5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
    menu: sv('<path d="M4 8h16M4 16h11"/>'),
    close: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
    plus: sv('<path d="M12 5v14M5 12h14"/>'),
    minus: sv('<path d="M5 12h14"/>'),
    arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 'class="arr"'),
    left: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>', 'class="arr"'),
    check: sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 'stroke-width="2.4"'),
    pin: sv('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    cal: sv('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    shield: sv('<path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>'),
    truck: sv('<path d="M3 6.5h11v9H3zM14 10h3.5l3 3v2.5H14"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
    gem: sv('<path d="M6 4h12l3 5-9 11L3 9l3-5Z"/><path d="M3 9h18M9 4l3 16M15 4l-3 16"/>'),
    globe: sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/>'),
    chat: sv('<path d="M4 18.5V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H8L4 20.5v-2Z"/><path d="M8.5 9.5h7M8.5 12.5h4"/>'),
    copy: sv('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>'),
    info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    lock: sv('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
    gift: sv('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S10.5 4 8 4.5 7 8 12 8Zm0 0s1.5-4 4-3.5S17 8 12 8Z"/>'),
    heart: sv('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/>'),
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5L7 4.5Z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c.9 6.6 4.5 10.4 12 12-7.5 1.6-11.1 5.4-12 12-.9-6.6-4.5-10.4-12-12C7.5 10.4 11.1 6.6 12 0Z"/></svg>',
    ig: sv('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1-.2-.1-1-.4-2-1.2a7.4 7.4 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3c-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z"/></svg>'
  };

  /* ------------------------------ Helpers ------------------------------ */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* --------------------------- Language (EN / AR) --------------------------- */
  const LANG = (() => {
    const s = store.get('rashma_lang', null);
    if (s === 'ar' || s === 'en') return s;
    return /^ar/i.test(navigator.language || '') ? 'ar' : 'en';
  })();
  const LOC = LANG === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
  const AR = Object.assign({}, window.RASHMA_AR || {});
  C.products.forEach(p => { AR[p.name] = p.name_ar; AR[p.short] = p.short_ar; if (p.material) AR[p.material] = p.material_ar; });
  C.services.forEach(s => { AR[s.name] = s.name_ar; AR[s.note] = s.note_ar; });
  C.work.forEach(w => { AR[w.title] = w.title_ar; });
  C.shipping.egypt.governorates.forEach(g => { AR[g[0]] = g[2]; });
  C.shipping.international.countries.forEach(c => { AR[c[0]] = c[2]; });
  AR[C.policies.exchange] = C.policies.exchange_ar;
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  const tr = s => (LANG === 'ar' && AR[norm(s)]) || s;
  const TR_ATTRS = ['placeholder', 'aria-label', 'alt', 'title', 'label'];
  function trNode(n) {
    const k = norm(n.nodeValue), v = k && AR[k];
    if (v && v !== k) { const m = n.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/); n.nodeValue = m[1] + v + m[2]; }
  }
  function trTree(root) {
    if (root.nodeType === 3) { trNode(root); return; }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.tagName)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) trNode(n);
    [root].concat(Array.from(root.querySelectorAll('*'))).forEach(el => TR_ATTRS.forEach(a => {
      const v = el.getAttribute(a); if (v && AR[norm(v)]) el.setAttribute(a, AR[norm(v)]);
    }));
  }
  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
    if (LANG !== 'ar') return;
    document.title = tr(document.title);
    trTree(document.body);
    new MutationObserver(list => list.forEach(m => {
      if (m.type === 'characterData') trNode(m.target); else m.addedNodes.forEach(trTree);
    })).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  const getCur = () => (store.get('rashma_cur', 'EGP') === 'USD' ? 'USD' : 'EGP');
  function money(egp, cur) {
    cur = cur || getCur();
    if (cur === 'USD') {
      const v = egp / C.currency.usdRate;
      return '$' + (v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(2).replace(/\.00$/, ''));
    }
    const n = Math.round(egp).toLocaleString('en-US');
    return LANG === 'ar' ? `${n} ج.م` : `EGP ${n}`;
  }
  const payLabel = id => tr({ card: 'Card · Visa / Mastercard', vodafone: 'Vodafone Cash', instapay: 'InstaPay', cod: 'Cash on delivery' }[id]);
  const P = id => C.products.find(p => p.id === id);
  const catLabel = id => (C.categories.find(c => c.id === id) || {}).label || '';
  const valLabel = v => (typeof v === 'object' ? v.label : v);
  const hasPriceOptions = p => (p.options || []).some(o => o.values.some(v => typeof v === 'object' && v.price != null));
  function minPrice(p) {
    let m = hasPriceOptions(p) ? Infinity : p.price;
    (p.options || []).forEach(o => o.values.forEach(v => { if (typeof v === 'object' && v.price != null) m = Math.min(m, v.price); }));
    return m === Infinity ? p.price : m;
  }
  function optPrice(p, opts) {
    let price = p.price;
    (p.options || []).forEach(o => {
      const v = o.values.find(x => valLabel(x) === (opts || {})[o.name]);
      if (v && typeof v === 'object' && v.price != null) price = v.price;
    });
    return price;
  }
  const optText = opts => Object.keys(opts || {}).map(k => `${tr(k)}: ${tr(opts[k])}`).join(' · ');
  /* Piercings & bookings go to the @rashma_piercings WhatsApp; jewelry orders to the @rashma_jewelry order number */
  const waLink = (text, shop) => `https://wa.me/${(shop && C.whatsappShop) || C.whatsapp}?text=${encodeURIComponent(text)}`;
  const SHOP_PAGE = ['shop', 'product', 'cart', 'checkout', 'order-confirmed'].includes(document.body.dataset.page);
  const hiLink = () => waLink('Hi Rashma ✨', SHOP_PAGE);
  /* Keeps phone numbers left-to-right inside Arabic text */
  const telHTML = s => `<bdi dir="ltr" class="tel">${esc(s)}</bdi>`;
  const telTxt = s => (LANG === 'ar' ? '\u200E' : '') + s;
  const rand = n => String(Math.floor(Math.random() * Math.pow(10, n))).padStart(n, '0');
  const firstName = n => String(n || '').trim().split(/\s+/)[0] || '';
  const pad = n => String(n).padStart(2, '0');
  const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmtDate = s => parseISO(s).toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  function fmtTime(t) {
    const [h, m] = t.split(':').map(Number);
    const ap = h >= 12 ? (LANG === 'ar' ? 'م' : 'PM') : (LANG === 'ar' ? 'ص' : 'AM');
    return `${((h + 11) % 12) + 1}:${pad(m)} ${ap}`;
  }
  const sumMins = m => {
    const h = Math.floor(m / 60), r = m % 60;
    if (LANG === 'ar') return h ? `${h} ساعة${r ? ` و${r} دقيقة` : ''}` : `${m} دقيقة`;
    return h ? `${h} h${r ? ` ${r} min` : ''}` : `${m} min`;
  };

  /* Opens WhatsApp with the prepared message in a new tab / the app. Returns false if blocked. */
  function openWA(url) {
    const w = window.open(url, '_blank');
    if (!w) return false;
    try { w.opener = null; } catch (e) { /* cross-origin */ }
    return true;
  }

  function go(url) {
    document.body.classList.add('leaving');
    setTimeout(() => { location.href = url; }, 260);
  }

  /* -------------------------------- Cart ------------------------------- */
  const cartHooks = [];
  const cart = {
    items() { return (store.get('rashma_cart', []) || []).filter(i => i && P(i.id) && i.qty > 0); },
    save(items) { store.set('rashma_cart', items); cartChanged(); },
    add(id, opts, qty) {
      opts = opts || {}; qty = qty || 1;
      const items = this.items();
      const key = id + '|' + JSON.stringify(opts);
      const ex = items.find(i => i.key === key);
      if (ex) ex.qty = Math.min(ex.qty + qty, 20); else items.push({ key, id, opts, qty: Math.min(qty, 20) });
      this.save(items);
    },
    setQty(key, q) {
      q = Math.max(0, Math.min(20, parseInt(q, 10) || 0));
      const items = this.items();
      const it = items.find(i => i.key === key);
      if (!it) return;
      if (q === 0) items.splice(items.indexOf(it), 1); else it.qty = q;
      this.save(items);
    },
    remove(key) { this.save(this.items().filter(i => i.key !== key)); },
    clear() { this.save([]); },
    count() { return this.items().reduce((s, i) => s + i.qty, 0); },
    subtotal() { return this.items().reduce((s, i) => s + optPrice(P(i.id), i.opts) * i.qty, 0); }
  };

  function cartChanged() {
    const n = cart.count();
    $$('.cart-count').forEach(el => {
      el.textContent = n;
      el.classList.toggle('show', n > 0);
    });
    renderDrawer();
    cartHooks.forEach(fn => fn());
  }
  function bumpBadge() {
    $$('.cart-count').forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  }

  /* --------------------------- Shared markup --------------------------- */
  const payBadge = {
    visa: '<span class="pay-badge visa">VISA</span>',
    mc: '<span class="pay-badge"><span class="mc"><i></i><i></i></span>Mastercard</span>',
    vf: '<span class="pay-badge">Vodafone Cash</span>',
    ip: '<span class="pay-badge">InstaPay</span>',
    cod: '<span class="pay-badge">Cash on delivery</span>'
  };
  const payBadges = (list = ['visa', 'mc', 'vf', 'ip', 'cod']) => `<div class="pay-badges">${list.map(k => payBadge[k]).join('')}</div>`;

  function productCard(p, i) {
    const opts = p.options && p.options.length;
    const from = hasPriceOptions(p);
    return `<article class="p-card" style="animation-delay:${(i || 0) * 60}ms">
      <div class="p-visual">
        <a class="p-media" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">
          ${p.badge ? `<span class="p-badge ${p.badge === 'New' ? 'new' : ''}">${esc(p.badge)}</span>` : ''}
          <img src="images/${p.img}" alt="${esc(p.name)}" loading="lazy" style="object-position:${p.pos || '50% 50%'}">
        </a>
        <button class="p-quick" type="button" data-quick="${p.id}" aria-label="${tr(opts ? 'Choose options' : 'Add to bag')}: ${esc(tr(p.name))}">${opts ? I.arrow : I.plus}<span class="lbl">${opts ? 'Choose options' : 'Add to bag'}</span></button>
      </div>
      <div class="p-info">
        <div><a href="product.html?id=${p.id}" class="p-name">${esc(p.name)}</a><p class="p-cat">${catLabel(p.category)}</p></div>
        <span class="p-price" data-egp="${minPrice(p)}" ${from ? 'data-from="1"' : ''}>${from ? '<small>from </small>' : ''}${money(minPrice(p))}</span>
      </div>
    </article>`;
  }

  function lineItem(i) {
    const p = P(i.id);
    const price = optPrice(p, i.opts);
    return `<div class="line-item" data-key="${esc(i.key)}">
      <a class="thumb" href="product.html?id=${p.id}"><img src="images/${p.img}" alt="${esc(p.name)}" style="object-position:${p.pos || '50% 50%'}"></a>
      <div>
        <h4>${esc(p.name)}</h4>
        <p class="opts">${esc(optText(i.opts) || catLabel(p.category))}</p>
        <div class="qty sm">
          <button type="button" data-act="dec" aria-label="Decrease quantity">${I.minus}</button>
          <input type="number" value="${i.qty}" min="1" max="20" aria-label="Quantity" data-act="qty">
          <button type="button" data-act="inc" aria-label="Increase quantity">${I.plus}</button>
        </div>
      </div>
      <div class="right"><span class="lp">${money(price * i.qty)}</span><button type="button" class="remove" data-act="remove">Remove</button></div>
    </div>`;
  }

  const emptyBag = (title = 'Your bag is empty', text = 'A little sparkle might be all you need ✨') => `
    <div class="empty-state">
      <div class="ring">${I.bag}</div>
      <h3>${title}</h3><p>${text}</p>
      <a href="shop.html" class="btn">Shop jewelry ${I.arrow}</a>
    </div>`;

  /* ------------------------------ Header ------------------------------- */
  function buildChrome() {
    const isJewel = JEWELRY_PAGES.includes(page);
    const logo = isJewel ? 'images/logo-jewelry.jpg' : 'images/logo-piercings.jpg';
    const active = {
      home: 'home', piercings: 'piercings', book: 'book', 'booking-confirmed': 'book',
      shop: 'shop', product: 'shop', cart: 'shop', checkout: 'shop', order: 'shop'
    }[page];
    const nav = [['index.html', 'Home', 'home'], ['piercings.html', 'Piercings', 'piercings'], ['shop.html', 'Shop jewelry', 'shop'], ['book.html', 'Book', 'book']];
    const ann = ['Shipping all over Egypt & worldwide', 'Certified Body Piercer', 'Stainless Steel 316L · 18K Gold Plated', 'Cash on delivery · Vodafone Cash · InstaPay · Visa · Mastercard'];
    const annRow = `<span>${ann.map(a => `${a} <i>✦</i>`).join(' ')}</span>`;

    const head = $('#site-header');
    if (head) {
      head.innerHTML = `
      <div class="announce" aria-label="Announcements"><div class="announce-track">${annRow}${annRow}</div></div>
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand" href="index.html" aria-label="Rashma home">
            <img src="${logo}" alt="Rashma logo" width="46" height="46">
            <span class="brand-name"><b>RASHMA</b><small>رشمه · ${isJewel ? 'Jewelry' : 'Piercings & Jewelry'}</small></span>
          </a>
          <nav class="main-nav" aria-label="Main">
            ${nav.map(([h, l, k]) => `<a href="${h}" class="${k === active ? 'active' : ''}">${l}</a>`).join('')}
          </nav>
          <div class="header-actions">
            <button type="button" class="lang-btn" data-lang="${LANG === 'ar' ? 'en' : 'ar'}" lang="${LANG === 'ar' ? 'en' : 'ar'}" aria-label="${LANG === 'ar' ? 'English' : 'العربية'}">${LANG === 'ar' ? 'EN' : 'عربي'}</button>
            <div class="cur-toggle" role="group" aria-label="Currency">
              <button type="button" data-cur="EGP">EGP</button><button type="button" data-cur="USD">USD</button>
            </div>
            <button type="button" class="icon-btn cart-btn" aria-label="Open your bag">${I.bag}<span class="cart-count">0</span></button>
            <a class="btn btn-sm" href="book.html">Book now</a>
            <button type="button" class="icon-btn menu-btn" aria-label="Open menu">${I.menu}</button>
          </div>
        </div>
      </header>
      <div class="mobile-nav" id="mobileNav" aria-hidden="true">
        <div class="top"><img src="${logo}" alt=""><button type="button" class="icon-btn" data-close-menu aria-label="Close menu">${I.close}</button></div>
        <nav aria-label="Mobile">
          <a href="index.html">Home</a>
          <a href="piercings.html">Piercings <span>work & prices</span></a>
          <a href="shop.html">Jewelry <span>shop</span></a>
          <a href="book.html">Book <span>a visit</span></a>
          <a href="cart.html">Your bag</a>
        </nav>
        <div class="bottom">
          <div class="cur-toggle" role="group" aria-label="Currency" style="align-self:flex-start"><button type="button" data-cur="EGP">EGP</button><button type="button" data-cur="USD">USD</button></div>
          <a href="book.html" class="btn btn-gold btn-block">Book a piercing</a>
          <a href="${hiLink()}" target="_blank" rel="noopener" class="btn btn-ghost btn-block" style="--fg:var(--cream);border-color:rgba(248,243,236,.4)">${I.wa} Chat on WhatsApp</a>
        </div>
      </div>`;
    }

    const foot = $('#site-footer');
    if (foot) {
      foot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <img src="images/logo-piercings.jpg" alt="Rashma logo">
              <p>Certified Body Piercer · For all types of piercings, tooth gems & styling.</p>
              <p style="margin-top:8px">${tr('Founder')}: ${esc(LANG === 'ar' ? C.founderAr : C.founder)}</p>
              <div class="social-row">
                <a href="https://www.instagram.com/${C.instagram.piercings}/" target="_blank" rel="noopener" aria-label="Rashma Piercings on Instagram">${I.ig}</a>
                <a href="https://www.instagram.com/${C.instagram.jewelry}/" target="_blank" rel="noopener" aria-label="Rashma Jewelry on Instagram">${I.gem}</a>
                <a href="${hiLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
              </div>
            </div>
            <div>
              <h5>Piercings</h5>
              <ul>
                <li><a href="piercings.html#work">Our work</a></li>
                <li><a href="piercings.html#prices">Prices</a></li>
                <li><a href="book.html">Book an appointment</a></li>
                <li><a href="piercings.html#care">Aftercare</a></li>
              </ul>
            </div>
            <div>
              <h5>Jewelry</h5>
              <ul>
                <li><a href="shop.html">Shop all</a></li>
                ${C.categories.slice(0, 4).map(c => `<li><a href="shop.html?cat=${c.id}">${c.label}</a></li>`).join('')}
                <li><a href="cart.html">Your bag</a></li>
              </ul>
            </div>
            <div>
              <h5>Say hello</h5>
              <ul>
                <li><a class="ig-line" href="https://www.instagram.com/${C.instagram.piercings}/" target="_blank" rel="noopener">${I.ig} @${C.instagram.piercings}</a></li>
                <li><a class="ig-line" href="https://www.instagram.com/${C.instagram.jewelry}/" target="_blank" rel="noopener">${I.ig} @${C.instagram.jewelry}</a></li>
                <li><a class="ig-line" href="${waLink('Hi Rashma ✨')}" target="_blank" rel="noopener">${I.wa} <span>Piercings</span> ${telHTML(C.whatsappDisplay)}</a></li>
                <li><a class="ig-line" href="${waLink('Hi Rashma ✨', true)}" target="_blank" rel="noopener">${I.wa} <span>Jewelry orders</span> ${telHTML(C.whatsappShopDisplay)}</a></li>
                <li class="ig-line">${I.pin} <span>Egypt</span></li>
              </ul>
              <h5 style="margin-top:26px">We accept</h5>
              ${payBadges()}
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} <span>Rashma · Piercings & Jewelry</span></span>
            <span>A little sparkle might be all you need ✨</span>
          </div>
        </div>
      </footer>`;
    }

    // Cart drawer + toast + WhatsApp button
    document.body.insertAdjacentHTML('beforeend', `
      <div class="backdrop" id="backdrop"></div>
      <aside class="drawer" id="drawer" aria-label="Your bag" aria-hidden="true">
        <div class="drawer-head"><h3>Your bag<small id="drawerCount"></small></h3><button type="button" class="icon-btn" data-close-drawer aria-label="Close bag">${I.close}</button></div>
        <div class="drawer-body" id="drawerBody"></div>
        <div class="drawer-foot" id="drawerFoot">
          <div class="row"><span>Subtotal</span><b id="drawerSubtotal"></b></div>
          <p class="note">Delivery is calculated at checkout · Shipping worldwide</p>
          <div id="drawerShip"></div>
          <a href="checkout.html" class="btn btn-block">${I.lock} Checkout</a>
          <a href="cart.html" class="btn btn-ghost btn-block">View bag</a>
        </div>
      </aside>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>
      ${['checkout', 'book'].includes(page) ? '' : `<a class="wa-fab" href="${hiLink()}" target="_blank" rel="noopener" aria-label="Chat with Rashma on WhatsApp">${I.wa}</a>`}
    `);
  }

  function setCur(cur) {
    store.set('rashma_cur', cur);
    syncCurToggle();
    $$('[data-egp]').forEach(el => { el.innerHTML = (el.dataset.from ? '<small>from </small>' : '') + money(+el.dataset.egp); });
    renderDrawer();
    cartHooks.forEach(fn => fn());
  }
  function syncCurToggle() {
    const cur = getCur();
    $$('.cur-toggle button').forEach(b => b.classList.toggle('on', b.dataset.cur === cur));
  }

  /* ------------------------------ Drawer ------------------------------- */
  function openDrawer() {
    renderDrawer();
    $('#drawer').classList.add('open'); $('#backdrop').classList.add('open');
    $('#drawer').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    $('#drawer').classList.remove('open'); $('#backdrop').classList.remove('open');
    $('#drawer').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function renderDrawer() {
    const body = $('#drawerBody'); if (!body) return;
    const items = cart.items();
    $('#drawerCount').textContent = items.length ? ` (${cart.count()})` : '';
    if (!items.length) { body.innerHTML = emptyBag(); $('#drawerFoot').hidden = true; return; }
    $('#drawerFoot').hidden = false;
    body.innerHTML = items.map(lineItem).join('');
    const sub = cart.subtotal();
    $('#drawerSubtotal').textContent = money(sub);
    const free = C.shipping.freeOverEGP;
    $('#drawerShip').innerHTML = free ? `<div class="ship-progress">${sub >= free ? '✦ You’ve unlocked free delivery in Egypt' : `You’re ${money(free - sub)} away from free delivery in Egypt`}<div class="track"><i style="width:${Math.min(100, (sub / free) * 100)}%"></i></div></div>` : '';
  }

  let toastTimer;
  function toast(html, img) {
    const t = $('#toast');
    t.innerHTML = `${img ? `<img src="${img}" alt="">` : ''}<span>${html}</span>`;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* --------------------------- Global events --------------------------- */
  function bindGlobal() {
    document.addEventListener('click', e => {
      const t = e.target;
      if (t.closest('.cart-btn')) { e.preventDefault(); openDrawer(); return; }
      if (t.closest('[data-close-drawer]') || t.id === 'backdrop') { closeDrawer(); return; }
      if (t.closest('.menu-btn')) { $('#mobileNav').classList.add('open'); $('#mobileNav').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; return; }
      if (t.closest('[data-close-menu]')) { $('#mobileNav').classList.remove('open'); $('#mobileNav').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; return; }
      const curBtn = t.closest('[data-cur]');
      if (curBtn) { setCur(curBtn.dataset.cur); return; }
      const langBtn = t.closest('[data-lang]');
      if (langBtn) { store.set('rashma_lang', langBtn.dataset.lang); go(location.href); return; }
      if (t.closest('[data-open-drawer]')) { e.preventDefault(); $('#toast').classList.remove('show'); openDrawer(); return; }

      const quick = t.closest('[data-quick]');
      if (quick) {
        const p = P(quick.dataset.quick);
        if (p.options && p.options.length) { go(`product.html?id=${p.id}`); return; }
        cart.add(p.id, {}, 1); bumpBadge();
        toast(`Added <b>${esc(p.name)}</b> <a href="#" data-open-drawer>View bag</a>`, `images/${p.img}`);
        return;
      }

      // Line item controls (drawer + cart page + checkout)
      const act = t.closest('[data-act]');
      if (act && act.dataset.act !== 'qty') {
        const row = act.closest('.line-item'); if (!row) return;
        const key = row.dataset.key;
        const it = cart.items().find(i => i.key === key); if (!it) return;
        if (act.dataset.act === 'inc') cart.setQty(key, it.qty + 1);
        if (act.dataset.act === 'dec') {
          if (it.qty <= 1) { row.classList.add('removing'); setTimeout(() => cart.remove(key), 300); } else cart.setQty(key, it.qty - 1);
        }
        if (act.dataset.act === 'remove') { row.classList.add('removing'); setTimeout(() => cart.remove(key), 300); }
        return;
      }

      // Smooth page transitions for internal links
      const a = t.closest('a');
      if (a && !e.defaultPrevented && !a.target && !a.hasAttribute('download') && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
        const href = a.getAttribute('href') || '';
        if (!href || /^(#|https?:|mailto:|tel:|javascript:)/i.test(href)) return;
        const url = new URL(a.href, location.href);
        if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
        e.preventDefault();
        go(a.href);
      }
    });

    document.addEventListener('change', e => {
      if (e.target.matches('[data-act="qty"]')) {
        const row = e.target.closest('.line-item');
        cart.setQty(row.dataset.key, e.target.value);
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeDrawer(); const m = $('#mobileNav'); if (m && m.classList.contains('open')) $('[data-close-menu]').click(); }
    });
    window.addEventListener('pageshow', e => { if (e.persisted) { document.body.classList.remove('leaving'); cartChanged(); } });

    const hdr = $('.site-header');
    const onScroll = () => hdr && hdr.classList.toggle('scrolled', window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ------------------------------ Reveal ------------------------------- */
  function reveal(root) {
    const els = $$('.reveal:not(.in)', root || document);
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); countUp(en.target); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  }
  function countUp(root) {
    $$('[data-count]', root).forEach(el => {
      const end = +el.dataset.count, suffix = el.dataset.suffix || '', dur = 1600, t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
        el.textContent = (end >= 1000 && suffix === 'K+' ? Math.round(v / 1000) : Math.round(v)).toLocaleString('en-US') + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* =============================== PAGES =============================== */

  /* ------------------------------- Home -------------------------------- */
  function initHome() {
    const g = $('#featured');
    if (g) g.innerHTML = C.products.filter(p => p.featured).slice(0, 4).map(productCard).join('');
  }

  /* ----------------------------- Piercings ----------------------------- */
  function initPiercings() {
    // Work carousel
    const car = $('#workCarousel');
    car.innerHTML = C.work.map(w => `
      <a class="work-tile" data-tag="${w.tag}" href="https://www.instagram.com/reel/${w.reel}/" target="_blank" rel="noopener" aria-label="Watch ${esc(w.title)} on Instagram">
        <img src="images/${w.img}" alt="${esc(w.title)} piercing by Rashma" loading="lazy">
        <span class="wt-cap"><b>${esc(w.title)}</b><span class="play">${I.play}</span></span>
      </a>`).join('');
    $('#workChips').addEventListener('click', e => {
      const b = e.target.closest('[data-tag]'); if (!b) return;
      $$('#workChips .chip').forEach(c => c.classList.toggle('on', c === b));
      $$('.work-tile', car).forEach(tile => tile.classList.toggle('hide', b.dataset.tag !== 'all' && tile.dataset.tag !== b.dataset.tag));
      car.scrollTo({ left: 0 });
    });
    const by = dir => { const tile = $('.work-tile:not(.hide)', car); car.scrollBy({ left: (LANG === 'ar' ? -dir : dir) * ((tile ? tile.offsetWidth : 260) + 18), behavior: 'smooth' }); };
    const hrs = $('#hoursText');
    if (hrs) hrs.textContent = `${tr(C.hours.closedWeekdays.length ? 'Opening hours' : 'Open daily')} · ${fmtTime(pad(C.hours.open) + ':00')}–${fmtTime(pad(C.hours.close) + ':00')}`;
    $('#workPrev').addEventListener('click', () => by(-1));
    $('#workNext').addEventListener('click', () => by(1));

    // Price tabs
    const tabs = $('#priceTabs'), list = $('#priceList');
    tabs.innerHTML = C.serviceGroups.map((g, i) => `<button type="button" class="tab ${i === 0 ? 'on' : ''}" data-group="${g.id}" role="tab" aria-selected="${i === 0}">${g.label}</button>`).join('');
    const show = gid => {
      list.innerHTML = C.services.filter(s => s.group === gid).map((s, i) => `
        <div class="price-row" style="animation-delay:${i * 50}ms">
          <div><h4>${esc(s.name)}</h4><p>${esc(tr(s.note))} · ${s.mins} ${tr('min')}</p></div>
          <span class="amt" data-egp="${s.price}" data-from="1"><small>from </small>${money(s.price)}</span>
          <a class="btn btn-sm btn-ghost" href="book.html?service=${s.id}">Book</a>
        </div>`).join('');
    };
    tabs.addEventListener('click', e => {
      const b = e.target.closest('[data-group]'); if (!b) return;
      $$('.tab', tabs).forEach(t => { t.classList.toggle('on', t === b); t.setAttribute('aria-selected', t === b); });
      show(b.dataset.group);
    });
    show(C.serviceGroups[0].id);
  }

  /* ------------------------------ Booking ------------------------------ */
  function initBook() {
    const S = { step: 1, services: new Set(), date: null, time: null };
    (qs.get('service') || '').split(',').forEach(id => { if (C.services.some(s => s.id === id)) S.services.add(id); });

    // Step 1 — services
    $('#svcGroups').innerHTML = C.serviceGroups.map(g => `
      <div class="svc-group"><h3>${g.label}</h3><div class="svc-grid">
        ${C.services.filter(s => s.group === g.id).map(s => `
          <label class="svc">
            <input type="checkbox" value="${s.id}" ${S.services.has(s.id) ? 'checked' : ''}>
            <b>${esc(s.name)}</b><span data-egp="${s.price}">${money(s.price)}</span><span>${s.mins} ${tr('min')}</span>
            <i class="tick">${I.check}</i>
          </label>`).join('')}
      </div></div>`).join('');
    $('#svcGroups').addEventListener('change', e => {
      if (e.target.type !== 'checkbox') return;
      e.target.checked ? S.services.add(e.target.value) : S.services.delete(e.target.value);
      $('#svcError').hidden = true;
      summary();
    });

    // Step 2 — dates
    const days = [];
    const today = new Date(); today.setHours(0, 0, 0, 0);
    for (let i = 0; days.length < C.hours.daysAhead && i < 60; i++) {
      const d = new Date(today); d.setDate(today.getDate() + i);
      if (!C.hours.closedWeekdays.includes(d.getDay())) days.push(d);
    }
    // drop today if no slots remain
    if (days.length && isoDate(days[0]) === isoDate(today) && !slotsFor(isoDate(today)).some(s => !s.past)) days.shift();
    $('#dateStrip').innerHTML = days.map(d => `
      <button type="button" class="date-pill" data-date="${isoDate(d)}">
        <small>${d.toLocaleDateString(LOC, { weekday: 'short' })}</small><b>${d.getDate()}</b><i>${d.toLocaleDateString(LOC, { month: 'short' })}</i>
      </button>`).join('');
    $('#dateStrip').addEventListener('click', e => {
      const b = e.target.closest('[data-date]'); if (!b) return;
      S.date = b.dataset.date; S.time = null; $('#pickBar').hidden = true;
      $$('.date-pill').forEach(p => p.classList.toggle('on', p === b));
      renderSlots(); summary(); $('#dtError').hidden = true;
    });
    function slotsFor(date) {
      const out = [], now = new Date(), isToday = date === isoDate(now);
      for (let m = C.hours.open * 60; m < C.hours.close * 60; m += C.hours.slotMinutes) {
        const t = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
        const past = isToday && m < now.getHours() * 60 + now.getMinutes() + 60;
        out.push({ t, past });
      }
      return out;
    }
    function renderSlots() {
      $('#slotDay').textContent = S.date ? fmtDate(S.date) : '';
      $('#slots').innerHTML = S.date
        ? slotsFor(S.date).map(s => `<button type="button" class="slot ${S.time === s.t ? 'on' : ''}" data-time="${s.t}" ${s.past ? 'disabled' : ''}>${fmtTime(s.t)}</button>`).join('')
        : '<p class="no-slots">Pick a day to see available times.</p>';
    }
    $('#slots').addEventListener('click', e => {
      const b = e.target.closest('[data-time]'); if (!b || b.disabled) return;
      S.time = b.dataset.time;
      $$('.slot').forEach(s => s.classList.toggle('on', s === b));
      summary(); $('#dtError').hidden = true;
      // Clear next step right under the chosen time
      $('#pickText').textContent = `${fmtDate(S.date)} · ${fmtTime(S.time)}`;
      const bar = $('#pickBar'); bar.hidden = false;
      bar.classList.remove('pop'); void bar.offsetWidth; bar.classList.add('pop');
      bar.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    });
    renderSlots();

    // Summary
    function chosen() { return C.services.filter(s => S.services.has(s.id)); }
    function summary() {
      const list = chosen();
      $('#sumList').innerHTML = list.length
        ? list.map(s => `<li><span>${esc(s.name)}</span><span data-egp="${s.price}">${money(s.price)}</span></li>`).join('')
        : '<li class="empty">No piercing selected yet</li>';
      const mins = list.reduce((a, s) => a + s.mins, 0);
      $('#sumWhen').textContent = S.date ? `${fmtDate(S.date)}${S.time ? ' · ' + fmtTime(S.time) : ''}` : 'Choose a date & time';
      $('#sumDur').textContent = mins ? `${tr('About')} ${sumMins(mins)}` : '—';
      const tot = list.reduce((a, s) => a + s.price, 0);
      $('#sumTotal').dataset.egp = tot;
      $('#sumTotal').textContent = money(tot);
    }
    cartHooks.push(summary); // refresh prices on currency change

    // Steps
    const nextBtn = $('#nextBtn'), backBtn = $('#backBtn');
    function setStep(n, dir) {
      S.step = n;
      $$('.step').forEach(s => { const on = +s.dataset.step === n; s.classList.toggle('on', on); s.classList.toggle('back', on && dir < 0); });
      $$('.step-dot').forEach((d, i) => { d.classList.toggle('on', i + 1 === n); d.classList.toggle('done', i + 1 < n); });
      $('.stepper .bar i').style.width = `${(n - 1) * 50}%`;
      backBtn.classList.toggle('hidden', n === 1);
      const lbl = tr(n === 3 ? 'Confirm booking' : 'Continue');
      $('.btn-label', nextBtn).textContent = lbl;
      nextBtn.classList.toggle('btn-wa', n === 3);
      nextBtn.querySelector('.ic').innerHTML = n === 3 ? I.wa : I.arrow;
      const sb = $('#sumBtn');
      sb.innerHTML = `${n === 3 ? I.wa : ''}<span>${lbl}</span>${n === 3 ? '' : I.arrow}`;
      sb.classList.toggle('btn-wa', n === 3); sb.classList.toggle('btn-gold', n !== 3);
      const panel = $('#bookPanel');
      if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    backBtn.addEventListener('click', () => setStep(Math.max(1, S.step - 1), -1));
    $('#bookForm').addEventListener('submit', e => { e.preventDefault(); nextBtn.click(); });
    document.addEventListener('click', e => { if (e.target.closest('[data-go-next]')) nextBtn.click(); });
    nextBtn.addEventListener('click', () => {
      if (S.step === 1) { if (!S.services.size) { $('#svcError').hidden = false; return; } setStep(2, 1); return; }
      if (S.step === 2) { if (!S.date || !S.time) { $('#dtError').hidden = false; return; } setStep(3, 1); return; }
      submit();
    });

    function submit() {
      const f = $('#bookForm');
      const ok = validate(f);
      if (!ok) return;
      const list = chosen();
      const b = {
        ref: 'RB-' + rand(4),
        services: list.map(s => ({ id: s.id, name: s.name, price: s.price, mins: s.mins })),
        date: S.date, time: S.time,
        mins: list.reduce((a, s) => a + s.mins, 0),
        total: list.reduce((a, s) => a + s.price, 0),
        name: f.elements.name.value.trim(), phone: f.elements.phone.value.trim(), age: f.elements.age.value, notes: f.elements.notes.value.trim(),
        created: new Date().toISOString()
      };
      const msg = [
        `✨ ${tr('Booking request')} — ${b.ref}`,
        '',
        `${tr('Piercing')}: ${b.services.map(s => tr(s.name)).join(LANG === 'ar' ? '، ' : ', ')}`,
        `${tr('Date')}: ${fmtDate(b.date)}`,
        `${tr('Time')}: ${fmtTime(b.time)}`,
        `${tr('Estimated price')}: ${money(b.total, 'EGP')} (${tr('about')} ${sumMins(b.mins)})`,
        '',
        `${tr('Name')}: ${b.name}`,
        `${tr('WhatsApp')}: ${telTxt(b.phone)}`,
        `${tr('Age')}: ${tr(b.age)}`,
        b.notes ? `${tr('Notes')}: ${b.notes}` : null,
        '',
        tr('Please confirm my appointment 💛')
      ].filter(x => x !== null).join('\n');
      b.wa = waLink(msg);
      b.waOpened = openWA(b.wa);
      store.set('rashma_last_booking', b);
      nextBtn.classList.add('loading');
      setTimeout(() => go('booking-confirmed.html'), 450);
    }

    summary();
    setStep(1, 0);
    if (S.services.size) toast(`<b>${esc(chosen().map(s => tr(s.name)).join(LANG === 'ar' ? '، ' : ', '))}</b> <span>added — pick more or continue</span>`);
  }

  /* --------------------------- Form validation -------------------------- */
  function validate(form) {
    let first = null;
    $$('[data-rule]', form).forEach(input => {
      const field = input.closest('.field') || input.closest('.check');
      if (!field || field.offsetParent === null) return; // hidden fields are skipped
      const v = input.type === 'checkbox' ? input.checked : input.value.trim();
      let ok = true;
      input.dataset.rule.split(' ').forEach(r => {
        if (r === 'req' && !v) ok = false;
        if (r === 'phone' && v && !/^\+?[\d\s()-]{8,20}$/.test(v)) ok = false;
        if (r === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) ok = false;
      });
      field.classList.toggle('invalid', !ok);
      if (!ok && !first) first = input;
    });
    if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    return !first;
  }
  document.addEventListener('input', e => {
    const f = e.target.closest('.field.invalid, .check.invalid');
    if (f) f.classList.remove('invalid');
  });

  /* -------------------------- Booking confirmed ------------------------- */
  function initBookingConfirmed() {
    const b = store.get('rashma_last_booking', null);
    if (!b) { location.replace('book.html'); return; }
    $('#cfName').textContent = firstName(b.name) || 'beautiful';
    $('#cfRef').textContent = b.ref;
    $('#cfServices').innerHTML = b.services.map(s => `<li><span>${esc(s.name)}</span><span>${money(s.price, 'EGP')}</span></li>`).join('') +
      `<li class="tot"><span>Estimated total</span><span>${money(b.total, 'EGP')}</span></li>`;
    $('#cfWhen').innerHTML = `${fmtDate(b.date)}<br>${fmtTime(b.time)} · ${tr('about')} ${sumMins(b.mins)}`;
    $('#cfWho').innerHTML = `${esc(b.name)}<br>${telHTML(b.phone)}`;
    $$('.cf-wa').forEach(a => { a.href = b.wa; });
    $('#cfStatus').textContent = b.waOpened
      ? 'WhatsApp opened in a new tab with your booking ready — just tap send.'
      : 'Tap “Send on WhatsApp” so Rashma receives your request.';
    $('#icsBtn').addEventListener('click', () => {
      const [y, m, d] = b.date.split('-').map(Number), [hh, mm] = b.time.split(':').map(Number);
      const start = new Date(y, m - 1, d, hh, mm), end = new Date(start.getTime() + Math.max(30, b.mins) * 60000);
      const f = dt => `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
      const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rashma//Booking//EN', 'BEGIN:VEVENT',
        `UID:${b.ref}@rashma`, `DTSTAMP:${stamp}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
        `SUMMARY:Rashma Piercings — ${b.services.map(s => s.name).join(', ')}`,
        `DESCRIPTION:Booking ${b.ref}. Confirmed by Rashma on WhatsApp.`, 'LOCATION:Rashma Studio\\, Egypt',
        'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: `rashma-${b.ref}.ics` });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
    confetti();
  }

  /* -------------------------------- Shop -------------------------------- */
  function initShop() {
    const grid = $('#shopGrid'), chips = $('#catChips'), sort = $('#sort');
    let cat = qs.get('cat');
    if (!C.categories.some(c => c.id === cat)) cat = 'all';
    chips.innerHTML = [{ id: 'all', label: 'All' }].concat(C.categories)
      .map(c => `<button type="button" class="chip ${c.id === cat ? 'on' : ''}" data-cat="${c.id}">${c.label}</button>`).join('');
    function render() {
      let list = C.products.filter(p => cat === 'all' || p.category === cat);
      if (sort.value === 'low') list = list.slice().sort((a, b) => minPrice(a) - minPrice(b));
      if (sort.value === 'high') list = list.slice().sort((a, b) => minPrice(b) - minPrice(a));
      if (sort.value === 'new') list = list.slice().sort((a, b) => (b.badge === 'New') - (a.badge === 'New'));
      grid.classList.remove('grid-anim'); void grid.offsetWidth; grid.classList.add('grid-anim');
      grid.innerHTML = list.map(productCard).join('');
      $('#count').textContent = LANG === 'ar' ? `${list.length} قطعة` : `${list.length} piece${list.length === 1 ? '' : 's'}`;
    }
    chips.addEventListener('click', e => {
      const b = e.target.closest('[data-cat]'); if (!b) return;
      cat = b.dataset.cat;
      $$('.chip', chips).forEach(c => c.classList.toggle('on', c === b));
      try { history.replaceState(null, '', cat === 'all' ? 'shop.html' : `shop.html?cat=${cat}`); } catch (err) { /* file:// */ }
      render();
    });
    sort.addEventListener('change', render);
    render();
  }

  /* ------------------------------ Product ------------------------------- */
  function initProduct() {
    const p = P(qs.get('id'));
    if (!p) { location.replace('shop.html'); return; }
    document.title = `${tr(p.name)} — ${tr('Rashma Jewelry')}`;
    const sel = {};
    (p.options || []).forEach(o => { sel[o.name] = valLabel(o.values[0]); });
    let qty = 1;
    const imgs = p.images && p.images.length ? p.images : [p.img];
    const mat = p.material ? [p.material] : ['Stainless steel 316L', '18K gold plated', 'Gift-ready packaging'];
    const eg = C.shipping.egypt.zones, intl = C.shipping.international.zones;

    $('#crumbs').innerHTML = `<a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><a href="shop.html?cat=${p.category}">${catLabel(p.category)}</a><span>/</span><span>${esc(p.name)}</span>`;
    $('#pdp').innerHTML = `
      <div class="pdp-media ${imgs.length < 2 ? 'single' : ''}">
        <div class="pdp-thumbs">${imgs.map((src, i) => `<button type="button" class="${i ? '' : 'on'}" data-img="images/${src}"><img src="images/${src}" alt=""></button>`).join('')}</div>
        <div class="pdp-main" id="pdpMain"><img src="images/${imgs[0]}" alt="${esc(p.name)}" style="object-position:${p.pos || '50% 50%'}"></div>
      </div>
      <div class="pdp-info">
        <p class="p-cat">${tr(catLabel(p.category))}${p.badge ? ' · ' + esc(tr(p.badge)) : ''}</p>
        <h1>${esc(p.name)}</h1>
        <div class="pdp-price"><span id="pdpPrice"></span><small id="pdpPriceAlt"></small></div>
        <p class="pdp-short">${esc(p.short)}</p>
        <div class="material-line">${mat.map(m => `<span>${esc(m)}</span>`).join('')}</div>
        ${(p.options || []).map(o => `
          <div class="opt-group" data-opt="${esc(o.name)}">
            <p class="lbl">${esc(tr(o.name))}: <span>${esc(sel[o.name])}</span></p>
            <div class="opt-values">${o.values.map(v => `<button type="button" class="opt ${valLabel(v) === sel[o.name] ? 'on' : ''}" data-val="${esc(valLabel(v))}">${esc(valLabel(v))}</button>`).join('')}</div>
          </div>`).join('')}
        <div class="buy-row">
          <div class="qty"><button type="button" id="qMinus" aria-label="Decrease quantity">${I.minus}</button><input type="number" id="qInput" value="1" min="1" max="20" aria-label="Quantity"><button type="button" id="qPlus" aria-label="Increase quantity">${I.plus}</button></div>
          <button type="button" class="btn" id="addBtn">${I.bag}<span class="btn-label">Add to bag</span></button>
        </div>
        <button type="button" class="btn btn-gold buy-now" id="buyNow">Buy it now</button>
        <div class="pdp-perks">
          <div>${I.truck}<span>${tr('Egypt')}: ${tr(eg.A.label)} ${money(eg.A.price, 'EGP')} · ${tr(eg.A.eta)}</span></div>
          <div>${I.globe}<span>${tr('Worldwide shipping from')} $${intl.MENA.usd} · ${tr(intl.MENA.eta)}</span></div>
          <div>${I.lock}<span>Visa, Mastercard, Vodafone Cash, InstaPay or cash on delivery</span></div>
        </div>
        <div class="accordion">
          <details class="acc" open><summary>Details & care<span class="pm"></span></summary><div class="acc-body"><ul>
            <li>${esc(mat.map(tr).join(' · '))}</li>
            <li>Keep away from perfume, lotions and harsh chemicals to keep the shine.</li>
            <li>Wipe gently with a soft dry cloth and store in its pouch or a jewelry case.</li>
          </ul></div></details>
          <details class="acc"><summary>Delivery<span class="pm"></span></summary><div class="acc-body"><ul>
            ${Object.values(eg).map(z => `<li>${tr(z.label)}: ${money(z.price, 'EGP')} · ${tr(z.eta)}</li>`).join('')}
            ${Object.values(intl).map(z => `<li>${tr(z.label)}: $${z.usd} · ${tr(z.eta)}</li>`).join('')}
          </ul></div></details>
          <details class="acc"><summary>Exchanges<span class="pm"></span></summary><div class="acc-body"><p>${esc(C.policies.exchange)}</p></div></details>
        </div>
      </div>`;

    function price() {
      const v = optPrice(p, sel) * qty;
      $('#pdpPrice').textContent = money(v);
      $('#pdpPriceAlt').textContent = getCur() === 'EGP' ? `≈ ${money(v, 'USD')}` : `≈ ${money(v, 'EGP')}`;
    }
    cartHooks.push(price);
    price();

    $('#pdp').addEventListener('click', e => {
      const o = e.target.closest('.opt');
      if (o) {
        const g = o.closest('.opt-group'); sel[g.dataset.opt] = o.dataset.val;
        $$('.opt', g).forEach(x => x.classList.toggle('on', x === o));
        $('.lbl span', g).textContent = tr(o.dataset.val);
        price();
      }
      const th = e.target.closest('[data-img]');
      if (th) { $$('.pdp-thumbs button').forEach(b => b.classList.toggle('on', b === th)); $('#pdpMain img').src = th.dataset.img; }
    });
    const qIn = $('#qInput');
    const setQ = n => { qty = Math.max(1, Math.min(20, n || 1)); qIn.value = qty; price(); };
    $('#qMinus').addEventListener('click', () => setQ(qty - 1));
    $('#qPlus').addEventListener('click', () => setQ(qty + 1));
    qIn.addEventListener('change', () => setQ(parseInt(qIn.value, 10)));
    $('#addBtn').addEventListener('click', () => { cart.add(p.id, Object.assign({}, sel), qty); bumpBadge(); openDrawer(); });
    $('#buyNow').addEventListener('click', () => { cart.add(p.id, Object.assign({}, sel), qty); go('checkout.html'); });

    // hover zoom
    const main = $('#pdpMain'), mimg = $('img', main);
    main.addEventListener('mousemove', e => {
      const r = main.getBoundingClientRect();
      mimg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    });
    main.addEventListener('mouseenter', () => main.classList.add('zoom'));
    main.addEventListener('mouseleave', () => main.classList.remove('zoom'));

    // related
    const rel = C.products.filter(x => x.id !== p.id && x.category === p.category)
      .concat(C.products.filter(x => x.id !== p.id && x.category !== p.category)).slice(0, 4);
    $('#related').innerHTML = rel.map(productCard).join('');
  }

  /* -------------------------------- Cart -------------------------------- */
  function initCart() {
    const render = () => {
      const items = cart.items();
      if (!items.length) { $('#cartWrap').innerHTML = `<div class="panel" style="margin-top:28px">${emptyBag('Your bag is empty', 'Pieces you add will wait for you here.')}</div>`; return; }
      $('#cartWrap').innerHTML = `
        <div class="cart-grid">
          <div class="panel">${items.map(lineItem).join('')}</div>
          <aside class="totals">
            <h3>Order summary</h3>
            <div class="t-row"><span>${tr('Subtotal')} (${cart.count()})</span><span>${money(cart.subtotal())}</span></div>
            <div class="t-row"><span>Delivery</span><span>At checkout</span></div>
            <div class="t-row total"><span>Estimated total</span><b>${money(cart.subtotal())}</b></div>
            <a href="checkout.html" class="btn btn-block">${I.lock} Secure checkout</a>
            <a href="shop.html" class="btn btn-ghost btn-block" style="margin-top:10px">Continue shopping</a>
            <p class="secure-note">${I.globe} <span>Shipping all over Egypt & worldwide</span></p>
            ${payBadges()}
          </aside>
        </div>`;
    };
    cartHooks.push(render);
    render();
  }

  /* ------------------------------ Checkout ------------------------------ */
  function initCheckout() {
    const wrap = $('#coWrap');
    if (!cart.items().length) {
      wrap.innerHTML = `<div class="panel" style="margin-top:28px">${emptyBag('Nothing to check out yet', 'Add a piece or two and come back — we’ll be here.')}</div>`;
      return;
    }
    const f = $('#coForm');
    const E = f.elements;
    const country = E.country, gov = E.gov;
    country.innerHTML = '<option value="Egypt">Egypt</option><optgroup label="International">' +
      C.shipping.international.countries.map(c => `<option value="${c[0]}">${c[0]}</option>`).join('') + '</optgroup>';
    gov.innerHTML = '<option value="">Select governorate</option>' + C.shipping.egypt.governorates.map(g => `<option value="${g[0]}">${g[0]}</option>`).join('');
    const saved = store.get('rashma_customer', {});
    ['name', 'phone', 'email', 'city', 'address', 'apt', 'zip'].forEach(k => { if (saved[k] && E[k]) E[k].value = saved[k]; });
    if (saved.country) country.value = saved.country;
    if (saved.gov) gov.value = saved.gov;

    const isEG = () => country.value === 'Egypt';
    const cur = () => (isEG() ? 'EGP' : 'USD');

    function shipping() {
      const sub = cart.subtotal();
      if (isEG()) {
        const g = C.shipping.egypt.governorates.find(x => x[0] === gov.value);
        if (!g) return { egp: null, label: tr('Egypt delivery'), eta: tr('Select your governorate to see the price') };
        const z = C.shipping.egypt.zones[g[1]];
        const free = C.shipping.freeOverEGP && sub >= C.shipping.freeOverEGP;
        return { egp: free ? 0 : z.price, label: `${tr('Egypt')} · ${tr(z.label)}`, eta: tr(z.eta) };
      }
      const zc = (C.shipping.international.countries.find(c => c[0] === country.value) || [])[1] || 'WORLD';
      const z = C.shipping.international.zones[zc];
      return { egp: z.usd * C.currency.usdRate, label: `${tr('International')} · ${tr(z.label)}`, eta: tr(z.eta) };
    }

    const payDefs = [
      { id: 'card', title: 'Debit / credit card', sub: 'Visa or Mastercard', logos: ['visa', 'mc'], eg: false,
        detail: C.payments.cardCheckoutUrl ? 'You’ll be taken to our secure payment page to pay by card.' : 'After you place the order, we’ll send you a secure Visa / Mastercard payment link on WhatsApp.' },
      { id: 'vodafone', title: 'Vodafone Cash', sub: 'Transfer from any mobile wallet', logos: ['vf'], eg: true,
        detail: 'You’ll get our Vodafone Cash number on the next page. Send the transfer screenshot on WhatsApp and we ship.' },
      { id: 'instapay', title: 'InstaPay', sub: 'Instant bank transfer', logos: ['ip'], eg: true,
        detail: 'You’ll get our InstaPay address on the next page. Send the transfer screenshot on WhatsApp and we ship.' },
      { id: 'cod', title: 'Cash on delivery', sub: 'Pay when your order arrives', logos: ['cod'], eg: true,
        detail: 'Pay the courier in cash when your order arrives. Please have the exact amount ready.' }
    ];
    function renderPay() {
      const prev = (f.querySelector('input[name="pay"]:checked') || {}).value;
      $('#payOptions').innerHTML = payDefs.map(d => {
        const off = d.eg && !isEG();
        return `<label class="pay-opt ${off ? 'disabled' : ''}">
          <input type="radio" name="pay" value="${d.id}" ${off ? 'disabled' : ''}>
          <span class="radio"></span>
          <span><b>${d.title}</b><small>${off ? '<span class="na">Available for orders inside Egypt</span>' : d.sub}</small></span>
          <span class="logos">${d.logos.map(k => payBadge[k]).join('')}</span>
          <span class="pay-detail">${d.detail}</span>
        </label>`;
      }).join('');
      const fallback = isEG() ? 'cod' : 'card';
      const keep = payDefs.find(d => d.id === prev && !(d.eg && !isEG()));
      f.querySelector(`input[name="pay"][value="${keep ? prev : fallback}"]`).checked = true;
    }

    function toggleFields() {
      $$('[data-eg]').forEach(el => { el.hidden = !isEG(); });
      $$('[data-intl]').forEach(el => { el.hidden = isEG(); });
    }

    function summary() {
      const c = cur(), sh = shipping(), sub = cart.subtotal();
      $('#coItems').innerHTML = cart.items().map(i => {
        const p = P(i.id);
        return `<div class="line-item"><div class="thumb"><img src="images/${p.img}" alt="" style="object-position:${p.pos}"><span class="q">${i.qty}</span></div>
          <div><h4>${esc(p.name)}</h4><p class="opts">${esc(optText(i.opts) || catLabel(p.category))}</p></div>
          <div class="right"><span class="lp">${money(optPrice(p, i.opts) * i.qty, c)}</span></div></div>`;
      }).join('');
      $('#coSub').textContent = money(sub, c);
      $('#coShip').textContent = sh.egp == null ? '—' : sh.egp === 0 ? 'Free' : money(sh.egp, c);
      $('#coTotal').textContent = money(sub + (sh.egp || 0), c);
      $('#coCurNote').textContent = c === 'USD' ? `${tr('Prices in US dollars')} (${money(C.currency.usdRate, 'EGP')} = $1)` : tr('Prices in Egyptian pounds');
      $('#shipBox').innerHTML = `<span class="l">${I.truck}<span><b>${esc(sh.label)}</b><small>${esc(sh.eta)}</small></span></span><b>${sh.egp == null ? '' : sh.egp === 0 ? 'Free' : money(sh.egp, c)}</b>`;
      $('#placeLabel').textContent = `${tr('Place order')} · ${money(sub + (sh.egp || 0), c)}`;
    }

    let placing = false;
    country.addEventListener('change', () => {
      if (getCur() !== cur()) setCur(cur());
      toggleFields(); renderPay(); summary();
    });
    gov.addEventListener('change', summary);
    cartHooks.push(() => {
      if (placing) return;
      if (!cart.items().length) { location.replace('cart.html'); return; }
      summary();
    });

    toggleFields(); renderPay(); summary();
    if (getCur() !== cur()) setCur(cur());

    f.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate(f)) return;
      const sh = shipping();
      if (sh.egp == null) { gov.closest('.field').classList.add('invalid'); gov.focus(); return; }
      const c = cur(), sub = cart.subtotal(), pay = f.querySelector('input[name="pay"]:checked').value;
      const cust = {
        name: E.name.value.trim(), phone: E.phone.value.trim(), email: E.email.value.trim(),
        country: country.value, gov: isEG() ? gov.value : '', city: E.city.value.trim(),
        address: E.address.value.trim(), apt: E.apt.value.trim(), zip: isEG() ? '' : E.zip.value.trim()
      };
      store.set('rashma_customer', cust);
      const order = {
        ref: 'RJ-' + rand(5), created: new Date().toISOString(), currency: c, payment: pay,
        items: cart.items().map(i => { const p = P(i.id); return { id: p.id, name: p.name, img: p.img, pos: p.pos, opts: i.opts, qty: i.qty, price: optPrice(p, i.opts) }; }),
        subtotal: sub, shipping: sh.egp, shipLabel: sh.label, eta: sh.eta, total: sub + sh.egp,
        customer: cust, note: E.note.value.trim()
      };
      const sep = LANG === 'ar' ? '، ' : ', ';
      const addr = [cust.apt, cust.address, cust.city, tr(cust.gov), cust.zip, tr(cust.country)].filter(Boolean).join(sep);
      const msg = [
        `🛍️ ${tr('New order')} — ${order.ref}`,
        '',
        ...order.items.map(i => `• ${tr(i.name)}${optText(i.opts) ? ' (' + optText(i.opts) + ')' : ''} × ${i.qty} — ${money(i.price * i.qty, c)}`),
        '',
        `${tr('Subtotal')}: ${money(sub, c)}`,
        `${tr('Delivery')} (${sh.label}): ${sh.egp === 0 ? tr('Free') : money(sh.egp, c)}`,
        `${tr('Total')}: ${money(order.total, c)}`,
        `${tr('Payment')}: ${payLabel(pay)}`,
        '',
        `${tr('Name')}: ${cust.name}`,
        `${tr('WhatsApp')}: ${telTxt(cust.phone)}`,
        cust.email ? `${tr('Email')}: ${cust.email}` : null,
        `${tr('Deliver to')}: ${addr}`,
        order.note ? `${tr('Note')}: ${order.note}` : null
      ].filter(x => x !== null).join('\n');
      order.wa = waLink(msg, true);
      const btn = $('#placeBtn'); btn.classList.add('loading');
      order.waOpened = openWA(order.wa);
      store.set('rashma_last_order', order);
      placing = true;
      cart.clear();
      if (pay === 'card' && C.payments.cardCheckoutUrl) {
        setTimeout(() => { location.href = C.payments.cardCheckoutUrl; }, 450);
        return;
      }
      setTimeout(() => go('order-confirmed.html'), 450);
    });
  }

  /* --------------------------- Order confirmed --------------------------- */
  function initOrderConfirmed() {
    const o = store.get('rashma_last_order', null);
    if (!o) { location.replace('shop.html'); return; }
    const c = o.currency, total = money(o.total, c);
    $('#cfName').textContent = firstName(o.customer.name) || 'lovely';
    $('#cfRef').textContent = o.ref;
    $$('.cf-wa').forEach(a => { a.href = o.wa; });

    const waStep = (title, text) => `<div class="next-step"><span class="n">{n}</span><div><h4>${title}</h4><p>${text}</p>
      <div class="copy-row"><a class="btn btn-sm btn-wa cf-wa" href="${o.wa}" target="_blank" rel="noopener">${I.wa} Send on WhatsApp</a></div></div></div>`;
    const copyStep = (title, text, value) => `<div class="next-step"><span class="n">{n}</span><div><h4>${title}</h4><p>${text}</p>
      <div class="copy-row"><code dir="ltr">${esc(value)}</code><button type="button" class="copy-btn" data-copy="${esc(value)}">${I.copy} Copy</button></div></div></div>`;
    const plain = (title, text) => `<div class="next-step"><span class="n">{n}</span><div><h4>${title}</h4><p>${text}</p></div></div>`;
    const ship = plain('We pack & ship', `${tr('Your order is packed with care and sent with')} ${esc(o.shipLabel)} — ${esc(o.eta)}.`);
    let steps;
    if (o.payment === 'vodafone') {
      steps = [copyStep('Transfer with Vodafone Cash', `Send <b>${total}</b> to our Vodafone Cash wallet:`, C.payments.vodafoneCash),
        waStep('Send us the screenshot', `Share the transfer screenshot with your order number <b>${o.ref}</b> on WhatsApp.`), ship];
    } else if (o.payment === 'instapay') {
      steps = [copyStep('Transfer with InstaPay', `Send <b>${total}</b> to our InstaPay address:`, C.payments.instapay),
        waStep('Send us the screenshot', `Share the transfer screenshot with your order number <b>${o.ref}</b> on WhatsApp.`), ship];
    } else if (o.payment === 'card') {
      steps = [waStep('Send your order on WhatsApp', 'This sends your order details straight to Rashma.'),
        plain('Pay securely by card', `We’ll reply with a secure Visa / Mastercard payment link for <b>${total}</b>.`), ship];
    } else {
      steps = [waStep('Confirm on WhatsApp', 'Send your order so Rashma can confirm it and book your courier.'), ship,
        plain('Pay on delivery', `Have <b>${total}</b> ready in cash when your order arrives.`)];
    }
    $('#cfSteps').innerHTML = steps.map((s, i) => s.replace('{n}', i + 1)).join('');
    $('#cfStatus').textContent = o.waOpened
      ? 'WhatsApp opened in a new tab with your order ready — just tap send.'
      : 'Tap “Send on WhatsApp” so Rashma receives your order.';

    const cu = o.customer;
    $('#cfAddr').innerHTML = `${esc(cu.name)}<br>${esc([cu.apt, cu.address].filter(Boolean).join(LANG === 'ar' ? '، ' : ', '))}<br>${esc([cu.city, tr(cu.gov), cu.zip].filter(Boolean).join(LANG === 'ar' ? '، ' : ', '))}<br>${esc(tr(cu.country))}<br>${telHTML(cu.phone)}`;
    $('#cfPay').textContent = payLabel(o.payment);
    $('#cfItems').innerHTML = o.items.map(i => `<li><span>${esc(tr(i.name))} × ${i.qty}${optText(i.opts) ? `<br><small class="muted">${esc(optText(i.opts))}</small>` : ''}</span><span>${money(i.price * i.qty, c)}</span></li>`).join('') +
      `<li><span>Delivery</span><span>${o.shipping === 0 ? 'Free' : money(o.shipping, c)}</span></li>` +
      `<li class="tot"><span>Total</span><span>${total}</span></li>`;

    document.addEventListener('click', e => {
      const b = e.target.closest('[data-copy]'); if (!b) return;
      const done = () => { b.classList.add('done'); b.innerHTML = `${I.check} ${tr('Copied')}`; setTimeout(() => { b.classList.remove('done'); b.innerHTML = `${I.copy} ${tr('Copy')}`; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, done); else done();
    });
    confetti();
  }

  function confetti() {
    const box = $('.confetti'); if (!box) return;
    box.innerHTML = Array.from({ length: 40 }, () => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * 1.2}s;animation-duration:${2 + Math.random() * 1.8}s"></i>`).join('');
  }

  /* -------------------------------- Boot -------------------------------- */
  buildChrome();
  applyLang();
  syncCurToggle();
  bindGlobal();
  cartChanged();
  const init = { home: initHome, piercings: initPiercings, book: initBook, 'booking-confirmed': initBookingConfirmed, shop: initShop, product: initProduct, cart: initCart, checkout: initCheckout, order: initOrderConfirmed }[page];
  if (init) init();
  reveal();
  window.RashmaApp = { cart, money, store };
})();
