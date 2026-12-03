#!/usr/bin/env node
/**
 * One-off porting tool: extracts the main <style> block from an original
 * oveeq-web HTML page and writes it as a page-scoped stylesheet.
 *
 *   node scripts/scope-css.mjs ../index.html home
 *     -> styles/pages/home.css
 *
 * Options (used to build styles/pages/technology.css from two source pages):
 *   --scope <name>            wrapper/file name if different from <page> (pg-<name>)
 *   --keyframe-prefix <p>     prefix for renamed @keyframes (default: <scope>)
 *   --only-classes a,b,c      keep only selectors that use one of these classes
 *                             (plus the @keyframes those rules reference)
 *   --append                  append to the output file instead of overwriting
 *
 * Why: every original page ships its own full stylesheet, and ~40 selectors
 * (nav, .btn-primary, footer, .page-hero, :root vars, ...) are styled
 * differently per page. The App Router keeps previously loaded CSS in the
 * document after client-side navigation, so unscoped rules would leak.
 *
 * Scoping: every selector is prefixed with `:root:has(.pg-<page>)`. The page
 * renders a `display:contents` wrapper with that class (see PageShell), so the
 * rules apply only while that page is mounted, and `body`, `:root`, `*` and
 * `::-webkit-scrollbar` rules keep their original meaning. The prefix adds the
 * same specificity to every rule, so the cascade order inside a page is
 * unchanged. @font-face rules are dropped (they live in app/globals.css) and
 * @keyframes are renamed `<page>-<name>` so pages can't override each other's
 * animations.
 */
