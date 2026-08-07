# mrkshllr.github.io

Personal research homepage of **Markus Hiller** — Research Fellow in Artificial
Intelligence, The University of Melbourne.

Live at **https://mrkshllr.github.io** once deployed (see below).

## Structure

```
index.html            Home (hero, about, research, selected work, experience, awards, contact)
publications.html     Full, filterable publication list
assets/
  style.css           All styling (design tokens at the top under :root)
  papers.js           ← content you edit: publications + research themes
  app.js              Rendering logic (filters, cards, modal) — rarely needs changes
  markus.jpg          Hero portrait
  CV.pdf              Downloadable CV
.nojekyll             Tells GitHub Pages to serve files as-is (no Jekyll build)
```

No build step, no dependencies. Plain HTML/CSS/JS — open `index.html` locally to preview.

## Adding or editing papers

Edit **`assets/papers.js`** only. Each entry looks like:

```js
{
  id:'shortid', title:'Paper title', authors:'A, Markus Hiller, B',
  venue:'NeurIPS', venueFull:'NeurIPS 2025', year:2025, date:'2025-12',
  tier:'top',                 // 'top' = top-tier venue · 'pre' = arXiv preprint · 'robo' = robotics conference · 'other'
  areas:['Efficient Architectures','Transformers'],
  c1:'#186a5f', c2:'#0c3b35', // teaser gradient colours
  tldr:'One-sentence takeaway.',
  summary:'A few sentences of context.',
  links:{arxiv:'https://arxiv.org/abs/...'}   // paper/pdf/code also supported
}
```

Newest entries go at the top (the list is rendered in file order). `date` is a
`'YYYY-MM'` string — it drives the home-page "Selected & Recent Works" grid, so
keep it accurate.

All papers always appear on `publications.html`. The home grid is narrower:

- `tier:'top'` papers (a venue in `TOP_HOME_VENUES`, `assets/app.js` — currently
  NeurIPS/ICLR/ICML/TPAMI/TMLR) **always show, regardless of age.**
- `tier:'pre'` (arXiv preprints) and `tier:'robo'` (non-primary/robotics-conference
  venues) only show if `date` is within the **last 12 months** of today — a
  rolling window computed at page-load time, so they quietly drop off the home
  grid a year after publication (still visible on the full Publications page).
  If a preprint later lands at a real venue, update its `venue`/`venueFull`/
  `tier:'top'` and it becomes permanent again.
- `tier:'other'` (thesis, project reports) never appears on the home grid.

Venue filter chips (on both pages) are limited to NeurIPS, ICLR, ICML, and
TPAMI; area chips are generated automatically from the `areas` you use.

## Deploying to GitHub Pages

1. Create a **public** repository named exactly **`mrkshllr.github.io`** on GitHub.
2. From this folder, push its contents to that repo (see the chat for the exact
   commands, or use the standard `git remote add origin … && git push`).
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from
   a branch**, branch **`main`** / folder **`/ (root)`**, then **Save**.
4. Wait ~1 minute; the site goes live at **https://mrkshllr.github.io**.

To use a custom domain later, add a `CNAME` file containing the domain and set it
under Settings → Pages.
