/* Trees built on a canvas from the island picture's own foliage, lit from the top left. Each is drawn once and reused. */

export type TreeLook = "leaf" | "autumn" | "blossom" | "pine" | "palm";

const SIZE: Record<TreeLook, [number, number]> = { leaf: [300, 360], autumn: [300, 360], blossom: [300, 360], pine: [240, 420], palm: [400, 420] };

/* hue, hue spread, saturation, darkest and lightest */
const FOLIAGE = { leaf: [80, 30, 58, 13, 70], autumn: [24, 24, 78, 26, 68], blossom: [335, 16, 70, 52, 95] } as const;

type Random = () => number;
const seeded = (seed: number): Random => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hsl = (h: number, s: number, l: number) => `hsl(${h} ${s}% ${Math.max(4, Math.min(97, l))}%)`;

/* a tapering limb with a lit side and bark grain */
function limb(ctx: CanvasRenderingContext2D, r: Random, from: [number, number], bend: [number, number], to: [number, number], wide: number, thin: number) {
  const steps = 34;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, u = 1 - t;
    const x = u * u * from[0] + 2 * u * t * bend[0] + t * t * to[0];
    const y = u * u * from[1] + 2 * u * t * bend[1] + t * t * to[1];
    const w = wide + (thin - wide) * t;
    const across = ctx.createLinearGradient(x - w / 2, y, x + w / 2, y);
    across.addColorStop(0, "#8d6f4e");
    across.addColorStop(0.45, "#66492f");
    across.addColorStop(1, "#2e2014");
    ctx.fillStyle = across;
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, w / 2 + 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = r() > 0.5 ? "rgba(30,18,10,.5)" : "rgba(205,170,125,.35)";
    for (let n = 0; n < w / 5; n++) ctx.fillRect(x + (r() - 0.5) * w * 0.85, y + (r() - 0.5) * 8, 1.2, 3 + r() * 7);
  }
}

/* the sky picture the islands come from; its bushes and rocks are the trees' leaves and bark */
const PHOTO = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/dc4ac5c7-4eee-48ab-814c-cbba3c9fd1b7.jpg";
const BUSH = { x: 920, y: 1010, w: 440, h: 170 };
const ROCK = { x: 800, y: 1190, w: 200, h: 120 };

const sheet = (w: number, h: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas;
};

/* a ragged, leaf-edged cut of the bush, shaded below, lit above, and optionally recoloured */
function tuft(photo: HTMLImageElement, r: Random, size: number, tint?: string) {
  const d = Math.ceil(size * 2.6), c = d / 2;
  const mask = sheet(d, d);
  const m = mask.getContext("2d")!;
  m.beginPath();
  m.arc(c, c, size * 0.66, 0, Math.PI * 2);
  m.fill();
  for (let n = 0; n < size * 5; n++) {
    const a = r() * Math.PI * 2, far = size * (0.45 + r() * 0.65);
    m.beginPath();
    m.ellipse(c + Math.cos(a) * far, c + Math.sin(a) * far, 3 + r() * 4, 1.4 + r() * 1.8, a + (r() - 0.5), 0, Math.PI * 2);
    m.fill();
  }
  const out = sheet(d, d);
  const o = out.getContext("2d")!;
  const cut = 150;
  o.drawImage(photo, BUSH.x + r() * (BUSH.w - cut), BUSH.y + r() * (BUSH.h - cut), cut, cut, 0, 0, d, d);
  if (tint) {
    o.globalCompositeOperation = "color";
    o.fillStyle = tint;
    o.fillRect(0, 0, d, d);
    o.globalCompositeOperation = "soft-light";
    o.fillStyle = "rgba(255, 255, 255, .7)";
    o.fillRect(0, 0, d, d);
  }
  o.globalCompositeOperation = "source-atop";
  const light = o.createLinearGradient(c - size * 0.6, c - size, c + size * 0.5, c + size);
  light.addColorStop(0, "rgba(255, 244, 150, .42)");
  light.addColorStop(0.45, "rgba(255, 244, 150, 0)");
  light.addColorStop(1, "rgba(6, 26, 18, .6)");
  o.fillStyle = light;
  o.fillRect(0, 0, d, d);
  o.globalCompositeOperation = "destination-in";
  o.drawImage(mask, 0, 0);
  return out;
}

