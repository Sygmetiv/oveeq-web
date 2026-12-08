"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Old links such as /services#svc-networking pointed at a card on the old long page. Those cards are now pages,
 * so a #svc-* hash is mapped to the service page. The map is built from the content (Service.legacyId), not written here.
 * #hardware, #professional and #digital still exist on the hub as the pillar teaser cards, so they stay where they are.
 */
export default function LegacyAnchorRedirect({ map }: { map: Record<string, string> }) {
  const router = useRouter();
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      const to = id && map[id];
      if (to) router.replace(to);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [map, router]);
  return null;
}
