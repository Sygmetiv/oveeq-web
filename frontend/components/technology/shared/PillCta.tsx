import PillButton from "./PillButton";

/** Big pill call-to-action strip (the partners-page strip, blended with the vendor theme). */
export default function PillCta({
  href,
  tag,
  title,
  button = "Talk to us",
  nav = "dark",
  merged = false,
}: {
  href: string;
  tag: string;
  title: string;
  button?: string;
  /** Header colour to use over this strip: "light" when it sits on a light background */
  nav?: "dark" | "light";
  /** Sits in the same light section as the content above it, with no dark band behind it */
  merged?: boolean;
}) {
  return (
    <div className={merged ? "tx-cta-wrap tx-cta-wrap--merged" : "tx-cta-wrap"} data-nav={merged ? "light" : nav}>
      <div className="tx-cta">
        <div>
          <div className="tx-cta-tag">{tag}</div>
          <div className="tx-cta-title">{title}</div>
        </div>
        <PillButton href={href} variant="ghost" className="tx-btn-on-cta">
          {button} <span aria-hidden="true">→</span>
        </PillButton>
      </div>
    </div>
  );
}
