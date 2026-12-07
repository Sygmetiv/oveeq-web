import { contrast, deriveTheme } from "./theme";
import type { Vendor } from "./types";

export type Validation = { errors: string[]; warnings: string[] };

/** Length guides for editors. Going over is a warning (copy can still be approved); missing or malformed required fields are errors. */
export const LIMITS = { headline: 80, paragraph: 240, cardText: 160 } as const;

const HEX = /^#[0-9a-fA-F]{6}$/;
const isStr = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

/** Checks one vendor. No packages: plain checks only. */
export function validateVendor(v: Vendor): Validation {
  const errors: string[] = [];
  const warnings: string[] = [];
  const at = (p: string) => `${v.slug}: ${p}`;
  const req = (val: unknown, p: string) => {
    if (!isStr(val)) errors.push(at(`${p} is required`));
  };
  const max = (val: string | undefined, limit: number, p: string) => {
    if (val && val.length > limit) warnings.push(at(`${p} is ${val.length} characters (guide: ${limit})`));
  };

  req(v.slug, "slug");
  req(v.name, "name");
  req(v.logo?.src, "logo.src");
  req(v.logo?.alt, "logo.alt");
  if (v.theme) for (const k of ["accent", "accentLight", "deep", "glow"] as const) if (!HEX.test(v.theme[k] ?? "")) errors.push(at(`theme.${k} must be a #rrggbb colour`));

  req(v.hero?.eyebrow, "hero.eyebrow");
  req(v.hero?.headline?.highlight, "hero.headline.highlight");
  req(v.hero?.paragraph, "hero.paragraph");
  if (v.hero?.stats?.length !== 3) errors.push(at("hero.stats must have exactly 3 items"));
  const h = v.hero?.headline;
  max([h?.before, h?.highlight, h?.after].filter(Boolean).join(" "), LIMITS.headline, "hero headline");
  max(v.hero?.paragraph, LIMITS.paragraph, "hero.paragraph");
  req(v.seo?.title, "seo.title");
  req(v.seo?.description, "seo.description");

  if (v.intro) {
    max(`${v.intro.headline} ${v.intro.highlight}`, LIMITS.headline, "intro headline");
    max(v.intro.paragraph, LIMITS.paragraph, "intro.paragraph");
    const want = v.category === "infrastructure" ? 4 : 3;
    if (v.intro.benefits.length !== want) warnings.push(at(`intro.benefits should have ${want} items`));
    v.intro.benefits.forEach((b, i) => max(b.text, LIMITS.cardText, `intro.benefits[${i}].text`));
  }
  if (v.productFamilies) {
    if (v.productFamilies.length < 1 || v.productFamilies.length > 6) warnings.push(at("productFamilies should have 1 to 6 items"));
    v.productFamilies.forEach((f, i) => {
      req(f.title, `productFamilies[${i}].title`);
      max(f.text, LIMITS.cardText + 40, `productFamilies[${i}].text`);
    });
  }
  if (v.featuredPlatforms) {
    if (v.featuredPlatforms.items.length !== 3) errors.push(at(`featuredPlatforms must have exactly 3 items (has ${v.featuredPlatforms.items.length})`));
    v.featuredPlatforms.items.forEach((p, i) => req(p.name, `featuredPlatforms.items[${i}].name`));
  }
  if (v.whyUs) v.whyUs.cards.forEach((c, i) => max(c.text, LIMITS.cardText, `whyUs.cards[${i}].text`));
  if (v.process) {
    if (v.process.steps.length !== 4) errors.push(at("process must have exactly 4 steps"));
    v.process.steps.forEach((s, i) => max(s.text, LIMITS.cardText, `process.steps[${i}].text`));
  }

  // ---- Cybersecurity blocks ----
  if (v.coverage) {
    if (v.coverage.length !== 6) errors.push(at(`coverage must have exactly 6 items (has ${v.coverage.length})`));
    const domains = v.coverage.map((c) => c.domain);
    for (const d of DOMAINS) if (domains.filter((x) => x === d).length !== 1) errors.push(at(`coverage must have exactly one "${d}" item`));
    v.coverage.forEach((c, i) => {
      req(c.label, `coverage[${i}].label`);
      if (c.label && c.label.length > 24) warnings.push(at(`coverage[${i}].label is ${c.label.length} characters (guide: 24)`));
    });
    if (!v.coverage.some((c) => c.level === "core")) warnings.push(at("coverage has no \"core\" domain"));
  }
  if (v.threatMap) {
    const n = v.threatMap.items.length;
    if (n < 3 || n > 4) errors.push(at(`threatMap must have 3 to 4 items (has ${n})`));
    v.threatMap.items.forEach((t, i) => {
      req(t.threat, `threatMap.items[${i}].threat`);
      req(t.control, `threatMap.items[${i}].control`);
      req(t.text, `threatMap.items[${i}].text`);
      max(t.threat, 40, `threatMap.items[${i}].threat`);
      max(t.control, 60, `threatMap.items[${i}].control`);
      max(t.text, LIMITS.cardText, `threatMap.items[${i}].text`);
      if ((t.text.match(/[.!?](\s|$)/g) ?? []).length > 1) warnings.push(at(`threatMap.items[${i}].text should be one sentence`));
    });
  }
  if (v.category === "cybersecurity") {
    const fam = v.productFamilies?.length ?? 0;
    if (fam < 4 || fam > 5) errors.push(at(`productFamilies must have 4 to 5 items for Cybersecurity (has ${fam})`));
    const why = v.whyUs?.cards.length ?? 0;
    if (why !== 4) errors.push(at(`whyUs must have exactly 4 cards for Cybersecurity (has ${why})`));
    const icons = (v.productFamilies ?? []).map((f) => f.icon);
    if (new Set(icons).size !== icons.length) errors.push(at("productFamilies icons must be different from each other"));
  }
  // ---- Software blocks ----
  if (v.category === "software") {
    if (!v.area) errors.push(at("area is required for Software vendors"));
    else if (!AREAS.includes(v.area)) errors.push(at(`area must be one of: ${AREAS.join(", ")}`));
    const fam = v.productFamilies?.length ?? 0;
    if (fam !== 4) errors.push(at(`productFamilies must have exactly 4 items for Software (has ${fam})`));
    const why = v.whyUs?.cards.length ?? 0;
    if (why !== 4) errors.push(at(`whyUs must have exactly 4 cards for Software (has ${why})`));
    if (!v.faq) errors.push(at("faq is required for Software vendors"));
    const icons = (v.productFamilies ?? []).map((f) => f.icon);
    if (new Set(icons).size !== icons.length) warnings.push(at("productFamilies icons should be different from each other"));
  } else if (v.area) {
    errors.push(at("area is only used by Software vendors"));
  }
  if (v.faq) {
    const n = v.faq.items.length;
    if (n < 3 || n > 4) errors.push(at(`faq must have 3 to 4 items (has ${n})`));
    v.faq.items.forEach((q, i) => {
      req(q.question, `faq.items[${i}].question`);
      req(q.answer, `faq.items[${i}].answer`);
      max(q.question, 90, `faq.items[${i}].question`);
      max(q.answer, 320, `faq.items[${i}].answer`);
    });
    if (v.faq.verified && v.category !== "software") warnings.push(at("faq.verified is only meaningful for Software"));
  }
  // art used more than once on one page is always a mistake
  const arts = [...(v.productFamilies ?? []).map((f) => f.image), ...(v.featuredPlatforms?.items ?? []).map((p) => p.image)].flatMap((m) => (m && "art" in m ? [m.art] : []));
  const dup = arts.filter((a, i) => arts.indexOf(a) !== i);
  if (dup.length) errors.push(at(`illustration used more than once on the page: ${[...new Set(dup)].join(", ")}`));

  // ---- wording lint: claims that must not appear in copy (warnings, so an editor can still review and approve) ----
  for (const [path, text] of copyStrings(v)) {
    for (const [re, why] of CLAIMS) if (re.test(text)) warnings.push(at(`${path} contains ${why}: "${text.slice(0, 60)}"`));
  }

  // ---- theme contrast (4.5:1) on the backgrounds each colour is used on ----
  if (v.theme) {
    const t = deriveTheme(v.theme);
    const low = (a: string, b: string, p: string) => {
      const c = contrast(a, b);
      if (c < 4.5) warnings.push(at(`${p} contrast is ${c.toFixed(2)}:1 (needs 4.5:1)`));
    };
    low(t.inkOnDark, t.accentDeep, "theme text on dark (inkOnDark / deep)");
    low(t.ink, t.tint, "theme text on light (ink / tint)");
    low(t.onAccent, t.btnFrom, "theme button label (onAccent / btnFrom)");
    low(t.onAccent, t.btnTo, "theme button label (onAccent / btnTo)");
  }
  return { errors, warnings };
}

