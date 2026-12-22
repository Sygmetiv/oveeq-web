/** Numbered steps (the number comes from CSS, so the list stays an ordinary <ol> for screen readers). */
export default function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="ds-steps" style={{ ["--ds-cols" as string]: steps.length > 4 ? 3 : steps.length }}>
      {steps.map((s) => (
        <li className="ds-step" key={s.title}>
          <h3 className="ds-h3">{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
