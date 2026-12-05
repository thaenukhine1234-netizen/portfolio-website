# Dr. Thae Nu Khine — React Portfolio

A React + Vite version of the Dr. Thae Nu Khine portfolio. It mirrors the hand-authored static site in the parent folder while using component structure, React Router routes and data-driven credential and gallery grids.

## Stack

- **React 19** with Vite 8
- **React Router 7** for `/` and `/certifications`
- **Tailwind CSS 3.4** compiled through PostCSS
- Self-hosted Fraunces and Inter variable fonts
- No backend. The contact form opens a prefilled `mailto:` draft.

## Getting started

```bash
cd react-portfolio
npm install
npm run dev
```

Open <http://localhost:5173>.

### Production build

```bash
npm run build
npm run preview
```

The build is written to `dist/`. Open the preview URL printed by Vite.

### Lint

```bash
npm run lint
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Full narrative portfolio |
| `/certifications` | Filterable and searchable credential wall |
| `*` | Styled not-found page |

Deep links such as `/certifications#google-ai-fundamentals` scroll to the card and briefly highlight it.

Because the app uses browser-history routing, the production host must serve `index.html` for unknown paths. A Netlify-style redirect is included in `public/_redirects`:

```text
/* /index.html 200
```

For Vercel, add a rewrite to `/index.html`. For GitHub Pages, either use a 404 fallback that serves the app shell or host the project at a path configured with `VITE_BASE`.

### Deploying to a subdirectory

```bash
VITE_BASE=/repository-name/ npm run build
```

The router and Vite asset URLs respect the base path, but deep links still need the host’s SPA fallback.

## Project structure

```text
src/
  App.jsx                  Router, shared chrome and scroll manager
  main.jsx                 React entry point
  components/
    SiteHeader.jsx         Desktop nav, mobile menu, focus trap
    SiteFooter.jsx         Footer and section links
    BackToTop.jsx          Scroll-to-top control
    Gallery.jsx            Expandable masonry gallery
    Lightbox.jsx           Native <dialog> image viewer
  data/
    credentials.js         19 credentials, categories and links
    gallery.js             18 gallery photographs
  hooks/
    usePageEffects.js      Reveal, counters and scroll spy
    useDocumentMeta.js     Per-route title and description
  pages/
    HomePage.jsx
    CredentialsPage.jsx
    NotFoundPage.jsx
  sections/                Page sections (hero, about, values, work, ...)
  index.css                Tailwind entry and custom components
  fonts/                   Self-hosted WOFF2 files
public/
  assets/                  Images, CV and certificate PDFs
  favicon.svg
  robots.txt
  _redirects
```

## Editing content

- **Credentials** live in `src/data/credentials.js`. Each entry has a unique `id`, `category`, search keywords, issuer, title, date, image metadata and verification/download links.
- **Gallery** items live in `src/data/gallery.js`. Set `extra: true` for photographs revealed by “Show 5 more photographs”.
- **Long-form sections** are in `src/sections/`. Section numbering, editorial copy and links are plain JSX.
- **Design tokens** are in `tailwind.config.js`. Custom component classes are in `src/index.css`.

If you change gallery or credential counts, update the stats and filter counts in `src/pages/CredentialsPage.jsx`, `src/data/credentials.js` and the home-page copy.

## Assets

The `public/assets` tree is a copy of the static site’s optimised media:

- `assets/images/` — portrait, gallery, badges, certificate previews and social image
- `assets/files/` — CV and certificate PDFs

Asset URLs are relative, so they work at the domain root and at a one-level route such as `/certifications`.

## Before publishing

1. Set the production domain and add canonical URLs.
2. Make `og:image` and `twitter:image` absolute URLs.
3. Add `sitemap.xml`.
4. Confirm the host serves the app shell for `/certifications` and unknown paths.
5. Run a browser pass in Safari, Chrome and Firefox, including keyboard navigation and reduced-motion mode.

The original static site remains available in the parent directory and needs no build step.
