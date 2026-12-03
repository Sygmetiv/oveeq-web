"use client";

import { useEffect, useRef } from "react";

/** The original #progress-bar: width follows the page scroll position. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pb = ref.current;
    if (!pb) return;
    const onScroll = () => {
      pb.style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100 + "%";
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div id="progress-bar" ref={ref} />;
}
