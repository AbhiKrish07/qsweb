import { useEffect } from "react";
import { Link, Redirect, Route, Switch, useLocation } from "wouter";
import Home from "./site/Home";
import Contact from "./site/Contact";
import About from "./site/About";
import Services from "./site/Services";
import { useReveal } from "./site/useReveal";
import { Capture, Missing, Products, Research } from "./site/Pages";
import SiteNav from "./site/SiteNav";
import Letter from "./site/Letter";
import { useSmoothScroll } from "./site/smooth";
import { setPageMeta } from "./site/meta";

const NAV = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
];

/** Addresses from the old site, sent to the nearest new page. */
const MOVED: [string, string][] = [
  ["/en/contact", "/contact"],
  ["/services/:slug", "/services"],
  ["/foundations", "/research"],
  ["/foundations/:slug", "/research"],
  ["/research/:slug", "/research"],
  ["/products/sctm", "/research"],
  ["/products/quantum", "/research"],
  ["/products/autonav-fsd", "/research"],
  ["/products/capture-mobile", "/products/capture"],
  ["/products/:slug", "/products"],
  ["/thesis", "/about"],
  ["/blog", "/"],
  ["/blog/:slug", "/"],
  ["/notes", "/"],
  ["/notes/:slug", "/"],
  ["/templates", "/"],
  ["/notion-templates", "/"],
  ["/prompt-templates", "/"],
  ["/coding-assets", "/"],
  ["/changelog", "/"],
  ["/system", "/"],
  ["/models", "/products"],
];

function Footer() {
  return (
    <footer className="foot">
      <Letter />
      <nav aria-label="Footer">
        {NAV.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        <a href="https://github.com/AbhiKrish07" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/abhinav-krish-639bab314/" target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>
      <small>© 2026 Quiet Studio</small>
    </footer>
  );
}

export default function App() {
  const [location] = useLocation();
  useReveal(location);
  useSmoothScroll(location);
  useEffect(() => setPageMeta(location), [location]);

  return (
    <>
      <SiteNav />
      <div className="site-water" aria-hidden="true"><span /><i /><b /></div>
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/products" component={Products} />
          <Route path="/products/capture" component={Capture} />
          <Route path="/services" component={Services} />
          <Route path="/research" component={Research} />
          <Route path="/about" component={About} />
          <Route path="/contact"><Contact /></Route>
          {MOVED.map(([from, to]) => (
            <Route key={from} path={from}><Redirect to={to} replace /></Route>
          ))}
          <Route component={Missing} />
        </Switch>
      </main>
      {location !== "/contact" && <Footer />}
    </>
  );
}
