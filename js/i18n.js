import { storage } from './utils.js';

const LANG_KEY = 'kran_lang';

export const TRANSLATIONS = {
  ru: {
    'header.login': 'Войти',
    'booking.status.pending': 'Ожидает подтверждения',
    'booking.status.cancelled': 'Отменён',
    'booking.status.delivered': 'Доставлен',
    'form.sending': 'Отправляем…',
    'form.sent': 'Спасибо! Перезвоним в течение 15 минут.',
    'order.placed': 'Заказ оформлен! Номер:',
    'order.continue': 'Продолжить покупки',
    'cart.empty': 'В корзине пока ничего нет.',
    'cart.removed': 'Товар удалён из корзины.'
  },
  en: {
    'header.login': 'Sign in',
    'booking.status.pending': 'Pending confirmation',
    'booking.status.cancelled': 'Cancelled',
    'booking.status.delivered': 'Delivered',
    'form.sending': 'Sending…',
    'form.sent': 'Thanks! We will call you back within 15 minutes.',
    'order.placed': 'Order placed! Number:',
    'order.continue': 'Continue shopping',
    'cart.empty': 'Your cart is empty.',
    'cart.removed': 'Item removed from cart.'
  },
  be: {
    'header.login': 'Увайсці',
    'booking.status.pending': 'Чакае пацверджання',
    'booking.status.cancelled': 'Адменены',
    'booking.status.delivered': 'Дастаўлены',
    'form.sending': 'Адпраўляем…',
    'form.sent': 'Дзякуй! Перазвонім на працягу 15 хвілін.',
    'order.placed': 'Заказ аформлены! Нумар:',
    'order.continue': 'Працягнуць пакупкі',
    'cart.empty': 'У кошыку пакуль нічога няма.',
    'cart.removed': 'Тавар выдалены з кошыка.'
  }
};

export function getLang() {
  const stored = storage.get(LANG_KEY);
  return stored && TRANSLATIONS[stored] ? stored : 'ru';
}

export function t(key) {
  const lang = getLang();
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.ru?.[key] ?? key;
}

export function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  storage.set(LANG_KEY, lang);
  document.documentElement.lang = lang;
  document.dispatchEvent(new CustomEvent('lang:change', { detail: { lang } }));
}

export function initLangSwitcher() {
  document.documentElement.lang = getLang();
  document.querySelectorAll('[data-lang-switch]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.langSwitch));
  });
  const update = () => {
    const cur = getLang();
    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.langSwitch === cur);
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = t(el.dataset.i18n);
      if (val != null) el.textContent = val;
    });
  };
  update();
  document.addEventListener('lang:change', update);
}
