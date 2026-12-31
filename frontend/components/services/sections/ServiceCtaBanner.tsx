import PillCta from "@/components/technology/shared/PillCta";
import { quoteHref } from "@/lib/content/links";
import type { ServiceCta, ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/** Closing call to action: the same big pill strip as the Technology pages (PillCta), linking to the quote form with the service as topic. */
export default function ServiceCtaBanner({ cta, labels, locale, topic }: { cta: ServiceCta; labels: NonNullable<ServicePage["contact"]>; locale: Locale; topic: string }) {
  return <PillCta href={quoteHref(locale, topic)} tag={cta.tag} title={cta.title} button={labels.quote} merged />;
}
