import { contrast, deriveTheme } from "./theme";
import type { Faq, Service, ServicePillar, Vendor } from "./types";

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
    if (n < 5 || n > 6) errors.push(at(`faq must have 5 to 6 items (has ${n})`));
    v.faq.items.forEach((q, i) => {
      req(q.question, `faq.items[${i}].question`);
      req(q.answer, `faq.items[${i}].answer`);
      max(q.question, 90, `faq.items[${i}].question`);
      max(q.answer, 320, `faq.items[${i}].answer`);
    });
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

// ======================================================================================================
// Services: pillars and services. Same convention as vendors: missing or malformed required data is an error,
// length guides and wording are warnings. Plain checks only, no packages.
// ======================================================================================================

/** Pillars whose template blocks, FAQ and counts are enforced. A pillar is added here in the phase that builds its template. */
export const ENFORCED_TEMPLATES: string[] = ["hardware-infrastructure", "professional-services", "digital-solutions"];

export const SERVICE_COUNTS: Record<string, number> = { "hardware-infrastructure": 6, "professional-services": 6, "digital-solutions": 5 };

/** Claims that must not appear on service pages (in addition to the vendor wording lint). Warnings, so an editor can review and approve. */
const SERVICE_CLAIMS: [RegExp, string][] = [
  ...CLAIMS,
  [/\b(sla|service[- ]level|response[- ]time|uptime|24\/7|within \d+ (hours?|minutes?|days?))\b/i, "an SLA, response-time or uptime claim"],
  [/\b\d+(\.\d+)?\s?%/i, "a percentage"],
  [/\b(discounts?|offers?|buy now|add to cart|shop)\b/i, "an offer, discount or shop wording"],
  [/\b(ensures?|ensuring|guarantee[sd]?)\b[^.]*\b(compliance|compliant|NCA)\b|\bNCA[- ]compliant\b/i, "a stronger NCA compliance claim than the site uses"],
];

function walkStrings(val: unknown, path: string, out: [string, string][]) {
  if (typeof val === "string") out.push([path, val]);
  else if (Array.isArray(val)) val.forEach((x, i) => walkStrings(x, `${path}[${i}]`, out));
  else if (val && typeof val === "object") for (const [k, x] of Object.entries(val)) walkStrings(x, path ? `${path}.${k}` : k, out);
}
const ID_KEYS = new Set(["serviceSlug", "kind", "size", "icon", "code", "x", "y"]);
function stripIds(b: object): object {
  return JSON.parse(JSON.stringify(b, (k, v) => (ID_KEYS.has(k) ? undefined : v)));
}
/** Strings a visitor can read: identifier keys (icons, slugs, art, hex colours, ids, codes) and the `ar` block are skipped. */
function serviceCopy(v: ServicePillar | Service): [string, string][] {
  const out: [string, string][] = [];
  const { name, hero, summary, cta, seo, blocks, faq, page } = v as ServicePillar & Service;
  walkStrings({ name, summary, hero: { ...hero, stats: hero?.stats?.map((s) => ({ label: s.label })) }, cta, seo, page, blocks: blocks && stripIds(blocks), faq: faq && { items: faq.items } }, "", out);
  return out;
}

type Checker = ReturnType<typeof checker>;
function checker(label: string) {
  const errors: string[] = [];
  const warnings: string[] = [];
  const at = (p: string) => `${label}: ${p}`;
  return {
    errors,
    warnings,
    req(val: unknown, p: string) {
      if (!isStr(val)) errors.push(at(`${p} is required`));
    },
    count(arr: unknown[] | undefined, min: number, maxN: number, p: string) {
      const n = arr?.length ?? 0;
      if (n < min || n > maxN) errors.push(at(min === maxN ? `${p} must have exactly ${min} items (has ${n})` : `${p} must have ${min} to ${maxN} items (has ${n})`));
    },
    max(val: string | undefined, limit: number, p: string) {
      if (val && val.length > limit) warnings.push(at(`${p} is ${val.length} characters (guide: ${limit})`));
    },
    err: (m: string) => errors.push(at(m)),
    warn: (m: string) => warnings.push(at(m)),
  };
}

