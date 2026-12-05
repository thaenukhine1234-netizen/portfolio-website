# Portfolio Website — Specification

**Client:** Dr. Thae Nu Khine
**Project:** Personal portfolio for healthcare marketing, business intelligence and AI transformation work
**Status:** Delivered — static site and React build, ready to deploy
**Last updated:** December 2026

---

## 1. Product summary

A fast, accessible, editorial-quality portfolio that presents Dr. Thae Nu Khine as a Public Health professional turned marketing and business-intelligence leader. The site brings together three things a CV cannot do on its own:

1. A clear narrative of a career spanning clinical practice, national health marketing and executive leadership.
2. Proof of impact — campaigns, a live AI health product, awards and verified credentials.
3. A human dimension — photography from clinics, communities and life beyond work.

The result is a three-page static website (`index.html`, `certifications.html`, `404.html`) built with hand-authored HTML, vanilla JavaScript and compiled Tailwind CSS. It has **no runtime dependencies**, **no backend** and **no build requirement to view it**.

### React build

A second implementation lives in `react-portfolio/` and mirrors the same content and design with React 19, Vite 8, React Router 7 and Tailwind CSS. It adds component structure and data-driven credential/gallery grids while keeping the static site as the zero-build fallback. The React app is documented separately in `react-portfolio/README.md`; it needs a host-side SPA fallback for `/certifications` and deep links.

---

## 2. Goals and non-goals

### Goals

- Present a credible, premium personal brand appropriate to senior marketing, data and AI roles.
- Make the strongest work easy to find: current role, experience timeline, campaigns, Hey Ma Ma, awards and credentials.
- Give recruiters and collaborators a one-click CV download and a low-friction contact route.
- Show verified evidence for 19 credentials, with filters, search and links to Credly, Coursera and certificate PDFs.
- Meet WCAG 2.2 AA expectations in structure, focus, contrast, keyboard support and reduced-motion behaviour.
- Work well on a phone, a laptop and a slow connection.
- Be portable: open `index.html` locally, or upload the folder to any static host.

### Non-goals

- No login, CMS, database or server-side form handling.
- No analytics, tracking pixels or cookie banner.
- No blog. The site is a focused portfolio, not a publishing platform.
- No invented metrics, clients or credentials. Every claim maps to the source CV, certificates or public campaign links.
- No publication of date of birth or exact street address.

---

## 3. Audience and use cases

| Audience | What they need | Where the site helps |
| --- | --- | --- |
| Recruiters and hiring managers | Role history, scope, outcomes, CV, contact | Hero, stat strip, experience timeline, awards, contact |
| Marketing / BI / digital health leaders | Evidence of campaign and product work | Selected work, Hey Ma Ma, research, credentials |
| NGO, donor and public-health partners | Programme delivery and field credibility | Experience, research & global network, gallery |
| Conference and speaking organisers | A short professional biography and headshot | About, downloadable portrait, OG image |
| Peers and collaborators | Ways to connect | Contact form, email, phone, GitHub |

**Primary journeys**

1. **60-second scan:** land on the hero → read positioning → download CV or contact.
2. **Deep evaluation:** read the experience timeline → inspect campaigns → open a credential and verify it.
3. **Serendipity:** browse the gallery → learn about the person behind the role → get in touch.

---

## 4. Information architecture

### `index.html` — the narrative

| Section | Anchor | Purpose |
| --- | --- | --- |
| Header | — | Sticky navigation, CV download, contact CTA, mobile menu |
| Hero | `#main` | Name, positioning, portrait, award/credential proof, key stats |
| Keyword marquee | — | Fast signal of domains and capabilities |
| 01 About | `#about` | Public Health foundation, career story, working style, focus areas |
| 02 Core values | `#values` | Creativity, integrity and empowerment, illustrated with personal photography |
| 03 Expertise | `#expertise` | Six capability pillars |
| 04 Experience | `#experience` | Six roles, 2015–present, with scope and achievements |
| 05 Selected work | `#work` | Hey Ma Ma live AI product + six campaign case cards |
| 06 Research & network | `#research` | Four studies and international learning/community experience |
| 07 Recognition & foundations | `#recognition` | Five awards, two degrees, three languages |
| 08 Credentials | `#credentials` | Eight featured badges + link to the full credential wall |
| 09 Gallery | `#gallery` | 13 photographs, expandable to 18, with lightbox |
| 10 Contact | `#contact` | Email, phone, location, GitHub, mailto form |
| Footer | — | Navigation, contact links, CV, back to top |

