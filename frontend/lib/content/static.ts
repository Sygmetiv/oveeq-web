import { existsSync } from "node:fs";
import { join } from "node:path";
import { CATEGORY_LIST } from "../../content/categories";
import { barracuda } from "../../content/vendors/barracuda";
import { beyondtrust } from "../../content/vendors/beyondtrust";
import { cisco } from "../../content/vendors/cisco";
import { crowdstrike } from "../../content/vendors/crowdstrike";
import { fortinet } from "../../content/vendors/fortinet";
import { gfiSoftware } from "../../content/vendors/gfi-software";
import { kaspersky } from "../../content/vendors/kaspersky";
import { linkshadow } from "../../content/vendors/linkshadow";
import { paloAltoNetworks } from "../../content/vendors/palo-alto-networks";
import { sophos } from "../../content/vendors/sophos";
import { trendMicro } from "../../content/vendors/trend-micro";
import { dell } from "../../content/vendors/dell";
import { exagrid } from "../../content/vendors/exagrid";
import { f5 } from "../../content/vendors/f5";
import { hpeAruba } from "../../content/vendors/hpe-aruba";
import { kemp } from "../../content/vendors/kemp";
import { panduit } from "../../content/vendors/panduit";
import { radware } from "../../content/vendors/radware";
import { schneiderElectric } from "../../content/vendors/schneider-electric";
import { synology } from "../../content/vendors/synology";
import { microsoft } from "../../content/vendors/microsoft";
import { vmware } from "../../content/vendors/vmware";
import { veeam } from "../../content/vendors/veeam";
import { redHat } from "../../content/vendors/red-hat";
import { adobe } from "../../content/vendors/adobe";
import { acronis } from "../../content/vendors/acronis";
import { avaya } from "../../content/vendors/avaya";
import { ribbon } from "../../content/vendors/ribbon";
import { veritas } from "../../content/vendors/veritas";
import { logitech } from "../../content/vendors/logitech";
import type { Locale } from "../i18n";
import { VENDORS as LEGACY_VENDORS, type Vendor as LegacyVendor } from "../technology";
import type { ContentProvider } from "./provider";
import type { Category, CategorySlug, DeepPartial, Media, MediaOrArt, PillarSlug, Service, ServicePillar, ThemeInput, Vendor, VendorSummary } from "./types";
import { PILLARS, SERVICES } from "../../content/services/index";
import { validateService, validateServiceCatalog, validateServicePillar, validateVendor } from "./validate";

/** Vendors with full content live in content/vendors/<slug>.ts, one file each. */
const FILES: Vendor[] = [
  // Infrastructure
  dell, cisco, hpeAruba, synology, exagrid, kemp, radware, f5, schneiderElectric, panduit,
  // Cybersecurity (order 1 to 10 = menu order)
  paloAltoNetworks, crowdstrike, fortinet, sophos, kaspersky, trendMicro, beyondtrust, barracuda, linkshadow, gfiSoftware,
  // Software & Platforms (order 1 to 10 = menu order)
  microsoft, vmware, veeam, redHat, adobe, acronis, avaya, ribbon, veritas, logitech,
];

const toTheme = (t: NonNullable<LegacyVendor["theme"]>): ThemeInput => ({
  accent: t.accent,
  accentLight: t.accentLight,
  deep: t.accentDeep,
  glow: t.glow,
  tint: t.tint,
  ink: t.ink,
  inkOnDark: t.inkOnDark,
  btnFrom: t.btnFrom,
  btnTo: t.btnTo,
  onAccent: t.onAccent,
  glowStrength: t.glowStrength,
});

function legacySummary(v: LegacyVendor, order: number): VendorSummary {
  return {
    slug: v.slug,
    category: v.category,
    order,
    name: v.name,
    logo: { src: v.logo, darkSrc: v.logoDark, alt: v.logoAlt, treatment: v.logoTreatment ?? "original" },
    theme: v.theme ? toTheme(v.theme) : undefined,
  };
}

/**
 * TEMPORARY: a Vendor for vendors that have no content file yet, built from the old data so their pages keep working.
 * Each one disappears as its content/vendors/<slug>.ts is written.
 */
function legacyVendor(v: LegacyVendor, order: number): Vendor | undefined {
  const cat = CATEGORY_LIST.find((c) => c.slug === v.category);
  if (!cat || !v.tagline || !v.capabilities || !v.theme || !v.why || !v.approach) return undefined;
  return {
    ...legacySummary(v, order),
    hero: {
      eyebrow: cat.name,
      headline: { highlight: v.name, after: v.tagline },
      paragraph: v.intro,
      stats: [
        { value: String(v.items.length), label: "Product families" },
        { value: String(cat.process.steps.length), label: "Delivery steps" },
        { value: "100%", label: "Vendor independent" },
      ],
    },
    seo: { title: `${v.name} | ${cat.name} | OVEEQ Saudi Arabia`, description: v.intro },
    generic: { tagline: v.tagline, overview: v.overview, capabilities: v.capabilities, items: v.items, why: v.why, approach: v.approach },
  };
}

const exists = (m?: { src?: string }) => !m?.src || !m.src.startsWith("/") || existsSync(join(process.cwd(), "public", m.src));

