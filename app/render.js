// render.js — turns deal records into the page's HTML: the grid cards, the
// cross-store compare strip, and the single-deal detail view. Every card carries
// the full evidence line (store, both prices, discount, verdict, check time,
// source) because a deal finder that hides its evidence is just advertising.

import { discountPct, money } from "./deals.js";

export function verdictClass(verdict) {
  return "verdict-" + verdict.toLowerCase().replace(/\s+/g, "-");
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

export function dealCardHtml(deal) {
  const pct = discountPct(deal);
  return `
  <article class="deal-card">
    <div class="card-top">
      <span class="store-tag">${esc(deal.store)}</span>
      <span class="discount-badge">−${pct}%</span>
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
    <span class="score-tag">Deal score <strong>${deal.score}</strong>/100 · Save ${money(deal.was - deal.price)}</span>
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
    <div class="card-top">
      <span class="store-tag">${esc(deal.store)} · ${esc(deal.cat)}</span>
      <span class="discount-badge">−${pct}%</span>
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
