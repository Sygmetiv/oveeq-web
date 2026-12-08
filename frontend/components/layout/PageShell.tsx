import type { ReactNode } from "react";
import JsonLd from "@/components/common/JsonLd";
import Footer from "@/components/layout/Footer";
import Header, { type NavPage } from "@/components/layout/Header";
import PageEffects from "@/components/layout/PageEffects";
import ScrollProgress from "@/components/layout/ScrollProgress";
import { content } from "@/lib/content";
import type { Locale, StyleScope } from "@/lib/i18n";
import { PAGE_JSON_LD } from "@/lib/jsonld";

/**
 * Wraps every page like the original <body>: progress bar, nav, content, footer.
 * The `pg-<page>` wrapper (display: contents, so it adds no box) is what the
 * page's scoped stylesheet keys on: styles/pages/<page>.css only applies while
 * this page is mounted (see scripts/scope-css.mjs).
 */
export default async function PageShell({
  page,
  locale,
  active,
  jsonLd,
  effects = {},
  children,
}: {
  /** Selects the scoped stylesheet; for the five original pages also the nav item + JSON-LD */
  page: StyleScope;
  locale: Locale;
  /** Highlighted menu item (defaults to `page`) */
  active?: NavPage;
  /** Structured data (defaults to the original page's JSON-LD) */
  jsonLd?: object[];
  effects?: { countUp?: boolean; magnetic?: boolean; pillarNav?: boolean };
  children: ReactNode;
}) {
  const [infrastructure, cybersecurity, software] = await Promise.all(
    (["infrastructure", "cybersecurity", "software"] as const).map((c) =>
      content.getVendors(c, locale),
    ),
  );
  const pillars = await content.getPillars(locale);
  const services = await Promise.all(pillars.map(async (p) => ({ slug: p.slug, name: p.name, services: (await content.getServices(p.slug, locale)).map(({ slug, name }) => ({ slug, name })) })));
  const withLogo = (vs: typeof infrastructure) => vs.map(({ slug, name, logo }) => ({ slug, name, logo: logo.src }));
  const menu = {
    infrastructure: withLogo(infrastructure),
    cybersecurity: withLogo(cybersecurity),
    software: withLogo(software),
    services,
  };
  return (
    <div className={`pg-${page}`} style={{ display: "contents" }}>
      <JsonLd
        data={jsonLd ?? (page === "technology" ? [] : PAGE_JSON_LD[page])}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Header
        locale={locale}
        active={active ?? (page === "technology" ? "partners" : page)}
        menu={menu}
      />
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        {children}
      </main>
      <Footer locale={locale} />
      <PageEffects {...effects} />
    </div>
  );
}
