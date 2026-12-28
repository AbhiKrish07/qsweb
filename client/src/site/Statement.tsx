import { useEffect, useRef, useState } from "react";

const LEAD = "Quiet Studio is an independent product studio. We build our own AI apps, research memory and quantum computing, and help a few teams ship theirs. We make tools ";

const TEXT = LEAD + "for the things you keep explaining again.";

/** The paragraph fills in as you scroll. The typing lives in the hero. */
export default function Statement() {
  const root = useRef<HTMLDivElement>(null);
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [typed, setTyped] = useState(still ? TEXT.length : 0);

  useEffect(() => {
    if (still) return;
    const measure = () => {
      const box = root.current?.getBoundingClientRect();
      if (!box) return;
      // starts as the paragraph comes up from the bottom, finishes when its middle reaches the middle of the screen
      const from = window.innerHeight * 0.85;
      const to = window.innerHeight * 0.5 - box.height / 2;
      const progress = Math.min(1, Math.max(0, (from - box.top) / Math.max(1, from - to)));
      setTyped(Math.round(progress * TEXT.length));
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [still]);

  return (
    <div className="say" ref={root}>
      <p className="say-scroll">
        <span className="say-sr">{TEXT}</span>
        <span aria-hidden="true">{TEXT.slice(0, typed)}<b>{TEXT.slice(typed)}</b></span>
      </p>
    </div>
  );
}
