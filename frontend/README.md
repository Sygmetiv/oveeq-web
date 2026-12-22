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
| `components/layout/` | `Header` (nav, dropdown, mobile menu), `Footer`, `PageShell`, `ScrollProgress`, `PageEffects` |
| `components/<page>/`, `components/services/template/`, `components/technology/template/` | Page sections and the shared page templates |
| `components/contact/ContactForm.tsx` | Contact form (FormSubmit AJAX, honeypot) |
| `lib/` | `i18n.ts` (locales), `metadata.ts` + `seo.ts` (titles, descriptions, OG), `jsonld.ts` (structured data) |
| `styles/ds/` | **Design system**: `tokens.css` (colour, type, spacing, radius, shadow) and `base.css` (the `ds-*` components) |
| `components/ui/` | Shared components: `Button`, `Hero`, `Section`, `SectionHeading`, `Card`, `LogoTile`, `ProcessSteps`, `Faq`, `ClosingCta`, `Breadcrumb`, `InPageMenu`, `MoreList` |
| `styles/header.css`, `styles/footer.css` | The one header (desktop pill, dropdowns, mobile menu) and the one footer |
| `public/assets/` | Fonts, images, logos, favicons (same paths as the original) |
| `proxy.ts` | Adds the locale prefix (`/about` → `/en/about`) |
| `next.config.ts` | CSP and security headers, 301 redirects from the old `*.html` URLs |

## Technology pages

`/en/technology` (hub, on the design system), `/en/technology/{infrastructure,cybersecurity,software}` (3 category pages) and
`/en/technology/<category>/<vendor>` (30 vendor pages). `/en/partners` shows the same overview as the hub.

- **Category and vendor pages keep the original (pre-redesign) layouts**: `components/technology/<category>/` and
  `components/technology/shared/`, styled by `styles/pages/technology*.css`. Do not restyle them without asking.
- **Hub:** `components/technology/template/TechnologyHub.tsx`.
- **Content:** `lib/technology.ts` and `content/vendors/*.ts` through `lib/content`. The copy is a **draft for review**.

## Services pages

The Services hub (`/en/services`) is on the design system. The 3 pillar pages and 17 service pages keep the original
layouts (`components/services/`, `styles/pages/sv-*.css`). Do not restyle them without asking.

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
- **Specificity:** `ds-*` rules are nested under `:root:root`.
- **Right-to-left:** use logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`).
