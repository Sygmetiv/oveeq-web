import type { ReactNode } from "react";
import { SvHead } from "../shared/Shell";
import type { ServicePageHead } from "@/lib/content/types";

/** One page section: the standard wrapper (spacing, landmark, head). `tone`: light (white), tint (pale accent wash) or dark (navy band). */
export type SectionTone = "light" | "tint" | "dark";

export default function Section({
  id,
  head,
  tone = "light",
  center = false,
  children,
}: {
  id: string;
  head?: ServicePageHead;
  tone?: SectionTone;
  center?: boolean;
  children: ReactNode;
}) {
  const cls = tone === "dark" ? "sv-section hw-band" : tone === "tint" ? "sv-section hw-sec hw-sec-tint" : "sv-section hw-sec";
  return (
    <section className={cls} id={id} aria-labelledby={head ? `${id}-title` : undefined} data-nav={tone === "dark" ? "dark" : "light"}>
      <div className="sv-wrap">
        {head && <SvHead label={head.label} title={head.title} highlight={head.highlight} paragraph={head.paragraph} id={`${id}-title`} dark={tone === "dark"} center={center} />}
        {children}
      </div>
    </section>
  );
}