/** A local image path that has no file yet is dropped, so the page shows a placeholder panel instead of a broken image. */
function dropMissingMedia(v: Vendor): Vendor {
  const keep = (m?: MediaOrArt): MediaOrArt | undefined => (!m || "art" in m || exists(m) ? m : undefined);
  return {
    ...v,
    intro: v.intro && { ...v.intro, image: v.intro.image && exists(v.intro.image) ? (v.intro.image as Media) : undefined },
    productFamilies: v.productFamilies?.map((f) => ({ ...f, image: keep(f.image) })),
    featuredPlatforms: v.featuredPlatforms && { ...v.featuredPlatforms, items: v.featuredPlatforms.items.map((p) => ({ ...p, image: keep(p.image) })) },
  };
}

function merge<T>(base: T, over: DeepPartial<T> | undefined): T {
  if (!over || typeof over !== "object" || Array.isArray(over) || typeof base !== "object" || base === null || Array.isArray(base)) return (over as T) ?? base;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, val] of Object.entries(over as Record<string, unknown>)) if (val !== undefined) out[k] = merge((base as Record<string, unknown>)[k], val as never);
  return out as T;
}

const checked = new Set<string>();
function check(v: Vendor) {
  if (checked.has(v.slug)) return;
  checked.add(v.slug);
  const { errors, warnings } = validateVendor(v);
  if (warnings.length && process.env.NODE_ENV !== "production") console.warn(`[content] ${warnings.join("\n[content] ")}`);
  if (errors.length) throw new Error(`Invalid vendor content:\n${errors.join("\n")}`);
}

function applyLocale(v: Vendor, locale: Locale): Vendor {
  if (locale !== "ar" || !v.ar) return v;
  const { ar, ...rest } = v;
  return merge(rest as Vendor, ar as DeepPartial<Vendor>);
}

function allSummaries(category: CategorySlug): VendorSummary[] {
  const files = FILES.filter((v) => v.category === category);
  const fileSlugs = new Set(files.map((v) => v.slug));
  const legacy = LEGACY_VENDORS.filter((v) => v.category === category);
  const rest = legacy.map((v, i) => ({ v, i })).filter(({ v }) => !fileSlugs.has(v.slug)).map(({ v, i }) => legacySummary(v, i + 1));
  return [...files, ...rest].sort((a, b) => a.order - b.order).map(({ slug, category: c, order, name, logo, theme, area }) => ({ slug, category: c, order, name, logo, theme, ...(area ? { area } : {}) }));
}

// ---- Services: validated once (errors stop the build, warnings are logged in development) ----
let servicesChecked = false;
function checkServices() {
  if (servicesChecked) return;
  servicesChecked = true;
  const vendorSlugs = (["infrastructure", "cybersecurity", "software"] as const).flatMap((c) => allSummaries(c).map((v) => v.slug));
  const results = [...PILLARS.map(validateServicePillar), ...SERVICES.map(validateService), validateServiceCatalog(PILLARS, SERVICES, vendorSlugs)];
  const warnings = results.flatMap((r) => r.warnings);
  const errors = results.flatMap((r) => r.errors);
  if (warnings.length && process.env.NODE_ENV !== "production") console.warn(`[content] ${warnings.join("\n[content] ")}`);
  if (errors.length) throw new Error(`Invalid services content:\n${errors.join("\n")}`);
}
function localise<T extends ServicePillar | Service>(v: T, locale: Locale): T {
  if (locale !== "ar" || !v.ar) return v;
  const { ar, ...rest } = v;
  return merge(rest as T, ar as DeepPartial<T>);
}

export const staticProvider: ContentProvider = {
  async getCategories() {
    return CATEGORY_LIST;
  },
  async getCategory(slug): Promise<Category | undefined> {
    return CATEGORY_LIST.find((c) => c.slug === slug);
  },
  async getVendors(category) {
    return allSummaries(category);
  },
  async getVendor(category, slug, locale) {
    const file = FILES.find((v) => v.category === category && v.slug === slug);
    let vendor = file;
    if (!vendor) {
      const i = LEGACY_VENDORS.filter((v) => v.category === category).findIndex((v) => v.slug === slug);
      const lv = i >= 0 ? LEGACY_VENDORS.filter((v) => v.category === category)[i] : undefined;
      vendor = lv ? legacyVendor(lv, i + 1) : undefined;
    }
    if (!vendor) return undefined;
    check(vendor);
    return applyLocale(dropMissingMedia(vendor), locale);
  },
  async getAllVendorParams() {
    return (["infrastructure", "cybersecurity", "software"] as const).flatMap((category) => allSummaries(category).map((v) => ({ category, slug: v.slug })));
  },
  async getPillars(locale) {
    checkServices();
    return [...PILLARS].sort((a, b) => a.order - b.order).map((p) => localise(p, locale));
  },
  async getPillar(slug, locale) {
    checkServices();
    const p = PILLARS.find((x) => x.slug === slug);
    return p && localise(p, locale);
  },
  async getServices(pillar: PillarSlug, locale) {
    checkServices();
    return SERVICES.filter((s) => s.pillarSlug === pillar).sort((a, b) => a.order - b.order).map((s) => localise(s, locale));
  },
  async getService(pillar, slug, locale) {
    checkServices();
    const s = SERVICES.find((x) => x.pillarSlug === pillar && x.slug === slug);
    return s && localise(s, locale);
  },
  async getAllServiceParams() {
    checkServices();
    return [...SERVICES].sort((a, b) => a.order - b.order).map((s) => ({ pillar: s.pillarSlug, slug: s.slug }));
  },
};
