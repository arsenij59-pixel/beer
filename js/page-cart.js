import { $, $$, formatBYN, esc, formatDate } from './utils.js';
import { initLangSwitcher, t } from './i18n.js';
import {
  initStickyHeader, initMobileMenu, initAgeGate,
  updateAuthUI, updateCartBadge
} from './ui.js';
import {
  getCartLines, updateQty, removeFromCart, clearCart,
  getCartTotal, DELIVERY_FEE, FREE_DELIVERY_FROM
} from './cart.js';
import { getCurrentUser } from './auth.js';
import { createOrder } from './orders.js';
import { validateForm, setStatus } from './forms.js';

function renderCart() {
  const lines = getCartLines();
  const linesEl = $('#cart-lines');
  const emptyEl = $('#cart-empty');
  const summaryEl = $('#cart-summary');

  if (lines.length === 0) {
    linesEl.innerHTML = '';
    if (emptyEl) emptyEl.hidden = false;
    if (summaryEl) summaryEl.hidden = true;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;
  if (summaryEl) summaryEl.hidden = false;

  linesEl.innerHTML = lines.map(line => `
    <div class="cart-line" data-beer="${esc(line.beer.id)}" data-volume="${line.volume}">
      <img class="cart-line__img" src="${esc(line.beer.image)}" alt="${esc(line.beer.name)}" loading="lazy">
      <div class="cart-line__info">
        <div class="cart-line__title">
          <a href="beer.html?id=${encodeURIComponent(line.beer.id)}">${esc(line.beer.name)}</a>
        </div>
        <div class="cart-line__meta">
          ${esc(line.beer.style)} · ${line.beer.abv.toFixed(1)}% · ${line.volume} л
        </div>
        <div class="cart-line__actions">
          <div class="qty">
            <button type="button" class="qty__btn" data-qty-line="-1">−</button>
            <input type="number" class="qty__input" value="${line.qty}" min="1" max="50" data-qty-input>
            <button type="button" class="qty__btn" data-qty-line="1">+</button>
          </div>
          <button type="button" class="cart-line__remove" data-remove>Удалить</button>
        </div>
      </div>
      <div class="cart-line__price">
        ${formatBYN(line.lineTotal)}
        <small>${formatBYN(line.beer.pricePerLiter)}/л</small>
      </div>
    </div>
  `).join('');

  bindLineEvents();
  updateSummary();
}

function updateSummary() {
  const subtotal = getCartLines().reduce((s, l) => s + l.lineTotal, 0);
  const delivery = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  $('#sum-subtotal').textContent = formatBYN(subtotal);
  $('#sum-delivery').textContent = delivery === 0
    ? (subtotal > 0 ? 'Бесплатно' : '—')
    : formatBYN(delivery);
  $('#sum-total').textContent = formatBYN(total);
}

function bindLineEvents() {
  const linesEl = $('#cart-lines');

  $$('[data-qty-line]', linesEl).forEach(btn => {
    btn.addEventListener('click', () => {
      const lineEl = btn.closest('.cart-line');
      const beerId = lineEl.dataset.beer;
      const volume = Number(lineEl.dataset.volume);
      const input = lineEl.querySelector('[data-qty-input]');
      const newQty = Math.max(1, Math.min(50, Number(input.value) + Number(btn.dataset.qtyLine)));
      updateQty(beerId, volume, newQty);
      renderCart();
      updateCartBadge();
    });
  });

  $$('[data-qty-input]', linesEl).forEach(input => {
    input.addEventListener('change', () => {
      const lineEl = input.closest('.cart-line');
      const beerId = lineEl.dataset.beer;
      const volume = Number(lineEl.dataset.volume);
      const qty = Math.max(1, Math.min(50, Number(input.value) || 1));
      updateQty(beerId, volume, qty);
      renderCart();
      updateCartBadge();
    });
  });

  $$('[data-remove]', linesEl).forEach(btn => {
    btn.addEventListener('click', () => {
      const lineEl = btn.closest('.cart-line');
      removeFromCart(lineEl.dataset.beer, Number(lineEl.dataset.volume));
      renderCart();
      updateCartBadge();
    });
  });
}

/* ========== CHECKOUT ========== */

function openModal() {
  const modal = $('#checkout-modal');
  if (!modal) return;
  const user = getCurrentUser();
  if (user) {
    modal.querySelector('input[name="name"]').value = user.name;
    modal.querySelector('input[name="email"]').value = user.email;
  }
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => modal.querySelector('input[name="name"]')?.focus(), 120);
}

function closeModal() {
  const modal = $('#checkout-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const form = modal.querySelector('form');
  if (form) { form.reset(); setStatus(form, ''); }
}

function initCheckout() {
  const modal = $('#checkout-modal');
  if (!modal) return;

  modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  // Переключение способа получения
  modal.querySelectorAll('input[name="delivery"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const addressField = $('#address-field');
      if (addressField) addressField.hidden = radio.value !== 'delivery';
    });
  });

  const form = $('#checkout-form');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      setStatus(form, 'Заполните обязательные поля.', true);
      return;
    }

    const user = getCurrentUser();
    const data = new FormData(form);
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> ${t('form.sending')}`;
    setStatus(form, '');

    await new Promise(r => setTimeout(r, 1200));

    const lines = getCartLines();
    const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
    const deliveryMethod = data.get('delivery');
    const deliveryFee = deliveryMethod === 'delivery'
      ? (subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE)
      : 0;
    const total = subtotal + deliveryFee;

    const order = createOrder({
      userId: user?.id || 'guest_' + Date.now().toString(36),
      user,
      delivery: deliveryMethod,
      address: data.get('address') || '',
      comment: data.get('comment') || '',
      lines,
      subtotal,
      deliveryFee,
      total
    });

    clearCart();
    updateCartBadge();
    renderCart();

    btn.innerHTML = original;
    btn.disabled = false;
    setStatus(form, `${t('order.placed')} ${order.id}`);
    setTimeout(closeModal, 3000);
  });

  $('#checkout-btn')?.addEventListener('click', () => {
    if (getCartLines().length === 0) return;
    openModal();
  });
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  initAgeGate();
  updateAuthUI();
  updateCartBadge();
  renderCart();
  initCheckout();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
        }
