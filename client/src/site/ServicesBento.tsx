import type { MouseEvent } from "react";
import { useLocation } from "wouter";
import MagicBento, { type MagicBentoItem } from "./bento/MagicBento";
import { PRODUCTS, SERVICES } from "./content";

const SHOTS = ["capture-home_day", "wrenote-coach", "tivex-home"];

/** A picture for each service, made from the studio's own work. Same order as SERVICES. */
const LOOK: Pick<MagicBentoItem, "colSpan" | "rowSpan" | "visual">[] = [
  {
    colSpan: 2, rowSpan: 2,
    visual: (
      <div className="sb-phones">
        {SHOTS.map((s) => <img key={s} src={`/assets/products/${s}.jpg`} alt="" />)}
      </div>
    ),
  },
  {
    colSpan: 2,
    visual: <div className="sb-flow"><span>Your tools</span><i>→</i><span>Agent</span><i>→</i><span>Done</span></div>,
  },
  {
    visual: <div className="sb-marks">{PRODUCTS.slice(0, 3).map((p) => <img key={p.name} src={`/assets/mascots/${p.name.toLowerCase()}.svg`} alt="" />)}</div>,
  },
  { visual: <img className="sb-film" src="/assets/art/tivex-intro.jpg" alt="Opening frame of the Tivex intro video" /> },
];

export default function ServicesBento() {
  const [, go] = useLocation();
  const items: MagicBentoItem[] = SERVICES.map((service, i) => ({
    ...LOOK[i],
    id: service.name,
    title: service.name,
    description: service.text,
    href: "/services",
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      go("/services");
    },
  }));

  return (
    <MagicBento
      items={items} theme="light" glowColor="#52692f" columns={4} rowHeight={200} gap={12} radius={20}
      enableBorderGlow enableSpotlight spotlightRadius={300} clickEffect enableStars={false} particleCount={24}
      enableTilt={false} enableMagnetism={false} textAutoHide intro
    />
  );
}
