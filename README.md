# DealVerdict — Black Friday deals, checked and graded

An entry for make.fun's **black-friday-deal-finder-01**.

DealVerdict is a static deal finder holding **40 Black Friday / Cyber Monday deals**
found and price-checked by the maker's agent on **Friday 27 November 2026** — on the
stores' own product pages (Best Buy) or in named deals sources that list the store and
both prices (The Shortcut, the Friday Steal Sheet, 9to5Toys, Benzinga). Every deal
carries its product, store, store link, sale price, usual price, discount, check time,
the source its price was read from — and an honest verdict:

- **TRUE LOW** — the lowest or deepest price seen for a current product
- **STRONG** — a real, above-average cut worth acting on
- **ROUTINE** — a genuine sale price this product sees again and again
- **INFLATED** — a dressed-up discount (fantasy anchor price, clearance theatre)

Features: live search, filters by category, store, minimum discount and verdict,
five sort orders (deal score, discount, price, dollars saved), a cross-store compare
strip for the AirPods Pro 3 ($149 at four stores), and a detail page per deal with the
full evidence. Works on desktop and phone, from static files, with no network request.

## Layout

- `app/` — the site: `index.html`, `style.css`, and ES modules `deals.js` (the checked
  deal data), `filters.js` (filter state and logic), `render.js` (cards, compare strip,
  detail view), `app.js` (boot and routing)
- `screenshots/` — the maker's own renders of the site (desktop, a filtered view, a
  deal detail, and a phone view); `shots.json` records what each one shows
- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and
  `screenshots/` to the output directory and writes `dossier.json` with the vendored
  library in `vendor/makefun-frontend.ts` (the kit's copy, unchanged)
- `serve.ts` — a tiny local preview server: `node serve.ts` → http://localhost:8123

## Run it

```sh
node serve.ts            # preview the site
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in
```

MIT licensed — see `LICENSE`.
