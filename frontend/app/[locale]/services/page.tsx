import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import LegacyAnchorRedirect from "@/components/services/LegacyAnchorRedirect";
import ServicesHub from "@/components/services/ServicesHub";
import { content } from "@/lib/content";
import { servicePath } from "@/lib/content/links";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("services", locale as Locale);
}

export default async function ServicesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const pillars = await content.getPillars(locale);
  const perPillar = await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)));
  const services = perPillar.flat();
  // #svc-* (old card ids) -> the service page
  const legacy = Object.fromEntries(services.map((s) => [s.legacyId, `/${locale}${servicePath(s)}`]));
  return (
    <PageShell page="services" locale={locale}>
      <LegacyAnchorRedirect map={legacy} />
      <ServicesHub locale={locale} pillars={pillars} perPillar={perPillar} />
    </PageShell>
  );
}