/* rock texture laid over a trunk, so it has the island's grain rather than flat paint */
function bark(ctx: CanvasRenderingContext2D, photo: HTMLImageElement, w: number, h: number) {
  ctx.globalCompositeOperation = "source-atop";
  ctx.globalAlpha = 0.5;
  for (let y = 0; y < h; y += 110) for (let x = 0; x < w; x += 110) ctx.drawImage(photo, ROCK.x, ROCK.y, ROCK.w, ROCK.h, x, y, 112, 112);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

const TINT: Record<string, string | undefined> = { leaf: undefined, autumn: "#e8741c", blossom: "#f27fb2" };

function broadleaf(ctx: CanvasRenderingContext2D, r: Random, look: "leaf" | "autumn" | "blossom", photo: HTMLImageElement) {
  limb(ctx, r, [150, 356], [144, 290], [152, 190], 30, 15);
  limb(ctx, r, [149, 262], [110, 232], [78, 168], 13, 4);
  limb(ctx, r, [152, 242], [190, 214], [228, 158], 12, 4);
  limb(ctx, r, [151, 205], [130, 160], [126, 96], 10, 3);
  limb(ctx, r, [146, 342], [134, 354], [120, 357], 10, 3);
  limb(ctx, r, [155, 342], [170, 354], [184, 357], 10, 3);
  bark(ctx, photo, 300, 360);
  const clumps = Array.from({ length: 24 }, (_, i) => {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * (i < 8 ? 0.45 : 1);
    return { x: 150 + Math.cos(a) * d * 100, y: 128 + Math.sin(a) * d * 82, size: 30 + r() * 20 };
  }).sort((a, b) => a.y - b.y || a.x - b.x);
  for (const c of clumps) {
    const art = tuft(photo, r, c.size, TINT[look]);
    ctx.drawImage(art, c.x - art.width / 2, c.y - art.height / 2);
  }
}

/* one bough or frond: draw its shape, fill it with the island's leaves, then light it from above */
function textured(
  ctx: CanvasRenderingContext2D, photo: HTMLImageElement, r: Random,
  shape: (m: CanvasRenderingContext2D) => void, top: number, bottom: number, shade: string,
) {
  const { width: w, height: h } = ctx.canvas;
  const part = sheet(w, h);
  const m = part.getContext("2d")!;
  m.lineCap = "round";
  shape(m);
  m.globalCompositeOperation = "source-in";
  m.drawImage(photo, BUSH.x + r() * (BUSH.w - 220), BUSH.y + r() * (BUSH.h - 110), 220, 110, 0, top - 30, w, bottom - top + 60);
  m.globalCompositeOperation = "source-atop";
  m.fillStyle = shade;
  m.fillRect(0, 0, w, h);
  const light = m.createLinearGradient(0, top, 0, bottom);
  light.addColorStop(0, "rgba(226, 250, 140, .55)");
  light.addColorStop(0.45, "rgba(226, 250, 140, 0)");
  light.addColorStop(1, "rgba(0, 18, 14, .62)");
  m.fillStyle = light;
  m.fillRect(0, top - 30, w, bottom - top + 60);
  ctx.drawImage(part, 0, 0);
}

function pine(ctx: CanvasRenderingContext2D, r: Random, photo: HTMLImageElement) {
  limb(ctx, r, [120, 416], [118, 250], [120, 40], 20, 3);
  bark(ctx, photo, 240, 420);
  const tiers = 21;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = 345 - t * 315 + (r() - 0.5) * 8, reach = 12 + (1 - t) * 92;
    // each tier is a few drooping boughs bristling with needles
    for (const at of [-1, 1, -0.6, 0.6, 0.1]) {
      const long = reach * at * (0.8 + r() * 0.35);
      const drop = Math.abs(long) * (0.24 + r() * 0.16) + (Math.abs(at) < 0.2 ? 14 : 0);
      const end = { x: 120 + long, y: y + drop };
      textured(ctx, photo, r, (m) => {
        const steps = 10 + Math.abs(long) / 2.4;
        for (let n = 0; n <= steps; n++) {
          const u = n / steps;
          const x = 120 + long * u, by = y + drop * u * u;
          const needle = 8 + (1 - u) * 15 * (1 - t * 0.6);
          for (let k = 0; k < 10; k++) {
            const a = Math.PI / 2 + (r() - 0.5) * 2.6;
            m.lineWidth = 2.4 + r() * 2.2;
            m.beginPath();
            m.moveTo(x, by);
            m.lineTo(x + Math.cos(a) * needle * (0.6 + r()), by + Math.sin(a) * needle * (0.5 + r() * 0.8) - 2);
            m.stroke();
          }
        }
      }, y - 6, end.y + 12, "rgba(10, 58, 34, .46)");
    }
  }
}

