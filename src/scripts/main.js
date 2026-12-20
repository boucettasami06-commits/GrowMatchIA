/* ==========================================================================
   Madriz — interactions
   Léger, sans dépendance : en-tête, menu mobile, révélations, parallaxe,
   réservation, horaires du jour, carrousel, lightbox, vidéo, carte.
   ========================================================================== */

const root = document.documentElement;
const motionOK = root.classList.contains('js-motion');
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ---------- Titres découpés en mots (révélation typographique) ---------- */
function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const parts = child.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          outer.className = 'split-word';
          const inner = document.createElement('span');
          inner.textContent = p;
          inner.style.setProperty('--i', i++);
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') {
        walk(child);
      }
    });
  };
  walk(el);
  el.classList.add('is-split');
}
$$('[data-split]').forEach((el) => (motionOK ? splitWords(el) : el.classList.add('is-split')));

/* ---------- Révélations au défilement ---------- */
const revealables = $$('[data-reveal], [data-split]');
if (motionOK && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

/* ---------- Images : apparition progressive ---------- */
$$('.img[data-ph] img').forEach((img) => {
  const done = () => img.closest('.img').classList.add('is-loaded');
  if (img.complete && img.naturalWidth) done();
  else img.addEventListener('load', done, { once: true });
});

/* ---------- En-tête : transparent → sombre, masqué en descente ---------- */
const header = $('[data-header]');
const floatBtn = $('[data-reserve-float]');
let lastY = window.scrollY;
let ticking = false;
const parallaxEls = motionOK ? $$('[data-parallax]') : [];

function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 40);
  const goingDown = y > lastY && y > window.innerHeight * 0.9;
  if (!document.body.classList.contains('menu-open')) header?.classList.toggle('is-hidden', goingDown);
  floatBtn?.classList.toggle('is-visible', y > window.innerHeight * 0.85);
  lastY = y;

  // Parallaxe subtile
  const vh = window.innerHeight;
  parallaxEls.forEach((el) => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    const speed = parseFloat(el.dataset.parallax) || 0.1;
    const offset = (r.top + r.height / 2 - vh / 2) * -speed;
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
window.addEventListener('resize', () => requestAnimationFrame(onScroll));
onScroll();

/* ---------- Menu mobile ---------- */
const toggle = $('[data-menu-toggle]');
const mobileNav = $('[data-mobile-nav]');
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  if (mobileNav) mobileNav.inert = !open;
  if (open) header?.classList.remove('is-hidden');
}
toggle?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
mobileNav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); toggle?.focus(); } });
window.matchMedia('(min-width: 1081px)').addEventListener('change', (m) => m.matches && setMenu(false));

/* ---------- Réservation : panneau des canaux réels ---------- */
const dialog = $('[data-reserve-dialog]');
$$('[data-reserve]').forEach((btn) =>
  btn.addEventListener('click', () => {
    setMenu(false);
    if (dialog?.showModal) dialog.showModal();
    else window.location.href = dialog?.dataset.fallback || '/contact/';
  })
);
$('[data-reserve-close]')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

/* ---------- Horaires : jour courant (heure de Suisse) ---------- */
try {
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'Europe/Zurich' }).format(new Date());
  $$('[data-hours] [data-days]').forEach((row) => row.classList.toggle('is-today', row.dataset.days.split(',').includes(today)));
} catch (_) { /* navigateurs anciens : sans indication */ }

/* ---------- Adresse : itinéraire dans Plans (iPhone, iPad, Mac), sinon Google Maps ---------- */
if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) {
  document.querySelectorAll('[data-directions]').forEach((a) => { a.href = a.dataset.directions; });
}

/* ---------- Carrousel horizontal (glisser + boutons) ---------- */
$$('[data-rail]').forEach((wrap) => {
  const track = $('[data-rail-track]', wrap);
  const prev = $('[data-rail-prev]', wrap);
  const next = $('[data-rail-next]', wrap);
  const progress = $('[data-rail-progress]', wrap);
  const step = () => (track.querySelector(':scope > *')?.getBoundingClientRect().width || 300) + 24;
  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const p = max > 0 ? track.scrollLeft / max : 0;
    if (progress) progress.style.transform = `scaleX(${Math.max(0.08, p)})`;
    if (prev) prev.disabled = track.scrollLeft < 4;
    if (next) next.disabled = track.scrollLeft > max - 4;
  };
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
  // Glisser à la souris (desktop)
  let down = false, startX = 0, startL = 0, moved = false;
  // l'état « glisser » ne démarre qu'après un vrai déplacement : un simple clic ouvre la photo
  track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; startX = e.clientX; startL = track.scrollLeft; });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('is-dragging'); }
    if (moved) track.scrollLeft = startL - dx;
  });
  window.addEventListener('pointerup', () => { down = false; track.classList.remove('is-dragging'); });
  track.addEventListener('dragstart', (e) => e.preventDefault()); // pas de « glisser l'image » natif (Safari)
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
});

