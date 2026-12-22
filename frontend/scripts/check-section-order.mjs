#!/usr/bin/env node
/**
 * Dev-only consistency check (not part of the production bundle): fetches the rendered service pages from a running server
 * and compares the order of their section ids within each category. Pages of one category must share ONE section sequence;
 * a section that is data-driven and optional may be missing on a page, but the order of what is present must never differ.
 *
 *   npm run start   (or dev), then:   node scripts/check-section-order.mjs [--base http://localhost:3000] [--strict]
 * --strict: every page of a category must have exactly the same sequence (no optional sections). Exits 1 on any difference.
 */
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const BASE = arg("base", "http://localhost:3000");
const STRICT = process.argv.includes("--strict");
const CATS = {
  "digital-solutions": ["cloud-services", "cyber-software", "collaboration", "data-analytics", "system-integration"],
  "hardware-infrastructure": ["servers-storage", "networking", "security-appliances", "communication", "workstations", "power-dc"],
  "professional-services": ["it-deployment", "cyber-consulting", "cloud-migration", "managed-it", "disaster-recovery", "security-ops"],
};

async function sections(path) {
  const html = await (await fetch(BASE + path)).text();
  const body = html.slice(html.indexOf("<main") >= 0 ? html.indexOf("<main") : 0);
  const ids = [];
  const hero = /<section[^>]*class="[^"]*(?:pg-hero|ds-hero)[ "]/.test(body);
  if (hero) ids.push("(hero)");
  for (const m of body.matchAll(/<section\b[^>]*>/g)) {
    const id = /\sid="([^"]+)"/.exec(m[0])?.[1];
    if (id && !ids.includes(id)) ids.push(id);
  }
  return ids;
}

let failed = false;
for (const [cat, slugs] of Object.entries(CATS)) {
  const seqs = {};
  for (const s of slugs) seqs[s] = await sections(`/en/services/${cat}/${s}`);
  const longest = Object.values(seqs).sort((a, b) => b.length - a.length)[0];
  const same = Object.values(seqs).every((q) => q.join() === longest.join());
  console.log(`\n== ${cat}: ${same ? "ONE sequence" : "sequences differ"} ==`);
  console.log(longest.join(" > "));
  for (const [s, q] of Object.entries(seqs)) {
    // order check: the sections a page has must appear in the same relative order as in the reference sequence
    const pos = q.map((id) => longest.indexOf(id));
    const inOrder = pos.every((p, i) => p >= 0 && (i === 0 || p > pos[i - 1]));
    const missing = longest.filter((id) => !q.includes(id));
    const extra = q.filter((id) => !longest.includes(id));
    const bad = !inOrder || extra.length || (STRICT && missing.length);
    if (bad) failed = true;
    console.log(`  ${bad ? "FAIL" : "ok  "} ${s} (${q.length} sections)${missing.length ? ` missing: ${missing.join(", ")}` : ""}${extra.length ? ` extra: ${extra.join(", ")}` : ""}${inOrder ? "" : " ORDER DIFFERS"}`);
  }
}
process.exit(failed ? 1 : 0);
