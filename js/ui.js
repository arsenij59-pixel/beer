import { $, $$, reduceMotion, cookies, storage } from './utils.js';
import { getCurrentUser } from './auth.js';
import { getCartCount } from './cart.js';
import { t } from './i18n.js';
import { BEERS } from './data.js';
import { addToCart } from './cart.js';

/* ========== STICKY HEADER ========== */
export function initStickyHeader() {
  const header = $('#header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ========== MOBILE MENU ========== */
export function initMobileMenu() {
  const burger = $('#burger');
  const nav = $('#nav');
  if (!burger || !nav) return;
  const close = () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  $$('#nav a').forEach(a => a.addEventListener('click', close));
  window.addEventListener('resize', () => { if (window.innerWidth >= 1000) close(); });
}

/* ========== REVEAL ========== */
export function initReveal() {
  const items = $$('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el, i) => {
    el.style.setProperty('--delay', `${Math.min(i * 60, 300)}ms`);
    io.observe(el);
  });
}

/* ========== COUNTDOWN ========== */
export function initCountdown() {
  const el = $('#countdown');
  if (!el) return;
  const h = el.querySelector('[data-unit="h"]');
  const m = el.querySelector('[data-unit="m"]');
  const s = el.querySelector('[data-unit="s"]');
  if (!h || !m || !s) return;

  const tick = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    const diff = Math.max(0, end - now);
    h.textContent = String(Math.floor(diff / 3_600_000)).padStart(2, '0');
    m.textContent = String(Math.floor((diff % 3_600_000) / 60_000)).padStart(2, '0');
    s.textContent = String(Math.floor((diff % 60_000) / 1000)).padStart(2, '0');
  };
  tick();
  setInterval(tick, 1000);
}

/* ========== AGE GATE ========== */
const AGE_COOKIE = 'kran_age_ok';

export function initAgeGate() {
  const el = $('#age-gate');
  if (!el) return;

  const isOk = cookies.get(AGE_COOKIE) === '1';
  if (isOk) {
    el.removeAttribute('aria-hidden');
    el.hidden = true;
    return;
  }

  el.hidden = false;
  el.setAttribute('aria-hidden', 'false');
  el.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  el.querySelector('[data-age-yes]')?.addEventListener('click', () => {
    cookies.set(AGE_COOKIE, '1', 30);
    closeAgeGate(el);
  });
  el.querySelector('[data-age-no]')?.addEventListener('click', () => {
    window.location.href = 'https://www.google.com';
  });
}

function closeAgeGate(el) {
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(() => { el.hidden = true; }, 300);
}

/* ========== AUTH UI ========== */
export function updateAuthUI() {
  const link = $('#header-account');
  if (!link) return;
  const user = getCurrentUser();
  const label = link.querySelector('span[data-i18n], span');
  if (user) {
    if (label) label.textContent = user.name.split(' ')[0] || user.name;
    link.setAttribute('aria-label', `Кабинет: ${user.name}`);
  } else if (label) {
    label.textContent = t('header.login');
  }
}

/* ========== CART BADGE ========== */
export function updateCartBadge() {
  const badge = $('#cart-count');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = String(count);
  badge.hidden = count === 0;
}

/* ========== ADD-TO-CART DELEGATION ========== */
export function initAddToCart() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn) return;
    e.preventDefault();
    const beerId = btn.dataset.addToCart;
    if (!BEERS.find(b => b.id === beerId)) return;
    addToCart(beerId, 1, 1);
    updateCartBadge();
    btn.textContent = '✓ Добавлено';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'В корзину';
      btn.disabled = false;
    }, 1400);
  });
}