/* ---------- Lightbox de galerie ---------- */
const lb = $('[data-lightbox]');
if (lb) {
  const img = $('img', lb);
  const cap = $('[data-lb-caption]', lb);
  const count = $('[data-lb-count]', lb);
  let items = [];
  let index = 0;
  let lastFocus = null;
  const show = (i) => {
    index = (i + items.length) % items.length;
    const it = items[index];
    img.classList.add('is-changing');
    const pre = new Image();
    pre.onload = () => { img.src = it.dataset.full; img.alt = it.dataset.alt || ''; img.classList.remove('is-changing'); };
    pre.src = it.dataset.full;
    cap.textContent = it.dataset.caption || '';
    count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  };
  const open = (trigger) => {
    const group = trigger.closest('[data-gallery]');
    items = $$('[data-lb-item]', group).filter((el) => el.offsetParent !== null);
    lastFocus = trigger;
    lb.classList.add('is-open');
    lb.removeAttribute('inert');
    document.body.style.overflow = 'hidden';
    show(items.indexOf(trigger));
    $('[data-lb-close]', lb).focus();
  };
  const close = () => { lb.classList.remove('is-open'); lb.setAttribute('inert', ''); document.body.style.overflow = ''; lastFocus?.focus(); };
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-lb-item]'); if (t) { e.preventDefault(); open(t); } });
  $('[data-lb-close]', lb).addEventListener('click', close);
  $('[data-lb-prev]', lb).addEventListener('click', () => show(index - 1));
  $('[data-lb-next]', lb).addEventListener('click', () => show(index + 1));
  lb.addEventListener('click', (e) => { if (e.target.matches('.lb-stage')) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1)); });
}

/* ---------- Filtres de galerie ---------- */
$$('[data-filter-group]').forEach((group) => {
  const target = document.getElementById(group.dataset.filterGroup);
  $$('[data-filter]', group).forEach((btn) =>
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      $$('[data-filter]', group).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      $$('[data-cat]', target).forEach((el) => {
        const show = f === 'all' || el.dataset.cat === f;
        el.hidden = !show;
      });
    })
  );
});

/* ---------- Grand carrousel de la galerie ---------- */
$$('[data-showcase]').forEach((sc) => {
  const slides = $$('[data-sc-slide]', sc);
  const thumbs = $$('[data-sc-thumb]', sc);
  const cur = $('[data-sc-current]', sc);
  const tot = $('[data-sc-total]', sc);
  const cap = $('[data-sc-caption]', sc);
  const cat = $('[data-sc-cat]', sc);
  const bar = $('[data-sc-progress]', sc);
  const playBtn = $('[data-sc-play]', sc);
  const thumbsBox = $('[data-sc-thumbs]', sc);
  const DURATION = 6000;
  const pad = (n) => String(n).padStart(2, '0');
  let list = slides.map((_, i) => i); // indices visibles (selon le filtre)
  let pos = 0; // position dans list
  let playing = motionOK;
  let hold = false; // survol / focus
  let t0 = 0, elapsed = 0, raf = 0;

  const load = (i) => {
    const s = slides[i];
    if (!s || s.dataset.loaded) return;
    $$('source', s).forEach((src) => { if (src.dataset.srcset) src.srcset = src.dataset.srcset; });
    const img = $('img', s);
    if (img.dataset.src && !img.getAttribute('src')) img.src = img.dataset.src;
    s.dataset.loaded = '1';
  };
  const go = (p, user = false) => {
    if (!list.length) return;
    pos = (p + list.length) % list.length;
    const i = list[pos];
    slides.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', String(!on));
      $('a', s).tabIndex = on ? 0 : -1;
    });
    thumbs.forEach((t, k) => { t.classList.toggle('is-active', k === i); if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
    load(i); load(list[(pos + 1) % list.length]); load(list[(pos - 1 + list.length) % list.length]);
    cur.textContent = pad(pos + 1);
    tot.textContent = pad(list.length);
    cap.textContent = slides[i].dataset.caption || '';
    cat.textContent = slides[i].dataset.catlabel || '';
    const th = thumbs[i];
    if (th) thumbsBox.scrollTo({ left: th.offsetLeft - thumbsBox.clientWidth / 2 + th.clientWidth / 2, behavior: motionOK ? 'smooth' : 'auto' });
    elapsed = 0; t0 = performance.now();
    if (user) bar.style.transform = 'scaleX(0)';
  };
  const tick = (now) => {
    if (playing && !hold && !document.hidden) {
      elapsed += now - t0;
      if (elapsed >= DURATION) go(pos + 1);
    }
    t0 = now;
    bar.style.transform = `scaleX(${Math.min(elapsed / DURATION, 1)})`;
    raf = requestAnimationFrame(tick);
  };
  const setPlaying = (v) => {
    playing = v;
    sc.classList.toggle('is-paused', !v);
    playBtn.setAttribute('aria-label', v ? playBtn.dataset.labelPause : playBtn.dataset.labelPlay);
  };

  $('[data-sc-prev]', sc).addEventListener('click', () => go(pos - 1, true));
  $('[data-sc-next]', sc).addEventListener('click', () => go(pos + 1, true));
  thumbs.forEach((t, k) => t.addEventListener('click', () => { const p = list.indexOf(k); if (p > -1) go(p, true); }));
  playBtn.addEventListener('click', () => setPlaying(!playing));
  $('[data-sc-full]', sc).addEventListener('click', () => $('.sc-slide.is-active a', sc)?.click());
  sc.addEventListener('mouseenter', () => (hold = true));
  sc.addEventListener('mouseleave', () => (hold = false));
  sc.addEventListener('focusin', () => (hold = true));
  sc.addEventListener('focusout', () => (hold = false));
  sc.addEventListener('keydown', (e) => {
    if (document.querySelector('[data-lightbox].is-open')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(pos - 1, true); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(pos + 1, true); }
  });
  let sx = 0, sy = 0;
  const stage = $('.sc-stage', sc);
  stage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(pos + (dx < 0 ? 1 : -1), true);
  });

  // suit les filtres de la galerie
  const group = sc.dataset.filterSource && document.querySelector(`[data-filter-group="${sc.dataset.filterSource}"]`);
  if (group) $$('[data-filter]', group).forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    list = slides.map((s, i) => (f === 'all' || s.dataset.cat === f ? i : -1)).filter((i) => i > -1);
    slides.forEach((s, i) => (s.hidden = !list.includes(i)));
    thumbs.forEach((t, i) => (t.hidden = !list.includes(i)));
    go(0, true);
  }));

  // ne tourne que lorsque le carrousel est à l'écran
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(tick); } }
    else { cancelAnimationFrame(raf); raf = 0; }
  }).observe(sc);
  setPlaying(playing);
  go(0);
});

