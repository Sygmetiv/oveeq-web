import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Strapi webhook target (Settings > Webhooks > entry publish / unpublish / update).
 * Send header `x-revalidate-secret: <REVALIDATE_SECRET>` and an optional JSON body. Strapi's own webhook body ({ "model": "service", "entry": { "slug": ... } })
 * works as it is; a hand-made { "slug": "microsoft", "model": "vendor" } does too.
 * model "service" or "service-pillar": refreshes `service:<slug>` / `service-pillar:<slug>` and `services` (the menu, sitemap and pager use them).
 * Any other model, or none: refreshes the vendor tags as before. With a slug only that entry's tag is refreshed; without one everything of that kind is.
 * Inactive until REVALIDATE_SECRET is set.
 */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  let slug: string | undefined;
  let model = "vendor";
  try {
    const body = (await req.json()) as { slug?: unknown; model?: unknown; entry?: { slug?: unknown } };
    const s = body.slug ?? body.entry?.slug;
    if (typeof s === "string" && /^[a-z0-9-]+$/.test(s)) slug = s;
    if (typeof body.model === "string" && /^[a-z-]+$/.test(body.model)) model = body.model;
  } catch {
    /* empty body: refresh everything */
  }
  if (model === "service" || model === "service-pillar") {
    if (slug) revalidateTag(`${model}:${slug}`, "max");
    revalidateTag("services", "max");
    revalidateTag(model === "service" ? "services" : "service-pillars", "max");
  } else {
    if (slug) revalidateTag(`vendor:${slug}`, "max");
    revalidateTag("vendors", "max");
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, model, slug: slug ?? null });
}
