/**
 * TEMPORARY review page: the 10 Cybersecurity vendor heroes side by side, to approve the colour themes.
 * Safe to delete after approval together with styles/pages/technology-dev-preview-cyber.css (nothing links here).
 */
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import HeroShell from "@/components/technology/shared/HeroShell";
import PillButton from "@/components/technology/shared/PillButton";
import VendorLogo from "@/components/technology/shared/VendorLogo";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import type { Locale } from "@/lib/i18n";
import { getCategory, isThemed, vendorsInCategory } from "@/lib/technology";
import "@/styles/pages/technology.css";
import "@/styles/pages/technology-overrides.css";
import "@/styles/pages/technology-shared.css";
import "@/styles/pages/technology-cybersecurity.css";
import "@/styles/pages/technology-dev-preview-cyber.css";

export const metadata: Metadata = { title: "TEMPORARY Cybersecurity vendor theme review", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const category = getCategory("cybersecurity");
  const vendors = vendorsInCategory(category.slug).filter(isThemed);
  return (
    <PageShell page="technology" locale={locale}>
      <div className="txdev">
        <p className="txdev-banner">
          TEMPORARY review page (/dev/vendor-themes-cyber). Delete this folder and styles/pages/technology-dev-preview-cyber.css once the themes are approved.
        </p>
        <div className="txdev-grid">
          {vendors.map((v) => (
            <section key={v.slug} className="txdev-cell" aria-label={v.name}>
              <VendorThemeProvider theme={v.theme} className="tx-cy">
                <HeroShell
                  eyebrow={category.name}
                  eyebrowTone="vendor"
                  highlight={v.name}
                  titleAfter={v.tagline}
                  sub={v.intro}
                  actions={<PillButton href={`/${locale}/contact`}>Talk to us about {v.name} <span aria-hidden="true">→</span></PillButton>}
                  stats={[
                    { value: String(v.items.length), label: "Product families" },
                    { value: "4", label: "Delivery steps" },
                    { value: "100%", label: "Vendor independent" },
                  ]}
                  visual={<VendorLogo logo={v.logoDark ?? v.logo} alt={`${v.logoAlt} logo`} treatment={v.logoTreatment} />}
                  calm
                />
              </VendorThemeProvider>
              <p className="txdev-meta">
                {v.name}: accent {v.theme.accent} · light {v.theme.accentLight} · deep {v.theme.accentDeep} · button text {v.theme.onAccent}
              </p>
            </section>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
