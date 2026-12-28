import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { scrollPage } from "./smooth";
import GooeyNav from "./gooey/GooeyNav";

const ITEMS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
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

  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const esc = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <div className="site-nav">
      {/* every link stays on screen, phones included */}
      <div className="site-gooey">
        <Link href="/" className="site-mark" aria-label="Quiet Studio home" onClick={() => scrollPage(0)}>{logo}</Link>
        <GooeyNav
          items={ITEMS} activeIndex={Math.max(0, ITEMS.findIndex((i) => i.href === active))}
          theme="light" color="#12140f" size="md" frame particleCount={15} spread={56} animationTime={600}
          timeVariance={300} gooeyness={0.5} wobble={0.5} hoverEffect onChange={(_, item) => navigate(item.href ?? "/")}
        />
        <button type="button" className="site-menu-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          <span aria-hidden="true"><i /><i /></span>{open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="site-menu" className="site-menu" aria-label="Pages">
          {ITEMS.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.href === active ? "page" : undefined} onClick={() => { setOpen(false); scrollPage(0); }}>{item.label}</Link>
          ))}
        </nav>
      )}
    </div>
  );
}