### `certifications.html` — the evidence

- Page hero with credential totals.
- Sticky filter bar: all, AI & automation, data & analytics, marketing & digital, leadership & inclusion, social impact.
- Live text search across credential titles and keywords.
- Nineteen credential cards grouped visually by category, each with issue date, issuer, verification link and/or certificate download where available.
- Deep-link support: arriving at `certifications.html#google-ai-professional-certificate` scrolls to and briefly highlights the card.
- Empty state with a clear-filters action.
- Closing CTA back to the CV or portfolio.

### `404.html` — the graceful exit

- Same header, footer and visual language.
- Clear explanation and three routes back into the site.
- `noindex, follow` so error pages never enter search results.

---

## 5. Content model and facts

All public facts were derived from `resume and photos/DrThaeNuKhineResume.pdf`, the certificate PDFs in `Badges and Certificates/`, and the public campaign links embedded in the CV.

### Identity

- **Name:** Dr. Thae Nu Khine
- **Location:** Yangon, Myanmar (GMT+6:30)
- **Email:** `thaenukhine1234@gmail.com`
- **Phone:** `+95 9 976 555 306`
- **GitHub:** `https://github.com/thaenukhine1234-netizen`
- **Current role:** Senior Manager (Executive Department), MedSafe Innovation Myanmar, September 2026–present
- **Positioning:** Public Health professional · healthcare marketing · business intelligence · AI transformation

### Experience

| Period | Role | Organisation |
| --- | --- | --- |
| Sep 2026 – present | Senior Manager (Executive Department) | MedSafe Innovation Myanmar |
| Dec 2020 – Aug 2026 | Marketing Manager | MSI Reproductive Choices Myanmar |
| Jan 2020 – Dec 2020 | Project Coordinator | MSI Reproductive Choices Myanmar |
| Jan 2018 – Dec 2019 | Assistant Project Manager | MSI Reproductive Choices Myanmar |
| Dec 2016 – Dec 2017 | Center Manager | MSI Reproductive Choices Myanmar |
| Nov 2015 – Nov 2016 | Mobile Team Leader | MSI Reproductive Choices Myanmar (Magway Region) |

### Education and languages

- M.B., B.S. — University of Medicine 2, Yangon, 2008–2015
- Postgraduate Diploma in International Relations — University of Yangon, 2018–2019
- Burmese (native), English (IELTS 7.0), French (early B1 / Duolingo 67.6)

### Awards

1. 2025 — Finalist, Social Marketing Excellence Award (Operational Excellence), MSI Global
2. 2024 — Sale Excellence Award (Best Improvement in Sales/Productivity), MSI Global
3. 2023 — Best Overall Team, MSI Reproductive Choices Global
4. 2022 — Sale Excellence (Preselling & Regaining Market Share), MSI Global
5. 2017 — Best Team Performance in HIV Prevention, MSI Country Level

### Research and global experience

- Sentiment analysis for misoprostol among pharmaceutical outlets in Yangon.
- Healthcare-professional survey on clinical practice in post-abortion care with misoprostol.
- Gabor-Granger willingness-to-pay study for oral contraceptive pills.
- In-depth interviews with sales intermediaries on the OCP market in Mandalay Region.
- MSI Social Marketing Boot Camp, Uganda (2024).
- Community Mobilisation TOT, Zambia (2019).
- NAASM Forum, Myanmar (2019).
- Provider Share TOT, Ethiopia (2018).
- Member, Myanmar Data Tech (2026).

### Selected work

**Hey Ma Ma** — a live, Burmese-language women's health web app:

- Period health check and guidance.
- Contraception method guidance.
- WHO six-criteria pregnancy check.
- Ten-question menstrual health quiz.
- Period tracker with data export.
- Mobile-first Burmese UX.
- Live demo: `https://thaenukhine1234-netizen.github.io/hey_mama/`

**Campaigns** — Every Stage of Women's SRH; Post-Abortion Care; M-Health for DEI; Spread Your Wings; Cervical Screening Awareness; Digital Initiative for PAC & FP. Public Facebook links are used where available.

### Credentials (19)

