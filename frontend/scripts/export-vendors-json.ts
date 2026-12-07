/**
 * Exports every vendor (all three categories) from content/ to JSON, ready to import into Strapi.
 *   node --experimental-strip-types --import ./scripts/ts-register.mjs scripts/export-vendors-json.ts [outDir]
 * Writes <outDir>/<category>/<slug>.json (default: strapi-export/) using the English text; the `ar` block is kept as is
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