function checkHero(c: Checker, hero: Service["hero"] | undefined) {
  c.req(hero?.eyebrow, "hero.eyebrow");
  c.req(hero?.headline?.highlight, "hero.headline.highlight");
  c.req(hero?.paragraph, "hero.paragraph");
  c.count(hero?.stats, 3, 3, "hero.stats");
  hero?.stats?.forEach((s, i) => {
    c.req(s.value, `hero.stats[${i}].value`);
    c.req(s.label, `hero.stats[${i}].label`);
  });
  const h = hero?.headline;
  c.max([h?.before, h?.highlight, h?.after].filter(Boolean).join(" "), LIMITS.headline, "hero headline");
  c.max(hero?.paragraph, LIMITS.paragraph, "hero.paragraph");
}
function checkFaq(c: Checker, faq: Faq | undefined, required: boolean, p = "faq") {
  if (!faq) {
    if (required) c.err(`${p} is required`);
    return;
  }
  c.count(faq.items, 3, 4, `${p}.items`);
  faq.items.forEach((q, i) => {
    c.req(q.question, `${p}.items[${i}].question`);
    c.req(q.answer, `${p}.items[${i}].answer`);
    c.max(q.question, 90, `${p}.items[${i}].question`);
    c.max(q.answer, 320, `${p}.items[${i}].answer`);
  });
}
function checkColors(c: Checker, v: ServicePillar) {
  for (const k of ["accent", "accentLight", "deep", "glow"] as const) if (!HEX.test(v.theme?.[k] ?? "")) c.err(`theme.${k} must be a #rrggbb colour`);
  for (const k of ["surface", "surfaceAlt", "line", "decor", "decorText"] as const) if (!HEX.test(v.colors?.[k] ?? "")) c.err(`colors.${k} must be a #rrggbb colour`);
  if (c.errors.length) return;
  const t = deriveTheme(v.theme);
  const low = (a: string, b: string, p: string) => {
    const r = contrast(a, b);
    if (r < 4.5) c.warn(`${p} contrast is ${r.toFixed(2)}:1 (needs 4.5:1)`);
  };
  const dark = contrast(v.colors.surface, "#000000") < contrast(v.colors.surface, "#ffffff");
  low(v.colors.decorText, v.colors.surface, "colors.decorText on colors.surface");
  low(dark ? "#ffffff" : "#04060f", v.colors.surface, "text on colors.surface");
  low(t.onAccent, t.btnFrom, "button label (onAccent / btnFrom)");
  low(t.onAccent, t.btnTo, "button label (onAccent / btnTo)");
  low(t.inkOnDark, t.accentDeep, "text on dark (inkOnDark / deep)");
  if (!dark) low(t.ink, t.tint, "text on light (ink / tint)");
}
function checkClaims(c: Checker, v: ServicePillar | Service) {
  for (const [path, text] of serviceCopy(v)) for (const [re, why] of SERVICE_CLAIMS) if (re.test(text)) c.warn(`${path} contains ${why}: "${text.slice(0, 60)}"`);
}

export function validateServicePillar(v: ServicePillar): Validation {
  const c = checker(`pillar ${v.slug}`);
  for (const [k, val] of [["slug", v.slug], ["name", v.name], ["summary", v.summary], ["hubCta", v.hubCta], ["image.src", v.image?.src], ["image.alt", v.image?.alt], ["cta.tag", v.cta?.tag], ["cta.title", v.cta?.title], ["cta.button", v.cta?.button], ["seo.title", v.seo?.title], ["seo.description", v.seo?.description]] as const) c.req(val, k);
  checkHero(c, v.hero);
  checkColors(c, v);
  c.max(v.summary, 240, "summary");
  c.max(v.cta?.title, 120, "cta.title");
  if (ENFORCED_TEMPLATES.includes(v.slug)) {
    if (!v.blocks) c.err("blocks are required");
    else if (v.blocks.kind !== v.template) c.err(`blocks.kind must be "${v.template}"`);
    else checkPillarBlocks(c, v);
  } else if (v.blocks && v.blocks.kind !== v.template) c.err(`blocks.kind must be "${v.template}"`);
  checkClaims(c, v);
  return { errors: c.errors, warnings: c.warnings };
}

