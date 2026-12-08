#!/usr/bin/env node
/**
 * Responsive audit for the technology pages. No npm packages: it starts the local Chrome headless and
 * talks to it over the DevTools protocol with Node's built-in WebSocket (Node 22+).
 *
 *   node scripts/audit-responsive.mjs [--base http://localhost:3000] [--widths 320,390,1280]
 *        [--pages /en/technology/infrastructure,...] [--out audit.json] [--chrome /usr/bin/google-chrome]
 *
 * Per page and width it reports: horizontal overflow (and the offending elements), hero height and the
 * bottom of the primary hero button, links/buttons under 44 px high, text under 13 px, cards of unequal
 * height inside one grid row, distorted images and clipped text.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : def;
};
const BASE = arg("base", "http://localhost:3000");
const CHROME = arg("chrome", "/usr/bin/google-chrome");
const OUT = arg("out", "");
/** Directory for a viewport screenshot per page and width (optional) */
const SHOTS = arg("shots", "");
/** With --full the screenshot covers the whole page, not just the first screen */
const FULL = process.argv.includes("--full");
/** With --selector ".cv-coverage" the screenshot is just that element (full width) */
const SELECTOR = arg("selector", "");
const PORT = Number(arg("port", "9333"));
const WIDTHS = arg("widths", "320,360,390,414,640,768,820,1024,1100,1280,1440,1536,1920").split(",").map(Number);
const LANDSCAPE = !process.argv.includes("--no-landscape") && !arg("widths", "");
const INFRA = ["dell", "cisco", "hpe-aruba", "synology", "exagrid", "kemp", "radware", "f5", "schneider-electric", "panduit"];
const CYBER = ["palo-alto-networks", "crowdstrike", "fortinet", "sophos", "kaspersky", "trend-micro", "beyondtrust", "barracuda", "linkshadow", "gfi-software"];
/** `--pages services` expands to the Services hub, the 3 pillar pages and the 17 service pages */
const SERVICES = [
  "/en/services",
  ...["hardware-infrastructure", "professional-services", "digital-solutions"].map((p) => `/en/services/${p}`),
  ...Object.entries({
    "hardware-infrastructure": ["servers-storage", "networking", "security-appliances", "communication", "workstations", "power-dc"],
    "professional-services": ["it-deployment", "cyber-consulting", "cloud-migration", "managed-it", "disaster-recovery", "security-ops"],
    "digital-solutions": ["cloud-services", "cyber-software", "collaboration", "data-analytics", "system-integration"],
  }).flatMap(([p, list]) => list.map((s) => `/en/services/${p}/${s}`)),
];
const PAGES = arg("pages", "")
  ? arg("pages", "") === "services" ? SERVICES : arg("pages", "").split(",")
  : [
      "/en/technology/infrastructure",
      ...INFRA.map((s) => `/en/technology/infrastructure/${s}`),
      "/en/technology/cybersecurity",
      ...CYBER.map((s) => `/en/technology/cybersecurity/${s}`),
    ];

