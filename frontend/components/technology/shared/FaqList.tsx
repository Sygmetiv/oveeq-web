export type FaqItem = { question: string; answer: string };

/**
 * Accessible accordion core shared by the Infrastructure and Cybersecurity FAQ skins.
 * Native <details>/<summary>: works without JavaScript, Enter/Space and focus come from the browser, items in one list
 * are exclusive (`name`) and the first starts open. Each skin supplies only its class prefix (`${p}-q`, `-sum`, `-icon`,
 * `-body`, `-a`, `-n`); `numbered` adds a 01, 02 … label for the console skin.
 */
export default function FaqList({ id, items, aria, prefix, numbered = false }: { id: string; items: FaqItem[]; aria: string; prefix: string; numbered?: boolean }) {
  return (
    <div className={prefix} role="group" aria-label={aria}>
      {items.map((q, i) => (
        <details className={`${prefix}-q`} name={`${id}-q`} open={i === 0} key={q.question}>
          <summary className={`${prefix}-sum`}>
            {numbered && <span className={`${prefix}-n`} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>}
            <span className={`${prefix}-qt`}>{q.question}</span>
            <span className={`${prefix}-icon`} aria-hidden="true" />
          </summary>
          <div className={`${prefix}-body`}>
            <p className={`${prefix}-a`}>{q.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
