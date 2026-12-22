# OVEEQ website (Next.js)

Next.js rebuild of the original static HTML site. The HTML version was removed from this
repo after the port and is still in git history (commit `1609976`). It follows the
same setup as the ERPGulf frontend: Next 16 App Router, TypeScript, `app/[locale]/…`
routes. The design and behaviour are the same as the original site.

```bash
npm install
npm run dev      # http://localhost:3000  (redirects to /en)
npm run build && npm start
npm run lint
```

Optional env: `NEXT_PUBLIC_ENQUIRY_EMAIL` sets the FormSubmit inbox for the contact form
(default `adil@oveeq.com`, as on the original site).

## Structure

| Path | What |
|---|---|
| `app/[locale]/layout.tsx` | Root layout: `<html lang dir>`, global CSS |
| `app/[locale]/page.tsx`, `about/`, `services/`, `partners/`, `contact/` | One route per original page (`index.html` → `/en`, `about.html` → `/en/about`, …) |
| `app/sitemap.ts`, `app/robots.ts` | Replace `sitemap.xml` / `robots.txt` |
| `components/layout/` | `Header` (nav, dropdown, mobile menu), `Footer`, `PageShell`, `ScrollProgress`, `PageEffects` (old scroll reveal, count-up, services pillar nav) |
| `components/<page>/` | One component per section of each page |
| `components/contact/ContactForm.tsx` | Contact form (FormSubmit AJAX, honeypot) |
| `lib/` | `i18n.ts` (locales), `metadata.ts` + `seo.ts` (titles, descriptions, OG), `jsonld.ts` (structured data) |
| `styles/ds/` | **Design system**: `tokens.css` (colour, type, spacing, radius, shadow) and `base.css` (the `ds-*` components) |
| `components/ui/` | Shared components: `Button`, `Hero`, `Section`, `SectionHeading`, `Card`, `LogoTile`, `ProcessSteps`, `Faq`, `ClosingCta` |
| `styles/header.css`, `styles/footer.css` | The one header (desktop pill, dropdowns, mobile menu) and the one footer |
| `styles/pages/<page>.css` | Page CSS, scoped to that page. Being replaced page by page by the design system |
| `public/assets/` | Fonts, images, logos, favicons (same paths as the original) |
| `proxy.ts` | Adds the locale prefix (`/about` → `/en/about`) |
| `next.config.ts` | CSP and security headers, 301 redirects from the old `*.html` URLs |

## Technology pages

`/en/technology/{infrastructure,cybersecurity,software}` (category pages) and
`/en/technology/<category>/<vendor>` (30 vendor pages, e.g. `/en/technology/infrastructure/dell`).
The Technology menu and the partners-page logo tiles link to them, and `/en/technology` redirects to `/en/partners`.

- **Content:** everything is in `lib/technology.ts` (categories, vendors, drafted copy). The copy
  is a **draft for review** and deliberately makes no partner or certification claims.
- **Templates:** each category has its own `CategoryTemplate` and `VendorTemplate` in
  `components/technology/<category>/`. They compose the shared blocks in
  `components/technology/shared/` in a category-specific order and variant:

  | Category | Pillar variant | Process section | Category page order |
  |---|---|---|---|
  | Infrastructure & Hardware | light | Deployment & Support | hero → vendors → pillar → process → CTA |
  | Cybersecurity | navy | NCA-Aligned Approach | hero → pillar → process → vendors → CTA |
  | Software & Platforms | light | Licensing to Adoption | hero → vendors → process → pillar → CTA |

  Vendor pages: hero → pillar (vendor offerings) → process → other vendors in the category → CTA.
- **Shared blocks:** all reuse existing markup. The hero, logo tiles and CTA strip come from the partners page.
  The pillar (light/navy) and process steps come from the services page, and the icons from services too.
- **Styles:** `styles/pages/technology.css` is generated (the partners page CSS plus only the services
  pillar/process classes, scoped to `pg-technology`):
  ```bash
  git show 1609976:partners.html > /tmp/o/partners.html; git show 1609976:services.html > /tmp/o/services.html
  ORIG=/tmp/o npm run css:technology
  ```
  `styles/pages/technology-overrides.css` holds two hand-written tints that keep the process section
  identical to /services.

## Locales

`en` and `ar` both exist. The content is English-only for now: `/ar` renders the same pages
right-to-left and is marked `noindex` (and left out of the sitemap) until Arabic copy is added.

## Design system

New and redesigned pages use `styles/ds/` and `components/ui/`, not page CSS.

- **Tokens** (`--ds-*`): brand colours only (navy `#04060f #050920 #001238`, blue `#0066ff #0055ee #3385ff`,
  deep blue `#001c66 #00318f`, pale `#f0f4ff #d5e6ff`). Do not add accent colours. Type: H1 64/36 px
  (desktop/phone), H2 44/28, H3 22/20, body 16, nothing under 13. Sections are 96 px apart on desktop,
  56 px on phones; content is 1200 px wide.
- **Components:** one primary `Button` per screen. `Faq` uses native `<details>`. The only animation is
  the CSS `ds-fade` (it needs no JavaScript and is off under `prefers-reduced-motion`).
- **Specificity:** `ds-*` rules are nested under `:root:root` so they beat the old page reset
  (`:root:has(.pg-x) *{margin:0;padding:0}`) while page stylesheets still exist.
- **Right-to-left:** use logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`).
- `/en/dev/design-system` shows every component (temporary, noindex).

## Do NOT regenerate page CSS

`npm run scope-css` and `npm run css:technology` rebuild a page stylesheet from the **old HTML site**.
They would overwrite pages that have been redesigned (and the header/footer rules that were moved
into `styles/header.css` and `styles/footer.css`). Do not run them on any page that has been redesigned.
The `Technology pages` section above describes the old setup and is out of date: the technology and
services pages now use their own `sv-*.css` / `technology-*.css` files.

## How the old page styles work (legacy, being retired)

Each original page has its own full stylesheet, and many selectors (`nav`, `.btn-primary`,
`footer`, `.page-hero`, `:root` variables) differ between pages. To keep every page
pixel-identical, each page's CSS is ported verbatim and scoped by
`scripts/scope-css.mjs`:

- every selector is prefixed with `:root:has(.pg-<page>)`, and `PageShell` renders a
  `display: contents` wrapper with that class, so a page's rules only apply while it is mounted;
- `@keyframes` are renamed `<page>-<name>`;
- `@font-face` rules live once in `app/globals.css`.

To regenerate a page stylesheet, pull the original HTML out of git history:

```bash
git show 1609976:about.html > /tmp/about.html
npm run scope-css -- /tmp/about.html about
```

Tailwind v4 is installed, but without preflight (so it can't reset the design),
and its utilities are **prefixed**: `tw:flex`, `tw:mt-4`. The prefix matters because the
original markup uses class names such as `hidden` and `visible` that Tailwind would otherwise
turn into display/visibility utilities.

## Porting aid

`scripts/html-to-jsx.py` converts a line range of an original page into JSX (class names,
SVG attributes, internal links → `<Link>`, whitespace that HTML renders). It was used to
generate the section components:

```bash
git show 1609976:index.html > /tmp/index.html
python3 -I scripts/html-to-jsx.py /tmp/index.html 618 642
```