function checkPillarBlocks(c: Checker, v: ServicePillar) {
  const b = v.blocks;
  if (!b) return;
  const n = SERVICE_COUNTS[v.slug];
  if (b.kind === "hardware") {
    for (const k of ["rackIndex", "specify", "path", "technology"] as const) {
      c.req(b[k]?.label, `blocks.${k}.label`);
      c.req(b[k]?.title, `blocks.${k}.title`);
    }
    c.count(b.rackIndex?.bays, 6, 6, "blocks.rackIndex.bays");
    c.count(b.specify?.columns, 3, 3, "blocks.specify.columns");
    c.count(b.path?.steps, 4, 4, "blocks.path.steps");
    b.rackIndex?.bays?.forEach((r, i) => c.req(r.bay, `blocks.rackIndex.bays[${i}].bay`));
    b.specify?.columns?.forEach((x, i) => { c.req(x.title, `blocks.specify.columns[${i}].title`); c.req(x.text, `blocks.specify.columns[${i}].text`); });
    b.path?.steps?.forEach((x, i) => { c.req(x.title, `blocks.path.steps[${i}].title`); c.req(x.text, `blocks.path.steps[${i}].text`); });
    if (v.relatedVendors.length < 1) c.err("relatedVendors needs at least one vendor (the technology section shows them)");
  } else if (b.kind === "professional") {
    c.count(b.engagement.phases, 4, 4, "blocks.engagement.phases");
    b.engagement.phases.forEach((p, i) => {
      c.count(p.you, 1, 4, `blocks.engagement.phases[${i}].you`);
      c.count(p.oveeq, 1, 4, `blocks.engagement.phases[${i}].oveeq`);
    });
    c.count(b.engagementModels.models, 3, 3, "blocks.engagementModels.models");
    checkFaq(c, b.faq, true, "blocks.faq");
    if (b.faq && b.faq.items.length !== 4) c.err("blocks.faq must have exactly 4 general questions");
  } else {
    for (const k of ["bento", "map", "value", "platforms"] as const) {
      c.req(b.heads?.[k]?.label, `blocks.heads.${k}.label`);
      c.req(b.heads?.[k]?.title, `blocks.heads.${k}.title`);
    }
    c.req(b.map.hubLabel, "blocks.map.hubLabel");
    b.valueCards.forEach((x, i) => { c.req(x.title, `blocks.valueCards[${i}].title`); c.req(x.text, `blocks.valueCards[${i}].text`); });
    if (v.relatedVendors.length < 1) c.err("relatedVendors needs at least one vendor (the platforms section shows them)");
    c.count(b.bento, n, n, "blocks.bento");
    c.count(b.map.nodes, n, n, "blocks.map.nodes");
    c.count(b.valueCards, 3, 3, "blocks.valueCards");
    b.map.nodes.forEach((nd, i) => {
      if (!(nd.x >= 0 && nd.x <= 100 && nd.y >= 0 && nd.y <= 100)) c.err(`blocks.map.nodes[${i}] x and y must be 0 to 100`);
    });
  }
}


