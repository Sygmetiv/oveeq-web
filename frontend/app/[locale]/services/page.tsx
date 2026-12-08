import type { Metadata } from "next";
import PageHeroSection from "@/components/services/PageHeroSection";
import PillarNavWrapSection from "@/components/services/PillarNavWrapSection";
import PillarTeasers from "@/components/services/PillarTeasers";
import LegacyAnchorRedirect from "@/components/services/LegacyAnchorRedirect";
import ProcessSection from "@/components/services/ProcessSection";
import CtaWrapSection from "@/components/services/CtaWrapSection";
import PageShell from "@/components/layout/PageShell";
import { content } from "@/lib/content";
import { getDictionary } from "@/lib/content/dictionary";
import { servicePath } from "@/lib/content/links";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import "@/styles/pages/services.css";

// ← oveeq-web/services.html
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("services", locale as Locale);
}

export default async function ServicesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const pillars = await content.getPillars(locale);
  const services = (await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)))).flat();
  // #svc-* (old card ids) -> the service page
  const legacy = Object.fromEntries(services.map((s) => [s.legacyId, `/${locale}${servicePath(s)}`]));
  return (
    <PageShell page="services" locale={locale} effects={{ pillarNav: true }}>
      <PageHeroSection />
      <PillarNavWrapSection pillars={pillars} ariaLabel={getDictionary(locale).services.hub.navAria} />
      <PillarTeasers locale={locale} pillars={pillars} services={services} />
      <LegacyAnchorRedirect map={legacy} />
      <ProcessSection />
      <CtaWrapSection />
    </PageShell>
  );
}
