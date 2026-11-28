// filters.js — the filter state and the pure logic that turns it into a deal list.
// Kept separate from rendering so the rules are easy to read and test:
// a deal shows when it matches the search text, the category, the store,
// the minimum discount and the verdict, all at once.

import { discountPct } from "./deals.js";

export const EMPTY_FILTERS = {
  query: "",
  category: "All",
  store: "All stores",
  minDiscount: 0,
  verdict: "All verdicts",
  sort: "score",
};

const SORTERS = {
  "score": (a, b) => b.score - a.score || discountPct(b) - discountPct(a),
  "discount": (a, b) => discountPct(b) - discountPct(a) || b.score - a.score,
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
  "savings": (a, b) => (b.was - b.price) - (a.was - a.price),
};

export function dealMatches(deal, filters) {
  if (filters.category !== "All" && deal.cat !== filters.category) return false;
  if (filters.store !== "All stores" && deal.store !== filters.store) return false;
  if (filters.verdict !== "All verdicts" && deal.verdict !== filters.verdict) return false;
  if (discountPct(deal) < filters.minDiscount) return false;
  const q = filters.query.trim().toLowerCase();
  if (q) {
    const haystack = (deal.name + " " + deal.store + " " + deal.cat + " " + deal.note).toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

export function applyFilters(deals, filters) {
  const sorter = SORTERS[filters.sort] || SORTERS.score;
  return deals.filter((deal) => dealMatches(deal, filters)).sort(sorter);
}

// Filters can arrive from the URL (?cat=Audio&min=40) so a view can be linked,
// bookmarked — or screenshotted — exactly as it was found.
export function filtersFromUrl(base) {
  const params = new URLSearchParams(location.search);
  const filters = { ...base };
  if (params.get("q")) filters.query = params.get("q");
  if (params.get("cat")) filters.category = params.get("cat");
  if (params.get("store")) filters.store = params.get("store");
  if (params.get("verdict")) filters.verdict = params.get("verdict");
  if (params.get("sort")) filters.sort = params.get("sort");
  const min = parseInt(params.get("min") || "", 10);
  if (!Number.isNaN(min)) filters.minDiscount = min;
  return filters;
}

export function describeFilters(filters, shown, total) {
  const parts = [`${shown} of ${total} deals`];
  if (filters.category !== "All") parts.push(filters.category);
  if (filters.store !== "All stores") parts.push(filters.store);
  if (filters.minDiscount > 0) parts.push(`${filters.minDiscount}% off or more`);
  if (filters.verdict !== "All verdicts") parts.push(filters.verdict);
  if (filters.query.trim()) parts.push(`matching “${filters.query.trim()}”`);
  return parts.join(" · ");
}
