import { useEffect, useRef, useState } from "react";

const LEAD = "Quiet Studio is an independent product studio. We build our own AI apps, conduct research on AI memory and quantum computing, and help a few teams ship theirs. We make tools ";

const TEXT = LEAD + "for the things you keep having to explain.";

/** The paragraph fills in as you scroll. The typing lives in the hero. */
export default function Statement() {
  const root = useRef<HTMLDivElement>(null);
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [typed, setTyped] = useState(still ? TEXT.length : 0);

  useEffect(() => {
    if (still) return;
    // the fill eases towards where the scroll is, so it glides instead of stepping
    let head = 0;
    let goal = 0;
    let frame = 0;
    const glide = () => {
      head += (goal - head) * 0.08;
      if (Math.abs(goal - head) < 0.5) head = goal;
      setTyped(Math.round(head));
      frame = head === goal ? 0 : requestAnimationFrame(glide);
    };
    const measure = () => {
      const box = root.current?.getBoundingClientRect();
      if (!box) return;
      // starts as the paragraph comes up from the bottom, finishes once its middle is well above the middle of the screen
      const from = window.innerHeight * 0.85;
      const to = window.innerHeight * 0.28 - box.height / 2;
      const progress = Math.min(1, Math.max(0, (from - box.top) / Math.max(1, from - to)));
      goal = progress * TEXT.length;
      if (!frame) frame = requestAnimationFrame(glide);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [still]);

  return (
    <div className="say" ref={root}>
      <p className="say-scroll">
        <span className="say-sr">{TEXT}</span>
        <span aria-hidden="true">{Array.from(TEXT, (letter, i) => <b key={i} className={i < typed ? "is-on" : undefined}>{letter}</b>)}</span>
      </p>
    </div>
  );
}