| Category | Count | Credentials |
| --- | --- | --- |
| AI & automation | 9 | Google AI Professional Certificate; AI for App Building; AI for Content Creation; AI for Writing & Communicating; AI for Brainstorming & Planning; Google AI Fundamentals; Google AI Essentials; MMDT Build a Real Product with AI; AI for MSME Advancement |
| Data & analytics | 4 | Google AI for Data Analysis; Foundations: Data, Data, Everywhere; Marketing Analytics Foundation; A Practical Guide to Market Analysis |
| Marketing & digital | 3 | Value-Based Selling; Mobile First Fundamentals; Digital Garage |
| Leadership & inclusion | 2 | Diversity, Equality & Inclusion at MSI; Innovation & Creativity (Harvard ManageMentor) |
| Social impact | 1 | Women Entrepreneurship & Empowerment (UNDP) |

Seventeen certificate PDFs are available for download. The MMDT certificate is shown without a file; the Marketing Analytics Foundation certificate is available as an on-page preview.

### Privacy decisions

- Date of birth is not published.
- Exact residential address is not published; only "Yangon, Myanmar" is shown.
- The contact form does not store or transmit data. It opens the visitor's email client with a prefilled draft.
- No analytics or third-party scripts are embedded.

---

## 6. Functional requirements

### Global

- **FR-1** Sticky header with a subtle scrolled state.
- **FR-2** Desktop navigation with active-section highlighting on the home page.
- **FR-3** Accessible mobile menu: open/close, Escape to close, focus trap, background scroll lock, focus return.
- **FR-4** "Skip to content" link for keyboard users.
- **FR-5** Back-to-top button appears after scrolling and respects reduced motion.
- **FR-6** Current year is injected into every footer.
- **FR-7** Scroll-reveal animation is progressive enhancement; content remains visible when JS or IntersectionObserver is unavailable and when reduced motion is requested.

### Home page

- **FR-8** Animated stat counters run once when they enter the viewport.
- **FR-9** Gallery opens a native `<dialog>` lightbox with image, caption, category and counter.
- **FR-10** Lightbox supports previous/next buttons, Left/Right arrow keys, Escape, backdrop click and close button.
- **FR-11** Gallery starts with 13 photographs; "Show 5 more photographs" reveals the remaining five and hides itself.
- **FR-12** Contact form validates required fields, then builds a `mailto:` link containing name, email, subject and message. A status message explains what happened.

### Credentials page

- **FR-13** Category filters update the visible cards and the count label.
- **FR-14** Search filters by title and hidden keyword text; search and category filters combine.
- **FR-15** Empty state appears when no cards match; "Clear filters" resets both.
- **FR-16** Deep links to a credential card trigger a temporary highlight.
- **FR-17** External verification and certificate links open in a new tab with `rel="noopener"`.

### Content behaviour

- **FR-18** CV, certificate PDFs and external campaign links are real, working links.
- **FR-19** All images have meaningful alternative text; decorative images and shapes are hidden from assistive technology.
- **FR-20** No link points to a missing local file.

---

## 7. Design direction

**Concept:** editorial healthcare premium. Calm, credible and human — closer to a well-designed annual report or a thoughtful magazine profile than a generic developer portfolio.

### Palette

| Token | Hex | Use |
| --- | --- | --- |
| Cream | `#F7F3EA` | Page background, light buttons |
| Paper | `#FCFAF5` | Cards, elevated surfaces |
| Sand | `#E9E0D0` | Image beds, warm neutral fills |
| Ink | `#12211B` | Primary text, footer, phone frame |
| Forest | `#0F3D2E` | Brand primary, dark sections, buttons |
| Forest deep | `#092A20` | Hero-adjacent dark panels, contact |
| Forest soft | `#1B5340` | Ambient glows |
| Moss | `#5B7565` | Small metadata |
| Sage | `#A9B8AB` | Soft ambient shapes |
| Clay | `#9F4E30` | Editorial accent, italic emphasis |
| Clay light | `#D08A6A` | Hover accents |
| Gold | `#C19A3E` | Dark-section accent, award cues |

### Typography

- **Display:** Fraunces variable, weights 300–900, normal and italic. Used for headlines, large numbers, pull quotes and credential titles.
- **Body/UI:** Inter variable, weights 300–700.
- **Burmese:** system Myanmar fonts (`Myanmar Sangam MN`, `Myanmar Text`, `Noto Sans Myanmar`, `Padauk`).
- Fonts are self-hosted WOFF2 files in `assets/fonts/`, preloaded for the two most important faces. No Google Fonts request at runtime.

### Layout and components

