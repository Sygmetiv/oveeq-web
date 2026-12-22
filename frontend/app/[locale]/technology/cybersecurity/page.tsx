import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import CategoryTemplate from "@/components/technology/cybersecurity/CategoryTemplate";
import { breadcrumbJsonLd } from "@/components/technology/shared/jsonLd";
import type { Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { categoryPath, getCategory } from "@/lib/technology";
import "@/styles/pages/technology.css";
import "@/styles/pages/technology-overrides.css";
import "@/styles/pages/technology-shared.css";
import "@/styles/pages/technology-cybersecurity.css";
import "@/styles/pages/technology-cyber-console.css";

const category = getCategory("cybersecurity");
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ ...category.seo, path: categoryPath(category.slug), locale: locale as Locale });
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <PageShell
      page="technology"
      locale={locale}
      jsonLd={breadcrumbJsonLd(locale, [{ name: category.name, path: categoryPath(category.slug) }])}
    >
      <CategoryTemplate locale={locale} />
    </PageShell>
  );
}
