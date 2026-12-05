# Dr. Thae Nu Khine — Portfolio

A three-page personal portfolio for a Public Health professional, healthcare marketing and business-intelligence leader working at the intersection of care, data and AI.

The repository contains **two builds of the same portfolio**:

- the original **hand-authored static site** at the repository root — open `index.html`, no build step;
- a **React + Vite version** in `react-portfolio/` — see `react-portfolio/README.md` for setup, routes and deployment.

The static build is documented below. Both versions share the same content, imagery, palette and interactions.

---

## Static build

Built with **hand-authored HTML**, **Tailwind CSS** and **vanilla JavaScript**. No framework, no runtime dependencies, no backend. The compiled CSS is committed, so the site can be opened directly or deployed to any static host.

---

## What is in the box

| Page | What it does |
| --- | --- |
| `index.html` | The main narrative: hero, about, core values, expertise, six-role experience timeline, Hey Ma Ma + campaign case studies, research, awards, featured credentials, gallery and contact |
| `certifications.html` | The full credential wall: 19 credentials, category filters, live search, verification links and downloadable PDFs |
| `404.html` | A styled not-found page with routes back into the site |

Other pieces:

- `spec.md` — the full product, content, design and technical specification.
- `assets/js/main.js` — every interaction: mobile menu, scroll spy, reveals, counters, lightbox, form, copy-email, credential filtering.
- `assets/css/styles.css` — compiled and minified Tailwind output.
- `assets/fonts/` — self-hosted Fraunces and Inter WOFF2 files.
- `assets/images/` — portrait, 18 gallery photographs, 9 badges, certificate previews and a 1200×630 social image.
- `assets/files/` — CV and 17 certificate PDFs.
- `scripts/prepare-assets.py` — reproducible media pipeline from the original source folders.
- `scripts/qa.py` — headless-Chrome smoke test for layout, JS errors, broken images and interactions.

---

## Quick start

### Open it directly

Double-click `index.html`. Everything except the server-relative niceties works from the filesystem.

### Or serve it locally (recommended)

```bash
cd portfolio_website
python3 -m http.server 4173
```

Open <http://localhost:4173>.

A local server is recommended because browsers treat `file://` pages differently for downloads and some security APIs.

---

## Editing content

### Text and sections

All copy lives directly in the HTML. The main page is organised with clear section comments:

```html
<!-- 01 · About -->
<!-- 02 · Core values -->
<!-- 03 · Expertise -->
<!-- 04 · Experience -->
<!-- 05 · Selected work -->
<!-- 06 · Research & global network -->
<!-- 07 · Recognition & education -->
<!-- 08 · Credentials -->
<!-- 09 · Gallery -->
<!-- 10 · Contact -->
```

Edit the text in place. Preserve heading order, `alt` text and link attributes when changing content.

### Credentials

Each credential is an `<article class="credential-card">` with:

- a unique `id` for deep links,
- `data-category` used by the filter buttons,
- `data-search` with extra keywords,
- verification and certificate links.

If you add or remove a credential, update the counts shown in the hero, the filter buttons and the page copy (currently 19 credentials, 9 badges, 5 categories).

### Gallery

The gallery uses a repeating card pattern:

```html
<button type="button"
        class="gallery-item group ..."
        data-full="assets/images/gallery/photo.webp"
        data-caption="Caption"
        data-category="Work"
        aria-label="View larger: Caption">
  <img src="assets/images/gallery/photo-thumb.webp" ... />
  ...
</button>
```

The first 13 photographs are visible. Cards with `gallery-extra` are hidden until “Show 5 more photographs” is clicked. The lightbox reads `data-full`, `data-caption` and `data-category`, and navigates through all 18 items in DOM order.

### Contact form

The form does not use a backend. It validates the fields and opens the visitor’s mail client with a prefilled draft addressed to `thaenukhine1234@gmail.com`.

To change the recipient, update **both**:

1. the `mailto:` address in the `#contact-form` handler in `assets/js/main.js`;
2. the visible email links in the contact section and footer.

If you would rather use a hosted form service, replace the `submit` handler and remove the “nothing is stored” copy.

---

## Changing the design

### Design tokens

Colours, fonts, shadows, radii and animation keyframes live in `tailwind.config.js`.

| Token | Value | Used for |
| --- | --- | --- |
| `cream` | `#F7F3EA` | Page background |
| `paper` | `#FCFAF5` | Cards |
| `sand` | `#E9E0D0` | Image beds |
| `ink` | `#12211B` | Text, footer |
| `forest` | `#0F3D2E` | Brand, dark panels |
| `clay` | `#9F4E30` | Editorial accent |
| `gold` | `#C19A3E` | Dark-section accent |

Typography:

- Display: **Fraunces** (self-hosted variable, normal + italic).
- Body/UI: **Inter** (self-hosted variable).
- Burmese: system Myanmar fonts.

### Custom classes

Reusable components such as `.container-x`, `.section-pad`, `.display-lg`, `.btn-primary`, `.card`, `.chip`, `.timeline-role`, `.credential-card`, `.field` and `.gallery-item` are defined in `src/input.css`.

