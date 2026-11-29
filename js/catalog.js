import { $, $$, getParam } from './utils.js';
import { BEERS } from './data.js';
import { beerCard } from './templates.js';
import { reduceMotion } from './utils.js';

const state = {
  search: '',
  type: 'all',
  country: 'all',
  sort: 'popular',
  maxPrice: 30,
  maxAbv: 10,
  inStockOnly: true
};

export function initCatalog() {
  const countries = [...new Set(BEERS.map(b => b.country))].sort();
  const countrySelect = $('#filters-country');
  if (countrySelect) {
    countries.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      countrySelect.appendChild(opt);
    });
  }

  // Инициализация из URL
  const urlType = getParam('type');
  if (urlType) {
    state.type = urlType;
    $$('.chip').forEach(c => c.classList.toggle('is-active', c.dataset.type === urlType));
  }

  const search = $('#filters-search');
  const country = $('#filters-country');
  const sort = $('#filters-sort');
  const price = $('#filters-price');
  const abv = $('#filters-abv');
  const inStock = $('#filters-instock');
  const priceLabel = $('#price-label');
  const abvLabel = $('#abv-label');

  search?.addEventListener('input', (e) => { state.search = e.target.value; apply(); });
  country?.addEventListener('change', (e) => { state.country = e.target.value; apply(); });
  sort?.addEventListener('change', (e) => { state.sort = e.target.value; apply(); });

  price?.addEventListener('input', (e) => {
    state.maxPrice = Number(e.target.value);
    if (priceLabel) priceLabel.textContent = `0–${state.maxPrice} BYN`;
    apply();
  });
  abv?.addEventListener('input', (e) => {
    state.maxAbv = Number(e.target.value);
    if (abvLabel) abvLabel.textContent = String(state.maxAbv).replace('.', ',');
    apply();
  });
  inStock?.addEventListener('change', (e) => {
    state.inStockOnly = e.target.checked;
    apply();
  });

  $$('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.type = chip.dataset.type;
      apply();
    });
  });

  apply();
}

export function apply() {
  const q = state.search.trim().toLowerCase();

  let list = BEERS.filter(beer => {
    if (q) {
      const hay = `${beer.name} ${beer.country} ${beer.brewery} ${beer.style}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.type !== 'all' && beer.type !== state.type) return false;
    if (state.country !== 'all' && beer.country !== state.country) return false;
    if (beer.pricePerLiter > state.maxPrice) return false;
    if (beer.abv > state.maxAbv) return false;
    if (state.inStockOnly && !beer.inStock) return false;
    return true;
  });

  const sorters = {
    'popular': () => 0,
    'price-asc': (a, b) => a.pricePerLiter - b.pricePerLiter,
    'price-desc': (a, b) => b.pricePerLiter - a.pricePerLiter,
    'abv-asc': (a, b) => a.abv - b.abv,
    'abv-desc': (a, b) => b.abv - a.abv
  };
  list.sort(sorters[state.sort] || sorters.popular);

  const grid = $('#catalog-grid');
  const empty = $('#catalog-empty');
  const count = $('#catalog-count');
  if (!grid) return;

  grid.innerHTML = list.map(beerCard).join('');
  if (empty) empty.hidden = list.length !== 0;
  if (count) count.textContent = list.length
    ? `Найдено: ${list.length}`
    : 'Ничего не найдено';

  if (!reduceMotion) {
    $$('.beer-card', grid).forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      requestAnimationFrame(() => {
        card.style.transition = 'opacity .4s ease, transform .4s ease';
        card.style.transitionDelay = `${Math.min(i * 40, 240)}ms`;
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
    });
  }
}
