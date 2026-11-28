// render.js — turns deal records into the page's HTML: the hero deal, the grid
// cards with their category tiles, the cross-store compare strip, and the
// single-deal detail view. Every card carries the full evidence line (store,
// both prices, discount, verdict, check time, source) because a deal finder
// that hides its evidence is just advertising.

import { discountPct, money } from "./deals.js";

export function verdictClass(verdict) {
  return "verdict-" + verdict.toLowerCase().replace(/\s+/g, "-");
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

// One simple line icon per category, drawn as inline SVG so the site ships
// no image files at all and the first load stays tiny.
const CATEGORY_ICONS = {
  "TVs": '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6M12 17v4"/>',
  "Audio": '<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="7" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.5"/>',
  "Computing": '<rect x="4" y="5" width="16" height="10" rx="1.5"/><path d="M2.5 19.5h19l-1.8-4.5H4.3z"/>',
  "Gaming": '<rect x="2.5" y="8" width="19" height="9" rx="4.5"/><path d="M8 11.5v4M6 13.5h4"/><circle cx="16.2" cy="12.3" r="0.6" fill="currentColor"/><circle cx="18" cy="14.6" r="0.6" fill="currentColor"/>',
  "Home & Kitchen": '<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10.5V20h12v-9.5"/><path d="M10 20v-5h4v5"/>',
  "Smart Home": '<circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M6.5 9.5a8 8 0 0 1 11 0M4 6.8a12 12 0 0 1 16 0M9.2 15.8a4.5 4.5 0 0 1 5.6 0"/>',
  "Phones & Wearables": '<rect x="7.5" y="3" width="9" height="18" rx="2"/><path d="M10.5 18.2h3"/>',
};

export function categoryIcon(cat) {
  const paths = CATEGORY_ICONS[cat] || CATEGORY_ICONS["TVs"];
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export function categoryClass(cat) {
  return "tile-" + cat.toLowerCase().replace(/[^a-z]+/g, "-");
}

export function heroDealHtml(deal) {
  const pct = discountPct(deal);
  return `
  <div class="hero-inner">
    <div class="hero-copy">
      <p class="hero-kicker">★ Deal of the day — verified at the store</p>
      <h1 class="hero-name">${esc(deal.name)}</h1>
      <p class="hero-note">${esc(deal.note)}</p>
      <div class="hero-actions">
        <a class="btn-store" href="${deal.url}" target="_blank" rel="noopener">See it at ${esc(deal.store)}</a>
        <a class="btn-detail" href="#/deal/${deal.id}">Why this verdict?</a>
      </div>
      <p class="hero-meta">Checked <strong>${esc(deal.checked)}</strong> · Price read: ${esc(deal.source)} · Best Buy doorbusters end Sat 28 Nov — Cyber Monday follows Mon 30 Nov</p>
    </div>
    <div class="hero-price-card">
      <span class="discount-badge hero-badge">−${pct}%</span>
      <span class="hero-price">${money(deal.price)}</span>
      <span class="hero-was">was ${money(deal.was)} — you save ${money(deal.was - deal.price)}</span>
      <span class="verdict-chip ${verdictClass(deal.verdict)}">${esc(deal.verdict)}</span>
      <span class="score-tag">Deal score <strong>${deal.score}</strong>/100</span>
    </div>
  </div>`;
}

export function dealCardHtml(deal) {
  const pct = discountPct(deal);
  return `
  <article class="deal-card">
    <div class="card-visual ${categoryClass(deal.cat)}">
      ${categoryIcon(deal.cat)}
      <span class="discount-badge">−${pct}%</span>
    </div>
    <div class="card-top">
      <span class="store-tag">${esc(deal.store)}</span>
      <span class="score-tag">Score <strong>${deal.score}</strong>/100</span>
    </div>
    <h3 class="product-name"><a href="#/deal/${deal.id}">${esc(deal.name)}</a></h3>
    <div class="price-row">
      <span class="price-now">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
    </div>
    <span class="verdict-chip ${verdictClass(deal.verdict)}">${esc(deal.verdict)}</span>
    <p class="card-note">${esc(deal.note)}</p>
    <p class="card-meta">Checked <strong>${esc(deal.checked)}</strong><br>Price read: ${esc(deal.source)}</p>
    <div class="card-actions">
      <a class="btn-store" href="${deal.url}" target="_blank" rel="noopener">See it at ${esc(deal.store)}</a>
      <a class="btn-detail" href="#/deal/${deal.id}">Details</a>
    </div>
  </article>`;
}

export function compareStripHtml(deals) {
  const group = deals.filter((deal) => deal.compare === "airpods-pro-3");
  if (group.length < 2) return "";
  const cheapest = Math.min(...group.map((deal) => deal.price));
  const rows = group
    .slice()
    .sort((a, b) => a.price - b.price)
    .map((deal) => `
      <a class="compare-row ${deal.price === cheapest ? "best" : ""}" href="#/deal/${deal.id}">
        <span>${esc(deal.store)}</span><strong>${money(deal.price)}</strong><span>was ${money(deal.was)}</span>
      </a>`)
    .join("");
  return `
  <div class="compare-card">
    <h2>Same product, four stores: Apple AirPods Pro 3</h2>
    <p>The weekend's most-wanted buds are $149 almost everywhere — the verdict is TRUE LOW at every store,
    and Target's RedCard quietly makes its $149.99 the cheapest of all. Tap a store for the full check.</p>
    <div class="compare-rows">${rows}</div>
  </div>`;
}

export function detailHtml(deal, allDeals) {
  const pct = discountPct(deal);
  const siblings = allDeals.filter((other) => other.compare && other.compare === deal.compare && other.id !== deal.id);
  const compare = siblings.length ? `
    <div class="detail-compare">
      <h2>The same product at other stores</h2>
      <div class="compare-rows">
        ${siblings.map((other) => `
          <a class="compare-row" href="#/deal/${other.id}">
            <span>${esc(other.store)}</span><strong>${money(other.price)}</strong><span>was ${money(other.was)}</span>
          </a>`).join("")}
      </div>
    </div>` : "";
  return `
  <a class="back-link" href="#/">← All deals</a>
  <article class="detail-card">
    <div class="card-visual ${categoryClass(deal.cat)} detail-visual">
      ${categoryIcon(deal.cat)}
      <span class="discount-badge">−${pct}%</span>
    </div>
    <div class="card-top">
      <span class="store-tag">${esc(deal.store)} · ${esc(deal.cat)}</span>
    </div>
    <h1>${esc(deal.name)}</h1>
    <div class="price-row">
      <span class="price-now detail-price">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
      <span class="verdict-chip ${verdictClass(deal.verdict)}">${esc(deal.verdict)}</span>
    </div>
    <p class="detail-note">${esc(deal.note)}</p>
    <div class="detail-facts">
      <div class="detail-fact"><span>You save</span><strong>${money(deal.was - deal.price)}</strong></div>
      <div class="detail-fact"><span>Deal score</span><strong>${deal.score} / 100</strong></div>
      <div class="detail-fact"><span>Price checked</span><strong>${esc(deal.checked)}</strong></div>
      <div class="detail-fact"><span>Price read at</span><strong>${esc(deal.source)}</strong></div>
    </div>
    <div class="card-actions">
      <a class="btn-store" href="${deal.url}" target="_blank" rel="noopener">See it at ${esc(deal.store)} — ${money(deal.price)}</a>
    </div>
    ${compare}
  </article>`;
}

export function mastheadStatsHtml(deals) {
  const stores = new Set(deals.map((deal) => deal.store)).size;
  const trueLows = deals.filter((deal) => deal.verdict === "TRUE LOW").length;
  const honest = deals.filter((deal) => deal.verdict !== "INFLATED");
  const best = Math.max(...honest.map((deal) => discountPct(deal)));
  return `
    <span class="stat"><strong>${deals.length}</strong>deals checked</span>
    <span class="stat"><strong>${stores}</strong>stores</span>
    <span class="stat"><strong>${trueLows}</strong>graded TRUE LOW</span>
    <span class="stat"><strong>${best}%</strong>deepest honest cut</span>`;
}