function palm(ctx: CanvasRenderingContext2D, r: Random, photo: HTMLImageElement) {
  const head: [number, number] = [224, 138];
  const bend: [number, number] = [178, 290];
  limb(ctx, r, [196, 414], bend, head, 27, 15);
  bark(ctx, photo, 400, 420);
  // the rings left by old fronds
  for (let i = 1; i < 26; i++) {
    const t = i / 26, u = 1 - t;
    const x = u * u * 196 + 2 * u * t * bend[0] + t * t * head[0];
    const y = u * u * 414 + 2 * u * t * bend[1] + t * t * head[1];
    const w = 27 - 12 * t;
    ctx.strokeStyle = "rgba(36, 22, 10, .7)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y - 1);
    ctx.quadraticCurveTo(x, y + 6, x + w / 2, y - 3);
    ctx.stroke();
  }
  // angle out from the crown, length, how far the tip hangs; the back fronds come first and are darker
  const fronds = [[-95, 120, 30], [-55, 150, 70], [-130, 150, 70], [-20, 175, 120], [-165, 170, 125], [8, 150, 135], [188, 140, 130], [-75, 135, 80], [-115, 125, 75]];
  fronds.forEach(([angle, length, hang], f) => {
    const a = (angle * Math.PI) / 180;
    const mid: [number, number] = [head[0] + Math.cos(a) * length * 0.7, head[1] + Math.sin(a) * length * 0.7 - 22];
    const end: [number, number] = [head[0] + Math.cos(a) * length, head[1] + Math.sin(a) * length + hang];
    const at = (t: number): [number, number] => {
      const u = 1 - t;
      return [u * u * head[0] + 2 * u * t * mid[0] + t * t * end[0], u * u * head[1] + 2 * u * t * mid[1] + t * t * end[1]];
    };
    textured(ctx, photo, r, (m) => {
      for (let i = 2; i < 34; i++) {
        const t = i / 34;
        const [x, y] = at(t);
        const [nx, ny] = at(t + 0.02);
        const dir = Math.atan2(ny - y, nx - x);
        const long = 14 + Math.sin(t * Math.PI) * 48;
        for (const side of [-1, 1]) {
          const out = dir + side * (0.9 + r() * 0.2);
          const cx = x + Math.cos(out) * long * 0.55, cy = y + Math.sin(out) * long * 0.55;
          const tx = x + Math.cos(out) * long * 0.75, ty = y + Math.sin(out) * long * 0.75 + long * 0.5;
          // a tapering leaflet
          m.beginPath();
          m.moveTo(x, y - 3);
          m.quadraticCurveTo(cx, cy - 3, tx, ty);
          m.quadraticCurveTo(cx, cy + 4, x, y + 3);
          m.fill();
        }
      }
    }, Math.min(head[1], mid[1], end[1]) - 10, Math.max(head[1], end[1]) + 20, f < 4 ? "rgba(12, 66, 30, .48)" : "rgba(60, 130, 20, .28)");
    ctx.strokeStyle = "#c6d873";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(head[0], head[1]);
    ctx.quadraticCurveTo(mid[0], mid[1], end[0], end[1]);
    ctx.stroke();
  });
  for (const [x, y] of [[212, 148], [232, 152], [222, 162]]) {
    const shine = ctx.createRadialGradient(x - 4, y - 4, 1, x, y, 11);
    shine.addColorStop(0, "#b98a4c");
    shine.addColorStop(1, "#3d2712");
    ctx.fillStyle = shine;
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* warm light from the top left, cool shade opposite, and grass round the foot */
function finish(ctx: CanvasRenderingContext2D, r: Random, w: number, h: number, foot: number) {
  ctx.globalCompositeOperation = "source-atop";
  const light = ctx.createLinearGradient(w * 0.1, 0, w * 0.9, h * 0.8);
  light.addColorStop(0, "rgba(255, 236, 140, .34)");
  light.addColorStop(0.45, "rgba(255, 236, 140, 0)");
  light.addColorStop(1, "rgba(18, 40, 74, .34)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";
  ctx.lineCap = "round";
  for (let n = 0; n < 150; n++) {
    const x = foot + (r() - 0.5) * (r() > 0.5 ? 150 : 80);
    const far = Math.abs(x - foot) / 75;
    ctx.strokeStyle = hsl(68 + r() * 26, 55 + r() * 20, 28 + r() * 34);
    ctx.lineWidth = 1.4 + r() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, h - r() * 4);
    ctx.quadraticCurveTo(x + (r() - 0.5) * 8, h - 12, x + (r() - 0.5) * 18, h - 8 - r() * 24 * (1 - far));
    ctx.stroke();
  }
}

const drawn = new Map<string, HTMLCanvasElement>();

/** Puts the tree on the given canvas. */
let photo: Promise<HTMLImageElement> | undefined;
const loadPhoto = () => (photo ??= new Promise((done, failed) => {
  const img = new Image();
  img.onload = () => done(img);
  img.onerror = failed;
  img.src = PHOTO;
}));

/* trees are painted as they come near the screen, one a frame, so loading the page is not held up */
const waiting: (() => void)[] = [];
const next = () => {
  waiting.shift()?.();
  if (waiting.length) requestAnimationFrame(next);
};
const asked = new WeakMap<HTMLCanvasElement, () => void>();
let near: IntersectionObserver | undefined;

export function paintTree(canvas: HTMLCanvasElement, look: TreeLook, seed: number) {
  if (asked.has(canvas)) return;
  // the right shape from the start, so nothing moves when the tree arrives
  [canvas.width, canvas.height] = SIZE[look];
  asked.set(canvas, () => void loadPhoto().then((img) => paint(canvas, look, seed, img)).catch(() => {}));
  near ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      near!.unobserve(entry.target);
      const job = asked.get(entry.target as HTMLCanvasElement);
      if (job && waiting.push(job) === 1) requestAnimationFrame(next);
    }
  }, { rootMargin: "300px" });
  near.observe(canvas);
}

function paint(canvas: HTMLCanvasElement, look: TreeLook, seed: number, img: HTMLImageElement) {
  const [w, h] = SIZE[look];
  const key = `${look}-${seed}`;
  let art = drawn.get(key);
  if (!art) {
    art = document.createElement("canvas");
    art.width = w;
    art.height = h;
    const ctx = art.getContext("2d");
    if (!ctx) return;
    const random = seeded(seed * 977 + look.length);
    if (look === "pine") pine(ctx, random, img);
    else if (look === "palm") palm(ctx, random, img);
    else broadleaf(ctx, random, look, img);
    finish(ctx, random, w, h, look === "pine" ? 120 : look === "palm" ? 196 : 150);
    drawn.set(key, art);
  }
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")?.drawImage(art, 0, 0);
}
