# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Baroosb/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Baroosb/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**DealVerdict** — a Black Friday deal finder that checks every deal before it lists it, then grades it.

40 deals across TVs, audio, computing, gaming, home & kitchen, smart home and phones, from Amazon, Best Buy, Walmart and Target — every one found live on Friday 27 November 2026 with its check time and price source on the card. Three flagship deals were verified directly on the retailer's own product page; the rest come from named deal trackers that publish both the sale price and the usual price.

Each deal carries an honest verdict:

- **TRUE LOW** — the lowest price seen for it
- **STRONG** — a real cut worth acting on this weekend
- **ROUTINE** — genuine, but it comes back often
- **INFLATED** — a dressed-up discount (a fantasy "was" price or a permanent clearance tag)

## What it does

- Live search plus filters for category, store, minimum discount and verdict
- Five ways to sort, best deals first by default (a deal score combining discount depth and verdict honesty)
- A deal-of-the-day hero for the single best verified deal
- The same product compared across stores (AirPods Pro 3 at all four retailers)
- A detail page per deal with the full evidence: both prices, the saving, the score, when it was checked and where the price was read

Fully static: no build step, no network calls, no tracking. All deal data lives in `app/deals.js`.

## Run it

```sh
node serve.ts --port 8000   # preview at http://localhost:8000
node main.ts                # the make.fun hand-in: copies app/ + screenshots/ to /output and writes dossier.json
```

Node 22+, standard library only.

## Layout

- `app/` — the site: `index.html`, `style.css`, and ES modules `deals.js` (the data), `filters.js` (search/filter/sort state), `render.js` (cards, hero, compare strip, detail view), `app.js` (boot and routing)
- `screenshots/` — the four hand-in screenshots listed in `shots.json`
- `vendor/makefun-frontend.ts` — the kit's dossier helper, unchanged

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5hnf181h&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
