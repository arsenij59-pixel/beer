import { $, $$ } from './utils.js';
import { BEERS, CATEGORIES, REVIEWS, POSTS, FAQ } from './data.js';
import { beerCard, reviewCard, postCard, categoryCard } from './templates.js';
import { initLangSwitcher } from './i18n.js';
import {
  initStickyHeader, initMobileMenu, initReveal, initCountdown,
  initAgeGate, updateAuthUI, updateCartBadge, initAddToCart
} from './ui.js';
import { validateForm, setStatus, fakeSubmit } from './forms.js';
import { t } from './i18n.js';

function renderCategories() {
  const grid = $('#categories-grid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(cat => {
    const count = BEERS.filter(b => b.type === cat.type && b.inStock).length;
    return categoryCard(cat, count);
  }).join('');
}

function renderHits() {
  const grid = $('#hits-grid');
  if (!grid) return;
  grid.innerHTML = BEERS.filter(b => b.isHit).slice(0, 6).map(beerCard).join('');
}

function renderNew() {
  const grid = $('#new-grid');
  if (!grid) return;
  grid.innerHTML = BEERS.filter(b => b.isNew).slice(0, 6).map(beerCard).join('');
}

function renderReviews() {
  const grid = $('#reviews-grid');
  if (grid) grid.innerHTML = REVIEWS.map(reviewCard).join('');
}

function renderBlog() {
  const grid = $('#blog-grid');
  if (grid) grid.innerHTML = POSTS.map(postCard).join('');
}

function renderFAQ() {
  const list = $('#faq-list');
  if (!list) return;
  list.innerHTML = FAQ.map((item, i) => `
    <details class="faq__item" ${i === 0 ? 'open' : ''}>
      <summary>${item.q}</summary>
      <div class="faq__answer">${item.a}</div>
    </details>
  `).join('');
}

function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      setStatus(form, 'Заполните обязательные поля.', true);
      return;
    }
    await fakeSubmit(form, t('form.sent'));
  });
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  initAgeGate();
  updateAuthUI();
  updateCartBadge();

  renderCategories();
  renderHits();
  renderNew();
  renderReviews();
  renderBlog();
  renderFAQ();

  initAddToCart();
  initContactForm();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
