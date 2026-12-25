/* ==========================================================================
   Trips & Vibes: how the pages behave. Plain JavaScript, no libraries.
   Trip dates and prices are NOT in here, they are in trips.js.
   ========================================================================== */
(() => {
  'use strict';

  const d = document, root = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => Array.from(c.querySelectorAll(s));
  /* "Reduce motion" is on. The site still moves then: only the large moves tied to scrolling on big screens stay off. */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roomy = matchMedia('(min-width: 810px)'), wide = matchMedia('(min-width: 1200px)');
  const TV = window.TV || { trips: [], departures: [], contact: {} };
  const PICS = window.TV_PICS || {}, SIZES = window.TV_SIZES || {};
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Small drawings ------------------------------------------------------- */
  const svg = (box, body, more = 'fill="none" stroke="currentColor"') => `<svg viewBox="0 0 ${box} ${box}" ${more} aria-hidden="true">${body}</svg>`;
  const icon = {
    cal: svg(16, '<path d="M2 3.500h12V14H2zM2 6.800h12M5 1.500v3.400M11 1.500v3.400"/>'),
    tag: svg(16, '<path d="M1.800 8.600V2h6.600l5.800 5.800-6.600 6.600z"/><circle cx="5" cy="5.200" r="1"/>'),
    pin: svg(16, '<path d="M8 14.600S3 9.900 3 6.400a5 5 0 0 1 10 0c0 3.500-5 8.200-5 8.200z"/><circle cx="8" cy="6.400" r="1.700"/>'),
    quote: svg(40, '<path d="M18 9C10 11.500 5 17.800 5 25.400 5 29.600 7.700 32 11 32c3.200 0 5.700-2.400 5.700-5.600S14.500 21 11.600 21c-.6 0-1.300.1-1.600.2C10.700 17 14 13.300 18.800 11zM36 9c-8 2.500-13 8.800-13 16.400 0 4.200 2.700 6.600 6 6.600 3.200 0 5.700-2.400 5.700-5.600S32.500 21 29.600 21c-.6 0-1.300.1-1.600.2.7-4.200 4-7.900 8.800-10.200z"/>', 'fill="currentColor"')
  };
  /* A photo in up to three sizes: the browser takes the smallest one that is still sharp in that spot.
     Landscape photos are mostly cropped to taller boxes, so they count by their height. */
  const copies = name => {
    const s = SIZES[name] || [0, 0], k = Math.min(1, s[1] / s[0]) || 1, one = (dir, w) => `assets/img/${dir}${name}.jpg ${Math.round(w * k)}w`;
    return s[0] > 1050 ? [one('m/', 900), s[0] > 1500 ? one('l/', 1200) : '', one('', s[0])].filter(Boolean).join(', ') : '';
  };
  const picture = (name, o = {}) => {
    const p = PICS[name] || ['', '50% 50%'], set = copies(name), sizes = `sizes="${o.sizes || '100vw'}"`, [small, at] = (o.phone || '').split('@');
    const img = `<img src="assets/img/${name}.jpg"${set ? ` srcset="${set}" ${sizes}` : ''} alt="${esc(o.alt === undefined ? p[0] : o.alt)}" style="object-position:${o.pos || p[1]};--low:${p[2] || p[1]}${small ? `;--p:${at || PICS[small][1]}` : ''}" loading="${o.eager ? 'eager' : 'lazy'}" decoding="async" onerror="this.onerror=null;this.removeAttribute('srcset')">`;
    return small ? `<picture><source media="(max-width:809.98px)" srcset="${copies(small) || `assets/img/${small}.jpg`}" ${sizes}>${img}</picture>` : img;
  };
  /* Get the next photo ready before it slides in, so it never arrives empty */
  const loaded = im => !im || im.complete;
  const warm = im => { if (!im) return; im.loading = 'eager'; if (im.decode) im.decode().catch(() => {}); };

  /* Dates: a trip drops off the list by itself on the day it leaves --------- */
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const asDate = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const isoOf = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  const nice = (s, o = { day: 'numeric', month: 'short', year: 'numeric' }) => asDate(s).toLocaleDateString('en-GB', o);
  const coming = TV.departures.filter(x => asDate(x.start) > today).sort((a, b) => (a.start < b.start ? -1 : 1));
  const nextFor = id => coming.find(x => x.trip === id);
  const tripById = id => TV.trips.find(t => t.id === id);
  /* A dated trip shows its own price. Without a date we show the last known one and say which. */
  const priced = nx => !!nx && /\d/.test(nx.price);
  const cost = (t, nx) => (nx ? nx.price + (priced(nx) ? `, ${nx.note || 'per person'}` : '') : t.price + (t.priceNote ? `, ${t.priceNote}` : ''));

  /* While a layer covers the page (photo viewer, a list on a phone), nothing behind it scrolls or takes the focus */
  const alone = (layer, on) => {
    root.classList.toggle('is-locked', on);
    $$('body > *').forEach(n => { if (n !== layer && !n.matches('#menu,script,noscript')) n.inert = on; });
  };

  /* 1 Header ------------------------------------------------------------- */
  const head = $('.head');
  const solid = () => head && head.classList.toggle('is-solid', scrollY > 80);
  addEventListener('scroll', solid, { passive: true });
  solid();

  /* 2 Menu --------------------------------------------------------------- */
  const menu = $('#menu'), burger = $('.burger');
  if (menu && burger) {
    const others = $$('body > *').filter(n => n !== menu && !/^(SCRIPT|NOSCRIPT)$/.test(n.tagName));
    let timer = 0;
    const setMenu = open => {
      clearTimeout(timer);
      if (open) root.style.setProperty('--sbw', innerWidth - root.clientWidth + 'px'); else root.style.removeProperty('--sbw');
      root.classList.toggle('is-locked', open);
      menu.classList.toggle('is-open', open);
      menu.classList.toggle('is-closing', !open);
      burger.setAttribute('aria-expanded', String(open));
      others.forEach(n => { n.inert = open; });
      if (open) $('.menu__x', menu).focus({ preventScroll: true });
      else { burger.focus({ preventScroll: true }); timer = setTimeout(() => menu.classList.remove('is-closing'), 600); }
    };
    burger.addEventListener('click', () => setMenu(true));
    $('.menu__x', menu).addEventListener('click', () => setMenu(false));
    $('.menu__veil', menu).addEventListener('click', () => setMenu(false));
    menu.addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.hash && a.pathname === location.pathname) setMenu(false); });
    addEventListener('keydown', e => {
      if (!menu.classList.contains('is-open')) return;
      if (e.key === 'Escape') setMenu(false);
      if (e.key === 'Tab') {
        const f = $$('a,button', menu), a = d.activeElement;
        if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    addEventListener('pageshow', e => { if (e.persisted && menu.classList.contains('is-open')) setMenu(false); });
  }

  /* 3 Hero slideshow: one photo to the left every three seconds, while it is in sight */
  $$('.slides').forEach(track => {
    const n = track.children.length;
    if (n < 2) return;
    const copy = track.children[0].cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.append(copy);
    let i = 0;
    const photos = $$('img', track), all = () => photos.forEach(warm);
    if (loaded(photos[0])) all(); else photos[0].addEventListener('load', all, { once: true });
    const rest = () => { track.style.transition = 'none'; i = 0; track.style.transform = 'translateX(0)'; track.getBoundingClientRect(); };
    track.addEventListener('transitionend', e => { if (e.target === track && i === n) rest(); });
    setInterval(() => {
      if (d.hidden || track.getBoundingClientRect().bottom < 0 || !loaded(photos[(i % n) + 1])) return;
      if (i >= n) rest();
      i += 1;
      track.style.transition = 'transform var(--tslide) var(--eslide)';
      track.style.transform = `translateX(${-100 * i}%)`;
    }, 3000);
  });

  /* 4 Things that arrive as you scroll. From [data-settle] on they only do so on phones, see "Motion" in style.css */
  const arrive = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); arrive.unobserve(e.target); }
  }), { rootMargin: '0px 0px -5% 0px' }) : null;
  const watch = c => $$('[data-in],.time__r,[data-settle],.trail .pic,.trail__film,.cta__bg,.reach__pic,.shot', c).forEach(n => (arrive ? arrive.observe(n) : n.classList.add('is-in')));

  /* 5 Springs tied to the scroll position --------------------------------- */
  const movers = [];
  const spring = (k, c, m) => {
    let x = null, v = 0;
    return (to, dt) => {
      if (x === null) x = to;
      let n = Math.max(1, Math.ceil(dt / 0.004));
      const h = dt / n;
      while (n--) { v += (-k * (x - to) - c * v) / m * h; x += v * h; }
      return { x, busy: Math.abs(x - to) > 0.0004 * Math.max(1, Math.abs(to)) + 0.0002 || Math.abs(v) > 0.002 };
    };
  };
  let raf = 0, last = 0;
  const tick = t => {
    const dt = clamp((t - last) / 1000, 0.001, 0.05);
    last = t;
    let busy = false;
    movers.forEach(m => { if (m(dt)) busy = true; });
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { if (!raf) { last = performance.now() - 16; raf = requestAnimationFrame(tick); } };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  addEventListener('load', wake);

  const scrollMotion = c => {
    /* a. the ring of photos and planes */
    $$('.orbit', c).forEach(el => {
      const wheel = $('.orbit__wheel', el), go = spring(120, 30, 1);
      movers.push(dt => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > innerHeight + 100) return false;
        const s = go(clamp((innerHeight - r.top) / (innerHeight + r.height)) * 100 - 50, dt);
        wheel.style.setProperty('--rot', s.x.toFixed(2) + 'deg');
        return s.busy;
      });
    });
    if (calm) return;
    /* b. photos inside a frame that drift against the scroll */
    $$('[data-drift]', c).forEach(el => {
      const box = el.parentElement, go = spring(50, 30, 1), most = Number(el.dataset.drift) || 117;
      movers.push(dt => {
        if (!roomy.matches) { el.style.transform = ''; return false; }
        const r = box.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return false;
        const far = Math.min(most, r.height * 0.146); /* the photo is 15% taller than its frame at each end */
        const p = clamp((innerHeight - r.top) / (innerHeight + r.height)), s = go(far - 2 * far * p, dt);
        el.style.transform = `translate3d(0,${s.x.toFixed(2)}px,0)`;
        return s.busy;
      });
    });
    /* c. photos and text that settle into place */
    $$('[data-settle]', c).forEach(el => {
      const go = spring(400, 60, 1), from = Number(el.dataset.settle);
      let y = 0;
      movers.push(dt => {
        if (!roomy.matches) { if (y) { el.style.transform = ''; y = 0; } return false; }
        const r = el.getBoundingClientRect(), top = r.top - y;
        if (top + r.height < -200 || top > innerHeight + 300) return false;
        const p = clamp((innerHeight - top) / (innerHeight * 0.5 + r.height * 0.5)), s = go(from * (1 - p), dt);
        y = s.x;
        el.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
        return s.busy;
      });
    });
    /* d. two tilted photos that glide past each other */
    $$('[data-glide]', c).forEach(el => {
      const box = el.closest('section'), go = spring(400, 60, 1), [from, to] = el.dataset.glide.split(',').map(Number);
      movers.push(dt => {
        if (!wide.matches) { el.style.translate = ''; return false; }
        const r = box.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return false;
        const s = go(from + (to - from) * clamp((innerHeight - r.top) / (innerHeight + r.height)), dt);
        el.style.translate = `0 ${s.x.toFixed(2)}%`;
        return s.busy;
      });
    });
    /* e. the hero photo moves at half speed */
    $$('.hero__bg', c).forEach(el => {
      movers.push(() => {
        el.style.transform = roomy.matches && scrollY < innerHeight * 1.2 ? `translate3d(0,${(scrollY * 0.5).toFixed(1)}px,0)` : '';
        return false;
      });
    });
    /* f. the film that opens up to fill the screen */
    $$('.trail', c).forEach(el => {
      const inner = $('.trail__in', el), go = spring(400, 60, 1);
      movers.push(dt => {
        if (!roomy.matches) return false;
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > innerHeight + 100) return false;
        const s = go(clamp(-r.top / ((r.height - innerHeight) * 0.78)), dt);
        inner.style.setProperty('--p', clamp(s.x).toFixed(4));
        return s.busy;
      });
    });
  };

  /* 6 Numbers: every digit is a column that rolls up to its place in one second */
  const digits = n => { if (!n) return [0, 1, 0]; const s = Math.min(n, 4), a = []; for (let k = 0; k <= s; k += 1) a.push(Math.round(n * k / s)); return a; };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('is-in'); } }), { threshold: 0.2 });
    $$('[data-count]').forEach(el => {
      const n = el.dataset.count;
      el.classList.add('roller');
      el.innerHTML = `<span class="sr">${n}</span>` + n.split('').map(c => (/\d/.test(c) ? `<i aria-hidden="true"><span>${digits(Number(c)).map(x => `<i>${x}</i>`).join('')}</span></i>` : `<i aria-hidden="true">${c}</i>`)).join('');
      io.observe(el);
    });
  }

  /* 7 Moving strip of names: it rests while it is out of sight ------------- */
  $$('.tick__run').forEach(run => {
    const one = run.children[0], half = Math.max(1, Math.ceil(innerWidth / (one.offsetWidth || innerWidth)));
    for (let k = 1; k < half * 2; k += 1) { const twin = one.cloneNode(true); twin.setAttribute('aria-hidden', 'true'); run.append(twin); }
    if (arrive) new IntersectionObserver(l => run.classList.toggle('is-off', !l[l.length - 1].isIntersecting)).observe(run.parentElement);
  });

  /* 8 The film ------------------------------------------------------------ */
  $$('.trail').forEach(box => {
    const v = $('video', box), b = $('.trail__play', box);
    if (!v || !b) return;
    let byHand = false;
    const paint = () => { b.classList.toggle('is-paused', v.paused); b.setAttribute('aria-label', v.paused ? 'Play the film' : 'Pause the film'); };
    const play = () => { const p = v.play(); if (p) p.catch(() => {}); };
    ['play', 'pause'].forEach(e => v.addEventListener(e, paint));
    b.addEventListener('click', () => { byHand = true; if (v.paused) play(); else v.pause(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(l => l.forEach(e => {
        if (e.isIntersecting) { if (!byHand) play(); } else if (!v.paused) v.pause();
      }), { threshold: 0.15 }).observe(v);
      /* Fetch it a few screens early, so on a slow connection it is already moving when you get there */
      new IntersectionObserver((l, early) => { if (l.some(e => e.isIntersecting)) { v.preload = 'auto'; early.disconnect(); } }, { rootMargin: '0px 0px 250% 0px' }).observe(v);
    }
    paint();
  });

  /* 9 Trip diary: middle card in focus, neighbours peeking in ------------- */
  $$('.diary').forEach(box => {
    const run = $('.diary__run', box), own = $$('.diary__c', run), n = own.length, dots = $('.dots', box), say = $('[aria-live]', box);
    if (n < 2) return;
    [own.map(x => x.cloneNode(true)), own.map(x => x.cloneNode(true))].forEach((set, k) => {
      set.forEach(x => { x.setAttribute('aria-hidden', 'true'); x.inert = true; });
      if (k) run.append(...set); else run.prepend(...set);
    });
    const all = $$('.diary__c', run);
    dots.innerHTML = own.map(() => '<i></i>').join('');
    let i = n, shift = 0;
    const place = jump => {
      if (jump) run.classList.add('is-drag');
      const c = all[i];
      run.style.setProperty('--x', `${box.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2) + shift}px`);
      if (jump) { all.forEach(x => { x.style.transition = 'none'; }); }
      all.forEach((x, k) => x.classList.toggle('is-on', k === i));
      $$('i', dots).forEach((x, k) => x.classList.toggle('is-on', k === i % n));
      if (jump) { run.getBoundingClientRect(); all.forEach(x => { x.style.transition = ''; }); run.classList.remove('is-drag'); }
    };
    const move = by => {
      if (i < n || i >= 2 * n) { i = n + (i % n); place(true); }
      i += by;
      place();
      if (say) say.textContent = `Entry ${i % n + 1} of ${n}`;
    };
    run.addEventListener('transitionend', e => { if (e.target === run && (i < n || i >= 2 * n)) { i = n + (i % n); place(true); } });
    $('[data-go="-1"]', box).addEventListener('click', () => move(-1));
    $('[data-go="1"]', box).addEventListener('click', () => move(1));
    let x0 = null, moved = false;
    run.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; moved = false; });
    addEventListener('pointermove', e => {
      if (x0 === null) return;
      shift = e.clientX - x0;
      if (Math.abs(shift) > 6 && !moved) { moved = true; run.classList.add('is-drag'); }
      if (moved) run.style.setProperty('--x', `${box.clientWidth / 2 - (all[i].offsetLeft + all[i].offsetWidth / 2) + shift}px`);
    });
    const drop = e => {
      if (x0 === null) return;
      const by = shift; x0 = null; shift = 0; run.classList.remove('is-drag');
      if (moved && Math.abs(by) > 50) move(by < 0 ? 1 : -1);
      else if (!moved && e && e.type === 'pointerup') { const c = e.target.closest && e.target.closest('.diary__c'), k = all.indexOf(c); if (k > -1 && k !== i) move(k > i ? 1 : -1); else place(); }
      else place();
    };
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    addEventListener('resize', () => place(true));
    addEventListener('load', () => place(true));
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => place(true));
    place(true);
  });

  /* 10 Meet the crew ------------------------------------------------------ */
  $$('.crew').forEach(box => {
    const big = $$('.crew__big img', box), txt = $$('.crew__say article', box), th = $$('.crew__thumbs button', box), n = txt.length;
    let i = 0;
    const show = k => { i = (k + n) % n; [big, txt, th].forEach(set => set.forEach((x, j) => x.classList.toggle('is-on', j === i))); };
    $$('.crew__nav button', box).forEach(b => b.addEventListener('click', () => show(i + Number(b.dataset.go))));
    th.forEach((b, k) => b.addEventListener('click', () => { show(k); const nx = $('.crew__nav button:last-child', box); if (nx) nx.focus({ preventScroll: true }); }));
    show(0);
  });

  /* 11 Questions ---------------------------------------------------------- */
  $$('.faq__i').forEach(item => {
    const b = $('button', item);
    b.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      $$('.faq__i.is-open', item.parentElement).forEach(o => { o.classList.remove('is-open'); $('button', o).setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', String(open));
    });
  });

  /* 12 Trip cards --------------------------------------------------------- */
  const card = (t, o = {}) => {
    const nx = nextFor(t.id);
    const meta = o.short ? '' : `<ul class="card__meta">
        <li>${icon.cal}${nx ? esc(nice(nx.start)) : 'Date on request'}</li>
        <li>${icon.tag}${esc(nx ? nx.price : t.price)}</li>
        <li>${icon.pin}${esc(t.place)}</li></ul>`;
    return `<a class="card" href="trip.html?trip=${encodeURIComponent(t.id)}" data-in="up" style="--d:${o.delay || '.1s'}">
      <div class="pic card__pic zoom">${picture(t.cover, { sizes: o.sizes || '(max-width:809px) 100vw, 45vw' })}</div>
      <div class="card__txt"><h3 class="t6 dash">${esc(t.name)}</h3>${o.short ? '' : `<p>${esc(t.line)}</p>`}${meta}</div></a>`;
  };
  $$('[data-trips]').forEach(box => {
    const list = box.dataset.trips.split(',').map(s => tripById(s.trim())).filter(Boolean);
    box.innerHTML = list.map((t, k) => card(t, { delay: k % 2 ? '.25s' : '.1s' })).join('');
  });

  /* 13 Destinations page: dates, filter, load more ------------------------- */
  const dates = $('[data-dates]');
  if (dates) {
    dates.innerHTML = coming.length ? coming.map(x => `<li data-in="rise">
      <div class="next__d">${esc(nice(x.start, { day: 'numeric', month: 'short' }))}<small>${esc(nice(x.start, { weekday: 'long' }))}</small></div>
      <div><h3 class="t7"><a href="trip.html?trip=${esc(x.trip)}">${esc(x.title)}</a></h3>${x.pickup ? `<p>Pickup: ${esc(x.pickup)}, ${esc(x.time)}</p>` : '<p>Pickup point shared when you book</p>'}</div>
      <div class="next__p"><b>${esc(x.price)}</b>${x.deposit ? `Deposit ${esc(x.deposit)}` : ''}</div>
      <a class="btn" href="plan.html?trip=${esc(x.trip)}&amp;from=${esc(x.start)}#request">Reserve<i class="arr"></i></a></li>`).join('')
      : '<li style="display:block">New dates are on the way. Send us a WhatsApp message on 024 097 8931 and we will tell you what is next.</li>';
  }
  const grid = $('[data-all-trips]');
  if (grid) {
    const more = $('.more'), step = 6;
    let kind = 'all', shown = step;
    const paint = () => {
      const list = TV.trips.filter(t => kind === 'all' || t.where === kind);
      grid.innerHTML = list.slice(0, shown).map((t, k) => card(t, { delay: k % 2 ? '.25s' : '.1s' })).join('');
      more.hidden = list.length <= shown;
      watch(grid); wake();
    };
    $$('.picks button').forEach(b => b.addEventListener('click', () => {
      kind = b.dataset.kind; shown = step;
      $$('.picks button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      paint();
    }));
    $('button', more).addEventListener('click', () => { const at = shown; shown += step; paint(); const nx = grid.children[at]; if (nx) nx.focus({ preventScroll: true }); });
    paint();
  }

  /* 14 One page for every trip -------------------------------------------- */
  const tripBox = $('[data-trip-page]');
  if (tripBox) {
    const t = tripById(new URLSearchParams(location.search).get('trip')) || TV.trips[0];
    const nx = nextFor(t.id), book = `plan.html?trip=${encodeURIComponent(t.id)}${nx ? '&amp;from=' + nx.start : ''}#request`;
    const set = (k, v) => $$(`[data-t="${k}"]`).forEach(n => { n.textContent = v; });
    d.title = `${t.name} | Trips & Vibes`;
    const md = $('meta[name="description"]'); if (md) md.content = `${t.line} ${t.intro}`;
    set('name', t.name); set('intro', t.intro);
    $('[data-t="banner"]').innerHTML = picture(t.banner, { pos: t.bannerPos, phone: t.bannerPhone, eager: true, alt: '' });
    const facts = [[icon.cal, nx ? nice(nx.start, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : 'Next date on request'],
      [icon.tag, cost(t, nx)],
      (nx ? nx.deposit : t.deposit) ? [icon.tag, `Deposit ${nx ? nx.deposit : t.deposit}`] : null,
      nx && nx.pickup ? [icon.pin, `Pickup: ${nx.pickup}, ${nx.time}`] : [icon.pin, t.place]].filter(Boolean);
    const list = a => `<ul class="dots-list">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const slides = t.slides && t.slides.length > 1 ? t.slides : null;
    const others = TV.trips.filter(x => x.id !== t.id && x.where === t.where).concat(TV.trips.filter(x => x.id !== t.id && x.where !== t.where));
    const at = TV.trips.filter(x => x.where === t.where).indexOf(t);
    const three = others.slice(at % 2, at % 2 + 3);
    tripBox.innerHTML = `
      <section class="sec sec--0b"><div class="wrap trip__top">
        <a class="lnk" href="destinations.html">Go back</a>
        <h2 class="t2" data-in="up">${esc(t.headline)}</h2>
        <p data-in="up">${esc(t.about)}</p>
        <ul class="facts" data-in="fade">${facts.map(f => `<li>${f[0]}${esc(f[1])}</li>`).join('')}</ul>
        <a class="btn" href="${book}">Book this trip<i class="arr"></i></a></div></section>
      ${t.shots.length > 1 ? `<section class="sec sec--0b"><div class="wrap duet">
        <div class="pic zoom" data-settle="70">${picture(t.shots[0], { sizes: '(max-width:809px) 100vw, 45vw' })}</div>
        <div class="pic zoom" data-settle="-60">${picture(t.shots[1], { sizes: '(max-width:809px) 100vw, 35vw' })}</div></div></section>`
      : t.shots.length ? `<section class="sec sec--0b"><div class="wrap duet duet--1"><div class="pic pic--line">${picture(t.shots[0])}</div></div></section>` : ''}
      <section class="sec${t.shots.length && t.wide ? ' sec--split' : ''}"><div class="wrap split${t.wide ? '' : ' split--2'}">
        <div ${t.wide ? 'data-settle="-40"' : ''}><h2 class="t3">What we do</h2>${list(t.doing)}</div>
        ${t.wide ? `<div class="pic" data-settle="60">${picture(t.wide, { sizes: '(max-width:809px) 100vw, 46vw' })}</div>` : `<div><h2 class="t3">What you get</h2>${list(t.gets)}${t.note ? `<p class="hint">${esc(t.note)}</p>` : ''}</div>`}</div></section>
      ${slides ? `<section class="wrap" aria-label="Trip photos"><div class="reel"><ul>${slides.map(s => `<li>${picture(s)}</li>`).join('')}</ul><h2 class="t2">Trip Gallery</h2></div>
        <div class="reel__dots">${slides.map((s, k) => `<button type="button" aria-label="Photo ${k + 1}"${k ? '' : ' aria-current="true"'}></button>`).join('')}</div></section>` : ''}
      <section class="sec${slides ? '' : ' sec--0t'} sec--0b"><figure class="said" data-in="up">${icon.quote}<blockquote class="t6">${esc(t.said.t)}</blockquote><figcaption class="up">${esc(t.said.by)}</figcaption></figure></section>
      <section class="sec"><div class="wrap"><h2 class="t3 mid" data-in="up">The best parts</h2>
        <ul class="boxes">${t.boxes.map((b, k) => `<li data-in="up" style="--d:${0.1 + k * 0.15}s"><h3 class="t6">${esc(b.h)}</h3><p>${esc(b.p)}</p></li>`).join('')}</ul>
        ${t.wide ? `<div class="info info--trip"><div class="info__t"><h2 class="t3">What you get</h2><p>${esc(cost(t, priced(nx) ? nx : null))}. ${(nx ? nx.deposit : t.deposit) ? esc(`A ${nx ? nx.deposit : t.deposit} deposit holds your seat.`) : 'Ask us for the price of the next one.'}${t.note ? ' ' + esc(t.note) : ''}</p><p><a class="lnk" href="${book}">Hold my seat</a></p></div><ul class="lines">${t.gets.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div></section>
      <section class="sec other"><div class="wrap"><h2 class="t3 mid">Other trips</h2><div class="cards">${three.map((x, k) => card(x, { short: true, delay: 0.1 + k * 0.15 + 's', sizes: '(max-width:809px) 100vw, 30vw' })).join('')}</div></div></section>`;
    const reel = $('.reel ul', tripBox);
    if (reel) {
      const dots = $$('.reel__dots button', tripBox);
      let i = 0, hold = 0;
      const to = k => { i = (k + dots.length) % dots.length; reel.style.transform = `translateX(${-100 * i}%)`; dots.forEach((b, j) => (j === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); };
      dots.forEach((b, k) => b.addEventListener('click', () => { hold = 1; to(k); }));
      let x0 = null;
      reel.parentElement.addEventListener('pointerdown', e => { x0 = e.clientX; });
      addEventListener('pointerup', e => { if (x0 === null) return; const by = e.clientX - x0; x0 = null; if (Math.abs(by) > 50) { hold = 1; to(i + (by < 0 ? 1 : -1)); } });
      addEventListener('pointercancel', () => { x0 = null; });
      setInterval(() => {
        const im = $('img', reel.children[(i + 1) % dots.length]), r = reel.getBoundingClientRect();
        if (hold || d.hidden || r.top > innerHeight * 1.5 || r.bottom < 0) return;
        if (loaded(im)) to(i + 1); else warm(im);
      }, 4000);
    }
  }

  /* 15 Gallery ------------------------------------------------------------ */
  const shots = $$('.shot');
  if (shots.length) {
    const wall = $('.shots'), seen = () => shots.filter(s => !s.hidden);
    /* Deal the photos out: each one goes to the column that is shortest so far. The stylesheet evens out the rest. */
    const deal = () => {
      const cols = Array.from({ length: wide.matches ? 3 : 2 }, () => ({ el: d.createElement('div'), tall: 0 }));
      cols.forEach(c => { c.el.className = 'shots__c'; });
      seen().forEach(s => {
        const im = $('img', s), w = im.getAttribute('width'), h = im.getAttribute('height'), c = cols.reduce((a, b) => (b.tall < a.tall ? b : a));
        s.style.setProperty('--ar', `${w}/${h}`);
        c.el.append(s); c.tall += h / w + 0.05;
      });
      wall.classList.add('is-dealt');
      wall.replaceChildren(...cols.map(c => c.el));
    };
    deal();
    wide.addEventListener('change', deal);
    $$('.picks button').forEach(b => b.addEventListener('click', () => {
      $$('.picks button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      shots.forEach(s => { s.hidden = b.dataset.kind !== 'all' && s.dataset.kind !== b.dataset.kind; });
      deal();
    }));
    const lb = d.createElement('div');
    lb.className = 'lb dark'; lb.hidden = true;
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = '<figure><img alt="" draggable="false"></figure><p aria-live="polite"></p><button type="button" class="lb__x" aria-label="Close"><i></i><i></i></button><button type="button" class="lb__p" aria-label="Previous photo"><i class="arr arr--l arr--back"></i></button><button type="button" class="lb__n" aria-label="Next photo"><i class="arr arr--l"></i></button>';
    d.body.append(lb);
    let at = 0, from = null;
    const view = k => { const l = seen(); at = (k + l.length) % l.length; const im = $('img', l[at]), big = $('img', lb); big.src = im.dataset.full || im.currentSrc || im.src; big.alt = im.alt; $('p', lb).textContent = im.alt; };
    const shut = () => { lb.classList.remove('is-on'); alone(lb, false); setTimeout(() => { lb.hidden = true; }, 300); if (from) from.focus({ preventScroll: true }); };
    shots.forEach(s => s.addEventListener('click', () => {
      from = s; view(seen().indexOf(s)); lb.hidden = false; lb.getBoundingClientRect(); lb.classList.add('is-on'); alone(lb, true);
      $('.lb__x', lb).focus({ preventScroll: true });
    }));
    $('.lb__x', lb).addEventListener('click', shut);
    $('.lb__n', lb).addEventListener('click', () => view(at + 1));
    $('.lb__p', lb).addEventListener('click', () => view(at - 1));
    $('figure', lb).addEventListener('click', e => { if (e.target.tagName !== 'IMG') shut(); });
    addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') shut(); if (e.key === 'ArrowRight') view(at + 1); if (e.key === 'ArrowLeft') view(at - 1); });
    let sx = null;
    lb.addEventListener('pointerdown', e => { sx = e.clientX; });
    lb.addEventListener('pointercancel', () => { sx = null; });
    lb.addEventListener('pointerup', e => { if (sx === null) return; const by = e.clientX - sx; sx = null; if (Math.abs(by) > 50) view(at + (by < 0 ? 1 : -1)); });
  }

  /* 16 Lists and calendars -------------------------------------------------
        A browser draws its own drop-downs, whatever the site looks like. So every <select> and date box
        gets a button and a panel in the look of the site. The real field stays in the form, out of sight,
        and still holds the value: the forms below read it as usual, and without JavaScript it is simply shown. */
  const fillTrips = sel => {
    const g = (label, kind) => `<optgroup label="${label}">${TV.trips.filter(t => t.where === kind).map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</optgroup>`;
    sel.innerHTML = `<option value="">${esc(sel.dataset.first || 'Not sure yet')}</option>${g('Ghana', 'ghana')}${g('Abroad', 'abroad')}<option value="private">A private trip</option>`;
  };
  $$('select[data-trip-list]').forEach(fillTrips);
  const fields = $$('.book__f select,.book__f input,.f select,.f input[type="date"]');
  const face = el => el.face || el;
  const show = el => {
    if (!el.face) return;
    $('span', el.face).textContent = el.tagName === 'SELECT' ? el.selectedOptions[0].textContent : el.value ? nice(el.value) : 'Pick a date';
    el.face.classList.toggle('is-empty', !el.value);
  };
  if (fields.length) {
    const phone = matchMedia('(max-width:809.98px),(max-height:559.98px)');
    const pop = d.createElement('div');
    pop.className = 'pop'; pop.hidden = true;
    pop.innerHTML = '<div class="pop__veil"></div><div class="pop__box" role="dialog" aria-modal="true"><div class="pop__top"><p class="t6"></p><button type="button" class="pop__x" aria-label="Close"><i></i><i></i></button></div><div class="pop__in"></div></div>';
    d.body.append(pop);
    const box = $('.pop__box', pop), inner = $('.pop__in', pop);
    let at = null, view = null, timer = 0;

    const shut = back => {
      if (!at) return;
      const b = at.face;
      at = null; view = null;
      b.setAttribute('aria-expanded', 'false');
      pop.classList.remove('is-on');
      if (pop.classList.contains('is-sheet')) alone(pop, false);
      if (back) b.focus({ preventScroll: true });
      timer = setTimeout(() => { pop.hidden = true; inner.textContent = ''; }, 300);
    };
    const take = v => {
      const el = at;
      el.value = v; show(el); shut(true);
      ['input', 'change'].forEach(n => el.dispatchEvent(new Event(n, { bubbles: true })));
    };

    /* a. A list. Trips stand in two columns, each with the day it leaves next. */
    const list = sel => {
      const trips = sel.hasAttribute('data-trip-list'), left = o => (trips ? nextFor(o.value) : null);
      const row = o => `<div class="opt" role="option" tabindex="-1" data-v="${esc(o.value)}" aria-selected="${o.selected && !(sel.dataset.none && !o.value)}"><b>${esc(o.value ? o.textContent : sel.dataset.none || o.textContent)}</b>${left(o) ? `<small>${esc(nice(left(o).start, { day: 'numeric', month: 'short' }))}</small>` : ''}</div>`;
      const loose = Array.from(sel.children).filter(o => o.tagName === 'OPTION').sort((a, b) => (a.value ? 0 : 1) - (b.value ? 0 : 1) || a.index - b.index);
      const groups = $$('optgroup', sel).map((g, k) => { const o = Array.from(g.children); return `<div><div role="group" aria-labelledby="pop-g${k}"><p class="list__h"><span id="pop-g${k}">${esc(g.label)}</span>${o.some(left) ? '<small class="cap">Next date</small>' : ''}</p>${o.map(row).join('')}</div>`; });
      inner.innerHTML = `<div class="list${groups.length ? ' list--2' : ''}" role="listbox" tabindex="-1" aria-label="${esc(sel.labels.length ? sel.labels[0].textContent : box.getAttribute('aria-label'))}">${groups.length ? `${groups.join('</div>')}<div class="list__more">${loose.map(row).join('')}</div></div>` : (trips ? loose : Array.from(sel.options)).map(row).join('')}</div>`;
      const opts = $$('.opt', inner), go = k => opts[(k + opts.length) % opts.length].focus();
      let word = '', wait = 0;
      return {
        first: opts.find(o => o.getAttribute('aria-selected') === 'true') || $('.list', inner),
        click: e => { const o = e.target.closest('.opt'); if (o) take(o.dataset.v); },
        over: e => { const o = e.target.closest('.opt'); if (o && e.pointerType === 'mouse') o.focus({ preventScroll: true }); },
        key: e => {
          const now_ = d.activeElement, k = opts.indexOf(now_);
          if (e.key === 'Tab') { shut(true); return; }
          if (e.key === 'ArrowDown') go(k + 1);
          else if (e.key === 'ArrowUp') go(k < 0 ? -1 : k - 1);
          else if (e.key === 'Home') go(0);
          else if (e.key === 'End') go(-1);
          else if (/^Arrow/.test(e.key) && k < 0) go(0);
          else if (/^Arrow/.test(e.key)) {
            const r = now_.getBoundingClientRect(), side = opts.filter(o => { const x = o.getBoundingClientRect().left; return e.key === 'ArrowRight' ? x > r.left + 9 : x < r.left - 9; });
            side.sort((a, b) => Math.abs(a.getBoundingClientRect().top - r.top) - Math.abs(b.getBoundingClientRect().top - r.top));
            if (side[0]) side[0].focus();
          } else if (k > -1 && (e.key === 'Enter' || (e.key === ' ' && !word))) take(now_.dataset.v);
          else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            word += e.key.toLowerCase(); clearTimeout(wait); wait = setTimeout(() => { word = ''; }, 700);
            const from = word.length > 1 ? k : k + 1, hit = opts.slice(Math.max(0, from)).concat(opts).find(o => o.textContent.toLowerCase().startsWith(word));
            if (hit) hit.focus();
          } else return;
          e.preventDefault();
        }
      };
    };

    /* b. A calendar, Monday first. For the first day a dot marks when a trip leaves (only the chosen trip, once there is one).
          For the last day the stay is tinted and counted. */
    const month = el => {
      const E = el.form.elements, first = el.name === 'from', other = first ? E.to : E.from, id = E.trip.value, min = el.min, trips = {};
      if (first) coming.forEach(x => { if (!id || x.trip === id) trips[x.start] = trips[x.start] ? `${trips[x.start]}, ${x.title}` : x.title; });
      const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      inner.innerHTML = `<div class="cal"><div class="cal__top"><button type="button" data-by="-1" aria-label="Previous month"><i class="arr arr--m arr--back"></i></button><p class="t7" aria-live="polite"></p><button type="button" data-by="1" aria-label="Next month"><i class="arr arr--m"></i></button></div>
        <table><thead><tr>${week.map(w => `<th scope="col" abbr="${w}">${w.slice(0, 2)}</th>`).join('')}</tr></thead><tbody></tbody></table>
        <div class="cal__end"><p></p>${el.value ? '<button type="button" data-clear>Clear</button>' : ''}</div></div>`;
      const days = $('tbody', inner), back = $('[data-by="-1"]', inner), foot = $('.cal__end p', inner);
      let on = el.value || min;
      const dayOf = s => $(`[data-day="${s}"]`, days);
      const paint = s => {
        const mine = s || el.value, a = first ? mine : other.value, b = first ? other.value : mine, here = Object.keys(trips).filter(x => x.slice(0, 7) === on.slice(0, 7));
        $$('td', days).forEach(t => { const v = t.dataset.s || ''; t.className = v && a && b && a < b && v >= a && v <= b ? (v === a ? 'is-in is-a' : v === b ? 'is-in is-b' : 'is-in') : ''; });
        const n = !first && a && b ? Math.round((asDate(b) - asDate(a)) / 864e5) + 1 : 0, short = { day: 'numeric', month: 'short' };
        foot.className = here.length ? 'has-dot' : '';
        foot.textContent = first ? (s && trips[s]) || (here.length > 1 ? 'A trip leaves on these days' : here.length ? `A trip leaves on ${nice(here[0], short)}` : 'Pick any day that suits you')
          : n > 1 ? `${nice(a, short)} to ${nice(b, short)}, ${n} days` : n ? 'One day' : 'Pick your last day';
      };
      const draw = way => {
        const c = asDate(on), y = c.getFullYear(), m = c.getMonth(), gap = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
        $('.cal__top p', inner).textContent = c.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
        let out = '';
        for (let k = 0; k < 42; k += 1) {
          const x = k - gap + 1, s = x > 0 && x <= n ? isoOf(new Date(y, m, x)) : '';
          out += `${k % 7 ? '' : '<tr>'}${s ? `<td data-s="${s}"><button type="button" data-day="${s}" tabindex="${s === on ? 0 : -1}" class="${trips[s] ? 'has-dot' : ''}${s === el.value || s === other.value ? ' is-on' : ''}"${s < min ? ' disabled' : ''}${s === isoOf(today) ? ' aria-current="date"' : ''} aria-pressed="${s === el.value}" aria-label="${esc(nice(s, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (trips[s] ? `, ${trips[s]}` : ''))}">${x}</button></td>` : '<td></td>'}${k % 7 === 6 ? '</tr>' : ''}`;
        }
        days.innerHTML = out;
        days.className = way ? (way > 0 ? 'is-next' : 'is-prev') : '';
        const stop = isoOf(new Date(y, m, 0)) < min;
        if (stop && d.activeElement === back) dayOf(on).focus({ preventScroll: true });
        back.disabled = stop;
        paint();
      };
      const turn = by => { const c = asDate(on), last = new Date(c.getFullYear(), c.getMonth() + by + 1, 0), to = isoOf(new Date(last.getFullYear(), last.getMonth(), Math.min(c.getDate(), last.getDate()))); on = to < min ? min : to; draw(by); };
      const walk = by => { const c = asDate(on), to = isoOf(new Date(c.getFullYear(), c.getMonth(), c.getDate() + by)), was = on; on = to < min ? min : to; if (on.slice(0, 7) !== was.slice(0, 7)) draw(by); else { dayOf(was).tabIndex = -1; dayOf(on).tabIndex = 0; } };
      draw();
      return {
        first: dayOf(on),
        click: e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.day) take(b.dataset.day); else if (b.dataset.by) turn(Number(b.dataset.by)); else take(''); },
        over: e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('[data-day]:enabled'); paint(b ? b.dataset.day : ''); },
        key: e => {
          if (e.key === 'Tab') {
            const f = $$('button:enabled', box).filter(b => b.tabIndex === 0 && b.offsetParent), k = f.indexOf(d.activeElement);
            f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus({ preventScroll: true });
          } else {
            const wd = (asDate(on).getDay() + 6) % 7, by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -wd, End: 6 - wd }[e.key];
            if (by === undefined && !/^Page/.test(e.key)) return;
            if (by === undefined) turn(e.key === 'PageUp' ? -1 : 1); else walk(by);
            dayOf(on).focus({ preventScroll: true }); paint(on);
          }
          e.preventDefault();
        }
      };
    };

    /* c. Where it opens: under the field, above it when that is where the room is, and from the bottom edge on a phone */
    const place = pull => {
      if (!at || pop.classList.contains('is-sheet')) return;
      const r = (at.closest('.book__f') || at.face).getBoundingClientRect(), edge = at.form.getBoundingClientRect(), own = at.face.getBoundingClientRect();
      const need = at.tagName !== 'SELECT' ? 344 : at.hasAttribute('data-trip-list') ? 680 : 250, bar = head ? head.getBoundingClientRect().bottom : 0;
      pop.style.width = `${Math.min(innerWidth - 40, at.tagName === 'SELECT' ? Math.max(need, own.width) : need)}px`;
      const w = pop.offsetWidth, h = pop.offsetHeight + 12, x = clamp(own.left, edge.left, Math.max(edge.left, edge.right - w)), under = innerHeight - r.bottom, up = h + 12 > under && h + 12 <= r.top - bar;
      pop.style.left = `${x + scrollX}px`;
      pop.style.top = `${(up ? r.top - h : r.bottom + 12) + scrollY}px`;
      pop.classList.toggle('is-up', up);
      if (pull && !up && h + 16 > under) scrollBy({ top: Math.min(h + 16 - under, r.top - bar - 12), behavior: calm ? 'auto' : 'smooth' });
    };
    const open = el => {
      shut();
      clearTimeout(timer);
      const isList = el.tagName === 'SELECT', small = phone.matches, name = el.face.labels[0].textContent;
      $('p', box).textContent = name; box.setAttribute('aria-label', name);
      pop.className = `pop pop--${isList ? 'list' : 'cal'}${small ? ' is-sheet' : ''}`;
      pop.removeAttribute('style'); pop.hidden = false;
      at = el; view = isList ? list(el) : month(el);
      el.face.setAttribute('aria-expanded', 'true');
      if (small) alone(pop, true); else place(true);
      pop.getBoundingClientRect();
      pop.classList.add('is-on');
      view.first.focus({ preventScroll: true });
      inner.scrollTop = Math.max(0, view.first.offsetTop - inner.clientHeight / 2);
    };

    fields.forEach(el => {
      const b = d.createElement('button'), label = el.labels[0], date = el.type === 'date' && el.closest('.f');
      label.id = `${el.id}-name`;
      b.type = 'button'; b.id = `${el.id}-pick`; b.className = `pick${date ? ' pick--date' : ''}`;
      b.innerHTML = `<span id="${el.id}-now"></span>${date ? icon.cal : '<svg viewBox="0 0 12 7" fill="none" stroke="currentColor" aria-hidden="true"><path d="m1 .8 5 5 5-5"/></svg>'}`;
      [['aria-haspopup', 'dialog'], ['aria-expanded', 'false'], ['aria-labelledby', `${label.id} ${el.id}-now`]].forEach(a => b.setAttribute(...a));
      if (el.hasAttribute('aria-describedby')) b.setAttribute('aria-describedby', el.getAttribute('aria-describedby'));
      el.after(b); el.hidden = true; el.face = b; label.htmlFor = b.id; el.form.noValidate = true;
      b.addEventListener('click', () => { if (at === el) shut(true); else open(el); });
      b.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(el); } });
      show(el);
    });
    inner.addEventListener('click', e => view && view.click(e));
    inner.addEventListener('pointerover', e => view && view.over(e));
    inner.addEventListener('pointerleave', e => { if (view && at.tagName !== 'SELECT') view.over(e); });
    pop.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); shut(true); } else if (view) view.key(e); });
    $('.pop__x', pop).addEventListener('click', () => shut(true));
    $('.pop__veil', pop).addEventListener('click', () => shut(true));
    d.addEventListener('pointerdown', e => { if (at && !pop.contains(e.target) && !(at.closest('.book__f,.f') || at.face).contains(e.target)) shut(); });
    addEventListener('resize', () => place());
    phone.addEventListener('change', () => shut());
    addEventListener('pageshow', () => { shut(); fields.forEach(show); });
  }

  /* 17 Forms: nothing is stored here. They open WhatsApp or email with the
        message already written, and the traveller presses send. -------------- */
  const waLink = text => `https://wa.me/${TV.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  const oneDay = id => { const t = tripById(id); return !!t && t.where === 'ghana'; };
  /* The day a trip leaves fills itself in, and changes with the trip, until the traveller picks a day of their own */
  const linkDates = f => {
    const a = f.elements.from, b = f.elements.to, t = f.elements.trip, min = isoOf(today);
    if (!a || !b) return;
    a.min = min; b.min = min;
    a.addEventListener('change', () => { f.dataset.own = a.value; b.min = a.value || min; if (b.value && b.value < b.min) { b.value = b.min; show(b); } });
    b.addEventListener('change', () => { if (b.value) f.dataset.own = b.value; });
    if (t) t.addEventListener('change', () => {
      const nx = nextFor(t.value);
      if (!f.dataset.own) { a.value = nx ? nx.start : ''; b.min = a.value || min; b.value = nx && oneDay(t.value) ? nx.start : ''; show(a); show(b); }
      hint(f);
    });
  };
  const hint = f => {
    const box = $('[data-hint]', f); if (!box) return;
    const t = tripById(f.elements.trip.value), nx = t && nextFor(t.id);
    box.hidden = !t;
    if (t) box.textContent = nx ? `Next date: ${nice(nx.start)}. ${nx.price}${nx.deposit ? `, deposit ${nx.deposit}` : ''}.${nx.pickup ? ` Pickup: ${nx.pickup}, ${nx.time}.` : ''}` : `No fixed date yet. ${t.price}${t.priceNote ? ` (${t.priceNote})` : ''}. Tell us when you would like to go.`;
  };

  const quick = $('form[data-quick]');
  if (quick) {
    linkDates(quick);
    quick.addEventListener('submit', e => {
      e.preventDefault();
      const q = new URLSearchParams();
      ['trip', 'from', 'to', 'guests'].forEach(k => { const v = quick.elements[k].value; if (v) q.set(k, v); });
      location.href = `plan.html${q.toString() ? '?' + q : ''}#request`;
    });
  }

  $$('form[data-ask]').forEach(f => {
    linkDates(f);
    const q = new URLSearchParams(location.search);
    ['trip', 'from', 'to', 'guests'].forEach(k => { const v = q.get(k), el = f.elements[k]; if (v && el && (el.tagName !== 'SELECT' || $$('option', el).some(o => o.value === v))) el.value = v; });
    if (q.get('from') && !f.elements.to.value && oneDay(q.get('trip'))) f.elements.to.value = q.get('from');
    const nx = nextFor(f.elements.trip.value);
    if (f.elements.from.value && !(nx && nx.start === f.elements.from.value)) f.dataset.own = f.elements.from.value;
    f.elements.to.min = f.elements.from.value || f.elements.to.min;
    fields.forEach(show); hint(f);
    const bad = (el, on) => { el.closest('.f').classList.toggle('is-bad', on); face(el).setAttribute('aria-invalid', String(on)); return on; };
    const check = () => {
      const E = f.elements, wrong = [];
      if (bad(E.name, !E.name.value.trim())) wrong.push(E.name);
      if (bad(E.email, !!E.email.value.trim() && !/^\S+@\S+\.\S+$/.test(E.email.value.trim()))) wrong.push(E.email);
      if (bad(E.phone, E.phone.value.replace(/\D/g, '').length < 9)) wrong.push(E.phone);
      if (bad(E.to, !!(E.from.value && E.to.value && E.to.value < E.from.value))) wrong.push(E.to);
      return wrong;
    };
    const text = () => {
      const E = f.elements, t = tripById(E.trip.value), L = ['Hello Trips & Vibes, I would like to plan a trip.', ''];
      const add = (k, v) => { if (v) L.push(`${k}: ${v}`); };
      add('Trip', t ? t.name : E.trip.value === 'private' ? 'A private trip' : 'Not sure yet');
      add('Arriving', E.from.value && nice(E.from.value)); add('Departing', E.to.value && nice(E.to.value)); add('Guests', E.guests.value);
      add('Name', E.name.value.trim()); add('Phone', E.phone.value.trim()); add('Email', E.email.value.trim());
      if (E.message.value.trim()) L.push('', E.message.value.trim());
      return L.join('\n');
    };
    const ok = $('.form__ok', f);
    const send = how => {
      const wrong = check();
      if (wrong.length) { face(wrong[0]).focus(); return; }
      const url = how === 'mail' ? `mailto:${TV.contact.email}?subject=${encodeURIComponent('Trip request from ' + f.elements.name.value.trim())}&body=${encodeURIComponent(text())}` : waLink(text());
      ok.hidden = false;
      ok.innerHTML = how === 'mail' ? `Your email app should be open with the request written out. Press send there and we will reply. Nothing opened? Write to <a class="lnk" href="${esc(url)}">${esc(TV.contact.email)}</a>.`
        : `WhatsApp should be open with your request written out. Press send there and we will reply. Nothing opened? <a class="lnk" href="${esc(url)}" target="_blank" rel="noopener">Open WhatsApp</a>`;
      if (how === 'mail') location.href = url; else window.open(url, '_blank', 'noopener');
      ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: 'nearest' });
    };
    f.addEventListener('submit', e => { e.preventDefault(); send('wa'); });
    const mail = $('[data-by-mail]', f); if (mail) mail.addEventListener('click', () => send('mail'));
    f.addEventListener('input', e => { const w = e.target.closest('.f.is-bad'); if (w) { w.classList.remove('is-bad'); face(e.target).setAttribute('aria-invalid', 'false'); } });
  });

  $$('form[data-list]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const el = f.elements.email, v = el.value.trim();
    const good = /^\S+@\S+\.\S+$/.test(v), note = $('[data-note]', f.parentElement);
    el.setAttribute('aria-invalid', String(!good));
    note.textContent = good ? 'WhatsApp should be open. Press send and you are on the list.' : 'Please type a full email address first.';
    if (good) window.open(waLink(`Hello Trips & Vibes, please add me to your trip list. My email is ${v}`), '_blank', 'noopener'); else el.focus();
  }));

  /* 18 Page change for browsers (and double-clicked files) without view
        transitions: the next page still wipes in from the right. ------------- */
  if (!('onpagereveal' in window && location.protocol !== 'file:')) {
    d.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      if (/\.html(\?|#|$)/.test(a.getAttribute('href')) && a.pathname !== location.pathname) { try { sessionStorage.setItem('tv-wipe', '1'); } catch (x) { /* private mode */ } }
    });
  }
  if (root.classList.contains('is-wiping')) setTimeout(() => root.classList.remove('is-wiping'), 460);

  const y = $('[data-year]'); if (y) y.textContent = now.getFullYear();
  watch(d);
  scrollMotion(d);
  wake();
  root.classList.add('is-ready');
})();
