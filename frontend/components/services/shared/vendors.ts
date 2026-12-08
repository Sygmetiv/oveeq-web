import { content } from "@/lib/content";
import type { VendorSummary } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

/** Resolves vendor slugs (from pillar and service data) to the light vendor summaries the logo tiles need, in the order given. Unknown slugs are skipped (the validator reports them). */
export async function getVendorTiles(slugs: string[], locale: Locale): Promise<VendorSummary[]> {
  const all = (await Promise.all((["infrastructure", "cybersecurity", "software"] as const).map((c) => content.getVendors(c, locale)))).flat();
  return slugs.map((s) => all.find((v) => v.slug === s)).filter((v): v is VendorSummary => !!v);
}
