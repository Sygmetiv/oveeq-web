import { useId, type ReactElement } from "react";

/** One small filled icon (from art/SectionIcons) in its own svg. The icon brings its own gradient defs. Decorative: aria-hidden. */
export default function SectionArt({ icon: Icon, className, viewBox }: { icon: (p: { id: string }) => ReactElement; className?: string; viewBox: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true" focusable="false">
      <Icon id={id} />
    </svg>
  );
}