/** Optional composed-page sections: counts and required text only. A missing section is fine (it simply does not render). */
function checkServicePage(c: Checker, v: Service) {
  const pg = v.page;
  if (!pg) return;
  const head = (h: { label?: string; title?: string } | undefined, p: string) => {
    c.req(h?.title, `page.${p}.title`);
  };
  if (pg.overview) {
    const o = pg.overview;
    c.req(o.heading, "page.overview.heading");
    c.req(o.highlight, "page.overview.highlight");
    if (o.heading && o.highlight && o.heading.includes(o.highlight)) c.warn("page.overview.highlight repeats words from the heading");
    c.req(o.intro, "page.overview.intro");
    c.count(o.points, 4, 4, "page.overview.points");
    o.points?.forEach((x, i) => { c.req(x.title, `page.overview.points[${i}].title`); c.req(x.text, `page.overview.points[${i}].text`); });
    c.req(o.illustrationLabel, "page.overview.illustrationLabel");
    if (o.image) c.req(o.image.alt, "page.overview.image.alt");
    else c.count(o.pills, 3, 3, "page.overview.pills");
    if (o.banner) { c.req(o.banner.tagline, "page.overview.banner.tagline"); c.req(o.banner.cta, "page.overview.banner.cta"); }
  }
  if (pg.continuity) {
    head(pg.continuity, "continuity");
    c.count(pg.continuity.items, 2, 3, "page.continuity.items");
    pg.continuity.items?.forEach((x, i) => (["title", "protects", "we", "tested"] as const).forEach((k) => c.req(x[k], `page.continuity.items[${i}].${k}`)));
  }
  if (pg.supply) {
    head(pg.supply, "supply");
    c.count(pg.supply.panels, 3, 3, "page.supply.panels");
    pg.supply.panels?.forEach((x, i) => { c.req(x.title, `page.supply.panels[${i}].title`); c.count(x.items, 4, 5, `page.supply.panels[${i}].items`); });
    if (pg.supply.strip) { c.req(pg.supply.strip.title, "page.supply.strip.title"); c.count(pg.supply.strip.items, 3, 5, "page.supply.strip.items"); }
  }
  if (pg.projects?.items?.length) head(pg.projects, "projects");
  if (pg.challenges) { head(pg.challenges, "challenges"); c.count(pg.challenges.items, 3, 6, "page.challenges.items"); pg.challenges.items?.forEach((x, i) => c.req(x.title, `page.challenges.items[${i}].title`)); }
  if (pg.approach) { head(pg.approach, "approach"); c.count(pg.approach.steps, 3, 3, "page.approach.steps"); }
  if (pg.capabilities) { head(pg.capabilities, "capabilities"); c.count(pg.capabilities.items, 3, 6, "page.capabilities.items"); pg.capabilities.items?.forEach((x, i) => { c.req(x.title, `page.capabilities.items[${i}].title`); c.req(x.text, `page.capabilities.items[${i}].text`); }); }
  if (pg.benefits) { head(pg.benefits, "benefits"); c.count(pg.benefits.items, 3, 4, "page.benefits.items"); }
  if (pg.brands) { head(pg.brands, "brands"); if (!v.relatedVendors.length) c.err("page.brands needs relatedVendors"); pg.brands.items?.forEach((x, i) => { c.req(x.line, `page.brands.items[${i}].line`); if (x.mark) { if (!x.linkVendor || !v.relatedVendors.includes(x.linkVendor)) c.err(`page.brands.items[${i}] "${x.vendor}" needs a linkVendor from relatedVendors`); } else if (!v.relatedVendors.includes(x.vendor)) c.err(`page.brands.items[${i}] "${x.vendor}" is not in relatedVendors`); }); }
  if (pg.process) { head(pg.process, "process"); if (pg.process.steps) c.count(pg.process.steps, 3, 4, "page.process.steps"); else if (v.blocks?.kind !== "hardware" || v.blocks.deliveryPath.length < 3) c.err("page.process needs steps or blocks.deliveryPath"); }
  if (pg.related) { head(pg.related, "related"); c.count(pg.related.slugs, 3, 4, "page.related.slugs"); }
  if (pg.faq) { head(pg.faq, "faq"); if (!v.faq) c.err("page.faq needs faq"); }
  if (pg.contact) { c.req(pg.contact.call, "page.contact.call"); c.req(pg.contact.whatsapp, "page.contact.whatsapp"); c.req(pg.contact.quote, "page.contact.quote"); }
  // the hero stat that counts capabilities or brands must match the data
  const n = (label: RegExp) => v.hero.stats.find((s) => label.test(s.label))?.value;
  if (pg.supply && n(/supply/i) && n(/supply/i) !== String(pg.supply.panels.length)) c.warn(`hero stat for supply areas (${n(/supply/i)}) does not match page.supply (${pg.supply.panels.length})`);
  if (pg.capabilities && n(/capabilit/i) && n(/capabilit/i) !== String(pg.capabilities.items.length)) c.warn(`hero stat for capabilities (${n(/capabilit/i)}) does not match page.capabilities (${pg.capabilities.items.length})`);
  if (n(/brand/i) && n(/brand/i) !== String(v.relatedVendors.length + (pg.brands?.items?.filter((x) => x.mark).length ?? 0))) c.warn(`hero stat for brands (${n(/brand/i)}) does not match the brand tiles (${v.relatedVendors.length + (pg.brands?.items?.filter((x) => x.mark).length ?? 0)})`);
}

