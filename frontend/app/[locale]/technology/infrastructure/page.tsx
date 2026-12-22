import type { Metadata } from "next";
import { CategoryRoute } from "@/components/technology/template/routes";
import type { Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { categoryPath, getCategory } from "@/lib/technology";

const category = getCategory("infrastructure");
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ ...category.seo, path: categoryPath(category.slug), locale: locale as Locale });
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <CategoryRoute locale={locale} slug="infrastructure" />;
}
