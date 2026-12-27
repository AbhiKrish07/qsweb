import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll the page to a height, through Lenis when it is running. */
export function scrollPage(top: number, immediate = false) {
  if (lenis) lenis.scrollTo(top, { immediate, force: true });
  else window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
}

const REVEAL = ".sv-sec > h2, .sv-band h2, .sv-card, .sv-svc:not(.scroll-stack-card), .sv-step, .sv-way, .sv-faq details, .product, .ab-story > *, .ab-thread li, .ab-quote figure";

/** Smooth scrolling, and things rising into place as they arrive. */
export function useSmoothScroll(location: string) {
  useEffect(() => {
    if (still()) return;
    document.documentElement.style.scrollBehavior = "auto";
    lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  useEffect(() => {
    scrollPage(0, true);
    if (still()) return;
    let context: gsap.Context | undefined;
    const wait = window.setTimeout(() => {
      context = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>(REVEAL).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
        gsap.set(items, { autoAlpha: 0, y: 44 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.09, clearProps: "transform,opacity,visibility" }),
        });
      });
      ScrollTrigger.refresh();
    }, 250);
    return () => {
      window.clearTimeout(wait);
      context?.revert();
    };
  }, [location]);
}
