import { useEffect, useState } from "react";

const WORDS = ["done", "started", "finished", "shipped"];
const LONGEST = WORDS.reduce((a, b) => (b.length > a.length ? b : a));

/** The headline's last word, typed and retyped inside its green pill. */
export default function TypedWord({ delay }: { delay: number }) {
  const [text, setText] = useState(WORDS[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let word = 0;
    let length = WORDS[0].length;
    let erasing = true;
    const step = () => {
      length += erasing ? -1 : 1;
      setText(WORDS[word].slice(0, length));
      let wait = erasing ? 60 : 110;
      if (erasing && length === 0) {
        erasing = false;
        word = (word + 1) % WORDS.length;
        wait = 260;
      } else if (!erasing && length === WORDS[word].length) {
        erasing = true;
        wait = 2200;
      }
      timer = window.setTimeout(step, wait);
    };
    timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  // the hidden longest word holds the space, so the rest of the line never shifts
  return (
    <span className="hw-slot">
      <span className="hw-room" aria-hidden="true">{LONGEST}</span>
      <span className="hw hw-hot" style={{ "--i": 7 } as React.CSSProperties} aria-hidden="true">{text || "\u200b"}</span>
      <span className="say-sr">{WORDS[0]}</span>
    </span>
  );
}
