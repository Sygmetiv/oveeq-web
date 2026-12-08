# Services assets checklist

The Services pages (hub, 3 pillars, 17 services) are built to work **without any new image files**: every illustration is original inline SVG drawn in code (`components/services/*/…Art.tsx`, `RackFaces.tsx`) and chosen by a string key in the content files. The only image files used are the three pillar photos the old Services page already used, plus the vendor logos from the Technology section.

## Files in use now (check, nothing to add)
| File | Used for | To do |
|---|---|---|
| `public/assets/images/pillar-hardware-infrastructure.jpg` | Hub card for Hardware & Infrastructure, `image` of the pillar | TODO(client): confirm the photo licence |
| `public/assets/images/pillar-professional-services.jpg` | Hub card for Professional Services | TODO(client): confirm the photo licence |
| `public/assets/images/pillar-digital-solutions.jpg` | Hub card for Digital Solutions | TODO(client): confirm the photo licence |
| `public/assets/images/pillar-professional-services-v2.jpg` | Not referenced by the Services pages (an older alternative) | Decide whether to keep it |
| `public/assets/logos/partners/*` (the `logo.src` of each vendor in `content/vendors/`) | Logo tiles ("Technology we work with", "Platforms we work with", service pages) | All 10 + 10 logos used by Services exist. TODO(client): check each brand's logo usage guidelines (see `docs/vendor-assets-checklist.md`). Logos load lazily, so a full-page screenshot can show blank tiles. |
| `public/assets/logos/logo-rgb.png` | Open Graph image for every page (the site-wide default) | See "Optional" below |

## Optional (not needed to launch)
| What | Size | Where it would go | Notes |
|---|---|---|---|
| A share image per pillar (Open Graph) | 1200 x 630, jpg or webp | `public/assets/images/og-<pillar-slug>.jpg`, then add an `ogImage` option in `lib/metadata.ts` | Today every page shares the logo image. Do not put text smaller than 40 px in it. |
| A photo per service | 4:3, at least 1200 x 900, under about 150 KB, webp | `public/assets/images/services/<service-slug>.webp`, then add an optional `image: Media` to `Service` | None is used today. Use the client's own or licensed photos with alternative text. Do not take images from reseller or competitor sites. |
| A real photo or render for each hardware bay | 16:9 | not used | The rack drawings are SVG; photos would replace `RackFaces.tsx` |

## Alternative text and media rules
- Every `Media` object has `src` and `alt`. Use a short description of what the picture shows; an empty `alt` means decorative.
- The three pillar images already have alt text in `content/services/pillars.ts`; update it there (or in Strapi) if the photo changes.
- Keep file names lower case with hyphens. Prefer webp for photos; keep SVG for logos.
- With Strapi, upload to the media library and see "Media" in `docs/strapi-content-model.md`.

## Other client decisions (not files)
Every `TODO(client)` in `content/services/` is a wording or fact to confirm: hero text, related brands for each service and pillar, FAQ answers (`faq.verified` stays false until approved), hardware specification rows, professional phase activities and deliverables, digital use cases, architecture and integrations. Run `grep -rn "TODO(client)" content/services` for the list.
