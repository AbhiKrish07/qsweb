import { useEffect, useRef, type RefObject } from "react";

/** A name and an arrow over each page of the lit folder. They follow the pages as they fly out or get dragged. */
export default function PageTags({ board, folder, names }: { board: RefObject<HTMLDivElement | null>; folder: number; names: string[] }) {
  const tags = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const follow = () => {
      const grid = board.current;
      const cell = grid?.querySelectorAll<HTMLElement>(".more-cell")[folder];
      if (grid && cell) {
        const base = grid.getBoundingClientRect();
        const pages = Array.from(cell.querySelectorAll<HTMLElement>(".more-paper"));
        names.forEach((name, i) => {
          const tag = tags.current[i];
          const page = pages.find((el) => el.querySelector("strong")?.textContent === name);
          if (!tag || !page) return;
          const box = page.getBoundingClientRect();
          /* a name at the edge stays inside the board */
          const half = (tag.firstElementChild as HTMLElement).offsetWidth / 2 + 6;
          const x = Math.min(Math.max(box.left + box.width / 2 - base.left, half), base.width - half);
          tag.style.translate = `${x}px ${box.top - base.top}px`;
        });
      }
      frame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, [board, folder, names]);

  return (
    <div className="page-tags" aria-hidden="true">
      {names.map((name, i) => (
        <span key={name} ref={(el) => { tags.current[i] = el; }} className={`page-tag${i % 2 ? " is-high" : ""}`}>
          <span>
            <b>{name}</b>
            <svg viewBox="0 0 24 40" preserveAspectRatio="none"><path d="M9 2c9 9 9 21 3 35M5 29l7 9 7-8" /></svg>
          </span>
        </span>
      ))}
    </div>
  );
}
