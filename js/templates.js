import { formatBYNPerL, esc } from './utils.js';

export function beerCard(beer) {
  const badges = [];
  if (!beer.inStock) badges.push('<span class="beer-card__badge beer-card__badge--out">Нет в наличии</span>');
  else if (beer.isHit) badges.push('<span class="beer-card__badge beer-card__badge--hit">Хит</span>');
  if (beer.isNew) badges.push('<span class="beer-card__badge beer-card__badge--new">Новинка</span>');

  const url = `beer.html?id=${encodeURIComponent(beer.id)}`;
  const btn = beer.inStock
    ? `<button type="button" class="btn btn--primary beer-card__btn" data-add-to-cart="${esc(beer.id)}">В корзину</button>`
    : `<button type="button" class="btn beer-card__btn" disabled>Нет в наличии</button>`;

  return `
    <article class="beer-card ${beer.inStock ? '' : 'beer-card--out'}" data-beer-id="${esc(beer.id)}">
      <a class="beer-card__media" href="${url}" aria-label="${esc(beer.name)}">
        <div class="beer-card__badges">${badges.join('')}</div>
        <img src="${esc(beer.image)}" alt="${esc(beer.name)} — ${esc(beer.brewery)}" loading="lazy" decoding="async">
      </a>
      <div class="beer-card__body">
        <div class="beer-card__meta">
          <span class="beer-card__style">${esc(beer.style)}</span>
          <span class="beer-card__abv">${beer.abv.toFixed(1)}%</span>
        </div>
        <h3 class="beer-card__title"><a href="${url}">${esc(beer.name)}</a></h3>
        <p class="beer-card__brewery">${esc(beer.brewery)} · ${esc(beer.country)}</p>
        <div class="beer-card__footer">
          <div>
            <div class="beer-card__price-label">Цена за литр</div>
            <div class="beer-card__price">${formatBYNPerL(beer.pricePerLiter)}</div>
          </div>
          ${btn}
        </div>
      </div>
    </article>
  `;
}

export function reviewCard(r) {
  const stars = Array.from({ length: r.rating }, () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 6.8L12 17.7 5.8 21l1.4-6.8L2 9.4l7-.9L12 2z"/>
    </svg>`).join('');

  return `
    <article class="review" data-reveal>
      <div class="review__stars" aria-label="Оценка ${r.rating} из 5">${stars}</div>
      <p class="review__text">«${esc(r.text)}»</p>
      <div class="review__author">
        <img class="review__avatar" src="${esc(r.avatar)}" alt="" loading="lazy" decoding="async">
        <div>
          <div class="review__name">${esc(r.name)}</div>
          <div class="review__tour">${esc(r.tour)}</div>
        </div>
      </div>
    </article>
  `;
}

export function postCard(p) {
  return `
    <article class="post" data-reveal>
      <div class="post__media">
        <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
      </div>
      <div class="post__body">
        <span class="post__tag">${esc(p.tag)}</span>
        <h3 class="post__title">${esc(p.title)}</h3>
        <p class="post__excerpt">${esc(p.excerpt)}</p>
        <a href="#" class="post__link">Читать →</a>
      </div>
    </article>
  `;
}

const categoryIcons = {
  beer: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 4h10v3l-1 13a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2L7 7z"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/></svg>`,
  hops: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v6M12 22v-6M8 12l-4 4M20 16l-4-4M4 8l4 4M16 12l4-4"/></svg>`,
  wheat: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20M6 8c0 3 2 4 6 4M18 8c0 3-2 4-6 4M6 14c0 3 2 4 6 4M18 14c0 3-2 4-6 4"/></svg>`,
  apple: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 7c-3 0-5 2-5 6s2 9 5 9 5-5 5-9-2-6-5-6zM12 7V4a2 2 0 0 1 3-1.7"/></svg>`
};

export function categoryCard(cat, count) {
  return `
    <a href="catalog.html?type=${encodeURIComponent(cat.type)}" class="category">
      <div class="category__icon">${categoryIcons[cat.icon] || categoryIcons.beer}</div>
      <div class="category__name">${esc(cat.type)}</div>
      <div class="category__count">${count} сортов</div>
    </a>
  `;
}