export function validateService(v: Service): Validation {
  const c = checker(`service ${v.slug}`);
  for (const [k, val] of [["slug", v.slug], ["pillarSlug", v.pillarSlug], ["name", v.name], ["legacyId", v.legacyId], ["summary", v.summary], ["cta.tag", v.cta?.tag], ["cta.title", v.cta?.title], ["cta.button", v.cta?.button], ["seo.title", v.seo?.title], ["seo.description", v.seo?.description]] as const) c.req(val, k);
  if (!/^svc-[a-z0-9-]+$/.test(v.legacyId ?? "")) c.err("legacyId must look like svc-<name>");
  checkHero(c, v.hero);
  c.max(v.summary, LIMITS.cardText + 60, "summary");
  c.max(v.cta?.title, 120, "cta.title");
  c.max(v.seo?.description, 200, "seo.description");
  if (ENFORCED_TEMPLATES.includes(v.pillarSlug)) {
    checkFaq(c, v.faq, true);
    if (v.relatedVendors.length < 1) c.err("relatedVendors needs at least one vendor");
    if (!v.blocks) c.err("blocks are required");
    else checkServiceBlocks(c, v);
  } else if (v.faq) checkFaq(c, v.faq, false);
  if (v.faq?.verified && !v.faq.items?.length) c.err("faq.verified is true but there are no FAQ items");
  checkServicePage(c, v);
  checkClaims(c, v);
  return { errors: c.errors, warnings: c.warnings };
}

function checkServiceBlocks(c: Checker, v: Service) {
  const b = v.blocks;
  if (!b) return;
  const titled = (arr: { title: string }[] | undefined, p: string) => arr?.forEach((x, i) => c.req(x.title, `${p}[${i}].title`));
  if (b.kind === "hardware") {
    if (!/^HW-\d{2}$/.test(b.code ?? "")) c.err('blocks.code must look like "HW-01"');
    c.count(b.appliesTo, 1, 6, "blocks.appliesTo");
    c.count(b.specs, 5, 6, "blocks.specs");
    b.specs.forEach((s, i) => {
      c.req(s.item, `blocks.specs[${i}].item`);
      c.req(s.look, `blocks.specs[${i}].look`);
      c.count(s.options, 2, 6, `blocks.specs[${i}].options`);
    });
    c.count(b.sizingQuestions, 5, 6, "blocks.sizingQuestions");
    c.count(b.environments, 3, 3, "blocks.environments");
    c.count(b.deliveryPath, 4, 4, "blocks.deliveryPath");
    titled(b.environments, "blocks.environments");
    titled(b.deliveryPath, "blocks.deliveryPath");
  } else if (b.kind === "professional") {
    c.count(b.challenge, 2, 2, "blocks.challenge");
    c.req(b.approach, "blocks.approach");
    c.count(b.phases, 4, 4, "blocks.phases");
    b.phases.forEach((p, i) => {
      c.req(p.title, `blocks.phases[${i}].title`);
      c.req(p.output, `blocks.phases[${i}].output`);
      c.count(p.activities, 2, 5, `blocks.phases[${i}].activities`);
    });
    c.count(b.deliverables, 3, 8, "blocks.deliverables");
    c.count(b.needFromYou, 3, 6, "blocks.needFromYou");
    c.count(b.outcomes, 3, 5, "blocks.outcomes");
    c.count(b.relatedServices, 2, 2, "blocks.relatedServices");
  } else {
    c.count(b.useCases, 3, 4, "blocks.useCases");
    b.useCases.forEach((u, i) => {
      c.req(u.title, `blocks.useCases[${i}].title`);
      c.req(u.story, `blocks.useCases[${i}].story`);
      c.count(u.chips, 2, 6, `blocks.useCases[${i}].chips`);
    });
    c.count(b.architecture.inputs, 2, 5, "blocks.architecture.inputs");
    c.req(b.architecture.platform, "blocks.architecture.platform");
    c.count(b.architecture.outputs, 2, 5, "blocks.architecture.outputs");
    c.count(b.capabilities, 4, 6, "blocks.capabilities");
    c.count(b.integrations, 3, 10, "blocks.integrations");
    c.count(b.adoptionPath, 4, 4, "blocks.adoptionPath");
    titled(b.capabilities, "blocks.capabilities");
    titled(b.adoptionPath, "blocks.adoptionPath");
  }
}

/**
 * Cross-checks the whole catalogue: 3 pillars with 6 + 6 + 5 services, continuous orders, unique slugs and legacy ids,
 * and every reference (vendors, rack bays, bento and map nodes, related services) must exist.
 */
