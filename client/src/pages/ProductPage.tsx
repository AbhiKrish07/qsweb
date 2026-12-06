import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Github, MoveUpRight, Sparkles } from "lucide-react";
import { Link, useLocation, useRoute } from "wouter";
import { getCategoryLabel, getProduct, products } from "@/lib/products";
import { ProductVisual } from "./Home";
import { toast } from "sonner";
import { LearnLoopLiveApp, ZenAILiveApp } from "@/components/ProductApps";

const LOOPS_FORM_ACTION = "https://app.loops.so/api/newsletter-form/cmatylqt31ghsxb0izxxyerf0";

function BetaForm({ productName }: { productName: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      toast("Enter a valid email address.");
      return;
    }
    try {
      const formBody = `userGroup=${encodeURIComponent(productName)}&mailingLists=&email=${encodeURIComponent(clean)}`;
      await fetch(LOOPS_FORM_ACTION, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formBody,
      });
    } catch {
      /* fallback to server */
    }
    try {
      await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: clean,
          source: `${productName} Waitlist`,
          page: `Product - ${productName}`,
          target: "glexionstriker@gmail.com",
        }),
      });
    } catch {
      /* fallback */
    }
    setSubmitted(true);
    toast(`You’re on the ${productName} waitlist!`);
  };
  if (submitted) return <div className="beta-success"><Check size={15} /> You’re on the {productName} waitlist.</div>;
  return (
    <form className="beta-form" onSubmit={submit}>
      <input
        aria-label={`${productName} waitlist email`}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="your@email.com"
        type="email"
      />
      <button type="submit">
        Join waitlist <MoveUpRight size={14} />
      </button>
    </form>
  );
}

const PIKO_THEMES = {
  dark: { label: "Studio Dark", bg: "#101011", panel: "rgba(255,255,255,0.045)", ink: "#EDEDEF", soft: "#8A8F98", line: "rgba(255,255,255,0.09)", accent: "#3FB2FF", font: "-apple-system, BlinkMacSystemFont, sans-serif" },
  doodle: { label: "Doodle", bg: "#EFE4D2", panel: "#FBF7EE", ink: "#2A1D17", soft: "#7D6E63", line: "#2A1D17", accent: "#D9442B", font: "'Chalkboard SE', 'Noteworthy', 'Caveat', cursive" },
  light: { label: "Studio Light", bg: "#FFFFFF", panel: "rgba(255,255,255,0.75)", ink: "#37352F", soft: "#787774", line: "rgba(55,53,47,0.11)", accent: "#2F7CF6", font: "-apple-system, BlinkMacSystemFont, sans-serif" },
} as const;

const CAPTURE_SKIES = {
  day: {
    label: "Day",
    gradient: "linear-gradient(180deg, #3A5F94 0%, #4F78AE 30%, #A9C3DC 62%, #EFDCD4 82%, #F8F0EC 100%)",
    bg: "#E9E6EA",
    card: "#FFFFFF",
    ink: "#1B1B1F",
    ink2: "#444654",
    btn: "#18181C",
    accent: "#3F6FC0",
    tape: "#EEC978",
    line: "#E6E8F1",
  },
  afternoon: {
    label: "Afternoon",
    gradient: "linear-gradient(180deg, #186896 0%, #4A9CB8 30%, #A8CDC4 62%, #F6DEAA 84%, #FDF4E0 100%)",
    bg: "#E9E6EA",
    card: "#FFFDF8",
    ink: "#1C2524",
    ink2: "#3F4C49",
    btn: "#16363A",
    accent: "#1F8A8C",
    tape: "#EEC978",
    line: "#EDE3CC",
  },
  sunset: {
    label: "Sunset",
    gradient: "linear-gradient(180deg, #25405F 0%, #3F5F86 16%, #CF7B5C 52%, #F4B27A 74%, #FBD9B8 88%, #FBEEE6 100%)",
    bg: "#ECD5CC",
    card: "#FFF6F0",
    ink: "#3A2A22",
    ink2: "#5A4036",
    btn: "#3A2A24",
    accent: "#D4603F",
    tape: "#F4AA78",
    line: "#EFD5C9",
  },
  night: {
    label: "Night",
    gradient: "linear-gradient(180deg, #050D1F 0%, #0B2342 30%, #18507A 62%, #2E7F95 84%, #0E1727 100%)",
    bg: "#070B14",
    card: "#1A2A44",
    ink: "#E9F0FA",
    ink2: "#C1CEE2",
    btn: "#2F8FD8",
    accent: "#6CC3FF",
    tape: "#6CC3FF",
    line: "#27395A",
  },
} as const;

