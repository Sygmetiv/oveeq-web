import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { vendorPath, vendorsInCategory, type Category } from "@/lib/technology";

/**
 * Partners-page landscape section (landscape-top + one cat-group of logo tiles)
 * for a single category. Tiles link to the vendor pages.
 */
export default function VendorLandscape({
  locale,
  category,
  eyebrow,
  title,
  accent,
  body,
}: {
  locale: Locale;
  category: Category;
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
}) {
  return (
    <section className="landscape" data-nav="light">
      <div className="landscape-orb" />
      <div className="landscape-top">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line" />
            <span className="ey-lbl">{eyebrow}</span>
          </div>
          <h2 className="s-title reveal d1 hidden">
            {title}
            <br />
            <span className="accent">{accent}</span>
          </h2>
        </div>
        <p className="s-body reveal d2 hidden">{body}</p>
      </div>
      <div className="cat-group reveal hidden" id={`cat-${category.slug}`}>
        <div className="cat-title">{category.name}</div>
        <div className="p-tags">
          {vendorsInCategory(category.slug).map((v) => (
            <Link
              key={v.slug}
              href={`/${locale}${vendorPath(v)}`}
              className={v.caption ? "logo-tile logo-tile-combo" : "logo-tile"}
            >
              <img src={v.logo} alt={v.logoAlt} loading="lazy" />
              {v.caption && <span className="logo-caption">{v.caption}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
