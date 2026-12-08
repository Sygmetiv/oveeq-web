/**
 * Exports every vendor (all three categories) and the Services content (3 pillars, 17 services) from content/ to JSON, ready to import into Strapi.
 *   node --experimental-strip-types --import ./scripts/ts-register.mjs scripts/export-vendors-json.ts [outDir]
 * Writes <outDir>/<category>/<slug>.json for vendors, <outDir>/service-pillars/<slug>.json and <outDir>/services/<slug>.json for Services (default: strapi-export/) using the English text; the `ar` block is kept as is
 * (TODO(i18n): still English). Local image paths stay as paths: upload them to the Strapi media library and replace them.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { staticProvider } from "../lib/content/static";

const out = process.argv[2] ?? "strapi-export";
const params = await staticProvider.getAllVendorParams("en");
for (const { category, slug } of params) {
  const vendor = await staticProvider.getVendor(category, slug, "en");
  if (!vendor) continue;
  const dir = join(out, category);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${slug}.json`), JSON.stringify(vendor, null, 2) + "\n");
}
console.log(`Exported ${params.length} vendors to ${out}/`);

// Services: one file per pillar and per service (English; `ar` is kept as is). Template `blocks` is exported whole: it is a JSON field in Strapi.
const pillars = await staticProvider.getPillars("en");
mkdirSync(join(out, "service-pillars"), { recursive: true });
for (const p of pillars) writeFileSync(join(out, "service-pillars", `${p.slug}.json`), JSON.stringify(p, null, 2) + "\n");
let services = 0;
mkdirSync(join(out, "services"), { recursive: true });
for (const p of pillars) {
  for (const s of await staticProvider.getServices(p.slug, "en")) {
    writeFileSync(join(out, "services", `${s.slug}.json`), JSON.stringify(s, null, 2) + "\n");
    services++;
  }
}
console.log(`Exported ${pillars.length} service pillars and ${services} services to ${out}/`);
