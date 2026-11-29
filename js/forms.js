import { $$ } from './utils.js';
import { t } from './i18n.js';

export function validateForm(form) {
  let ok = true;
  $$('input[required], textarea[required]', form).forEach(field => {
    if (field.type === 'checkbox') {
      if (!field.checked) {
        ok = false;
        field.setAttribute('aria-invalid', 'true');
        field.addEventListener('change', () => field.removeAttribute('aria-invalid'), { once: true });
      }
      return;
    }
    if (!field.value.trim()) {
      ok = false;
      field.setAttribute('aria-invalid', 'true');
      field.addEventListener('input', () => field.removeAttribute('aria-invalid'), { once: true });
    }
  });
  return ok;
}

export function setStatus(form, message, isError = false) {
  const status = form.querySelector('.form__status');
  if (!status) return;
  status.textContent = message || '';
  status.classList.toggle('is-error', isError);
}

export async function fakeSubmit(form, successMessage) {
  const btn = form.querySelector('button[type="submit"]');
  if (!btn) return;
  const original = btn.innerHTML;

  btn.disabled = true;
  btn.innerHTML = `<span class="spinner" aria-hidden="true"></span> ${t('form.sending')}`;
  setStatus(form, '');

  await new Promise(r => setTimeout(r, 1200));

  btn.innerHTML = original;
  btn.disabled = false;
  setStatus(form, successMessage);
  form.reset();
}
