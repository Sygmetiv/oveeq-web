import DataCentreScene from "@/components/technology/infrastructure/DataCentreScene";
import ShieldScene from "@/components/technology/cybersecurity/ShieldScene";
import SwStackScene from "@/components/technology/software/SwStackScene";
import { getDictionary } from "@/lib/content/dictionary";
import type { CategorySlug } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/** Each category keeps its own illustration (the drawings are unchanged; their CSS is in styles/ds/scenes.css). */
export default function Scene({ slug, locale }: { slug: CategorySlug; locale: Locale }) {
  return (
    <div className="ds-scene" aria-hidden="true">
      {slug === "infrastructure" && <DataCentreScene />}
      {slug === "cybersecurity" && <ShieldScene />}
      {slug === "software" && <SwStackScene dict={getDictionary(locale)} />}
    </div>
  );
}
