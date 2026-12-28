import { useEffect } from "react";
import { Redirect, Route, Switch, useLocation } from "wouter";
import Home from "./site/Home";
import Contact from "./site/Contact";
import About from "./site/About";
import Services from "./site/Services";
import { useReveal } from "./site/useReveal";
import { Capture, Missing, Products, Research } from "./site/Pages";
import SiteNav from "./site/SiteNav";
import Footer from "./site/Footer";
import { useSmoothScroll } from "./site/smooth";
import { setPageMeta } from "./site/meta";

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
      {/* home draws its own, inside the water */}
      {location !== "/contact" && location !== "/" && <Footer />}
    </>
  );
}
