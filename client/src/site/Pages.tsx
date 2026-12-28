import { Isle, NoSky } from "./FarIslands";
import Crew from "./Crew";
import { scrollPage } from "./smooth";
import Phone from "./Phone";
import MacBook from "./MacBook";
import { ReactNode, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Waitlist } from "@/components/Waitlist";
import { PRODUCTS } from "./content";
import ResearchStack from "./ResearchStack";

function PageHead({ title, children, crew }: { title: string; children: ReactNode; crew?: string[] }) {
  return (
    <header className="head">
      <h1>{title}</h1>
      <p>{children}</p>
      {crew && <Crew names={crew} onIsle />}
    </header>
  );
}

function Shots({ name, shots, phone, mac }: { name: string; shots: string[]; phone?: boolean; mac?: string }) {
  /* an app that runs on both: its Mac screen on a laptop, its phone in front */
  if (mac) return (
    <div className="shots macs duo">
      <MacBook src={`/assets/products/${mac}.jpg`} alt={`${name} on a Mac`} />
      <Phone src={`/assets/products/${shots[0]}.jpg`} alt={`${name} on a phone`} />
    </div>
  );
  return (
    <div className={`shots ${phone ? "phones" : "macs"}`}>
      {shots.map((shot, i) => (
        phone
          ? <Phone key={shot} src={`/assets/products/${shot}.jpg`} alt={`${name} screenshot ${i + 1}`} />
          : <MacBook key={shot} src={`/assets/products/${shot}.jpg`} alt={`${name} screenshot ${i + 1}`} />
      ))}
    </div>
  );
}

export function Products() {
  /* a card clicked elsewhere lands on its own product */
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const wait = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      scrollPage(el.getBoundingClientRect().top + window.scrollY - 100);
      el.classList.add("is-picked");
    }, 450);
    return () => window.clearTimeout(wait);
  }, []);

  return (
    <>
      <PageHead title="Products" crew={["capture", "kivuu", "wrenote", "tivex", "qubit"]}>AI tools for studying and building, made because we need them ourselves.</PageHead>
      <section className="wrap pgrid">
        {PRODUCTS.map((p) => (
          <article key={p.name} id={p.name.toLowerCase()} className={`product pcard p-${p.name.toLowerCase()}`} style={{ ["--c" as string]: p.color }}>
            <Crew names={[p.name.toLowerCase()]} className="crew-peek" />
            <Shots name={p.name} shots={p.shots} phone={p.phone} mac={p.mac} />
            <div className="pcard-copy">
              <div className="pcard-head">
                <img src={`/assets/mascots/${p.name.toLowerCase()}.svg`} alt="" />
                <div><h2>{p.name}</h2><small>{p.status}</small></div>
              </div>
              <h3>{p.line}</h3>
              <p>{p.detail}</p>
              <ul>{p.does.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="muted">{p.for}</p>
              <p className="links">
                {p.href && <Link href={p.href} className="go">See {p.name} <ArrowRight size={15} /></Link>}
                {p.site && <a href={p.site} target="_blank" rel="noreferrer" className="go">Visit the {p.name} site <ArrowUpRight size={15} /></a>}
              </p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export function Capture() {
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const steps = [
    ["Drop it in", "Notes, links, photos, voice, files. No folders to choose first."],
    ["Capture sorts it", "It organises what you saved, so you can find it again."],
    ["Your AI reads it", "Copy a context card into any AI chat, or connect tools that support MCP."],
    ["You stay in charge", "See what your AI knows about you. Fix it or delete it."],
  ];
  return (
    <>
      <header className="head capture">
        <div>
          <h1>Your AI, finally in the picture.</h1>
          <p>One shared context for your AI tools. Save something once and stop explaining it again in every new chat.</p>
          <div className="signup" id="waitlist">
            <p>Early access is on Android first.</p>
            <Waitlist />
          </div>
        </div>
        <video src="/assets/video/capture-reel.mp4" poster="/assets/quiet/capture-reel-poster.jpg" autoPlay={!reduceMotion} muted loop playsInline controls preload="metadata" aria-label="A short film showing the Capture app" />
      </header>
      <section className="wrap">
        <h2 className="title">Inside the app</h2>
        <Shots name="Capture" shots={["capture-home_day", "capture-context_night", "capture-stuff_night"]} phone />
        <h2 className="title spaced">How it works</h2>
        <div className="grid two">
          {steps.map(([name, text], i) => (
            <div key={name} className="box">
              <small>{i + 1}</small>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function Research() {
  return (
    <>
      <PageHead title="Research" crew={["capture", "qubit", "tivex"]}>The questions behind the products: how AI should remember, and what quantum methods can reliably do.</PageHead>
      <section className="wrap">
        <ResearchStack />
      </section>
    </>
  );
}

export function Missing() {
  return (
    <>
      <header className="lost">
        <h1>You found an empty island</h1>
        <p>That page has moved or never existed.</p>
        <NoSky />
        <span className="lost-isle"><Isle name="lost" trees={[["palm", 68, 27, 30]]} mascots={["capture"]} /></span>
        <Link href="/" className="btn">Take me home</Link>
      </header>
    </>
  );
}
