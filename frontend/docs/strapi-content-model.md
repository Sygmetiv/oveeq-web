# Strapi content model (vendors)

Not active. The site reads content through `lib/content` (`content` in `lib/content/index.ts`). Today that is `staticProvider` (files in `content/`). To switch: set `CONTENT_SOURCE=strapi`, `STRAPI_URL`, `STRAPI_TOKEN`, `REVALIDATE_SECRET` (see `.env.example`). Nothing else in the site changes: pages, menu, sitemap and pager only call the provider.

## Collection type `vendor` (Draft & Publish on, Internationalization on: `en`, `ar`)

One entry per vendor and category: Infrastructure (10), Cybersecurity (10), Software & Platforms (10). The field names below match `Vendor` in `lib/content/types.ts` exactly, so `lib/content/strapi.ts` maps them without renaming.

### Shared fields (not localized)
| Field | Type | Notes |
|---|---|---|
| `slug` | UID, unique per category | URL segment |
| `category` | Enumeration | `infrastructure`, `cybersecurity`, `software` |
| `order` | Integer | menu / grid order |
| `area` | Enumeration | Software only (the six areas in `lib/content/types.ts`) |
| `name` | Short text | product/company name, never translated |
| `logo` | Component: `src` media, `darkSrc` media (optional), `alt`, `treatment` | |
| `theme` | Component: `accent`, `accentLight`, `deep`, `glow` (required colours); `tint`, `ink`, `inkOnDark`, `btnFrom`, `btnTo`, `onAccent`, `glowStrength` (optional) | |
| `icon`, `illustration`, `art`, `domain`, `level`, `kind`, `number`, `verified` | Enumerations / numbers / booleans inside the repeatable components below | not localized |
| image fields (`intro.image`, family and platform `image`) | Media (or `art` enumeration for a built-in illustration) | |

### Localized fields (every text field)
`hero` (eyebrow, headline: before/highlight/after, paragraph, stats[value,label]) · `intro` (eyebrow, headline, highlight, paragraph, benefits[title,text], pills[]) · `productFamilies[]` (title, text, tags[]) · `featuredPlatforms` (eyebrow, headline, paragraph, items[name, text[], topic, cta]) · `whyUs` (section text, cards[title,text]) · `process` (section text, steps[title,text], note) · `coverage[].label` · `threatMap` (section text, items[threat,control,text]) · `faq` (section text, items[question,answer]) · `cta` (tag,title) · `seo` (title, description).

Create the nested objects as **Components** (repeatable where they are arrays) and mark their text fields localized. `faq.verified` stays shared: JSON-LD for FAQs is only written when it is true.

## Rules the content must keep (also enforced by `lib/content/validate.ts` on the static files)
- No partner tier, specialisation, award, certification, customer, project-count or years claims; no compliance guarantees, prices or shop links.
- `verified: false` on featured platforms and FAQ until the client approves the wording.
- Arabic is not translated yet: `ar` entries may be empty; the site falls back to English.

## Media
Upload images to the Strapi media library with alternative text (empty alt = decorative). The provider turns media objects into absolute URLs using `STRAPI_URL`. Add the Strapi host to `images.remotePatterns` in `next.config` when you enable it. Missing images show vendor-tinted placeholders.

## Import the current content
`node --experimental-strip-types --import ./scripts/ts-register.mjs scripts/export-vendors-json.ts` writes `strapi-export/<category>/<slug>.json` (30 files, English). Use it as the source for a one-off import script or manual entry; local image paths must be replaced by uploaded media.

## Publishing
In Strapi add a webhook (events: entry publish, unpublish, update) to `POST https://<site>/api/revalidate` with header `x-revalidate-secret: <REVALIDATE_SECRET>`. Body `{ "slug": "microsoft" }` refreshes one vendor; no slug refreshes all. Fetches are also cached for one hour as a fallback.

## Not done yet
- A `category` type (categories still come from `content/categories.ts`).
- Strapi permission setup (give the API token read access to `vendor` only).
- Field-level checks of the Strapi response against `validateVendor` (add a call in `strapi.ts` before enabling).
