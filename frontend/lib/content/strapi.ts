import type { Locale } from "../i18n";
import { CATEGORY_LIST } from "../../content/categories";
import type { ContentProvider } from "./provider";
import type { CategorySlug, Media, Vendor, VendorSummary } from "./types";

/**
 * Strapi provider (NOT active: CONTENT_SOURCE defaults to static). See docs/strapi-content-model.md for the content type.
 * Vendors are read from /api/vendors; every request is tagged `vendors` and `vendor:<slug>` so POST /api/revalidate can refresh them.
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
};
