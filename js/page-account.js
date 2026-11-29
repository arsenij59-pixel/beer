import { $, $$, formatBYN, formatDate, esc, safeRedirect, getParam } from './utils.js';
import { initLangSwitcher, t } from './i18n.js';
import { getCurrentUser, login, register, logout } from './auth.js';
import { getOrders, cancelOrder } from './orders.js';
import {
  initStickyHeader, initMobileMenu, initReveal,
  initAgeGate, updateAuthUI, updateCartBadge
} from './ui.js';
import { validateForm, setStatus } from './forms.js';

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  initAgeGate();
  updateCartBadge();

  const redirect = safeRedirect(getParam('redirect'));
  const user = getCurrentUser();

  if (user && redirect) {
    window.location.replace(redirect);
    return;
  }

  updateAuthUI();

  if (user) showCabinet(user);
  else showAuth();

  initReveal();
}

function showAuth() {
  $('#auth-view').hidden = false;
  $('#cabinet-view').hidden = true;
  initAuthForms();
}

function showCabinet(user) {
  $('#auth-view').hidden = true;
  $('#cabinet-view').hidden = false;
  renderCabinet(user);
}

/* ========== AUTH ========== */

function initAuthForms() {
  const tabs = $$('.auth__tab');
  const forms = $$('.auth__form');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      forms.forEach(f => { f.hidden = f.dataset.form !== tab.dataset.tab; });
    });
  });

  const loginForm = $('#login-form');
  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(loginForm)) {
      setStatus(loginForm, 'Заполните обязательные поля.', true);
      return;
    }
    const data = Object.fromEntries(new FormData(loginForm));
    const res = login({ email: data.email, password: data.password });
    if (!res.ok) {
      setStatus(loginForm, 'Неверный email или пароль', true);
      return;
    }
    onAuthSuccess();
  });

  const registerForm = $('#register-form');
  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(registerForm)) {
      setStatus(registerForm, 'Заполните обязательные поля.', true);
      return;
    }
    const data = Object.fromEntries(new FormData(registerForm));
    if (data.password.length < 6) {
      setStatus(registerForm, 'Пароль должен быть не короче 6 символов', true);
      return;
    }
    if (data.password !== data.password2) {
      setStatus(registerForm, 'Пароли не совпадают', true);
      return;
    }
    const res = register({ email: data.email, password: data.password, name: data.name });
    if (!res.ok) {
      setStatus(registerForm, 'Этот email уже зарегистрирован', true);
      return;
    }
    onAuthSuccess();
  });
}

function onAuthSuccess() {
  const redirect = safeRedirect(getParam('redirect'));
  if (redirect) window.location.replace(redirect);
  else window.location.reload();
}

/* ========== CABINET ========== */

function renderCabinet(user) {
  $('#cabinet-name').textContent = user.name.split(' ')[0] || user.name;
  $('#cabinet-email').textContent = user.email;
  $('#profile-name').textContent = user.name;
  $('#profile-email').textContent = user.email;
  $('#profile-since').textContent = formatDate(user.createdAt);

  const tabs = $$('.cabinet__tab');
  const panels = $$('.cabinet__panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      panels.forEach(p => { p.hidden = p.dataset.cabPanel !== tab.dataset.cabTab; });
    });
  });

  $('#logout-btn')?.addEventListener('click', () => {
    logout();
    window.location.href = 'index.html';
  });

  renderOrders(user);
}

function renderOrders(user) {
  const list = $('#orders-list');
  const empty = $('#orders-empty');
  if (!list) return;

  const orders = getOrders(user.id);
  if (orders.length === 0) {
    list.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;
  list.innerHTML = orders.map(orderCard).join('');

  list.querySelectorAll('[data-cancel-order]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!confirm('Отменить заказ?')) return;
      cancelOrder(btn.dataset.cancelOrder);
      renderOrders(user);
    });
  });
}

function orderCard(o) {
  const statusLabel = t(`booking.status.${o.status}`) || o.status;
  const statusClass = o.status === 'cancelled' ? 'cancelled'
    : o.status === 'delivered' ? 'delivered' : 'pending';
  const cancelBtn = o.status === 'pending'
    ? `<button type="button" class="order-item__cancel" data-cancel-order="${esc(o.id)}">Отменить заказ</button>`
    : '';

  const itemsHtml = o.lines.map(l =>
    `<div>${esc(l.name)} · ${l.volume} л × ${l.qty}</div>`
  ).join('');

  return `
    <div class="order-item">
      <div>
        <div class="order-item__head">
          <div>
            <span class="order-item__id">#${esc(o.id)}</span>
            <div class="order-item__date">${formatDate(o.createdAt)}</div>
          </div>
          <span class="order-item__status order-item__status--${statusClass}">${esc(statusLabel)}</span>
        </div>
        <div class="order-item__items">${itemsHtml}</div>
        <div class="order-item__total">${formatBYN(o.total)}</div>
        ${cancelBtn}
      </div>
      <div style="text-align:right">
        <div style="font-size:13px;color:var(--c-gray-600);">
          ${o.delivery === 'delivery' ? 'Доставка' : 'Самовывоз'}
        </div>
        ${o.address ? `<div style="font-size:13px;color:var(--c-gray-600);">${esc(o.address)}</div>` : ''}
      </div>
    </div>
  `;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
