import type { ReactNode } from "react";

/** Keeps hyphenated words ("end-user") on one line so they never split at the hyphen. */
export function noBreak(text: string): ReactNode {
  return text.split(" ").flatMap((word, i, all) => {
    const node = word.includes("-") ? (
      <span className="tx-nw" key={i}>
        {word}
      </span>
    ) : (
      word
    );
    return i < all.length - 1 ? [node, " "] : [node];
  });
}
