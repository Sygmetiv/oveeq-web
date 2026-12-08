# Responsive check (Chrome DevTools)

For people who want to check a page by hand. The automated version is `node scripts/audit-responsive.mjs` (it needs only Chrome and Node 22+, no npm packages); this page does the same measuring in the DevTools console.

The site sends `X-Frame-Options: DENY`, so pages cannot be checked inside an iframe or a "responsive preview" site. Use DevTools device mode on the real page.

## How

1. Start the site (`npm run build && npm start`, or `npm run dev`).
2. Open the page in Chrome, press F12, then the device toolbar (Ctrl+Shift+M). Choose "Responsive" and type the width. **Reload the page after each width change.**
3. Paste the script below into the Console, press Enter. Read the object it prints.
4. Repeat for every page and width.

**Pages:** `/en/technology/infrastructure`, its 10 vendor pages (dell, cisco, hpe-aruba, synology, exagrid, kemp, radware, f5, schneider-electric, panduit), `/en/technology/cybersecurity`, and its 10 vendor pages (palo-alto-networks, crowdstrike, fortinet, sophos, kaspersky, trend-micro, beyondtrust, barracuda, linkshadow, gfi-software).

**Services pages (21):** `/en/services` (hub), the 3 pillar pages `/en/services/hardware-infrastructure`, `/en/services/professional-services`, `/en/services/digital-solutions`, and the 17 service pages below them: hardware (servers-storage, networking, security-appliances, communication, workstations, power-dc), professional (it-deployment, cyber-consulting, cloud-migration, managed-it, disaster-recovery, security-ops), digital (cloud-services, cyber-software, collaboration, data-analytics, system-integration). Run them all with `node scripts/audit-responsive.mjs --pages services`.

**Widths:** 320, 360, 390, 414, 640, 768, 820, 1024, 1100, 1280, 1440, 1536, 1920, and a landscape phone 844 x 390. Also 360 x 640 (a short phone).

**Animations on or off:** the radar on the Cybersecurity category page only overflows while it turns. Keep animations on (do not tick "reduce motion" in the Rendering tab) and run the script twice, about 5 seconds apart, on that page at 320, 390 and 768.

## Pass criteria

| Check | Pass |
|---|---|
| `overflowPx` | 0 at every width |
| `hero.primaryBottom` (phones) | below the screen height only if the page is shorter than the button; the primary button should be visible without scrolling at 390 x 844 and 360 x 640 |
| `smallTaps` | empty (links and buttons at least 44 px high) |
| `smallText` | empty (text at least 13 px) |
| `unequal` | empty (cards in one row have the same height; two-column text/image layouts are expected to differ and are not cards) |
| `distorted`, `clipped` | empty |
| `noDims` | empty (images have width and height, or an aspect-ratio) |

## Manual checks the script cannot do

- Text does not overlap and is not cut at any width.
- Mobile menu (burger): fits the screen, scrolls if tall, closes when a link is tapped, closes on browser back.
- Desktop menu (Technology): shows 3 categories and 30 vendors.
- Keyboard: Tab reaches every button and link and each shows a visible focus ring; Escape closes menus.
- With "prefers-reduced-motion: reduce" (Rendering tab) nothing keeps moving.

## Console script

```js
console.dir((function measure() {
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
    if (!visible(el)) continue;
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
    if (g.matches(".cv-step, .service-item, .cv-why-row, .cv-bento, .tx-head, .tx-benefit-layout, .tx-cat, .pg-hero-main")) continue;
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
    if (!(img.getAttribute("width") && img.getAttribute("height")) && cs.aspectRatio === "auto") out.noDims.push((img.getAttribute("src") || "").slice(-30));
  }
  // clipped text
  out.clipped = [];
  for (const el of document.querySelectorAll("main *, section *, h1, h2, h3, p, a, button")) {
    const cs = getComputedStyle(el);
    if (!(cs.overflowX === "hidden" || cs.overflow === "hidden" || cs.overflowX === "clip")) continue;
    if (!el.textContent.trim() || !visible(el)) continue;
    if (el.scrollWidth > el.clientWidth + 2 && !/svg|img/.test(el.tagName.toLowerCase()) && el.children.length < 4) out.clipped.push(`${sel(el)} ${el.scrollWidth}>${el.clientWidth}`);
  }
  out.docHeight = Math.round(doc.scrollHeight);
  return out;
})());
```


## Services pages: extra checks
- **Known false positives:** `span.sv-sr` under `clipped` (screen-reader text is clipped to 1 px on purpose); the sticky title card on a hardware service page can be shorter than its table; the uneven bento (`.dg-solutions`) and the lineup rows (`.pro-row`) are skipped by the `unequal` check.
- **Hero height:** `.pg-hero` is 720 px at 1280 x 720 and 1920 x 1080 on every Services page, the same as the Technology pages.
- **Keyboard:** Hardware pillar: Tab through the rack bays and check the matching row highlights. Professional: the contents list and the lineup rows open on focus. Digital service: the use cases are tabs at 900 px and wider (arrow keys, Home and End move between tabs) and an accordion below 900 px; the FAQ on all three is native `<details>`.
- **Reduced motion:** with "prefers-reduced-motion: reduce" the Digital diagram and map lines must not move.
- **Old anchors:** `/en/services#svc-networking` must end up on `/en/services/hardware-infrastructure/networking` (all 17 `#svc-*` ids), and `#hardware`, `#professional`, `#digital` must scroll to the three cards.
- **Without JavaScript:** every use-case panel, FAQ answer and lineup text is in the HTML (inactive panels carry `hidden`).

## Header and menu (added with the header polish)

- **Burger and mobile menu** show up to 1100px wide and on every device without hover (phones, tablets, iPad in landscape). Above that, the desktop dropdowns. Check at 1100 and 1101, and with touch emulation at 1366 x 1024.
- **Menu sheet:** full height (dvh), scrolls inside, sticky top bar and sticky bottom bar (Contact, phone, email). Check 320 x 568 and landscape 844 x 390: the last row must scroll clear of the bottom bar.
- **Keyboard:** Tab stays inside the open sheet, Escape closes it, focus returns to the burger. The first Tab stop on every page is "Skip to content".
- **Sticky offsets** use `--nav-h` (88px, 76px up to 1024px). Anchored sections and sticky sidebars should land just under the header at every width.
- **Hero:** two columns from 900px (copy left, media right), one column below.
- **Audit in headless Chrome:** it has no pointing device, so `audit-responsive.mjs` rewrites the hover media rules for non-mobile widths. Do the same in any new browser script, or desktop widths will show the burger.