export default function ProductPage() {
  const [location] = useLocation();
  const [, params] = useRoute("/products/:slug");
  const slug = params?.slug || (location === "/capture" ? "capture" : "");
  const product = getProduct(slug);
  const [pikoTheme, setPikoTheme] = useState<keyof typeof PIKO_THEMES>("dark");
  const [captureSky, setCaptureSky] = useState<keyof typeof CAPTURE_SKIES>("day");
  if (!product)
    return (
      <div className="not-found-page">
        <p className="eyebrow">404 — NOT FOUND</p>
        <h1>
          That idea
          <br />
          <em>moved on.</em>
        </h1>
        <Link href="/" className="primary-button">
          Back to studio <ArrowRight size={15} />
        </Link>
      </div>
    );
  const currentIndex = products.findIndex((item) => item.slug === product.slug);
  const nextProduct = products[(currentIndex + 1) % products.length];
  const isOSS = product.category === "open-source";
  const repoUrl = product.github || "https://github.com/AbhiKrish07";

  return (
    <div className="product-page">
      <div className="product-breadcrumb">
        <Link href="/">
          <ArrowLeft size={14} /> all projects
        </Link>
        <span>—</span>
        <span>{getCategoryLabel(product.category)}</span>
      </div>
    <section className={`product-hero product-hero-${product.color}`}><div className="product-hero-copy"><p className="eyebrow"><span className="pulse-dot" /> {product.index} — {product.status}</p><h1>{product.name}<span className="orange-period">.</span></h1><p className="product-kicker">{product.kicker}</p><p className="product-description">{product.description}</p><div className="product-hero-actions">{isOSS ? <a className="primary-button" href={repoUrl} target="_blank" rel="noreferrer">View repository <Github size={15} /></a> : <BetaForm productName={product.name} />}<span className="product-hero-note">{isOSS ? "Public source / MIT license" : "A quiet note when it’s ready."}</span></div></div><div className="product-hero-visual"><ProductVisual product={product} /></div><div className="hero-scroll-label">PRODUCT — {product.index}</div></section>

    {/* Piko Theme & Vibe Showcase */}
    {product.slug === "piko" && (() => {
      const pt = PIKO_THEMES[pikoTheme];
      return (
        <section
          style={{
            padding: "5vw 9.2vw",
            background: pt.bg,
            color: pt.ink,
            borderBottom: `1px solid ${pt.line}`,
            transition: "background 0.25s ease, color 0.25s ease",
            fontFamily: pt.font,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", marginBottom: "28px" }}>
            <div>
              <div style={{ font: "500 10px 'DM Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase", color: pt.accent }}>
                [ PIKO UI THEME PREVIEW • LIVE ]
              </div>
              <h2 style={{ font: pikoTheme === "doodle" ? `700 clamp(2rem, 3.8vw, 3.2rem)/1.05 ${pt.font}` : "600 clamp(2rem, 3.8vw, 3.2rem)/1.05 -apple-system, BlinkMacSystemFont, sans-serif", margin: "8px 0 0", letterSpacing: "-0.02em" }}>
                Three built-in themes.
              </h2>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {(Object.keys(PIKO_THEMES) as (keyof typeof PIKO_THEMES)[]).map((key) => {
                const active = pikoTheme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPikoTheme(key)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "99px",
                      border: `1.5px solid ${active ? pt.accent : pt.line}`,
                      background: active ? pt.accent : pt.panel,
                      color: active ? (key === "dark" ? "#08080A" : "#FFFFFF") : pt.ink,
                      font: "600 12px -apple-system, BlinkMacSystemFont, sans-serif",
                      cursor: "pointer",
                    }}
                  >
                    {PIKO_THEMES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              background: pt.panel,
              border: `1.5px solid ${pt.line}`,
              borderRadius: pikoTheme === "doodle" ? "18px" : "12px",
              padding: "24px",
              boxShadow: pikoTheme === "doodle" ? "0 4px 6px rgba(0,0,0,0.16)" : "none",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: "12px", color: pt.soft, marginBottom: "8px" }}>Pocket &amp; Note Types</div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {[
                  { label: "Note", color: "#2C4A6E" },
                  { label: "Link", color: "#2E6B4E" },
                  { label: "File", color: "#A86C39" },
                  { label: "Memory", color: "#BE4B76" },
                  { label: "Reminder", color: "#D9442B" },
                ].map((n) => (
                  <span key={n.label} style={{ background: n.color, color: "#FFFFFF", padding: "5px 11px", borderRadius: "8px", fontSize: "12px", fontWeight: 600 }}>
                    {n.label}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ fontSize: "13.5px", lineHeight: 1.55, color: pt.soft }}>
              {pikoTheme === "doodle"
                ? "Doodle mode uses warm paper (#EFE4D2), hand-inked wobbly borders (#2A1D17), Chalkboard SE titles, Noteworthy body text, and sticker shadows."
                : pikoTheme === "light"
                ? "Studio Light pairs #FFFFFF frosted HUD glass with #37352F ink, SF system typography, and 12px crisp corners."
                : "Studio Dark pairs #101011 midnight frosted glass with #EDEDEF ink, #3FB2FF Wisp accent, and pure black Dynamic Island cards."}
            </div>
          </div>

          {/* Piko Launch Video (#08080A background, 22px card, #3FB2FF accent) */}
          <div
            style={{
              marginTop: "28px",
              background: "#08080A",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "22px",
              padding: "20px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              alignItems: "center",
              boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
            }}
          >
            <div>
              <video
                src="/assets/video/piko-launch.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls
                style={{
                  width: "100%",
                  borderRadius: "14px",
                  display: "block",
                  background: "#000000",
                }}
              />
            </div>
            <div style={{ color: "#FFFFFF", padding: "8px 4px" }}>
              <div style={{ font: "500 10px 'DM Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase", color: "#3FB2FF", marginBottom: "8px" }}>
                PIKO LAUNCH FILM • 20S
              </div>
              <h3 style={{ font: "700 clamp(1.5rem, 2.5vw, 2.2rem)/1.1 -apple-system, BlinkMacSystemFont, sans-serif", margin: "0 0 10px", letterSpacing: "-0.02em" }}>
                Make your Mac feel <span style={{ color: "#3FB2FF" }}>alive</span>.
              </h3>
              <p style={{ font: "400 13.5px/1.55 -apple-system, BlinkMacSystemFont, sans-serif", color: "rgba(255,255,255,0.55)", margin: "0 0 18px" }}>
                Wisp, the notch Dynamic Island, quick capture (⌃⌥P), and living lyrics—packaged locally as Piko-1.0.0.dmg for macOS 14+.
              </p>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "99px", padding: "6px 12px", font: "500 11px -apple-system, BlinkMacSystemFont, sans-serif", color: "#FFFFFF" }}>
                  No Dock Icon
                </span>
                <span style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "99px", padding: "6px 12px", font: "500 11px -apple-system, BlinkMacSystemFont, sans-serif", color: "#3FB2FF" }}>
                  48 PocketCore Tests
                </span>
              </div>
            </div>
          </div>
        </section>
      );
    })()}

    {/* Capture Mobile Four Skies & Launch Reel Showcase */}
    {product.slug === "capture-mobile" && (() => {
      const sky = CAPTURE_SKIES[captureSky];
      return (
        <section
          style={{
            padding: "5vw 9.2vw",
            background: sky.gradient,
            color: sky.ink,
            borderBottom: `1px solid ${sky.line}`,
            transition: "all 0.35s ease",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", marginBottom: "28px" }}>
            <div>
              <div style={{ font: "500 9.5px 'IBM Plex Mono', monospace", letterSpacing: "0.12em", textTransform: "uppercase", color: captureSky === "night" ? "#C1CEE2" : "#FFFFFF" }}>
                FOUR SKIES DESIGN SYSTEM • LIVE PREVIEW
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "14px", flexWrap: "wrap", marginTop: "6px" }}>
                <span style={{ font: "400 38px/1 'Kaushan Script', cursive", color: "#FFFFFF", textShadow: "0 2px 12px rgba(0,0,0,0.22)" }}>
                  Capture
                </span>
                <span style={{ font: "500 22px/1.15 'Newsreader', Georgia, serif", letterSpacing: "-0.02em", color: "#FFFFFF" }}>
                  A sky that follows you.
                </span>
              </div>
            </div>

            <div
              style={{
                display: "inline-flex",
                gap: "6px",
                background: "rgba(255,255,255,0.65)",
                backdropFilter: "blur(10px)",
                padding: "5px",
                borderRadius: "99px",
              }}
            >
              {(Object.keys(CAPTURE_SKIES) as (keyof typeof CAPTURE_SKIES)[]).map((key) => {
                const active = captureSky === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCaptureSky(key)}
                    style={{
                      padding: "7px 15px",
                      borderRadius: "99px",
                      border: "none",
                      background: active ? CAPTURE_SKIES[key].btn : "transparent",
                      color: active ? "#FFFFFF" : "#1B1B1F",
                      font: "600 13px 'DM Sans', sans-serif",
                      cursor: "pointer",
                    }}
                  >
                    {CAPTURE_SKIES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "28px",
              alignItems: "center",
            }}
          >
            {/* Capture Mobile Reel Video */}
            <div
              style={{
                background: sky.card,
                border: `1px solid ${sky.line}`,
                borderRadius: "24px",
                padding: "12px",
                boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
                maxWidth: "440px",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <video
                src="/assets/video/capture-reel.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls
                style={{
                  width: "100%",
                  borderRadius: "16px",
                  display: "block",
                  background: "#070B14",
                }}
              />
            </div>

            {/* Capture Design Tokens & Tape Preview */}
            <div
              style={{
                background: sky.card,
                border: `1px solid ${sky.line}`,
                borderRadius: "24px",
                padding: "28px",
                color: sky.ink,
                boxShadow: "0 14px 36px rgba(0,0,0,0.1)",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  background: sky.tape,
                  color: "#1B1B1F",
                  font: "500 15px/1 'Caveat', cursive",
                  padding: "5px 12px",
                  borderRadius: "5px",
                  transform: "rotate(-1deg)",
                  marginBottom: "14px",
                }}
              >
                {sky.label} sky • active tokens
              </span>
              <h3 style={{ font: "500 30px/1.15 'Newsreader', Georgia, serif", letterSpacing: "-0.02em", margin: "0 0 10px" }}>
                Drop notes, voice &amp; photos. Ask any AI later.
              </h3>
              <p style={{ font: "400 14px/1.45 'DM Sans', sans-serif", color: sky.ink2, margin: "0 0 18px" }}>
                Every screen reads from the active sky theme—mixing warm Newsreader serif headlines, DM Sans pill controls, IBM Plex Mono labels, and Caveat handwriting notes.
              </p>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ background: sky.btn, color: "#FFFFFF", borderRadius: "99px", padding: "8px 16px", font: "500 13px 'DM Sans', sans-serif" }}>
                  Primary Pill ({sky.btn})
                </span>
                <span style={{ background: sky.accent, color: captureSky === "night" ? "#070B14" : "#FFFFFF", borderRadius: "99px", padding: "8px 16px", font: "500 13px 'DM Sans', sans-serif" }}>
                  Accent ({sky.accent})
                </span>
              </div>
            </div>
          </div>
        </section>
      );
    })()}

    {/* Live Interactive Product Web App Section */}
    {product.slug === "learnloop" && (
      <section className="live-product-app-section" style={{ padding: "6vw 9.2vw", background: "var(--card)", borderBottom: "1px solid var(--line)" }}>
        <div className="section-marker">[ LIVE INTERACTIVE DEMO ]</div>
        <h2 style={{ font: "700 clamp(2.8rem, 5vw, 5.5rem)/.85 'Space Grotesk', sans-serif", letterSpacing: "-.08em", textTransform: "uppercase", margin: "14px 0 30px" }}>
          Experience {product.name}<br /><em style={{ color: "var(--orange)", fontStyle: "normal" }}>live right now.</em>
        </h2>

        <LearnLoopLiveApp />
      </section>
    )}

    <section className="product-details"><div className="detail-stat"><span className="meta-label">Signal</span><strong>{product.metric}</strong><span>{product.metricLabel}</span></div><div className="detail-intro"><span className="section-marker">[ THE WHY ]</span><h2>{product.oneLiner}</h2></div><div className="detail-tags">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></section>
    <section className="problem-section"><div className="section-marker">[ THE PROBLEM ]</div><div className="problem-layout"><p className="problem-quote">“{product.problem}”</p><div className="approach-copy"><span className="meta-label">Our approach</span><p>{product.approach}</p></div></div></section>
    <section className="principles-section"><div className="section-heading compact-heading"><div><div className="section-marker">[ THE DETAILS ]</div><h2>Designed to<br /><em>disappear.</em></h2></div><span className="principles-index">{product.index} — 03</span></div><div className="principles-list">{product.bullets.map((bullet, index) => <div className="principle-row" key={bullet}><span>0{index + 1}</span><p>{bullet}</p><Check size={16} /></div>)}</div></section>
    {product.features && product.features.length > 0 && (
      <section className="principles-section" style={{ borderTop: "1px solid var(--line)", background: "var(--card)" }}>
        <div className="section-heading compact-heading">
          <div>
            <div className="section-marker">[ ARCHITECTURE &amp; CAPABILITIES ]</div>
            <h2>
              Full feature
              <br />
              <em>breakdown.</em>
            </h2>
          </div>
          <span className="principles-index">{product.platform || product.status}</span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "20px",
            marginTop: "32px",
          }}
        >
          {product.features.map((group) => (
            <div
              key={group.title}
              style={{
                border: "1px solid var(--line)",
                borderRadius: "14px",
                padding: "22px",
                background: "var(--background)",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ font: "600 16px/1.25 'Space Grotesk', sans-serif", letterSpacing: "-0.02em", margin: 0 }}>
                {group.title}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "9px" }}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                      font: "400 13px/1.5 'DM Sans', sans-serif",
                      color: "var(--muted-ink)",
                    }}
                  >
                    <Check size={13} style={{ color: "var(--orange)", marginTop: "3px", flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    )}
    <section className="product-cta"><div><span className="section-marker">[ KEEP IN THE LOOP ]</span><h2>Make room<br /><em>for the useful.</em></h2></div>{isOSS ? <a className="outline-button" href={repoUrl} target="_blank" rel="noreferrer">Open {product.name} on GitHub <Github size={14} /></a> : <BetaForm productName={product.name} />}</section>
    <section className="next-product"><div><span className="section-marker">[ KEEP EXPLORING ]</span><p>Next up</p><Link href={`/products/${nextProduct.slug}`}><h2>{nextProduct.name}<span className="orange-period">.</span></h2><ArrowRight size={25} /></Link></div><div className="next-mini-visual"><ProductVisual product={nextProduct} compact /></div></section>
  </div>
  );
}

