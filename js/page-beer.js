import { $, getParam, formatBYN, formatBYNPerL, esc } from './utils.js';
import { BEERS } from './data.js';
import { beerCard } from './templates.js';
import { initLangSwitcher } from './i18n.js';
import {
  initStickyHeader, initMobileMenu, initReveal,
  initAgeGate, updateAuthUI, updateCartBadge, initAddToCart
} from './ui.js';
import { addToCart } from './cart.js';

let currentVolume = 1;
let currentQty = 1;
let currentBeer = null;

function renderBeer(beer) {
  document.title = `${beer.name} — Кран&Ко`;
  currentBeer = beer;

  const img = $('#beer-image');
  img.src = beer.image;
  img.alt = `${beer.name} — ${beer.brewery}`;

  $('#crumb-current').textContent = beer.name;
  $('#beer-country').textContent = beer.country;
  $('#beer-title').textContent = beer.name;
  $('#beer-brewery').textContent = beer.brewery;
  $('#beer-style').textContent = beer.style;
  $('#beer-description').textContent = beer.description;
  $('#beer-pairing').textContent = beer.pairing;

  const badge = $('#beer-badge');
  if (beer.isHit) { badge.textContent = 'Хит продаж'; badge.hidden = false; }
  else if (beer.isNew) { badge.textContent = 'Новинка'; badge.hidden = false; }
  else if (!beer.inStock) { badge.textContent = 'Нет в наличии'; badge.hidden = false; }

  $('#beer-specs').innerHTML = `
    <div><dt>Крепость</dt><dd>${beer.abv.toFixed(1)}%</dd></div>
    <div><dt>Плотность</dt><dd>${beer.og.toFixed(1)}°</dd></div>
    <div><dt>Стиль</dt><dd style="font-size:16px">${esc(beer.style)}</dd></div>
    <div><dt>Страна</dt><dd style="font-size:16px">${esc(beer.country)}</dd></div>
  `;

  $('#beer-tasting').innerHTML = beer.tasting.map(n => `<li>${esc(n)}</li>`).join('');

  $('#beer-price').innerHTML = `${formatBYN(beer.pricePerLiter)}<small>/л</small>`;
  updateTotal();
}

function updateTotal() {
  if (!currentBeer) return;
  const total = currentBeer.pricePerLiter * currentVolume * currentQty;
  $('#beer-total').textContent = formatBYN(total);
}

function bindOrderCard() {
  document.querySelectorAll('.volume-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.volume-option').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentVolume = Number(btn.dataset.volume);
      updateTotal();
    });
  });

  document.querySelectorAll('[data-qty]').forEach(btn => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.dataset.qty);
      currentQty = Math.max(1, Math.min(50, currentQty + delta));
      $('#beer-qty').value = String(currentQty);
      updateTotal();
    });
  });

  $('#beer-qty')?.addEventListener('input', (e) => {
    const v = Math.max(1, Math.min(50, Number(e.target.value) || 1));
    currentQty = v;
    e.target.value = String(v);
    updateTotal();
  });

  $('#beer-add-to-cart')?.addEventListener('click', (e) => {
    if (!currentBeer || !currentBeer.inStock) return;
    addToCart(currentBeer.id, currentVolume, currentQty);
    updateCartBadge();
    const btn = e.currentTarget;
    const original = btn.textContent;
    btn.textContent = '✓ Добавлено в корзину';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1600);
  });
}

function renderRelated(beer) {
  const grid = $('#related-grid');
  if (!grid) return;
  const related = BEERS
    .filter(b => b.id !== beer.id)
    .sort((a, b) => {
      const aSame = a.type === beer.type ? 0 : 1;
      const bSame = b.type === beer.type ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3);
  grid.innerHTML = related.map(beerCard).join('');
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  initAgeGate();
  updateAuthUI();
  updateCartBadge();
  initAddToCart();

  const id = getParam('id');
  const beer = BEERS.find(b => b.id === id);

  if (!beer) {
    const main = document.getElementById('main');
    main.innerHTML = `<div class="container" style="padding:80px 0;text-align:center;">
      <h1 style="font-family:var(--font-display);font-size:44px;margin-bottom:16px;">Пиво не найдено</h1>
      <p style="margin-bottom:24px;">Возможно, оно уже закончилось или ссылка устарела.</p>
      <a href="catalog.html" class="btn btn--primary">Перейти в каталог</a>
    </div>`;
    return;
  }

  renderBeer(beer);
  bindOrderCard();
  renderRelated(beer);
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