/* ---------- Vidéo d'ambiance : lecture seulement à l'écran ---------- */
$$('[data-ambient]').forEach((video) => {
  const btn = video.parentElement.querySelector('[data-video-toggle]');
  let userPaused = !motionOK;
  if (!motionOK) video.removeAttribute('autoplay');
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !userPaused) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.25 });
  io.observe(video);
  const sync = () => btn?.setAttribute('aria-pressed', String(!video.paused));
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  btn?.addEventListener('click', () => {
    if (video.paused) { userPaused = false; video.play(); } else { userPaused = true; video.pause(); }
  });
});

/* ---------- Carte Google : chargée sur demande (vie privée & performance) ---------- */
/* Vidéo Instagram : lecteur officiel chargé seulement au clic */
$$('[data-ig]').forEach((box) => {
  $('[data-ig-load]', box)?.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = box.dataset.ig;
    iframe.title = box.dataset.igTitle || 'Instagram';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; clipboard-write';
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('scrolling', 'no');
    box.appendChild(iframe);
    box.classList.add('is-loaded');
    iframe.focus({ preventScroll: true });
  });
});
// Instagram communique la hauteur de son lecteur : on ajuste l'iframe
window.addEventListener('message', (e) => {
  if (e.origin !== 'https://www.instagram.com' || typeof e.data !== 'string') return;
  try {
    const d = JSON.parse(e.data);
    if (d.type !== 'MEASURE' || !d.details?.height) return;
    $$('[data-ig] iframe').forEach((f) => { if (f.contentWindow === e.source) f.style.height = `${d.details.height}px`; });
  } catch { /* message étranger */ }
});

$$('[data-map]').forEach((box) => {
  $('[data-map-load]', box)?.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = box.dataset.map;
    iframe.title = box.dataset.mapTitle || 'Madriz Bistro, Crans-Montana';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    box.appendChild(iframe);
    box.classList.add('is-loaded');
  });
});

/* ---------- Carte : section active dans la navigation ---------- */
const menuLinks = $$('[data-menu-link]');
if (menuLinks.length && 'IntersectionObserver' in window) {
  const map = new Map(menuLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      menuLinks.forEach((a) => a.classList.remove('is-active'));
      const link = map.get(e.target.id);
      if (link) { link.classList.add('is-active'); const bar = link.parentElement; bar.scrollTo({ left: link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2, behavior: 'smooth' }); }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
}
