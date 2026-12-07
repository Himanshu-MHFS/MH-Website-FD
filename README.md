# MoneyHoney – Fixed Deposits

The Fixed Deposit section of the MoneyHoney website: compare FD rates from banks and NBFCs, explore plans, read the guides and use the FD calculator. Other parts of the site show a **Coming Soon** page for now.

It is a static website (HTML, CSS and JavaScript only), so it needs no build step or database.

## Pages

| Page | Path |
|---|---|
| FD home | `fixed-deposits/` |
| FD interest rates (all banks and companies, with rate chart) | `fixed-deposits/bank-fd-rates/` |
| FD Explorer (filter and sort every plan) | `fixed-deposits/explore/` |
| Bank and company FD pages | `fixed-deposits/bajaj-finance/`, `hdfc-bank/`, `icici-home-finance/`, `lic-housing-finance/`, `mahindra-finance/`, `pnb-housing-finance/`, `shriram-finance/`, `utkarsh-small-finance-bank/` |
| FD guide (home + 7 topics) | `fixed-deposits/guide/` |
| FD calculator | `calculators/fixed-deposit/` |
| Coming Soon (used for all other sections) | `coming-soon/` |

Opening the site's root (`index.html`) goes straight to the FD home page.

## Run it on your computer

You need [Python 3](https://www.python.org/downloads/).

```cmd
cd FD-Website-FDOnly
python serve.py 8002
```

Then open http://localhost:8002/ in a browser. Press `Ctrl+C` in the window to stop it.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. In the repository, go to **Settings → Pages**, choose **main** and **/ (root)**, and click **Save**.
3. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

To update the live site, commit and push your changes:

```cmd
git add .
git commit -m "Update"
git push
```

## Folder structure

```
FD-Website-FDOnly/
├── index.html            Opens the FD home page
├── fixed-deposits/       All FD pages (home, rates, explorer, companies, guides)
├── calculators/
│   └── fixed-deposit/    FD calculator
├── coming-soon/          Page shown for sections not yet published
├── assets/               Styles, scripts, logos and downloadable PDFs
└── serve.py              Small local web server (only needed on your computer)
```

### Main style and script files

| File | What it does |
|---|---|
| `assets/fd-ref.css` | The site's design (colours, fonts, cards, tables, buttons). Loaded last on every FD page. |
| `assets/fd-fold.js` | Folds long sections so pages are shorter; the section heading opens and closes it. |
| `assets/fd-filter-dd.js` | Turns the FD Explorer filters into dropdowns. |
| `assets/fd-docs-co.js` | Company dropdown on "Documents Required to Open a Fixed Deposit". Each company's own document list can be added in the `LISTS` table at the top of this file. |
| `assets/fd-rate-chart.js` | Rate comparison chart on the FD interest rates page. |
| `assets/fd-ticker.js` | The "LIVE RATES" bar at the bottom of the screen. |

## Updating content

- **Rates:** each bank or company page shows its rates and the "Rates w.e.f." date. Update the page and the matching entries in `assets/fd-rate-chart.js` together so the chart stays correct.
- **Coming Soon sections:** when a section is ready, point its links back to the real page instead of `coming-soon/index.html`.

## Important

Interest rates change often. Rates shown are as on the dates given on each page; the rate on the day of investing applies. Deposits with NBFCs and housing finance companies are not insured by DICGC.
