import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "wouter";
import { PRODUCTS, landingOf } from "./content";
import TypedWord from "./TypedWord";
import LightRays from "./rays/LightRays";

const PLATE_VIDEO =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/81764d30-8120-4ab5-8491-4dd852b82496.mp4";


/** Each word on its own, so they can land one after another. */
const words = (line: string, from: number) =>
  line.split(" ").map((word, i) => (
    <Fragment key={word}>
      {i > 0 && " "}
      <span className="hw" style={{ "--i": from + i } as CSSProperties}>{word}</span>
    </Fragment>
  ));

/** The first screen of skyprompt.html, with Quiet Studio's words. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [phone, setPhone] = useState(() => window.matchMedia("(max-width: 820px)").matches);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const change = () => setPhone(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);

  /* the scene fade starts exactly at the visible top of the stage */
  useEffect(() => {
    const cut = () => {
      const q = (s: string) => root.current?.querySelector<HTMLElement>(s);
      const frame = q(".sk-frame"), stage = q(".sk-stage"), scene = q(".sk-scene");
      if (!frame || !stage || !scene) return;
      scene.style.setProperty("--cut", String(Math.max(0, Math.round(stage.getBoundingClientRect().top - frame.getBoundingClientRect().top))));
    };
    cut();
    window.addEventListener("resize", cut);
    return () => window.removeEventListener("resize", cut);
  }, [phone]);

  /* entrance, timed as in the file */
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const EXPO = "cubic-bezier(.16,1,.3,1)", SWIPE = "cubic-bezier(.65,0,.35,1)";
    const running: Animation[] = [];
    const play = (s: string, frames: Keyframe[], at: number, dur: number, easing = EXPO, pseudoElement?: string) => {
      const el = root.current?.querySelector(s);
      if (el) running.push(el.animate(frames, { delay: at * 1000, duration: dur * 1000, easing, fill: "backwards", pseudoElement }));
    };
    const mark = (s: string, at: number) => {
      play(s, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], at, 0.45, SWIPE, "::before");
      play(s, [{ opacity: 0, translate: "0 6px" }, { opacity: 1, translate: "0 0" }], at + 0.12, 0.5);
    };
    play(".sk-logo", [{ opacity: 0 }, { opacity: 1 }], 0, 0.5);
    play(".sk-pill--nav", [{ opacity: 0 }, { opacity: 1 }], 0.05, 0.5);
    play(".sk-h1 .sk-main", [{ opacity: 0, filter: "blur(14px)", scale: "1.04" }, { opacity: 1, filter: "blur(0px)", scale: "1" }], 0.7, 1);
    mark(".sk-mark--free", 1.45);
    play(".sk-lede", [{ opacity: 0, translate: "0 10px", filter: "blur(4px)" }, { opacity: 1, translate: "0 0", filter: "blur(0px)" }], 1.85, 0.8);
    return () => running.forEach((a) => a.cancel());
  }, []);

  const copy = (
    <section className="sk-copy">
      <h1 className="sk-h1"><span className="sk-main">{words("AI tools that help", 0)}</span></h1>
      <span className="sk-mark sk-mark--free"><span>{words("you get things", 4)} <TypedWord delay={3600} /></span></span>
      <p className="sk-lede">Quiet Studio builds its own apps for studying and everyday work, researches what comes next in AI memory and quantum computing, and helps a few teams turn their ideas into products.</p>
    </section>
  );

  /* sunlight over the sky; still for people who ask for less motion */
  const rays = !reduceMotion && !phone && (
    <LightRays
      className="sk-rays" raysOrigin="top-center" raysColor="#ffffff" raysSpeed={1} lightSpread={0.5} rayLength={3}
      glow={0.6} haze={0.25} followMouse mouseInfluence={0.1} rayDensity={1} tilt={0} raySharpness={0.35}
      atmosphere={1} intensity={1} fadeDistance={1} saturation={1} noiseAmount={0} distortion={0}
      pulsating={false} cursorShadow clickPulse intro lightMode={false}
    />
  );

  return (
    <section className="sk-hero" ref={root}>

      {/* phones get the same light as a still gradient: no canvas, no video to run */}
      {phone && <div className="sk-rays-still" aria-hidden="true" />}
      {phone && copy}
      <div className="sk-stage">
        <div className="sk-frame">
          <div className="sk-scene">
            <div className="sk-plate" role="img" aria-label="A floating grassy island with a waterfall in a clear blue sky above the clouds" />
            {!reduceMotion && !phone && <video className="sk-bgvid" src={PLATE_VIDEO} muted loop playsInline autoPlay preload="auto" aria-hidden="true" />}
            {!phone && rays}
          </div>
          {!phone && copy}
          <span className="sk-tag sk-tag--l">Starts with Capture!</span>
          <svg className="sk-squig sk-squig--l" viewBox="0 0 34 30" aria-hidden="true"><path d="M4 3c3 10 11 18 25 22M29 25l-8 1M29 25l-3-7" /></svg>
            {PRODUCTS.map((product, index) => (
              <figure className={`sk-card sk-card--${index + 1}`} key={product.name}>
                <img src={`/assets/products/${product.shots[0]}.jpg`} alt={`${product.name} product interface`} width="560" height="560" />
                <img className={`sk-mascot sk-mascot--${product.name.toLowerCase()}`} src={`/assets/mascots/${product.name.toLowerCase()}.svg`} alt={`${product.name} mascot`} />
                {landingOf(product).startsWith("/")
                  ? <Link href={landingOf(product)} className="sk-go" aria-label={`See ${product.name}`} />
                  : <a href={landingOf(product)} className="sk-go" aria-label={`Visit ${product.name}`} />}
              </figure>
            ))}
          <span className="sk-tag sk-tag--r">Five products</span>
          <svg className="sk-squig sk-squig--r" viewBox="0 0 34 30" aria-hidden="true"><path d="M28 27C27 15 20 8 6 6M6 6l7-4M6 6l6 6" /></svg>
          <svg className="sk-squig sk-squig--r2" viewBox="0 0 40 34" aria-hidden="true"><path d="M30 3c1 12-5 21-17 26M13 29l7 1M13 29l3-7M36 6c0 10-4 17-12 22" /></svg>
          <span className="sk-free">Early access</span>
          <Link href="/contact" className="sk-pill sk-pill--main">Get in touch</Link>
        </div>
      </div>
    </section>
  );
}
