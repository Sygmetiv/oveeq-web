# Strapi content model (vendors and services)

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

## Services: collection types `service-pillar` and `service` (Draft & Publish on, Internationalization on: `en`, `ar`)

The Services section is 3 pillars (Hardware & Infrastructure, Professional Services, Digital Solutions) and 17 services (6 + 6 + 5). Field names match `ServicePillar` and `Service` in `lib/content/types.ts`, so `lib/content/strapi.ts` maps them without renaming. Content today lives in `content/services/pillars.ts` and one file per service.

### `service-pillar` (3 entries)
| Field | Type | Shared / localized |
|---|---|---|
| `slug` | UID, one of `hardware-infrastructure`, `professional-services`, `digital-solutions` | shared |
| `order` | Integer (1 to 3) | shared |
| `template` | Enumeration `hardware`, `professional`, `digital` (picks the page design) | shared |
| `hubId` | Enumeration `hardware`, `professional`, `digital` (anchor of the card on `/services`) | shared |
| `icon`, `art` | Enumerations: the icon keys and the `ServiceArtKey` list | shared |
| `theme` | Component: `accent`, `accentLight`, `deep`, `glow` (required hex colours); `tint`, `ink`, `inkOnDark`, `btnFrom`, `btnTo`, `onAccent`, `glowStrength` (optional) | shared |
| `colors` | Component: `surface`, `surfaceAlt`, `line`, `decor`, `decorText` (hex) | shared |
| `image` | Media (+ alternative text, which is localized) | shared / alt localized |
| `relatedVendors` | JSON array of vendor slugs | shared |
| `name`, `summary`, `hubCta` | Short text / text | localized |
| `hero` | Component: `eyebrow`, `headline` (component: `before`, `highlight`, `after`), `paragraph`, `stats` (repeatable: `value`, `label`) | text localized |
| `cta` | Component: `tag`, `title`, `button` | localized |
| `seo` | Component: `title`, `description` | localized |
| `blocks` | JSON, the template blocks (see below) | localized |

### `service` (17 entries)
| Field | Type | Shared / localized |
|---|---|---|
| `slug` | UID, unique across all pillars | shared |
| `pillarSlug` | Enumeration (the three pillar slugs). A relation to `service-pillar` also works; the provider filters on `pillarSlug`. | shared |
| `order` | Integer (1 to the pillar's count, no gaps) | shared |
| `legacyId` | Short text, e.g. `svc-networking` (the old anchor on `/services`; the hub redirects it to this page) | shared |
| `icon`, `art` | Enumerations (the 17 service keys) | shared |
| `relatedVendors` | JSON array of vendor slugs | shared |
| `name`, `summary` | Short text / text | localized |
| `hero`, `cta`, `seo` | Components as for the pillar | text localized |
| `faq` | Component: `items` (repeatable: `question`, `answer`), `verified` (boolean, shared) | text localized |
| `blocks` | JSON, the template blocks (see below) | localized |

### The `blocks` JSON
`blocks` is a discriminated object: `kind` is `hardware`, `professional` or `digital` and must equal the pillar's `template`. The exact shape per kind is `HardwarePillarBlocks`, `HardwareServiceBlocks`, `ProfessionalPillarBlocks`, `ProfessionalServiceBlocks`, `DigitalPillarBlocks` and `DigitalServiceBlocks` in `lib/content/types.ts`. It is a JSON field because Strapi 5 does not populate deeply nested components with `populate=*`, and the blocks are plain values only (strings, numbers, booleans, slugs, icon keys). Trade-off: editors change it as JSON, and the shared values inside it (icon keys, `serviceSlug`, `x` and `y`, `code`, `size`) are repeated in every locale and must be kept identical. If editors need forms, replace it with a Dynamic Zone of components (max one item) and extend `PILLAR_POPULATE` and `SERVICE_POPULATE` in `lib/content/strapi.ts`.

### Rules enforced on the static files (and to check before enabling Strapi)
`validateServicePillar`, `validateService` and `validateServiceCatalog` in `lib/content/validate.ts` check: exactly 3 pillars with 6, 6 and 5 services; continuous orders; unique slugs and legacy ids; vendor, rack-bay, bento, map and related-service references; counts and length guides per block; contrast of the colours; wording (no SLA, uptime, response-time, price, percentage, partner, certification or stronger-NCA claims). Run `node --experimental-strip-types --import ./scripts/ts-register.mjs scripts/validate-services.ts` to see errors and warnings (warnings are hidden in production builds). TODO: call these validators on the Strapi response in `strapi.ts` before enabling it.
- `faq.verified` (and the Professional pillar's `blocks.faq.verified`) stays false until the client approves the answers: FAQPage JSON-LD is only written when it is true.
- Arabic is not translated: `ar` entries may be empty and the site falls back to English. `ar` is not a Strapi field: with Strapi, the locale is chosen by the `locale` query.

### Import
The export script also writes `strapi-export/service-pillars/<slug>.json` (3) and `strapi-export/services/<slug>.json` (17). Local image paths (`image.src`) must be replaced by uploaded media.

### Webhook
Same webhook as the vendors. Strapi's default body (`model` and `entry.slug`) is understood: `service` refreshes `service:<slug>` and `services`; `service-pillar` refreshes `service-pillar:<slug>` and `service-pillars`. Menu, sitemap, hub and pager are refreshed with the layout.

## Not done yet
- Strapi permissions: the API token also needs read access to `service-pillar` and `service`.
- A `category` type (categories still come from `content/categories.ts`).
- Strapi permission setup (read access to `vendor`).
- Field-level checks of the Strapi response against `validateVendor` (add a call in `strapi.ts` before enabling).