- Max content width: `78rem`, with responsive gutters (`1.25rem` → `2rem` → `2.5rem`).
- Section rhythm: `5rem` → `6rem` → `7rem` vertical padding.
- Components: eyebrow labels, section rules, display headings, chips, cards, timeline rows, phone mock-up, campaign cards, credential cards, filter buttons, fields, footer links.
- Decorative language: arch and offset frames, thin rules, subtle grid, soft blurred colour fields, grain-free restraint.
- Motion: short fade/translate reveals, gentle hovers, a slow keyword marquee. Everything is disabled or reduced under `prefers-reduced-motion`.

### Imagery

- Portrait and gallery images are WebP, resized and compressed for the web.
- Gallery uses a responsive masonry-style CSS columns layout with thumbnail files and full-size images reserved for the lightbox.
- Badges and certificate previews are normalised into consistent card frames.
- Social share image is a 1200×630 JPEG.

---

## 8. Technical architecture

### Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Markup | Hand-authored HTML5 | Full control, no framework runtime, excellent baseline performance |
| Styling | Tailwind CSS 3.4 compiled ahead of time | Utility speed with a committed, minified stylesheet; no CDN |
| Behaviour | Vanilla JavaScript (ES2015+) | Small, dependency-free, easy to audit and host anywhere |
| Fonts | Self-hosted WOFF2 | Privacy, speed, no third-party requests |
| Media pipeline | Python + Pillow + PyMuPDF | Reproducible image/PDF processing from the source folders |
| QA | Python + headless Chrome | Catches layout overflow, JS errors, broken assets and interaction regressions |

**Why not a framework?** The site has three pages and a handful of interactions. A framework would add build complexity and runtime weight without improving the experience. The static approach also works on machines without Node.js, which matters for this handoff.

### File structure

```text
.
├── index.html                  # Main narrative page
├── certifications.html         # Filterable credential wall
├── 404.html                    # Not-found page
├── favicon.svg                 # Monogram favicon
├── robots.txt                  # Crawler rules; keeps personal PDFs out of search
├── spec.md                     # This document
├── readme.md                   # Setup, editing and deployment guide
├── package.json                # Optional npm scripts for CSS/QA
├── tailwind.config.js          # Design tokens and content paths
├── src/
│   └── input.css               # Tailwind source + custom component styles
├── assets/
│   ├── css/styles.css          # Compiled, minified Tailwind output (committed)
│   ├── js/main.js              # All interactions
│   ├── fonts/                  # Fraunces + Inter WOFF2
│   ├── images/                 # Portrait, gallery, badges, previews, OG image
│   └── files/                  # CV + certificate PDFs
├── scripts/
│   ├── prepare-assets.py       # Rebuilds optimized assets from source folders
│   ├── gallery.json            # Gallery manifest generated by the script
│   └── qa.py                   # Headless Chrome smoke test
├── resume and photos/          # Source material (not needed in deployment)
└── Badges and Certificates/    # Source material (not needed in deployment)
```

### Runtime behaviour

- `assets/js/main.js` is loaded with `defer`.
- An inline head script swaps `no-js` for `js` so reveal styles only apply when JavaScript is available.
- `IntersectionObserver` handles reveals and counters; missing support falls back to visible content.
- The gallery uses `<dialog>` with `showModal()` for native focus containment and Escape handling.
- The credentials page filters in memory; no network request is made.
- `mailto:` is the only form submission path.

### Browser support

- Current Chrome, Edge, Firefox and Safari (desktop and mobile).
- `<dialog>` requires a modern browser; the rest of the site remains usable without it.
- CSS `clamp()`, `text-wrap: balance`, `dvh` and `backdrop-filter` are progressive enhancements.

---

## 9. Accessibility

Target: **WCAG 2.2 AA**.

- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- One `<h1>` per page, with a logical heading hierarchy.
- Visible focus rings using the clay/forest palette, including a dedicated dark-section focus style.
- Skip link as the first focusable element.
- Keyboard-operable menu and lightbox; Escape closes both; focus is trapped in the mobile menu and restored on close.
- Lightbox has labelled controls and a live caption; arrow-key support.
- All meaningful images have alt text; decorative shapes use `aria-hidden="true"`.
- Form fields have visible labels, required states and a polite status region.
- `prefers-reduced-motion` disables reveals, marquee and smooth scrolling.
- Body copy colours are chosen for contrast on cream, paper, forest and ink backgrounds.
- No information is conveyed by colour alone: the current nav item also changes background and underline.

---

## 10. Performance and SEO

### Performance

