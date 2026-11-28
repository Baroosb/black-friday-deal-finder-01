// app.js — boots DealVerdict: fills the controls, wires every filter to the
// grid, and routes between the home view (#/) and a deal's detail view
// (#/deal/<id>). All state lives in one filters object; every change simply
// re-renders, so what the screenshots show is exactly what a shopper gets.

import { CATEGORIES, DEALS, STORES, VERDICTS } from "./deals.js";
import { EMPTY_FILTERS, applyFilters, describeFilters, filtersFromUrl } from "./filters.js";
import { compareStripHtml, dealCardHtml, detailHtml, heroDealHtml, mastheadStatsHtml } from "./render.js";

const els = {
  hero: document.getElementById("hero-deal"),
  stats: document.getElementById("masthead-stats"),
  search: document.getElementById("search-input"),
  store: document.getElementById("store-select"),
  discount: document.getElementById("discount-select"),
  verdict: document.getElementById("verdict-select"),
  sort: document.getElementById("sort-select"),
  chips: document.getElementById("category-chips"),
  results: document.getElementById("results-line"),
  compare: document.getElementById("compare-strip"),
  grid: document.getElementById("deal-grid"),
  empty: document.getElementById("empty-note"),
  home: document.getElementById("home-view"),
  deal: document.getElementById("deal-view"),
};

let filters = filtersFromUrl(EMPTY_FILTERS);

function fillSelect(select, options) {
  select.innerHTML = options.map((option) => `<option value="${option}">${option}</option>`).join("");
}

function buildControls() {
  fillSelect(els.store, ["All stores", ...STORES]);
  fillSelect(els.verdict, ["All verdicts", ...VERDICTS]);
  els.chips.innerHTML = ["All", ...CATEGORIES]
    .map((cat) => `<button class="chip" type="button" data-cat="${cat}" aria-pressed="${cat === filters.category}">${cat}</button>`)
    .join("");
  els.search.value = filters.query;
  els.store.value = filters.store;
  els.verdict.value = filters.verdict;
  els.sort.value = filters.sort;
  els.discount.value = String(filters.minDiscount);
  els.stats.innerHTML = mastheadStatsHtml(DEALS);
  const topDeal = DEALS.reduce((best, deal) => (deal.score > best.score ? deal : best), DEALS[0]);
  els.hero.innerHTML = heroDealHtml(topDeal);
}

function renderHome() {
  const shown = applyFilters(DEALS, filters);
  els.grid.innerHTML = shown.map(dealCardHtml).join("");
  els.empty.hidden = shown.length > 0;
  els.results.innerHTML = `<span>${shown.length}</span> ${describeFilters(filters, shown.length, DEALS.length).replace(/^\d+ /, "")}`;
  els.compare.innerHTML = filters.category === "All" || filters.category === "Audio" ? compareStripHtml(DEALS) : "";
  els.chips.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.cat === filters.category));
  });
}

function renderRoute() {
  const match = location.hash.match(/^#\/deal\/([\w-]+)$/);
  const deal = match ? DEALS.find((entry) => entry.id === match[1]) : null;
  if (deal) {
    els.home.hidden = true;
    els.deal.hidden = false;
    els.deal.innerHTML = detailHtml(deal, DEALS);
    window.scrollTo(0, 0);
  } else {
    els.deal.hidden = true;
    els.home.hidden = false;
    renderHome();
  }
}

function bindEvents() {
  els.search.addEventListener("input", () => { filters.query = els.search.value; renderHome(); });
  els.store.addEventListener("change", () => { filters.store = els.store.value; renderHome(); });
  els.discount.addEventListener("change", () => { filters.minDiscount = parseInt(els.discount.value, 10); renderHome(); });
  els.verdict.addEventListener("change", () => { filters.verdict = els.verdict.value; renderHome(); });
  els.sort.addEventListener("change", () => { filters.sort = els.sort.value; renderHome(); });
  els.chips.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    filters.category = chip.dataset.cat;
    renderHome();
  });
  window.addEventListener("hashchange", renderRoute);
}

buildControls();
bindEvents();
renderRoute();