// ---- the function that runs inside the page ----
function measure() {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const sel = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += `#${el.id}`;
    const c = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean).slice(0, 2);
    if (c.length) s += "." + c.join(".");
    return s;
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity) > 0.01;
  };
  const out = {};
  const doc = document.documentElement;
  out.overflowPx = Math.max(0, doc.scrollWidth - doc.clientWidth);
  out.offenders = [];
  if (out.overflowPx > 0) {
    for (const el of document.body.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.width && r.right > vw + 1 && getComputedStyle(el).position !== "fixed") {
        out.offenders.push(`${sel(el)} (right ${Math.round(r.right)})`);
        if (out.offenders.length >= 4) break;
      }
    }
  }
  const hero = document.querySelector(".pg-hero, .tx-hero");
  if (hero) {
    const r = hero.getBoundingClientRect();
    out.hero = { kind: hero.classList.contains("pg-hero") ? "pg" : "tx", h: Math.round(r.height) };
    const btn = hero.querySelector(".tx-btn-primary");
    if (btn) out.hero.primaryBottom = Math.round(btn.getBoundingClientRect().bottom + window.scrollY);
    out.hero.fitsFold = out.hero.primaryBottom != null && out.hero.primaryBottom <= vh;
    const b = hero.querySelector(".tx-btn");
    if (b) out.hero.btnFont = parseFloat(getComputedStyle(b).fontSize);
  }
  // tap targets: links/buttons, skipping links that sit inside running text
  out.smallTaps = [];
  for (const el of document.querySelectorAll("a[href],button,[role=button],summary")) {
    if (!visible(el) || el.classList.contains("skip-link")) continue;
    const r = el.getBoundingClientRect();
    const inline = el.tagName === "A" && getComputedStyle(el).display === "inline" && el.closest("p,li") && el.parentElement.textContent.trim() !== el.textContent.trim();
    if (inline) continue;
    if (r.height < 43.5) out.smallTaps.push(`${(el.textContent || el.getAttribute("aria-label") || sel(el)).trim().slice(0, 28)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  // text under 13px
  out.smallText = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (!n.textContent.trim()) continue;
    const el = n.parentElement;
    if (!el || seen.has(el) || !visible(el) || el.closest("svg,script,style,noscript")) continue;
    seen.add(el);
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 12.99) out.smallText.push(`${fs}px ${sel(el)} "${n.textContent.trim().slice(0, 20)}"`);
  }
  // equal heights in a grid row
  out.unequal = [];
  for (const g of document.querySelectorAll("main *, section *")) {
    const cs = getComputedStyle(g);
    if (cs.display !== "grid" || g.children.length < 2) continue;
    // an icon/number marker beside a text column is not a row of cards
    // (same for two-column layouts and the intentionally uneven bento grid)
    if (g.matches(".cv-step, .service-item, .cv-why-row, .cv-bento, .tx-head, .tx-benefit-layout, .tx-cat, .pg-hero-main, .cv-loop-wrap, .pro-row, .pro-story, .dg-solutions, .hw-spec-layout"))  continue;
    const rows = new Map();
    for (const c of g.children) {
      if (!visible(c) || getComputedStyle(c).position === "absolute") continue;
      const r = c.getBoundingClientRect();
      const k = Math.round(r.top / 4);
      (rows.get(k) || rows.set(k, []).get(k)).push(r.height);
    }
    for (const hs of rows.values()) {
      if (hs.length > 1 && Math.max(...hs) - Math.min(...hs) > 2) {
        out.unequal.push(`${sel(g)} ${hs.map(Math.round).join("/")}`);
        break;
      }
    }
  }
  // images that distort
  out.distorted = [];
  for (const img of document.querySelectorAll("img")) {
    if (!img.complete || !img.naturalWidth || !visible(img)) continue;
    const r = img.getBoundingClientRect();
    const fit = getComputedStyle(img).objectFit;
    if (fit === "contain" || fit === "cover" || fit === "scale-down") continue;
    const a = r.width / r.height;
    const b = img.naturalWidth / img.naturalHeight;
    if (Math.abs(a - b) / b > 0.03) out.distorted.push(`${(img.getAttribute("src") || "").slice(-30)} ${a.toFixed(2)} vs ${b.toFixed(2)}`);
  }
  // images without width/height attributes or an aspect-ratio (layout shift)
  out.noDims = [];
  for (const img of document.querySelectorAll("img")) {
    if (!visible(img)) continue;
    const cs = getComputedStyle(img);
    // next/image `fill` images sit absolutely inside a sized box: no layout shift
    if (cs.position === "absolute") continue;
    if (!(img.getAttribute("width") && img.getAttribute("height")) && cs.aspectRatio === "auto") out.noDims.push((img.getAttribute("src") || "").slice(-30));
  }
  // clipped text
  out.clipped = [];
  for (const el of document.querySelectorAll("main *:not(section), section *, h1, h2, h3, p, a, button")) {
    const cs = getComputedStyle(el);
    if (!(cs.overflowX === "hidden" || cs.overflow === "hidden" || cs.overflowX === "clip")) continue;
    if (!el.textContent.trim() || !visible(el)) continue;
    // the hero media box clips the soft logo glow on purpose (decorative, no text is cut)
    if (el.matches(".pg-hero-media-box, .tx-stage, .sw-sr")) continue;
    if (el.scrollWidth > el.clientWidth + 2 && !/svg|img/.test(el.tagName.toLowerCase()) && el.children.length < 4) out.clipped.push(`${sel(el)} ${el.scrollWidth}>${el.clientWidth}`);
  }
  out.docHeight = Math.round(doc.scrollHeight);
  return out;
}

// ---- minimal CDP client ----
const profile = mkdtempSync(join(tmpdir(), "oveeq-audit-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "--no-sandbox", "--hide-scrollbars", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("Chrome did not start");
}
const ws = new WebSocket(await connect());
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
const waiters = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  } else if (m.method) waiters.filter((w) => w.method === m.method).forEach((w) => w.resolve(m));
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
const once = (method, ms = 30000) =>
  new Promise((resolve) => {
    const w = { method, resolve: (m) => (waiters.splice(waiters.indexOf(w), 1), resolve(m)) };
    waiters.push(w);
    setTimeout(() => w.resolve(null), ms);
  });

await send("Page.enable");
await send("Runtime.enable");
/** --motion: keep animations on (the default run freezes them) and sample the page width for a full radar turn (--sample ms, default 11000) */
const MOTION = process.argv.includes("--motion");
const SAMPLE = Number(arg("sample", "11000"));
if (!MOTION) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

const viewports = WIDTHS.map((w) => ({ w, h: w <= 480 ? 844 : w <= 900 ? 1024 : 900, mobile: w <= 900 }));
if (LANDSCAPE) viewports.push({ w: 844, h: 390, mobile: true, label: "844x390" });
if (LANDSCAPE) viewports.push({ w: 360, h: 640, mobile: true, label: "360x640" });

// Headless Chrome has no pointing device (hover:none). For non-touch viewports, rewrite the hover media rules so the page behaves like a desktop with a mouse.
const MOUSE_PATCH = `(() => { const walk = (rules) => { for (const r of rules) { if (r.media) { const t = r.media.mediaText; if (/hover:\\s*none/.test(t)) { const u = t.replace(/,\\s*\\(hover:\\s*none\\)/, ""); r.media.mediaText = /hover:\\s*none/.test(u) ? "not all" : u; } else if (/hover:\\s*hover/.test(t)) r.media.mediaText = t.replace(/\\s*and\\s*\\(hover:\\s*hover\\)/, ""); } if (r.cssRules) walk(r.cssRules); } }; for (const s of document.styleSheets) { try { walk(s.cssRules); } catch {} } })()`;
const results = [];
for (const url of PAGES) {
  for (const vp of viewports) {
    await send("Emulation.setDeviceMetricsOverride", { width: vp.w, height: vp.h, deviceScaleFactor: 1, mobile: vp.mobile });
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: BASE + url });
    await loaded;
    if (!vp.mobile) await send("Runtime.evaluate", { expression: MOUSE_PATCH });
    await sleep(700);
    const res = await send("Runtime.evaluate", { expression: `(${measure.toString()})()`, returnByValue: true });
    let maxOverflow = res.result.value.overflowPx;
    if (MOTION) {
      for (let t = 0; t < SAMPLE; t += 500) {
        await sleep(500);
        const o = await send("Runtime.evaluate", { expression: "Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)", returnByValue: true });
        maxOverflow = Math.max(maxOverflow, o.result.value);
      }
    }
    results.push({ url, width: vp.label ?? vp.w, vh: vp.h, ...res.result.value, overflowPx: maxOverflow });
    if (SHOTS) {
      let clip;
      if (SELECTOR) {
        const r = await send("Runtime.evaluate", {
          expression: `(() => { const e = document.querySelector(${JSON.stringify(SELECTOR)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: document.documentElement.clientWidth, height: r.height, scale: 1 }; })()`,
          returnByValue: true,
        });
        clip = r.result.value ?? undefined;
      }
      const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: FULL || !!clip, ...(clip ? { clip } : {}) });
      writeFileSync(join(SHOTS, `${url.split("/").slice(-2).join("_")}-${vp.label ?? vp.w}.png`), Buffer.from(shot.data, "base64"));
    }
  }
}
ws.close();
chrome.kill();

if (OUT) writeFileSync(OUT, JSON.stringify(results, null, 1));
// summary table
const pad = (s, n) => String(s).padEnd(n);
console.log(pad("page", 52), pad("w", 8), pad("hero", 9), pad("btn↓", 6), "ovfl taps txt<13 uneq dist clip");
for (const r of results) {
  const short = r.url.replace("/en/technology/", "");
  console.log(
    pad(short, 52),
    pad(r.width, 8),
    pad(r.hero ? `${r.hero.kind}:${r.hero.h}` : "-", 9),
    pad(r.hero?.primaryBottom ?? "-", 6),
    pad(r.overflowPx, 5),
    pad(r.smallTaps.length, 5),
    pad(r.smallText.length, 7),
    pad(r.unequal.length, 5),
    pad(r.distorted.length, 5),
    r.clipped.length,
    r.overflowPx ? "  !" + r.offenders.join("; ") : "",
  );
}
