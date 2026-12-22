import type { Faq as FaqData, ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import CollapseFaqOnPhones from "../shared/CollapseFaqOnPhones";
import Faq from "../shared/Faq";
import Section, { type SectionTone } from "./Section";

/** FAQ accordion (the shared Faq: native details, FAQ JSON-LD only when verified). */
export default function ServiceFaq({ head, faq, locale, id = "faq", tone = "light" }: { head: NonNullable<ServicePage["faq"]>; faq: FaqData; locale: Locale; id?: string; tone?: SectionTone }) {
  return (
    <Section id={id} head={head} tone={tone}>
      {/* TODO(client): approve every answer, then set faq.verified in the service file */}
      <Faq prefix="hw" id={`${id}-list`} faq={faq} locale={locale} />
      <CollapseFaqOnPhones listId={id} />
    </Section>
  );
}
