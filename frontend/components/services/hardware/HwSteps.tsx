/** The delivery path as numbered oval cards joined by a line (the Technology "how we work" look). `dark` is for the navy band. */
export default function HwSteps({ steps, ariaLabel }: { steps: { title: string; text: string }[]; ariaLabel?: string }) {
  return (
    <ol className="hw-steps" aria-label={ariaLabel} data-count={steps.length}>
      {steps.map((s, i) => (
        <li className="hw-step" key={s.title}>
          <span className="hw-step-no" aria-hidden="true">{i + 1}</span>
          <h3 className="hw-step-title">{s.title}</h3>
          <p className="hw-step-text">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
