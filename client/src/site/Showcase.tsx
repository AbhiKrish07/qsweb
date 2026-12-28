import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import LiquidDrag from "./liquid/LiquidDrag";
import { PRODUCTS } from "./content";

const LOOK: Record<string, { background: string; scale: number }> = {
  Capture: { background: "#a9c8f5", scale: 1.1 },
  Kivuu: { background: "#cfdcb8", scale: 1.3 },
  WreNote: { background: "#cbec63", scale: 1.05 },
  Tivex: { background: "#f4c6cf", scale: 1.1 },
  Qubit: { background: "#f6e3a1", scale: 1.05 },
};

const ITEMS = PRODUCTS.map((p) => ({
  title: p.name,
  image: `/assets/showcase/${p.name.toLowerCase()}.webp`,
  backdrop: `/assets/art/bg/${p.name.toLowerCase()}.svg`,
  background: LOOK[p.name].background,
  color: "#12140f",
  imageScale: LOOK[p.name].scale,
}));

/** Every product in one drag-through stage, with the one on screen described underneath. */
export default function Showcase() {
  const [index, setIndex] = useState(0);
  const product = PRODUCTS[index];
  const href = product.name === "Capture" ? "/products/capture" : product.site || "/products";
  const label = <>{product.site ? "Open it" : "Learn more"} <ArrowUpRight size={16} /></>;

  return (
    <div className="show">
      <div className="show-stage">
        <LiquidDrag
          items={ITEMS} initialIndex={0} duration={0.85} dragSensitivity={1} distortion={1} dispersion={1} shine={1}
          titleSize={1} imageSize={1} rotateImages={false} fontFamily='"Inter Tight", "Helvetica Neue", Arial, sans-serif'
          fontWeight={500} maxDpr={2} draggable keyboard showArrows loop onIndexChange={setIndex}
        />
      </div>
      <div className="show-bar">
        <img src={`/assets/mascots/${product.name.toLowerCase()}.svg`} alt="" />
        <div>
          <p>{product.line}</p>
          <span className="show-more">{product.detail}</span>
          <small>{product.status}</small>
        </div>
        {product.site
          ? <a href={href} target="_blank" rel="noreferrer">{label}</a>
          : <Link href={href}>{label}</Link>}
      </div>
    </div>
  );
}
