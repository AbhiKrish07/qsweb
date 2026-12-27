import { useEffect } from "react";

const TARGETS = ".head > *, .hs h2, .show, .hs-say, .hs-lime > div, .bw-card, main .box, main .rows li, main .title, main .wrap > *, .sv-sec > h2, .sv-card, .sv-way, .sv-band li, .sv-faq details, .ab-story > p, .ab-quote blockquote, .ab-thread li";

/** Fades and lifts blocks in as they scroll into view. Content stays visible if scripting or motion is off. */
export function useReveal(route: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const all = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    // only the outermost match animates, so nothing fades twice
    const items = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("rv-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => {
      const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty("--rv-delay", `${Math.min(index, 4) * 90}ms`);
      el.classList.add("rv");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      items.forEach((el) => el.classList.remove("rv", "rv-in"));
    };
  }, [route]);
}
