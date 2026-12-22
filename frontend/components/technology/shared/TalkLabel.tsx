import { format } from "@/lib/content/dictionary";

/**
 * Hero primary button label. Desktop and tablet show the long label with the vendor name; phones (below 641px)
 * show the short label so it never wraps to 3 or 4 lines. Both come from the dictionary; CSS picks one.
 */
export default function TalkLabel({ long, short, vendor }: { long: string; short: string; vendor: string }) {
  return (
    <>
      <span className="tx-label-long">{format(long, { vendor })}</span>
      <span className="tx-label-short">{short}</span>
    </>
  );
}
