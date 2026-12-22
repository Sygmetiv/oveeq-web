import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { content } from "@/lib/content";
import { pillarPath, servicePath } from "@/lib/content/links";
import { CATEGORY_SLUGS, categoryPath, vendorPath } from "@/lib/technology";

// The original sitemap.xml pages (same priorities), plus the technology category and vendor pages.
// Only /en is listed: /ar is noindex until it is translated.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const vendors = await content.getAllVendorParams("en");
  const pillars = await content.getPillars("en");
  const services = await content.getAllServiceParams("en");
  return [
    { url: `${SITE_URL}/en`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/en/services`, changeFrequency: "monthly", priority: 0.9 },
    ...pillars.map((p) => ({ url: `${SITE_URL}/en${pillarPath(p.slug)}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...services.map((s) => ({ url: `${SITE_URL}/en${servicePath({ pillarSlug: s.pillar, slug: s.slug })}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/en/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/en/technology`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/en/partners`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/en/contact`, changeFrequency: "yearly", priority: 0.6 },
    ...CATEGORY_SLUGS.map((c) => ({
      url: `${SITE_URL}/en${categoryPath(c)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...vendors.map((v) => ({ url: `${SITE_URL}/en${vendorPath(v)}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
