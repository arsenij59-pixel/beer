import { initLangSwitcher } from './i18n.js';
import {
  initStickyHeader, initMobileMenu, initReveal,
  initAgeGate, updateAuthUI, updateCartBadge, initAddToCart
} from './ui.js';
import { initCatalog } from './catalog.js';

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  initAgeGate();
  updateAuthUI();
  updateCartBadge();
  initCatalog();
  initAddToCart();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
