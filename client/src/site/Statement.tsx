import { useEffect, useRef, useState } from "react";
import TextType from "./texttype/TextType";

const LEAD = "Quiet Studio is an independent product studio. We build our own AI apps, research memory and quantum computing, and help a few teams ship theirs. We make tools ";

/** What the apps are for, typed out one reason at a time. */
const REASONS = [
  "for the things you keep explaining again.",
  "for the things you keep typing again.",
  "so you can stop walking back to your desk.",
];

/** The paragraph types itself as you scroll; once it is all there, the ending takes turns. */
export default function Statement() {
  const longest = REASONS.reduce((x, y) => (y.length > x.length ? y : x));
  const root = useRef<HTMLDivElement>(null);
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [typed, setTyped] = useState(still ? LEAD.length : 0);
  const done = typed >= LEAD.length;

  useEffect(() => {
    if (still) return;
    const measure = () => {
      const box = root.current?.getBoundingClientRect();
      if (!box) return;
      // starts as the paragraph comes up from the bottom, finishes when its middle reaches the middle of the screen
      const from = window.innerHeight * 0.85;
      const to = window.innerHeight * 0.5 - box.height / 2;
      const progress = Math.min(1, Math.max(0, (from - box.top) / Math.max(1, from - to)));
      setTyped(Math.round(progress * LEAD.length));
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
      {/* holds the height of the longest sentence, so nothing below jumps while it types */}
      <p className="say-ghost" aria-hidden="true">{LEAD}{longest}_</p>
      {done ? (
        <TextType
          as="p" text={REASONS} prefix={LEAD} typingSpeed={55} pauseDuration={1500} deletingSpeed={35} deleteMode="backspace"
          typeEffect="none" mistakes={0} cursorStyle="underscore" cursorGlide showCursor cursorColor="currentColor"
          prefixColor="#12140f" cursorBlinkDuration={0.5} cursorCharacter="_" startOnVisible
        />
      ) : (
        <p className="say-scroll">
          <span className="say-sr">{LEAD}{REASONS[0]}</span>
          <span aria-hidden="true">{LEAD.slice(0, typed)}<i>_</i><b>{LEAD.slice(typed)}</b></span>
        </p>
      )}
    </div>
  );
}
