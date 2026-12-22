import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { VendorIndex } from "./ServiceTemplate";

/** slug -> name, logo and category for all vendors (the vendor pages are linked from services) */
export async function getVendorIndex(locale: Locale): Promise<VendorIndex> {
  const cats = ["infrastructure", "cybersecurity", "software"] as const;
  const lists = await Promise.all(cats.map((c) => content.getVendors(c, locale)));
  const out: VendorIndex = {};
  lists.flat().forEach((v) => (out[v.slug] = { name: v.name, logo: v.logo.src, category: v.category }));
  return out;
}
