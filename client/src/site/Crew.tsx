import { useEffect, useRef, type CSSProperties } from "react";

/* where each foot stands on the sky picture's island, as fractions of the picture's width and height */
const SPOTS: Record<number, [number, number][]> = {
  3: [[0.42, 0.674], [0.5, 0.688], [0.58, 0.674]],
  5: [[0.36, 0.69], [0.43, 0.672], [0.5, 0.69], [0.57, 0.672], [0.64, 0.69]],
};

/** The product mascots. They lean towards the cursor and hop when tapped; with `onIsle` they stand on the island in the sky behind them. */
export default function Crew({ names, className = "", onIsle = false }: { names: string[]; className?: string; onIsle?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const look = (event: PointerEvent) => {
      root.current?.querySelectorAll("img").forEach((img) => {
        const box = img.getBoundingClientRect();
        const lean = Math.max(-12, Math.min(12, (event.clientX - box.left - box.width / 2) / 30));
        img.style.rotate = `${lean}deg`;
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  const hop = (img: HTMLImageElement) => {
    img.classList.remove("is-hop");
    void img.offsetWidth;
    img.classList.add("is-hop");
  };

  return (
    <div ref={root} className={`crew ${onIsle ? "on-isle" : ""} ${className}`.replace(/\s+/g, " ").trim()} aria-hidden="true">
      {names.map((name, i) => (
        <img
          key={name} src={`/assets/mascots/${name}.svg`} alt="" loading="lazy" draggable={false} style={(onIsle && SPOTS[names.length] ? { "--x": SPOTS[names.length][i][0], "--y": SPOTS[names.length][i][1] } : { animationDelay: `${i * -0.7}s` }) as CSSProperties}
          onPointerEnter={(event) => hop(event.currentTarget)} onPointerDown={(event) => hop(event.currentTarget)}
          onAnimationEnd={(event) => event.animationName === "crew-hop" && event.currentTarget.classList.remove("is-hop")}
        />
      ))}
    </div>
  );
}
