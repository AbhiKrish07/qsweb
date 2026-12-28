import type { CSSProperties } from "react";
import { paintTree, type TreeLook } from "./treeArt";

/** Further islands for the contact sky, each grown differently from the home island's picture. */
const PICTURE = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/dc4ac5c7-4eee-48ab-814c-cbba3c9fd1b7.jpg";

export type Kind = "leaf" | "blossom" | "pine" | "palm";
export type Planting = [Kind, number, number, number][];
/* kind, how far across and down its foot stands, and its width, all in % of the island */
const ISLES: { name: string; trees: Planting }[] = [
  { name: "autumn", trees: [["leaf", 30, 24, 24], ["leaf", 66, 20, 30], ["leaf", 80, 30, 15]] },
  { name: "sand", trees: [["palm", 33, 27, 34], ["palm", 70, 23, 26]] },
  { name: "blossom", trees: [["leaf", 52, 24, 44], ["leaf", 24, 29, 17]] },
  { name: "pines", trees: [["pine", 27, 27, 15], ["pine", 40, 19, 19], ["pine", 61, 22, 17], ["pine", 74, 29, 12]] },
];

function Tree({ look, seed }: { look: TreeLook; seed: number }) {
  return <canvas ref={(canvas) => { if (canvas) paintTree(canvas, look, seed); }} />;
}

/* anything much bluer than it is red is sky, and is made see-through; every island needs this once on the page */
export function NoSky() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="no-sky" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  8 0 -8 0 2.4" />
      </filter>
    </svg>
  );
}

export function Isle({ name, trees, mascots }: { name: string; trees: Planting; mascots?: string[] }) {
  const land = (
    <span className="cut">
      <span><img src={PICTURE} alt="" /></span>
    </span>
  );
  return (
    <span className={`isle isle-${name}`} aria-hidden="true">
      <span className="ground">
        {land}
        <span className="turf">{land}</span>
        {name === "plan-enterprise" && <span className="turf beach">{land}</span>}
      </span>
      {name === "plan-enterprise" && ["west", "east"].map((side) => <span key={side} className={`spill spill-${side}`}>{land}</span>)}
      {trees.map(([kind, x, y, width], i) => (
        <span key={i} className="tree" style={{ left: `${x}%`, top: `${y}%`, width: `${width}%` } as CSSProperties}>
          <Tree look={kind === "leaf" && (name === "autumn" || name === "blossom") ? name : kind} seed={i + 1} />
        </span>
      ))}
      {mascots?.map((mascot, i) => (
        <img key={mascot} className={`isle-mascot isle-mascot-${i}`} src={`/assets/mascots/${mascot}.svg`} alt="" />
      ))}
    </span>
  );
}

export default function FarIslands() {
  return (
    <div className="far-isles" aria-hidden="true">
      <NoSky />
      {ISLES.map((isle) => <Isle key={isle.name} {...isle} />)}
    </div>
  );
}
