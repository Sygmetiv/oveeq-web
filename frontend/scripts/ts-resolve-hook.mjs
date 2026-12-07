// Resolver for running the TypeScript content files with Node's type stripping: adds .ts / /index.ts and the "@/" alias.
import { pathToFileURL } from "node:url";
import { existsSync } from "node:fs";
import { resolve as res } from "node:path";

const root = res(import.meta.dirname, "..");
export async function resolve(spec, ctx, next) {
  if (spec.startsWith("@/")) {
    const p = res(root, spec.slice(2));
    const hit = [p + ".ts", p + ".tsx", res(p, "index.ts")].find((f) => existsSync(f));
    if (hit) return next(pathToFileURL(hit).href, ctx);
    return next(pathToFileURL(p + ".ts").href, ctx);
  }
  try {
    return await next(spec, ctx);
  } catch (e) {
    if (e.code === "ERR_MODULE_NOT_FOUND" && (spec.startsWith(".") || spec.startsWith("/"))) return next(spec + ".ts", ctx);
    throw e;
  }
}