import { readFileSync, writeFileSync, appendFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const positional = [];
const opts = {};
for (let a = 2; a < process.argv.length; a++) {
  const arg = process.argv[a];
  if (arg === "--append") opts.append = true;
  else if (arg.startsWith("--")) opts[arg.slice(2)] = process.argv[++a];
  else positional.push(arg);
}
const [htmlPath, sourcePage] = positional;
if (!htmlPath || !sourcePage) {
  console.error("usage: node scripts/scope-css.mjs <page.html> <page-key> [--scope s] [--keyframe-prefix p] [--only-classes a,b] [--append]");
  process.exit(1);
}
const page = opts.scope || sourcePage;
const kfPrefix = opts["keyframe-prefix"] || page;
const onlyClasses = opts["only-classes"] ? opts["only-classes"].split(",").map((c) => c.trim()) : null;
const keepSelector = (sel) =>
  !onlyClasses || onlyClasses.some((c) => new RegExp(`\\.${c.replace(/[-]/g, "\\-")}(?![\\w-])`).test(sel));

const html = readFileSync(htmlPath, "utf8");
const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
if (!styleBlocks.length) throw new Error("no <style> block found");
const css = styleBlocks[0]; // block 2 (custom cursor) is identical on all pages -> globals.css

// ---------- tiny CSS parser ----------
function parse(src) {
  let i = 0;
  function skipString(q) {
    i++;
    while (i < src.length && src[i] !== q) {
      if (src[i] === "\\") i++;
      i++;
    }
    i++;
  }
  // read until one of the stop chars at paren/bracket depth 0
  function readUntil(stops) {
    const start = i;
    let depth = 0;
    while (i < src.length) {
      const c = src[i];
      if (c === '"' || c === "'") { skipString(c); continue; }
      if (c === "/" && src[i + 1] === "*") { i = src.indexOf("*/", i + 2) + 2; continue; }
      if (c === "(" || c === "[") depth++;
      else if (c === ")" || c === "]") depth--;
      else if (depth === 0 && stops.includes(c)) break;
      i++;
    }
    return src.slice(start, i);
  }
  function readBalancedBlock() {
    // assumes src[i] === '{'; returns inner text, leaves i after matching '}'
    const start = ++i;
    let depth = 1;
    while (i < src.length) {
      const c = src[i];
      if (c === '"' || c === "'") { skipString(c); continue; }
      if (c === "/" && src[i + 1] === "*") { i = src.indexOf("*/", i + 2) + 2; continue; }
      if (c === "{") depth++;
      else if (c === "}" && --depth === 0) break;
      i++;
    }
    const inner = src.slice(start, i);
    i++;
    return inner;
  }
  function parseList(endAtBrace) {
    const nodes = [];
    while (i < src.length) {
      while (i < src.length && /\s/.test(src[i])) i++;
      if (i >= src.length) break;
      if (src[i] === "}") {
        if (endAtBrace) { i++; return nodes; }
        throw new Error("unexpected } at " + i);
      }
      if (src.startsWith("/*", i)) {
        const end = src.indexOf("*/", i + 2) + 2;
        nodes.push({ type: "comment", text: src.slice(i, end) });
        i = end;
        continue;
      }
      if (src[i] === "@") {
        const prelude = readUntil("{;").trim();
        if (src[i] === ";") { i++; nodes.push({ type: "statement", text: prelude + ";" }); continue; }
        const name = prelude.match(/^@([\w-]+)/)[1].toLowerCase();
        if (["media", "supports", "container", "layer"].includes(name)) {
          i++;
          nodes.push({ type: "group", prelude, children: parseList(true) });
        } else {
          nodes.push({ type: "atblock", name, prelude, body: readBalancedBlock() });
        }
        continue;
      }
      const selector = readUntil("{").trim();
      const body = readBalancedBlock();
      nodes.push({ type: "rule", selector, body });
    }
    if (endAtBrace) throw new Error("unclosed block");
    return nodes;
  }
  return parseList(false);
}

function splitSelectors(sel) {
  const parts = [];
  let depth = 0, cur = "", q = null;
  for (const c of sel) {
    if (q) { cur += c; if (c === q) q = null; continue; }
    if (c === '"' || c === "'") q = c;
    if (c === "(" || c === "[") depth++;
    if (c === ")" || c === "]") depth--;
    if (c === "," && depth === 0) { parts.push(cur.trim()); cur = ""; continue; }
    cur += c;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

// ---------- transform ----------
const P = `:root:has(.pg-${page})`;

function scopeSelector(s) {
  if (/^:root(?![\w-])/.test(s)) return [P + s.slice(5)];
  if (/^html(?![\w-])/.test(s)) return [P + s.slice(4)];
  if (/^body(?![\w-])/.test(s)) return [`${P} ${s}`];
  if (s.startsWith("*")) return [P + s.slice(1), `${P} ${s}`]; // * also matched <html>
  if (s.startsWith("::")) return [P + s, `${P} ${s}`]; // e.g. document scrollbar
  return [`${P} ${s}`];
}

const nodes = parse(css);

const keyframes = new Set();
(function collect(list) {
  for (const n of list) {
    if (n.type === "atblock" && n.name.endsWith("keyframes")) keyframes.add(n.prelude.replace(/^@[\w-]+\s+/, "").trim());
    if (n.type === "group") collect(n.children);
  }
})(nodes);

const renameKf = (name) => `${kfPrefix}-${name}`;

// With --only-classes, keep only keyframes referenced by kept rules.
let usedKeyframes = null;
if (onlyClasses) {
  usedKeyframes = new Set();
  (function scan(list) {
    for (const n of list) {
      if (n.type === "group") scan(n.children);
      if (n.type === "rule" && splitSelectors(n.selector).some(keepSelector)) {
        for (const kf of keyframes) if (new RegExp(`(?<![\\w-])${kf}(?![\\w-])`).test(n.body)) usedKeyframes.add(kf);
      }
    }
  })(nodes);
}
function fixBody(body) {
  let out = body.replace(/url\((['"]?)assets\//g, "url($1/assets/");
  out = out.replace(/(animation(?:-name)?\s*:)([^;}]*)/g, (_, prop, value) => {
    for (const kf of keyframes) {
      value = value.replace(new RegExp(`(?<![\\w-])${kf}(?![\\w-])`, "g"), renameKf(kf));
    }
    return prop + value;
  });
  return out;
}

function emit(list, indent = "") {
  const out = [];
  for (const n of list) {
    if (n.type === "comment") {
      if (!onlyClasses) out.push(indent + n.text);
    } else if (n.type === "statement") out.push(indent + n.text);
    else if (n.type === "group") {
      const inner = emit(n.children, indent + "  ");
      if (inner.trim()) out.push(`${indent}${n.prelude}{\n${inner}\n${indent}}`);
    } else if (n.type === "atblock") {
      if (n.name === "font-face") continue; // in app/globals.css
      if (n.name.endsWith("keyframes")) {
        const name = n.prelude.replace(/^@[\w-]+\s+/, "").trim();
        if (usedKeyframes && !usedKeyframes.has(name)) continue;
        out.push(`${indent}@${n.name} ${renameKf(name)}{${n.body}}`);
      } else {
          if (!onlyClasses) out.push(`${indent}${n.prelude}{${fixBody(n.body)}}`);
      }
    } else {
      const kept = splitSelectors(n.selector).filter(keepSelector);
      if (!kept.length) continue;
      const sels = kept.flatMap(scopeSelector);
      out.push(`${indent}${sels.join(",\n" + indent)}{${fixBody(n.body)}}`);
    }
  }
  return out.join("\n");
}

const src = htmlPath.split("/").pop();
const header = opts.append
  ? `\n/* ---- appended from ${src}${onlyClasses ? " (only: " + onlyClasses.join(", ") + ")" : ""} ---- */\n`
  : `/*
 * GENERATED from oveeq-web/${src} by scripts/scope-css.mjs: do not hand-edit
 * unless you also stop regenerating it. Styles apply only while <PageShell page="${page}"> is mounted.
 */\n`;

const here = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(here, "../styles/pages", `${page}.css`);
mkdirSync(dirname(outPath), { recursive: true });
(opts.append ? appendFileSync : writeFileSync)(outPath, header + emit(nodes) + "\n");
console.log(`wrote ${outPath} (${keyframes.size} keyframes renamed: ${[...keyframes].join(", ")})`);