export function validateServiceCatalog(pillars: ServicePillar[], services: Service[], vendorSlugs: string[]): Validation {
  const errors: string[] = [];
  const warnings: string[] = [];
  const err = (m: string) => errors.push(`services: ${m}`);
  if (pillars.length !== 3) err(`there must be exactly 3 pillars (has ${pillars.length})`);
  const dup = (vals: string[], what: string) => vals.filter((x, i) => vals.indexOf(x) !== i).forEach((x) => err(`duplicate ${what} "${x}"`));
  dup(pillars.map((p) => p.slug), "pillar slug");
  dup(pillars.map((p) => p.hubId), "hub id");
  dup(services.map((s) => s.slug), "service slug (slugs must be unique across pillars)");
  dup(services.map((s) => s.legacyId), "legacy id");
  const orders = pillars.map((p) => p.order).sort((a, b) => a - b);
  if (orders.some((o, i) => o !== i + 1)) err("pillar orders must be 1, 2, 3");
  const vendors = new Set(vendorSlugs);
  for (const p of pillars) {
    const own = services.filter((s) => s.pillarSlug === p.slug);
    const want = SERVICE_COUNTS[p.slug];
    if (own.length !== want) err(`pillar ${p.slug} must have ${want} services (has ${own.length})`);
    const o = own.map((s) => s.order).sort((a, b) => a - b);
    if (o.some((x, i) => x !== i + 1)) err(`pillar ${p.slug}: service orders must be 1 to ${own.length} without gaps`);
    p.relatedVendors.forEach((v) => !vendors.has(v) && err(`pillar ${p.slug}: unknown vendor "${v}"`));
    if (p.relatedVendors.length === 0 && p.template !== "professional") warnings.push(`services: pillar ${p.slug} shows no technology brands`);
    const b = p.blocks;
    const slugs = new Set(own.map((s) => s.slug));
    const refs = b?.kind === "hardware" ? b.rackIndex.bays.map((r) => r.serviceSlug) : b?.kind === "digital" ? [...b.bento.map((x) => x.serviceSlug), ...b.map.nodes.map((x) => x.serviceSlug)] : [];
    refs.forEach((r) => !slugs.has(r) && err(`pillar ${p.slug}: "${r}" is not a service of this pillar`));
    if (b?.kind === "hardware" && new Set(refs).size !== refs.length) err(`pillar ${p.slug}: each service may appear once in the rack`);
    if (b?.kind === "digital") {
      if (new Set(b.bento.map((x) => x.serviceSlug)).size !== own.length) err(`pillar ${p.slug}: bento must list every service once`);
      if (new Set(b.map.nodes.map((x) => x.serviceSlug)).size !== own.length) err(`pillar ${p.slug}: map must list every service once`);
    }
  }
  const pillarsBySlug = new Map(pillars.map((p) => [p.slug, p]));
  for (const s of services) {
    const p = pillarsBySlug.get(s.pillarSlug);
    if (!p) err(`service ${s.slug}: unknown pillar "${s.pillarSlug}"`);
    else if (s.hero.eyebrow !== p.name && s.hero.eyebrow !== s.name) warnings.push(`services: service ${s.slug} hero.eyebrow should be the pillar name "${p.name}" or the service name`);
    s.relatedVendors.forEach((v) => !vendors.has(v) && err(`service ${s.slug}: unknown vendor "${v}"`));
    s.page?.related?.slugs.forEach((r) => !services.some((x) => x.slug === r && x.slug !== s.slug) && err(`service ${s.slug}: page.related slug "${r}" is not another service`));
    if (s.blocks?.kind === "professional") {
      const sib = new Set(services.filter((x) => x.pillarSlug === s.pillarSlug && x.slug !== s.slug).map((x) => x.slug));
      s.blocks.relatedServices.forEach((r) => !sib.has(r) && err(`service ${s.slug}: related service "${r}" is not a sibling`));
    }
  }
  // the same sentence on two pages is a copy-paste mistake
  const seen = new Map<string, string>();
  for (const s of services) {
    const out: [string, string][] = [];
    walkStrings({ hero: s.hero.paragraph, blocks: s.blocks && stripIds(s.blocks), faq: s.faq?.items }, "", out);
    for (const [path, t] of out) {
      if (t.length < 40) continue;
      const k = t.trim().toLowerCase();
      const prev = seen.get(k);
      if (prev && prev !== s.slug) warnings.push(`services: the same text appears on "${prev}" and "${s.slug}" (${path}): "${t.slice(0, 50)}"`);
      else seen.set(k, s.slug);
    }
  }
  return { errors, warnings };
}
