import { Link, useLocation } from "wouter";
import { scrollPage } from "./smooth";
import PillNav from "./pillnav/PillNav";
import GooeyNav from "./gooey/GooeyNav";

const ITEMS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Get in touch", href: "/contact" },
];

const logo = (
  <svg viewBox="0 0 44 44" width="100%" height="100%" aria-hidden="true">
    <g fill="currentColor">
      <circle cx="22" cy="9.5" r="7" /><circle cx="32.8" cy="15.75" r="7" /><circle cx="32.8" cy="28.25" r="7" />
      <circle cx="22" cy="34.5" r="7" /><circle cx="11.2" cy="28.25" r="7" /><circle cx="11.2" cy="15.75" r="7" />
    </g>
    <circle cx="22" cy="22" r="4.6" fill="#fff" />
  </svg>
);

/** One navbar for every page. */
export default function SiteNav() {
  const [location, navigate] = useLocation();
  const active = ITEMS.find((i) => i.href !== "/" && location.startsWith(i.href))?.href ?? (location === "/" ? "/" : "");

  return (
    <div className="site-nav">
      {/* wide screens get the gooey bar; narrow ones keep the menu that folds away */}
      <div className="site-gooey">
        <Link href="/" className="site-mark" aria-label="Quiet Studio home" onClick={() => scrollPage(0)}>{logo}</Link>
        <GooeyNav
          items={ITEMS} activeIndex={Math.max(0, ITEMS.findIndex((i) => i.href === active))}
          theme="light" color="#12140f" size="md" frame particleCount={15} spread={56} animationTime={600}
          timeVariance={300} gooeyness={0.5} wobble={0.5} hoverEffect onChange={(_, item) => navigate(item.href ?? "/")}
        />
      </div>
      <PillNav
        logo={logo} logoAlt="Quiet Studio" logoHref="/" items={ITEMS} activeHref={active} linkComponent={Link}
        theme="light" itemStyle="pill" hoverEffect="fill" indicator="dot" layout="split" surface="glass" size="md"
        bounce={0.3} stretch={0.5} collapse="auto" highlightColor="#52692f" intro
      />
    </div>
  );
}
