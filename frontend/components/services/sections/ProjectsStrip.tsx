import type { ServicePage } from "@/lib/content/types";
import Section, { type SectionTone } from "./Section";

/** Optional projects strip. Renders only when the service has real project items (TODO(client): provide them). */
export default function ProjectsStrip({ data, id = "projects", tone = "light" }: { data: NonNullable<ServicePage["projects"]>; id?: string; tone?: SectionTone }) {
  if (!data.items.length) return null;
  return (
    <Section id={id} head={data} tone={tone}>
      <ul className="sx-bens">
        {data.items.map((p, i) => (
          <li className="sx-ben" key={p.title}>
            <span className="sx-ben-no" aria-hidden="true">{i + 1}</span>
            <h3 className="sx-ben-title">{p.title}</h3>
            <p className="sx-ben-text">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
