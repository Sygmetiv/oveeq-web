import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Strapi webhook target (Settings > Webhooks > entry publish / unpublish / update).
 * Send header `x-revalidate-secret: <REVALIDATE_SECRET>` and an optional JSON body { "slug": "microsoft" }.
 * With a slug only that vendor's tag is refreshed; without one every vendor page and the menu are refreshed.
 * Inactive until REVALIDATE_SECRET is set.
 */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  let slug: string | undefined;
  try {
    const body = (await req.json()) as { slug?: unknown; entry?: { slug?: unknown } };
    const s = body.slug ?? body.entry?.slug;
    if (typeof s === "string" && /^[a-z0-9-]+$/.test(s)) slug = s;
  } catch {
    /* empty body: refresh everything */
  }
  if (slug) revalidateTag(`vendor:${slug}`, "max");
  revalidateTag("vendors", "max");
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, slug: slug ?? null });
}
