/**
 * Prints every error and warning for the Services content (pillars and services), without building the site.
 *   node --experimental-strip-types --import ./scripts/ts-register.mjs scripts/validate-services.ts
 * Exits with 1 when there are errors.
 */
import { PILLARS, SERVICES } from "../content/services/index";
import { staticProvider } from "../lib/content/static";
import { validateService, validateServiceCatalog, validateServicePillar } from "../lib/content/validate";

const vendors = (await Promise.all((["infrastructure", "cybersecurity", "software"] as const).map((c) => staticProvider.getVendors(c, "en")))).flat().map((v) => v.slug);
const results = [...PILLARS.map(validateServicePillar), ...SERVICES.map(validateService), validateServiceCatalog(PILLARS, SERVICES, vendors)];
const errors = results.flatMap((r) => r.errors);
const warnings = results.flatMap((r) => r.warnings);
errors.forEach((e) => console.log(`ERROR   ${e}`));
warnings.forEach((w) => console.log(`WARNING ${w}`));
console.log(`${errors.length} errors, ${warnings.length} warnings (${PILLARS.length} pillars, ${SERVICES.length} services)`);
process.exit(errors.length ? 1 : 0);
