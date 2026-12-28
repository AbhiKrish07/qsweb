/* Trees painted leaf by leaf on a canvas, lit from the top left. Each is drawn once and reused. */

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

function broadleaf(ctx: CanvasRenderingContext2D, r: Random, look: "leaf" | "autumn" | "blossom") {
  const [hue, spread, sat, low, high] = FOLIAGE[look];
  limb(ctx, r, [150, 356], [144, 290], [152, 190], 30, 15);
  limb(ctx, r, [149, 262], [110, 232], [78, 168], 13, 4);
  limb(ctx, r, [152, 242], [190, 214], [228, 158], 12, 4);
  limb(ctx, r, [151, 205], [130, 160], [126, 96], 10, 3);
  limb(ctx, r, [152, 200], [178, 160], [184, 102], 9, 3);
  // root flare
  limb(ctx, r, [146, 342], [134, 354], [120, 357], 10, 3);
  limb(ctx, r, [155, 342], [170, 354], [184, 357], 10, 3);
  const clumps = Array.from({ length: 30 }, (_, i) => {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * (i < 8 ? 0.45 : 1);
    return { x: 150 + Math.cos(a) * d * 108, y: 128 + Math.sin(a) * d * 88, size: 24 + r() * 26 };
  }).sort((a, b) => a.y - b.y || a.x - b.x);
  for (const c of clumps) {
    // the shade inside each clump, then its leaves, brighter towards the light
    ctx.fillStyle = hsl(hue, sat, low);
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc(c.x + 4, c.y + 8, c.size * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    const count = Math.round(c.size * 7);
    for (let n = 0; n < count; n++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * c.size * (r() > 0.93 ? 1.28 : 1);
      const x = c.x + Math.cos(a) * d, y = c.y + Math.sin(a) * d;
      const lit = ((c.x - x) * 0.5 + (c.y - y)) / c.size;
      const height = (150 - y) / 120;
      const l = low + (high - low) * Math.max(0, Math.min(1, 0.4 + lit * 0.34 + height * 0.22 + (r() - 0.5) * 0.34));
      ctx.fillStyle = hsl(hue + (r() - 0.5) * spread, sat, l);
      ctx.beginPath();
      ctx.ellipse(x, y, 2.4 + r() * 3, 1.2 + r() * 1.5, r() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function pine(ctx: CanvasRenderingContext2D, r: Random) {
  limb(ctx, r, [120, 416], [118, 250], [120, 40], 20, 3);
  ctx.lineCap = "round";
  const tiers = 30;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = 362 - t * 338;
    const reach = 8 + (1 - t) * 100;
    for (const side of [-1, 1, -0.55, 0.55, 0.15]) {
      const length = reach * Math.abs(side) * (0.75 + r() * 0.4) + 6;
      const way = Math.sign(side);
      const droop = length * (0.2 + r() * 0.2);
      const start = y + (r() - 0.5) * 12;
      for (let n = 0; n < length * 2.4; n++) {
        const along = r();
        const x = 120 + way * along * length;
        const by = start + droop * along * along - Math.max(0, along - 0.75) * droop;
        const tip = (by - start) / Math.max(1, droop);
        const l = 13 + (way < 0 ? 9 : 0) + along * 14 - tip * 5 + t * 6 + r() * 12;
        ctx.strokeStyle = hsl(98 + r() * 34 - (way < 0 ? 12 : 0), 40 + r() * 18, l + (way < 0 ? 5 : 0));
        ctx.lineWidth = 1 + r() * 0.9;
        ctx.beginPath();
        ctx.moveTo(x, by);
        ctx.lineTo(x + way * (2 + r() * 6), by + 2 + r() * 9);
        ctx.stroke();
      }
    }
  }
}

function palm(ctx: CanvasRenderingContext2D, r: Random) {
  const head: [number, number] = [224, 138];
  const bend: [number, number] = [178, 290];
  limb(ctx, r, [196, 414], bend, head, 27, 15);
  // the rings left by old fronds
  for (let i = 1; i < 26; i++) {
    const t = i / 26, u = 1 - t;
    const x = u * u * 196 + 2 * u * t * bend[0] + t * t * head[0];
    const y = u * u * 414 + 2 * u * t * bend[1] + t * t * head[1];
    const w = 27 - 12 * t;
    ctx.strokeStyle = "rgba(36,22,10,.6)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y - 1);
    ctx.quadraticCurveTo(x, y + 6, x + w / 2, y - 3);
    ctx.stroke();
  }
  ctx.lineCap = "round";
  // angle out from the crown, length, how far the tip hangs, and how much light it gets
  const fronds = [[-95, 120, 30, 18], [-55, 150, 70, 22], [-130, 150, 70, 24], [-20, 175, 120, 30], [-165, 170, 125, 36], [8, 150, 135, 28], [188, 140, 130, 32], [-75, 135, 80, 36], [-115, 125, 75, 42]];
  for (const [angle, length, hang, light] of fronds) {
    const a = (angle * Math.PI) / 180;
    const mid: [number, number] = [head[0] + Math.cos(a) * length * 0.7, head[1] + Math.sin(a) * length * 0.7 - 22];
    const end: [number, number] = [head[0] + Math.cos(a) * length, head[1] + Math.sin(a) * length + hang];
    const at = (t: number): [number, number] => {
      const u = 1 - t;
      return [u * u * head[0] + 2 * u * t * mid[0] + t * t * end[0], u * u * head[1] + 2 * u * t * mid[1] + t * t * end[1]];
    };
    for (let i = 3; i < 52; i++) {
      const t = i / 52;
      const [x, y] = at(t);
      const [nx, ny] = at(t + 0.02);
      const dir = Math.atan2(ny - y, nx - x);
      const long = 10 + Math.sin(t * Math.PI) * 44;
      for (const side of [-1, 1]) {
        const out = dir + side * (0.95 + r() * 0.2);
        const tx = x + Math.cos(out) * long * 0.8, ty = y + Math.sin(out) * long * 0.8 + long * 0.55;
        ctx.strokeStyle = hsl(82 + r() * 28, 48 + r() * 14, light + (side < 0 ? 9 : 0) + r() * 10);
        ctx.lineWidth = 2.6 - t * 1.3;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + Math.cos(out) * long * 0.6, y + Math.sin(out) * long * 0.6, tx, ty);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = hsl(70, 45, light + 14);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(head[0], head[1]);
    ctx.quadraticCurveTo(mid[0], mid[1], end[0], end[1]);
    ctx.stroke();
  }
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

/* warm light from the top left, cool shade opposite, a little paint grain, and grass round the foot */
function finish(ctx: CanvasRenderingContext2D, r: Random, w: number, h: number, foot: number) {
  ctx.globalCompositeOperation = "source-atop";
  const light = ctx.createLinearGradient(w * 0.1, 0, w * 0.9, h * 0.8);
  light.addColorStop(0, "rgba(255, 236, 140, .34)");
  light.addColorStop(0.45, "rgba(255, 236, 140, 0)");
  light.addColorStop(1, "rgba(18, 40, 74, .34)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  for (let n = 0; n < (w * h) / 26; n++) {
    ctx.fillStyle = r() > 0.5 ? "rgba(255, 250, 210, .2)" : "rgba(10, 30, 10, .22)";
    ctx.fillRect(r() * w, r() * h, 1.6, 1.6);
  }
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
export function paintTree(canvas: HTMLCanvasElement, look: TreeLook, seed: number) {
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
    if (look === "pine") pine(ctx, random);
    else if (look === "palm") palm(ctx, random);
    else broadleaf(ctx, random, look);
    finish(ctx, random, w, h, look === "pine" ? 120 : look === "palm" ? 196 : 150);
    drawn.set(key, art);
  }
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")?.drawImage(art, 0, 0);
}
