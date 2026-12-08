/** The delivery path as stacked rack-unit slots: mounting ears, a numbered unit, the step and two status lights. */
export default function HwSlots({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="hw-slots">
      {steps.map((s, i) => (
        <li className="hw-slot" key={s.title}>
          <span className="hw-slot-u" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <div className="hw-slot-body">
            <h3 className="hw-slot-title">{s.title}</h3>
            <p className="hw-slot-text">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
