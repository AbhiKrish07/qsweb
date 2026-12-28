import { useEffect, useRef } from "react";

/** A steady number between 0 and 1 for each drop. */
const chance = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;

/* the island's fall carried a little further, then breaking up into mist */
const fall = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
  const x = w / 2;
  const width = w < 640 ? 24 : 42;
  const end = 300;
  const across = ctx.createLinearGradient(x - width / 2, 0, x + width / 2, 0);
  across.addColorStop(0, "rgba(126, 190, 232, 0)");
  across.addColorStop(0.2, "rgba(112, 180, 228, 0.5)");
  across.addColorStop(0.5, "rgba(208, 236, 252, 0.85)");
  across.addColorStop(0.8, "rgba(112, 180, 228, 0.5)");
  across.addColorStop(1, "rgba(126, 190, 232, 0)");
  ctx.fillStyle = across;
  ctx.fillRect(x - width / 2, 0, width, end);

  ctx.lineCap = "round";
  for (let n = 0; n < width + 16; n++) {
    const seed = chance(n + 11);
    const phase = (t * (0.85 + seed * 0.5) + chance(n * 7)) % 1;
    const y = end * phase * (0.55 + 0.45 * phase);
    const long = 14 + 56 * (0.3 + phase) * (0.4 + seed);
    const spread = (seed - 0.5) * width * (0.8 + phase * 0.5);
    ctx.strokeStyle = seed > 0.4 ? `rgba(255, 255, 255, ${0.55 + seed * 0.45})` : `rgba(66, 148, 214, ${0.3 + seed * 0.6})`;
    ctx.lineWidth = 0.8 + chance(n + 3) * 2.2;
    ctx.beginPath();
    ctx.moveTo(x + spread, Math.max(0, y - long));
    ctx.lineTo(x + spread, y);
    ctx.stroke();
  }

  // the water thins away to nothing as it drops
  ctx.globalCompositeOperation = "destination-in";
  const fade = ctx.createLinearGradient(0, 0, 0, h);
  fade.addColorStop(0, "rgba(0,0,0,0)");
  fade.addColorStop(0.32, "rgba(0,0,0,1)");
  fade.addColorStop(0.52, "rgba(0,0,0,0.85)");
  fade.addColorStop(end / h, "rgba(0,0,0,0)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";

  // mist rolling off the end of it
  for (let n = 0; n < 16; n++) {
    const life = (t * (0.22 + chance(n) * 0.2) + chance(n + 30)) % 1;
    const px = x + (chance(n + 7) - 0.5) * width * (1 + life * 7);
    const py = 235 + chance(n + 9) * 30 + life * 70;
    const radius = width * (0.5 + life * 1.1);
    const puff = ctx.createRadialGradient(px, py, 0, px, py, radius);
    const strength = Math.sin(life * Math.PI) * 0.55;
    puff.addColorStop(0, `rgba(255, 255, 255, ${strength})`);
    puff.addColorStop(0.55, `rgba(186, 222, 247, ${strength * 0.6})`);
    puff.addColorStop(1, "rgba(186, 222, 247, 0)");
    ctx.fillStyle = puff;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }
};

/** The island's waterfall, carried a little way down the home page. */
export default function Waterway() {
  const top = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = top.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let frame = 0;
    let visible = false;
    let w = 0, h = 0, under = -1, measured = -1000, painted = -1000;
    /* reading the page's layout is the slow part, so it is done now and then, not every frame */
    const measure = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      const button = document.querySelector(".sk-hero .sk-pill--main")?.getBoundingClientRect();
      under = button ? button.bottom - el.getBoundingClientRect().top + 10 : -1;
    };
    const draw = (time: number) => {
      /* thirty frames a second is plenty for falling water */
      if (!still && time - painted < 32) {
        frame = visible ? requestAnimationFrame(draw) : 0;
        return;
      }
      painted = time;
      if (time - measured > 500) {
        measured = time;
        measure();
      }
      const dpr = 1;
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
        el.width = Math.round(w * dpr);
        el.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      fall(ctx, w, h, still ? 0.6 : time / 1000);
      if (under >= 0) {
        ctx.globalCompositeOperation = "destination-out";
        // no water above or around the button: the fall only begins underneath it
        const wipe = ctx.createLinearGradient(0, under, 0, under + 50);
        wipe.addColorStop(0, "rgba(0,0,0,1)");
        wipe.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = wipe;
        ctx.fillRect(0, 0, w, under + 50);
        ctx.globalCompositeOperation = "source-over";
      }
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      measured = -1000;
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    seen.observe(el);
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <canvas className="waterway water-top" ref={top} aria-hidden="true" />
  );
}