const AREAS = ["productivity", "virtualisation", "backup", "open-source", "creative", "communications"];
const DOMAINS = ["network", "endpoint", "cloud", "identity", "email", "data"] as const;

/** Words and patterns that would turn copy into a claim the client has not approved */
const CLAIMS: [RegExp, string][] = [
  [/\b(certified|certification|accredited)\b/i, "a certification claim"],
  [/\bcompliant\b|\bguarantee[sd]?\b/i, "a compliance or guarantee claim"],
  [/\b(partners?|partnership|specialisation|specialization|award[- ]winning|awarded)\b/i, "a partner, specialisation or award claim"],
  [/\b\d+\+?\s*(years|projects|customers|clients)\b/i, "a count of years, projects or customers"],
  [/(\$|£|€|\bSAR\b|\bUSD\b|\bprice[sd]?\b|\bcheapest\b)/i, "a price"],
];

/** Every string a visitor can read, with its path (stats, logo, theme and the `ar` block are skipped) */
function copyStrings(v: Vendor): [string, string][] {
  const out: [string, string][] = [];
  const walk = (val: unknown, path: string) => {
    if (typeof val === "string") out.push([path, val]);
    else if (Array.isArray(val)) val.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (val && typeof val === "object") for (const [k, x] of Object.entries(val)) walk(x, path ? `${path}.${k}` : k);
  };
  const { hero, intro, productFamilies, featuredPlatforms, whyUs, process, coverage, threatMap, cta, faq } = v;
  walk({ hero: { ...hero, stats: undefined }, intro, productFamilies, featuredPlatforms, whyUs, process, coverage, threatMap, cta, faq: faq && { ...faq, verified: undefined } }, "");
  // keys that are identifiers, not copy
  return out.filter(([p]) => !/\.(icon|slug|topic|illustration|domain|level|image)\b/.test(p) && !/\.(icon|slug|topic|illustration|domain|level)$/.test(p));
}