### Rebuilding CSS

`assets/css/styles.css` is committed, so this step is only needed after changing HTML classes or `src/input.css`.

**Option A — standalone Tailwind CLI (no Node.js required):**

```bash
./tailwindcss -c tailwind.config.js -i src/input.css -o assets/css/styles.css --minify
```

Download the standalone binary for your platform from the Tailwind CSS releases page and place it in the project root (or use an absolute path).

**Option B — npm, if Node.js is available:**

```bash
npm install
npm run css
```

Watch mode:

```bash
npx tailwindcss -c tailwind.config.js -i src/input.css -o assets/css/styles.css --watch
```

> Tailwind scans `./*.html` and `./assets/js/**/*.js`. If you add classes in a new file type, update `content` in `tailwind.config.js`.

---

## Rebuilding images and PDFs

The optimised assets are already committed. Rebuild them only if the portraits, gallery photos or certificates change.

```bash
pip install pillow pymupdf
python3 scripts/prepare-assets.py
```

The script reads from:

- `resume and photos/`
- `Badges and Certificates/`

and writes to:

- `assets/images/portrait-*.webp`
- `assets/images/gallery/`
- `assets/images/badges/`
- `assets/images/certificates/`
- `assets/images/og-image.jpg`
- `assets/files/Dr-Thae-Nu-Khine-CV.pdf`
- `assets/files/certificates/`
- `scripts/gallery.json`

Keep `scripts/gallery.json` in step with the gallery HTML if you add new photographs.

---

## Quality checks

A headless-Chrome smoke test covers desktop and mobile layouts, broken images, JavaScript errors, the mobile menu, the lightbox, “show more” gallery behaviour and credential filtering.

```bash
python3 scripts/qa.py
```

The script expects Google Chrome at the default macOS path. On another platform, edit the `CHROME` constant near the top of `scripts/qa.py` (or set it to your Chrome/Chromium executable).

What it checks:

- horizontal overflow at 1440 px and 390 px;
- console errors on load and interaction;
- broken or empty image sources;
- `alt` attributes on every image;
- mobile menu open/close;
- lightbox open/close and image wiring;
- gallery “show more” state;
- credential counts, category filter, search and clear-filters.

The test is intentionally lightweight and does not replace a manual pass in Safari and Firefox.

---

## Deployment

The site is fully static. Upload the folder to any of these:

- **GitHub Pages** — push the folder to a repository and enable Pages.
- **Netlify / Vercel / Cloudflare Pages** — drag the folder in, or connect the repository. No build command is required.
- **Any web host** — copy the files over FTP/SFTP.

You can exclude the source material and tooling from the deployed output:

```text
resume and photos/
Badges and Certificates/
scripts/
src/
tailwind.config.js
package.json
```

Keep `assets/`, the three HTML files and `favicon.svg`.

### Before going live

1. **Set the production URL.** Add a canonical link to each page.
2. **Make social images absolute.** `og:image` and `twitter:image` currently use relative paths; scrapers generally require absolute URLs.
3. **Check headers.** Serve `.webp`, `.woff2` and `.pdf` with the correct content types (most hosts do this automatically).
4. **Test downloads.** Confirm the CV and certificate PDFs open on the live host.
5. **Add a sitemap.** `robots.txt` is included and keeps the personal PDFs out of search; add `sitemap.xml` once the domain is known.

---

## Accessibility notes

The build targets WCAG 2.2 AA:

- semantic landmarks and a single `<h1>` per page;
- skip link and visible focus styles;
- keyboard-operable mobile menu and lightbox, with focus trapping and restoration;
- Escape closes overlays;
- meaningful `alt` text and `aria-hidden` decorations;
- form labels, required states and a polite status region;
- reduced-motion support for reveals, marquee and smooth scrolling;
- colour choices checked for contrast on each background.

If you change the palette, re-check contrast for body text, small metadata and button states.

---

## Privacy

- No analytics, cookies, tracking pixels or third-party scripts.
- Fonts are self-hosted.
- The contact form does not send or store data; it only prepares an email draft.
- The public site omits date of birth and exact street address.
- Photos and certificate files are personal material. Do not reuse them outside this portfolio without permission.

---

## Tech notes

- No Node.js is required to run or deploy the site.
- `<dialog>` powers the lightbox; browsers without it simply do not open the modal.
- `IntersectionObserver` powers reveals and counters, with a graceful fallback.
- The inline `<script>` in each page switches `no-js` → `js` so content is never hidden when JavaScript is unavailable.
- Relative paths make the site work from a subdirectory (for example a GitHub Pages project site).

---

## Credits

- **Design and build:** custom, for Dr. Thae Nu Khine.
- **Typefaces:** Fraunces and Inter, licensed under the SIL Open Font License.
- **Icons:** inline SVG, hand-drawn to match the visual language.
- **Framework:** Tailwind CSS, MIT licensed.
- **Content and photography:** Dr. Thae Nu Khine.

---

For the full design rationale, content model, requirements and acceptance criteria, see [`spec.md`](spec.md).