- No third-party JavaScript, fonts or CSS at runtime.
- One stylesheet (≈52 KB minified) and one small JS file.
- Hero portrait is preloaded with `srcset`/`sizes` and `fetchpriority="high"`.
- All non-hero images use `loading="lazy"` and `decoding="async"`.
- Gallery thumbnails are 700 px wide; full-size images are only loaded when the lightbox opens.
- Images total ≈4.8 MB across 58 files; downloadable documents total ≈13 MB and are only fetched on demand.
- Fonts are subset WOFF2 with `font-display: swap`.

### SEO

- Unique title, description and social metadata per page.
- Open Graph and Twitter card tags.
- JSON-LD `Person` schema on the home page with role, employer, alumni, languages, awards and GitHub.
- Descriptive alt text and semantic headings.
- `404.html` is `noindex, follow`.
- No canonical URL is set because the production domain is not yet fixed.

**Deployment checklist:** replace relative `og:image`/`twitter:image` values with absolute production URLs, add a canonical link, and add `sitemap.xml` once the domain is known. A `robots.txt` that keeps `/assets/files/` out of search is included.

---

## 11. Content and asset pipeline

`scripts/prepare-assets.py` is the single source of truth for derived media. It:

1. Reads the portrait and 18 gallery photographs from `resume and photos/`.
2. Applies EXIF orientation, converts to RGB and writes full-size + thumbnail WebP files.
3. Normalises nine badge PNGs.
4. Renders nine certificate PDFs to WebP previews and copies one JPG certificate preview.
5. Copies the CV and 17 certificate PDFs into `assets/files/`.
6. Builds the 1200×630 social image with a dark editorial overlay.
7. Writes `scripts/gallery.json` so captions and categories stay in sync with the HTML.

Requirements: Python 3, Pillow, PyMuPDF (`pip install pillow pymupdf`).

```bash
python3 scripts/prepare-assets.py
```

The generated assets are committed, so a rebuild is only needed when source material changes.

---

## 12. Build and deployment

The site is plain static files. There is no runtime build step.

```bash
# View locally
python3 -m http.server 4173
# then open http://localhost:4173

# Or simply open index.html in a browser
```

Rebuild CSS after editing HTML classes or `src/input.css`:

```bash
# Standalone Tailwind CLI (no Node.js required)
./tailwindcss -c tailwind.config.js -i src/input.css -o assets/css/styles.css --minify

# If Node.js is available
npx tailwindcss -c tailwind.config.js -i src/input.css -o assets/css/styles.css --minify
```

Deploy by uploading the site folder (excluding source folders and `scripts/` if desired) to GitHub Pages, Netlify, Vercel, Cloudflare Pages or any static host. Relative paths mean it works from a subdirectory as well as a root domain.

---

## 13. Acceptance criteria

- [x] `index.html`, `certifications.html`, `404.html`, `spec.md`, `readme.md` exist.
- [x] All local links and asset references resolve.
- [x] All 19 credentials appear; category counts match the filter labels.
- [x] Category filters and search combine correctly; empty state and clear action work.
- [x] CV and certificate downloads resolve.
- [x] Mobile menu opens, closes, traps focus and restores focus.
- [x] Gallery lightbox opens, navigates with buttons and arrow keys, and closes.
- [x] "Show 5 more" reveals all 18 photographs.
- [x] Contact form opens a prefilled email draft and does not post data.
- [x] No horizontal overflow at desktop or mobile widths.
- [x] No JavaScript console errors on load or interaction.
- [x] `prefers-reduced-motion` disables non-essential motion.
- [x] Responsive layout verified at 1440 px and 390 px viewports.
- [x] No date of birth or exact street address is published.

---

## 14. Assumptions and future work

### Assumptions

- The CV, campaign links and credentials are accurate as supplied.
- The production domain is not yet known; metadata uses relative social image paths until deployment.
- The site is English-first with Burmese content in the Hey Ma Ma preview and Burmese font support.
- The contact form intentionally uses `mailto:` rather than a form service.

### Possible next steps

- Add a `sitemap.xml` once the domain is fixed (`robots.txt` is included).
- Add absolute canonical and social image URLs.
- Replace the mailto form with a privacy-respecting form endpoint if a hosted inbox is preferred.
- Add a short writing/blog section if publishing becomes part of the strategy.
- Add PDF case studies for the campaigns if approved assets become available.
- Add more verified outcomes (reach, revenue, service uptake) where the client is comfortable publishing them.
- Consider a print stylesheet/CV view if a one-page PDF version of the portfolio is needed.

---

*This specification is the design and delivery record for the December 2026 build. Content changes should be made in the HTML and, where relevant, in `scripts/prepare-assets.py` so the derived assets stay reproducible.*
