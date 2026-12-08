import type { Locale } from "../i18n";
import { CATEGORY_LIST } from "../../content/categories";
import type { ContentProvider } from "./provider";
import type { CategorySlug, Media, PillarSlug, Service, ServicePillar, Vendor, VendorSummary } from "./types";

/**
 * Strapi provider (NOT active: CONTENT_SOURCE defaults to static). See docs/strapi-content-model.md for the content type.
 * Vendors are read from /api/vendors; every request is tagged `vendors` and `vendor:<slug>` so POST /api/revalidate can refresh them.
 * Service pillars are read from /api/service-pillars and services from /api/services (tags `services`, `service-pillar:<slug>`, `service:<slug>`).
 * Categories stay in content/categories.ts until a Category type is added to Strapi.
 */
const base = () => (process.env.STRAPI_URL ?? "").replace(/\/$/, "");

type StrapiMedia = { url: string; alternativeText?: string | null; width?: number; height?: number } | null | undefined;
const isMedia = (v: unknown): v is NonNullable<StrapiMedia> => !!v && typeof v === "object" && typeof (v as { url?: unknown }).url === "string";

/** Strapi media -> our Media (absolute URL, alt, size). Anything else is returned unchanged. */
function mapMedia(m: NonNullable<StrapiMedia>): Media {
  const src = m.url.startsWith("http") ? m.url : `${base()}${m.url}`;
  return { src, alt: m.alternativeText ?? "", width: m.width, height: m.height };
}

/** Walks the response and turns every Strapi media object into our Media shape; drops Strapi's own metadata keys. */
function normalise<T>(value: T): T {
  if (Array.isArray(value)) return value.map(normalise) as T;
  if (isMedia(value) && "mime" in (value as object)) return mapMedia(value) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (["id", "documentId", "createdAt", "updatedAt", "publishedAt", "locale", "localizations"].includes(k)) continue;
      if (v === null) continue;
      out[k] = normalise(v);
    }
    return out as T;
  }
  return value;
}

async function get<T>(path: string, tags: string[]): Promise<T | undefined> {
  if (!base()) throw new Error("STRAPI_URL is not set");
  const res = await fetch(`${base()}/api/${path}`, {
    headers: { Authorization: `Bearer ${process.env.STRAPI_TOKEN ?? ""}` },
    next: { tags, revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Strapi ${res.status} for ${path}`);
  return ((await res.json()) as { data: T }).data;
}

const q = (locale: Locale, extra = "") => `locale=${locale}&populate=*${extra}`;

const summary = ({ slug, category, order, name, logo, theme, area }: Vendor): VendorSummary => ({ slug, category, order, name, logo, theme, ...(area ? { area } : {}) });

/**
 * Populate rules for the Service types (Strapi 5 does not populate nested components with `populate=*`).
 * `blocks` is a JSON field, so it comes back whole; media fields are listed explicitly.
 */
const PILLAR_POPULATE = "&populate[theme]=true&populate[colors]=true&populate[image]=true&populate[hero][populate][headline]=true&populate[hero][populate][stats]=true&populate[cta]=true&populate[seo]=true";
const SERVICE_POPULATE = "&populate[hero][populate][headline]=true&populate[hero][populate][stats]=true&populate[cta]=true&populate[seo]=true&populate[faq][populate][items]=true";
const PAGE = "&sort=order&pagination[pageSize]=100";

export const strapiProvider: ContentProvider = {
  async getCategories() {
    return CATEGORY_LIST;
  },
  async getCategory(slug) {
    return CATEGORY_LIST.find((c) => c.slug === slug);
  },
  async getVendors(category: CategorySlug, locale) {
    const rows = (await get<Vendor[]>(`vendors?${q(locale, `&filters[category][$eq]=${category}&sort=order&pagination[pageSize]=100`)}`, ["vendors"])) ?? [];
    return rows.map((r) => summary(normalise(r)));
  },
  async getVendor(category, slug, locale) {
    const rows = await get<Vendor[]>(`vendors?${q(locale, `&filters[category][$eq]=${category}&filters[slug][$eq]=${encodeURIComponent(slug)}`)}`, ["vendors", `vendor:${slug}`]);
    return rows?.[0] ? normalise(rows[0]) : undefined;
  },
  async getAllVendorParams(locale) {
    const rows = (await get<{ slug: string; category: CategorySlug }[]>(`vendors?locale=${locale}&fields[0]=slug&fields[1]=category&pagination[pageSize]=200`, ["vendors"])) ?? [];
    return rows.map(({ category, slug }) => ({ category, slug }));
  },
  async getPillars(locale) {
    const rows = (await get<ServicePillar[]>(`service-pillars?locale=${locale}${PILLAR_POPULATE}${PAGE}`, ["services", "service-pillars"])) ?? [];
    return rows.map((r) => normalise(r));
  },
  async getPillar(slug: PillarSlug, locale) {
    const rows = await get<ServicePillar[]>(`service-pillars?locale=${locale}${PILLAR_POPULATE}&filters[slug][$eq]=${encodeURIComponent(slug)}`, ["services", `service-pillar:${slug}`]);
    return rows?.[0] ? normalise(rows[0]) : undefined;
  },
  async getServices(pillar: PillarSlug, locale) {
    const rows = (await get<Service[]>(`services?locale=${locale}${SERVICE_POPULATE}&filters[pillarSlug][$eq]=${encodeURIComponent(pillar)}${PAGE}`, ["services", `service-pillar:${pillar}`])) ?? [];
    return rows.map((r) => normalise(r));
  },
  async getService(pillar: PillarSlug, slug, locale) {
    const rows = await get<Service[]>(`services?locale=${locale}${SERVICE_POPULATE}&filters[pillarSlug][$eq]=${encodeURIComponent(pillar)}&filters[slug][$eq]=${encodeURIComponent(slug)}`, ["services", `service:${slug}`]);
    return rows?.[0] ? normalise(rows[0]) : undefined;
  },
  async getAllServiceParams(locale) {
    const rows = (await get<{ slug: string; pillarSlug: PillarSlug }[]>(`services?locale=${locale}&fields[0]=slug&fields[1]=pillarSlug${PAGE}`, ["services"])) ?? [];
    return rows.map(({ pillarSlug, slug }) => ({ pillar: pillarSlug, slug }));
  },
};
