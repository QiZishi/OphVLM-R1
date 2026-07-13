# OphVLM-R1 Project Page

Official conference paper project page for:

> **OphVLM-R1: Efficient Ophthalmic Reasoning via Curriculum RL**  
> WAICA 2026

The single-page site includes the paper overview, full data and training figures,
dataset statistics, benchmark results, ablation studies, open-resource links,
BibTeX, the paper PDF, and a custom Open Graph preview.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` exports and publishes the
site whenever `main` is pushed.

In GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
Then run **Deploy project page to GitHub Pages**, or push to `main`.

For `QiZishi/OphVLM-R1`, the published URL is:

```text
https://qizishi.github.io/OphVLM-R1/
```

To verify the static export locally:

```bash
npm run build:pages
npx serve out
```

## Main content

- `app/page.tsx` — page content and structure
- `app/globals.css` — responsive visual system
- `public/assets/` — paper figures
- `public/ophvlm-r1-waica2026.pdf` — conference paper
- `public/og.png` — social preview featuring the official model icon

The layout is responsive across desktop, tablet, and mobile, with keyboard focus
styles, reduced-motion support, descriptive image alternatives, and scrollable
tables for narrow screens.
