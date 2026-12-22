"use client";

import { useEffect } from "react";

/** The first FAQ answer is open on larger screens; on phones every answer starts collapsed so the page stays short. */
export default function CollapseFaqOnPhones({ listId }: { listId: string }) {
  useEffect(() => {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    document.querySelectorAll(`#${CSS.escape(listId)} details[open]`).forEach((d) => d.removeAttribute("open"));
  }, [listId]);
  return null;
}
