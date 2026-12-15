import Link from "next/link";
import ServiceArt from "@/components/services/ServiceArt";
import { servicePath } from "@/lib/content/links";
import type { Service } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import JourneyNode from "./JourneyNode";

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** One stop of the services path: the numbered node on the thread and an oval card that links to the service. */
export default function ServiceJourneyCard({ locale, service, n, viewLabel }: { locale: Locale; service: Service; n: number; viewLabel: string }) {
  return (
    <li className="jr-stop">
      <JourneyNode n={n} />
      <Link href={`/${locale}${servicePath(service)}`} className="jr-card">
        <span className="jr-card-art"><ServiceArt name={service.art} /></span>
        <span className="jr-card-main">
          <span className="jr-card-title">{service.name}</span>
          <span className="jr-card-text">{service.summary}</span>
          <span className="jr-card-go">{viewLabel}<Arrow /></span>
        </span>
      </Link>
    </li>
  );
}
