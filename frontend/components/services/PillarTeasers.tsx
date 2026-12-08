import Link from "next/link";
import { pillarStyle } from "@/components/services/shared/pillarStyle";
import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath } from "@/lib/content/links";
import type { Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/**
 * The three pillar teaser cards on the /services hub. Each keeps the id the old long sections had (#hardware, #professional, #digital)
 * and is drawn in its pillar's own visual identity (spec sheet, playbook, connected platform). Text comes from the pillar data.
 */
export default function PillarTeasers({ locale, pillars, services }: { locale: Locale; pillars: ServicePillar[]; services: Service[] }) {
  const t = getDictionary(locale).services.hub;
  return (
    <div className="pt-list">
      {pillars.map((p) => {
        const n = services.filter((s) => s.pillarSlug === p.slug).length;
        const h = p.hero.headline;
        const dark = p.template === "digital";
        return (
          <section key={p.slug} id={p.hubId} className={`pt pt-${p.template}`} style={pillarStyle(p)} data-nav={dark ? "dark" : "light"} aria-label={format(t.teaserAria, { pillar: p.name })}>
            <div className="pt-inner">
              <div className="pt-copy">
                <div className="pt-kicker">
                  <span className="pt-num" aria-hidden="true">{String(p.order).padStart(2, "0")}</span>
                  <span className="pt-name">{p.name}</span>
                </div>
                <h2 className="pt-title">
                  {h.before} <span className="pt-hl">{h.highlight}</span>
                  {h.after ? <> {h.after}</> : null}
                </h2>
                <p className="pt-text">{p.summary}</p>
                <div className="pt-actions">
                  <Link href={`/${locale}${pillarPath(p.slug)}`} className="pt-link">
                    <span>{format(t.explore, { pillar: p.name })}</span>
                    <span className="pt-arrow" aria-hidden="true">→</span>
                  </Link>
                  <span className="pt-count">{n === 1 ? t.countOne : format(t.count, { n: String(n) })}</span>
                </div>
              </div>
              <div className="pt-media" aria-hidden="true">
                {/* decorative: the pillar photo, tinted by the pillar's own colours */}
                <img src={p.image.src} alt="" loading="lazy" />
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
