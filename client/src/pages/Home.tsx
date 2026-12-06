import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code,
  Command,
  Cpu,
  FileCode,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  LoaderCircle,
  Mail,
  MoveUpRight,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Link } from "wouter";
import {
  appFilterCategories,
  appProducts,
  categories,
  getCategoryLabel,
  products,
  researchProducts,
  type AppCategoryOrAll,
  type Product,
} from "@/lib/products";
import { toast } from "sonner";
import { playClick } from "@/lib/sound";
import QuietStudioLab3D from "@/components/QuietStudioLab3D";
import FluxLines from "@/components/FluxLines";
import ElectricLogo from "@/components/ElectricLogo";
import Strands from "@/components/Strands";
import HalftoneReveal from "@/components/HalftoneReveal";
import TextLoop from "@/components/TextLoop";
import AgencySection from "@/components/AgencySection";
import CardSwap, { Card, CardSwapItem } from "@/components/CardSwap";
import { BLOG_POSTS } from "@/pages/Notes";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function ProductVisual({ product, compact = false }: { product: Product; compact?: boolean }) {
  if (product.image) {
    return (
      <div
        className={`product-visual visual-custom-image ${compact ? "compact" : ""}`}
        style={{
          width: "100%",
          aspectRatio: "16 / 10",
          borderRadius: "12px",
          overflow: "hidden",
          background: "#0d0e12",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(255,255,255,0.1)",
          margin: "14px 0 16px",
          boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
        }}
        aria-hidden="true"
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            display: "block",
            transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className={`product-visual visual-${product.visual} ${compact ? "compact" : ""}`} aria-hidden="true">
      {product.visual === "learnloop" && (
        <>
          <div className="loop-ring ring-one" />
          <div className="loop-ring ring-two" />
          <div className="loop-core">
            <span>learn</span>
            <span>loop</span>
          </div>
          <div className="loop-node node-one">01</div>
          <div className="loop-node node-two">↗</div>
          <div className="loop-node node-three">02</div>
        </>
      )}
      {product.visual === "whitespace" && (
        <>
          <div className="window-stack">
            <div className="window-head">
              <i />
              <i />
              <i />
            </div>
            <div className="window-copy">
              <b>context</b>
              <span>saved to whitespace</span>
              <span>⌘ K to recall</span>
            </div>
          </div>
          <div className="ghost-window" />
        </>
      )}
      {product.visual === "aethel" && (
        <>
          <div className="aethel-sphere">
            <div className="sphere-grid" />
            <div className="sphere-glow" />
          </div>
          <div className="aethel-cross cross-a" />
          <div className="aethel-cross cross-b" />
          <span className="aethel-label">INTENT → ACTION</span>
        </>
      )}
      {product.visual === "capture" && (
        <>
          <div className="aethel-sphere">
            <div className="sphere-grid" />
            <div className="sphere-glow" />
          </div>
          <span className="aethel-label">LOCAL RUNTIME</span>
        </>
      )}
      {product.visual === "piko" && (
        <div
          style={{
            boxSizing: "border-box",
            width: "100%",
            height: "100%",
            minHeight: compact ? "200px" : "420px",
            background: "radial-gradient(circle at 50% 0%, rgba(63, 178, 255, 0.16) 0%, transparent 55%), #08080A",
            borderRadius: "14px",
            padding: compact ? "12px 14px 14px" : "18px 24px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid rgba(255,255,255,0.12)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Notch Dynamic Island Pill (pure black, continuous bottom corners) */}
          <div
            style={{
              margin: compact ? "-12px auto 0" : "-18px auto 0",
              background: "#000000",
              border: "1px solid rgba(255,255,255,0.12)",
              borderTop: "none",
              borderRadius: "0 0 18px 18px",
              padding: compact ? "7px 14px" : "10px 20px",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              boxShadow: "0 10px 28px rgba(0,0,0,0.65)",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: compact ? "12px" : "14px" }}>
              <span style={{ width: "3px", height: "7px", borderRadius: "1.5px", background: "#3FB2FF" }} />
              <span style={{ width: "3px", height: "12px", borderRadius: "1.5px", background: "#3FB2FF" }} />
              <span style={{ width: "3px", height: "9px", borderRadius: "1.5px", background: "#3FB2FF" }} />
            </div>
            <span style={{ font: `600 ${compact ? "10.5px" : "12px"} -apple-system, BlinkMacSystemFont, sans-serif`, color: "#FFFFFF", letterSpacing: "-0.01em" }}>
              Piko Island
            </span>
            <span style={{ font: `500 ${compact ? "9.5px" : "11px"} -apple-system, BlinkMacSystemFont, sans-serif`, color: "rgba(255,255,255,0.55)" }}>
              ⌃⌥P
            </span>
          </div>

          {/* Center Wisp (exact gradient #52E5FF -> #2B6CF5, #17122B outline & visor, #C7FAFF eyes, #45A8FA sparks) */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: compact ? "14px" : "22px", margin: "12px 0", width: "100%" }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              {/* Spark dots */}
              <span style={{ position: "absolute", top: "-5px", left: "-6px", width: "7px", height: "7px", borderRadius: "50%", background: "#45A8FA", border: "1.5px solid #17122B" }} />
              <span style={{ position: "absolute", bottom: "2px", right: "-7px", width: "6px", height: "6px", borderRadius: "50%", background: "#45A8FA", border: "1.5px solid #17122B" }} />
              <div
                style={{
                  width: compact ? "46px" : "74px",
                  height: compact ? "50px" : "80px",
                  borderRadius: "50% 50% 45% 45% / 60% 60% 40% 40%",
                  background: "linear-gradient(135deg, #52E5FF 0%, #2B6CF5 100%)",
                  border: "2.5px solid #17122B",
                  boxShadow: "0 0 0 2.5px rgba(255,255,255,0.92), 0 12px 32px rgba(63,178,255,0.42)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: compact ? "6px" : "10px",
                    left: compact ? "8px" : "13px",
                    width: compact ? "10px" : "16px",
                    height: compact ? "6px" : "9px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.45)",
                    transform: "rotate(-25deg)",
                  }}
                />
                <div
                  style={{
                    width: compact ? "28px" : "44px",
                    height: compact ? "12px" : "18px",
                    borderRadius: "999px",
                    background: "#17122B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-around",
                    padding: "0 5px",
                    marginTop: compact ? "4px" : "6px",
                  }}
                >
                  <span style={{ width: compact ? "4.5px" : "7px", height: compact ? "4.5px" : "7px", borderRadius: "50%", background: "#C7FAFF" }} />
                  <span style={{ width: compact ? "4.5px" : "7px", height: compact ? "4.5px" : "7px", borderRadius: "50%", background: "#C7FAFF" }} />
                </div>
              </div>
            </div>

            {/* Dynamic Island Card */}
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: compact ? "14px" : "18px",
                padding: compact ? "10px 12px" : "16px 18px",
                maxWidth: compact ? "240px" : "320px",
                flex: 1,
              }}
            >
              <div style={{ font: `600 ${compact ? "11.5px" : "15px"}/1.3 -apple-system, BlinkMacSystemFont, sans-serif`, color: "#EDEDEF" }}>
                Make your Mac feel <span style={{ color: "#3FB2FF" }}>alive</span>.
              </div>
              {/* 4px timeline */}
              <div style={{ marginTop: compact ? "8px" : "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ flex: 1, height: compact ? "4px" : "5px", borderRadius: "99px", background: "rgba(255,255,255,0.22)", position: "relative" }}>
                  <div style={{ width: "58%", height: "100%", borderRadius: "99px", background: "#FFFFFF" }} />
                  <span style={{ position: "absolute", left: "56%", top: "-3.5px", width: "11px", height: "11px", borderRadius: "50%", background: "#FFFFFF" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Note Type Color Pills */}
          <div style={{ display: "flex", gap: compact ? "5px" : "8px", flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { label: "Note", bg: "#2C4A6E" },
              { label: "Link", bg: "#2E6B4E" },
              { label: "File", bg: "#A86C39" },
              { label: "Memory", bg: "#BE4B76" },
              { label: "Reminder", bg: "#D9442B" },
            ].map((t) => (
              <span
                key={t.label}
                style={{
                  background: t.bg,
                  color: "#FFFFFF",
                  font: `600 ${compact ? "9px" : "11px"} -apple-system, BlinkMacSystemFont, sans-serif`,
                  padding: compact ? "3px 7px" : "5px 11px",
                  borderRadius: "6px",
                }}
              >
                {t.label}
              </span>
            ))}
          </div>
        </div>
      )}
      {product.visual === "capture-mobile" && (
        <div
          style={{
            boxSizing: "border-box",
            width: "100%",
            height: "100%",
            minHeight: compact ? "200px" : "420px",
            background: "linear-gradient(180deg, #3A5F94 0%, #4F78AE 30%, #A9C3DC 62%, #EFDCD4 84%, #F8F0EC 100%)",
            borderRadius: "14px",
            padding: compact ? "13px 14px" : "22px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #E6E8F1",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top Bar: Kaushan Script wordmark + Four Skies pill dots */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ font: "400 20px/1 'Kaushan Script', cursive", color: "#FFFFFF", textShadow: "0 1px 6px rgba(27,27,31,0.22)" }}>
              Capture
            </span>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                background: "rgba(255,255,255,0.65)",
                backdropFilter: "blur(8px)",
                padding: "4px 8px",
                borderRadius: "99px",
                border: "1px solid rgba(255,255,255,0.7)",
              }}
            >
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3F6FC0" }} title="Day" />
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#1F8A8C" }} title="Afternoon" />
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#D4603F" }} title="Sunset" />
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#070B14" }} title="Night" />
            </div>
          </div>

          {/* Warm Paper Card with Newsreader headline + Gold Highlighter Tape + Caveat note */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.92)",
              border: "1px solid #E6E8F1",
              borderRadius: "16px",
              padding: "11px 13px",
              margin: "8px 0",
              boxShadow: "0 8px 20px rgba(27, 27, 31, 0.08)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <span style={{ font: "500 15px/1.15 'Newsreader', Georgia, serif", letterSpacing: "-0.02em", color: "#1B1B1F" }}>
                Drop it all in.
              </span>
              <span
                style={{
                  background: "#EEC978",
                  color: "#1B1B1F",
                  font: "500 11px/1 'Caveat', cursive",
                  padding: "3px 8px",
                  borderRadius: "4px",
                  transform: "rotate(-1.5deg)",
                }}
              >
                Goa 2026 pack
              </span>
            </div>
            <div style={{ font: "400 11.5px/1.4 'DM Sans', sans-serif", color: "#444654", marginTop: "5px" }}>
              Notes, photos, voice &amp; links — private memory for Claude, ChatGPT or Gemini.
            </div>
          </div>

          {/* Pill-shaped chips */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
            <span
              style={{
                background: "#18181C",
                color: "#FFFFFF",
                font: "500 9.5px/1 'IBM Plex Mono', monospace",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "6px 10px",
                borderRadius: "99px",
              }}
            >
              MCP + OAUTH 2.1
            </span>
            <span
              style={{
                background: "rgba(255,255,255,0.75)",
                color: "#3F6FC0",
                font: "500 9.5px/1 'IBM Plex Mono', monospace",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "6px 10px",
                borderRadius: "99px",
                border: "1px solid #E6E8F1",
              }}
            >
              FLUTTER • ANDROID
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function CategoryTab({
  category,
  active,
  onClick,
}: {
  category: (typeof categories)[number];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button className={`category-tab ${active ? "active" : ""}`} onClick={onClick} aria-pressed={active}>
      <span className="tab-number">{category.count}</span>
      <span>{category.label}</span>
      <ArrowRight size={14} className="tab-arrow" />
    </button>
  );
}

function AppInlineWaitlist({ productName, slug }: { productName: string; slug: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const isPiko = slug === "piko";
  const isCaptureMob = slug === "capture-mobile";
  const accentBg = isPiko ? "#3FB2FF" : isCaptureMob ? "#3F6FC0" : "var(--orange)";
  const accentText = isPiko ? "#08080A" : "#FFFFFF";
  const btnRadius = isCaptureMob ? "99px" : "8px";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    let ok = false;
    try {
      const formBody = `userGroup=${encodeURIComponent(productName)}&mailingLists=&email=${encodeURIComponent(clean)}`;
      const loopsRes = await fetch(LOOPS_FORM_ACTION, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formBody,
      });
      if (loopsRes.ok) ok = true;
    } catch {
      /* client fallback to server */
    }
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: clean,
          source: `${productName} Waitlist`,
          ownerNotification: "glexionstriker@gmail.com",
        }),
      });
      if (res.ok) ok = true;
    } catch {
      /* fallback */
    }
    setStatus("done");
    toast.success(ok ? `You're on the ${productName} waitlist!` : `Request recorded for ${productName}!`);
  };

  if (status === "done") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 12px",
          borderRadius: "8px",
          background: "color-mix(in srgb, var(--orange) 12%, transparent)",
          border: "1px solid color-mix(in srgb, var(--orange) 35%, transparent)",
          font: "600 11px 'DM Mono', monospace",
          color: "var(--orange)",
          marginTop: "12px",
        }}
      >
        <Check size={14} />
        <span>On the {productName} waitlist — we’ll email you!</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      style={{
        display: "flex",
        gap: "8px",
        marginTop: "6px",
        paddingTop: "16px",
        paddingBottom: "6px",
        borderTop: "1px dashed var(--line)",
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={`Join ${productName} waitlist (email)`}
        aria-label={`Join ${productName} waitlist`}
        disabled={status === "loading"}
        style={{
          flex: 1,
          minWidth: 0,
          padding: "10px 14px",
          borderRadius: btnRadius,
          border: "1px solid var(--line)",
          background: "var(--background)",
          color: "var(--foreground)",
          font: "500 12.5px 'DM Sans', sans-serif",
          outline: "none",
        }}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        style={{
          padding: "10px 16px",
          borderRadius: btnRadius,
          border: "none",
          background: accentBg,
          color: accentText,
          font: "600 10.5px 'DM Mono', monospace",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          flexShrink: 0,
        }}
      >
        {status === "loading" ? <LoaderCircle size={13} className="spin" /> : <>Waitlist <ArrowRight size={12} /></>}
      </button>
    </form>
  );
}

function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  const projectHref = `/products/${product.slug}`;
  const codeHref = product.github || `https://github.com/AbhiKrish07/${product.slug}`;
  
  // Distinct rationale/essay link per product
  const rationaleHref =
    product.slug === "learnloop"
      ? "/blog/why-vertical-models-beat-general-ai"
      : product.slug === "sctm"
      ? "/research/sctm-memory-architecture"
      : "/thesis";

  // Distinct system/specs link per product
  const specsHref =
    product.slug === "learnloop"
      ? "/templates"
      : "/research";

  return (
    <div className={`product-card ${featured ? "featured" : ""}`}>
      <div className="card-meta">
        <span className="card-meta-category">
          {product.index} — {product.platform ? `${product.platform}` : getCategoryLabel(product.category)}
        </span>
        <span className={`status status-${product.color}`}>{product.status}</span>
      </div>

      <Link href={projectHref} className="product-visual-link">
        <ProductVisual product={product} compact={!featured} />
      </Link>

      <div className="card-copy">
        <div className="card-title-row">
          <Link href={projectHref} className="product-title-link">
            <h3 className="product-card-title">{product.name}</h3>
          </Link>
          <Link href={projectHref} className="circle-arrow" aria-label={`Open ${product.name}`}>
            <MoveUpRight size={15} />
          </Link>
        </div>
        <p className="product-card-desc">{product.oneLiner}</p>
      </div>

      <div className="card-tags">
        {product.tags.map((tag) => (
          <span key={tag} className="product-tag">{tag}</span>
        ))}
      </div>

      {product.hasWaitlist && <AppInlineWaitlist productName={product.name} slug={product.slug} />}

      <div className="project-card-interactive-links">
        <Link href={projectHref} className="project-quick-link" title="Open Full Specs & Details">
          <Globe size={13} />
          <span>{product.hasWaitlist ? "Full Concept & Specs" : "Interactive App"}</span>
        </Link>
        {product.github && (
          <a href={codeHref} target="_blank" rel="noreferrer" className="project-quick-link" title="View Source Code on GitHub">
            <Github size={13} />
            <span>Source Code</span>
          </a>
        )}
        {product.paperUrl ? (
          <a
            href={product.paperUrl}
            target="_blank"
            rel="noreferrer"
            className="project-quick-link"
            style={{ color: "var(--orange)", fontWeight: 600 }}
            title="Read Published Paper on Zenodo (DOI: 10.5281/zenodo.24623646)"
          >
            <Sparkles size={13} />
            <span>Zenodo Paper (DOI) ↗</span>
          </a>
        ) : (
          <Link href={rationaleHref} className="project-quick-link" title="Read Architectural Rationale">
            <FileCode size={13} />
            <span>Why Needed</span>
          </Link>
        )}
        <Link href={specsHref} className="project-quick-link" title="View System Architecture & Specs">
          <Layers size={13} />
          <span>System Specs</span>
        </Link>
      </div>
    </div>
  );
}

const noteContent = [
  {
    type: "ESSAY — 06.09.26",
    title: "The case for building less software.",
    excerpt: "Why the next generation of tools should feel more like a reflex than a destination.",
    body: "The best product is often the layer you no longer notice. Quiet Studio is interested in the small, capable objects that keep you moving without asking you to become their operator. Less surface area. More trust. Fewer decisions between an intention and the thing itself.",
  },
  {
    type: "LOG — 28.08.26",
    title: "What one useful thing looks like.",
    excerpt: "A shipping rule for a studio of one.",
    body: "One useful thing is specific enough to use today and opinionated enough to remember tomorrow. It should solve a real problem, have a point of view, and leave the rest of the roadmap alone until the signal is clear.",
  },
  {
    type: "RESEARCH — 14.08.26",
    title: "When AI stops feeling like AI.",
    excerpt: "Early observations from Capture & SCTM.",
    body: "The magic is not in making systems speak more. It is in making them understand when language is unnecessary. Capture and SCTM are running experiments around memory, ambient context, and the dignity of not being interrupted.",
  },
];

const LOOPS_FORM_ACTION = "https://app.loops.so/api/newsletter-form/cmatylqt31ghsxb0izxxyerf0";

function StudioWaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      toast("Please enter a valid email address.");
      return;
    }

    // Rate limiting check: 60s cooldown per Loops instructions
    const now = Date.now();
    const previousTimestamp = localStorage.getItem("loops-form-timestamp");
    if (previousTimestamp && Number(previousTimestamp) + 60000 > now) {
      setStatus("error");
      setErrorMessage("Too many signups, please try again in a little while");
      return;
    }
    localStorage.setItem("loops-form-timestamp", String(now));

    setStatus("loading");
    playClick();

    let loopSuccess = false;
    let localSuccess = false;

    // 1. Submit directly to Loops endpoint with urlencoded form
    try {
      const formBody = "userGroup=&mailingLists=&email=" + encodeURIComponent(cleanEmail);
      const res = await fetch(LOOPS_FORM_ACTION, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formBody,
      });
      if (res.ok) {
        loopSuccess = true;
      }
    } catch (err) {
      console.warn("Client Loops fetch failed or blocked by CORS/Adblocker:", err);
    }

    // 2. Submit to Quiet Studio server: stores in data/waitlist.json, logs alert to glexionstriker@gmail.com, and serves as server-side backup forwarder to Loops
    try {
      const localRes = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          source: "First Page Hero Waitlist",
          ownerNotification: "glexionstriker@gmail.com",
        }),
      });
      if (localRes.ok) {
        localSuccess = true;
      }
    } catch (err) {
      console.error("Local waitlist API error:", err);
    }

    if (loopSuccess || localSuccess) {
      setStatus("success");
      toast("You're on the waitlist! We'll be in touch.");
    } else {
      setStatus("error");
      setErrorMessage("Oops! Something went wrong, please try again");
      localStorage.setItem("loops-form-timestamp", "");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setEmail("");
    setErrorMessage("");
  };

  if (status === "success") {
    return (
      <div className="hero-waitlist-success-badge">
        <div className="waitlist-success-icon">
          <Check size={16} />
        </div>
        <div className="waitlist-success-text">
          <strong>You're on the waitlist!</strong>
          <span>We'll email updates and early access invites directly to your inbox.</span>
        </div>
        <button type="button" onClick={handleReset} className="waitlist-back-btn">
          Add another &rarr;
        </button>
      </div>
    );
  }

  return (
    <div className="hero-waitlist-container">
      <form className={`hero-waitlist-form ${status === "loading" ? "is-loading" : ""}`} onSubmit={handleSubmit}>
        <div className="hero-waitlist-input-wrap">
          <Mail size={16} className="hero-waitlist-icon" />
          <input
            type="email"
            className="hero-waitlist-input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={status === "loading"}
            aria-label="Join the Quiet Studio Waitlist"
          />
        </div>
        <button
          type="submit"
          className="hero-waitlist-submit-btn"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              <LoaderCircle size={15} className="spin" />
              <span>Joining...</span>
            </>
          ) : (
            <>
              <span>Join Waitlist</span>
              <ArrowRight size={14} />
            </>
          )}
        </button>
      </form>
      {status === "error" && (
        <div className="hero-waitlist-error">
          <span>{errorMessage}</span>
          <button type="button" onClick={handleReset} className="waitlist-try-again-btn">
            Try again
          </button>
        </div>
      )}
      <div className="hero-waitlist-sub-micro">
        <span className="dot-pulse" />
        <span>Get studio updates, early access to apps, and labs research. No spam.</span>
      </div>
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const cleanEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      toast("Enter a valid email address to subscribe.");
      return;
    }
    setState("loading");

    // Submit to Loops
    try {
      await fetch(LOOPS_FORM_ACTION, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "userGroup=&mailingLists=&email=" + encodeURIComponent(cleanEmail),
      });
    } catch {
      /* ignore client-side CORS errors */
    }

    try {
      await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, source: "Home Footer Newsletter", target: "glexionstriker@gmail.com" }),
      });
    } catch {
      /* fallback graceful handler */
    }
    setState("done");
    toast("You’re on the list! Welcome to the quiet.");
  };

  if (state === "done") {
    return (
      <div className="newsletter-success success-pop">
        <Check size={15} /> You’re on the list.
      </div>
    );
  }

  return (
    <form className={`newsletter-form ${state === "loading" ? "is-loading" : ""}`} onSubmit={submit}>
      <Mail size={15} />
      <input
        aria-label="Email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="your@email.com"
        type="email"
        disabled={state === "loading"}
      />
      <button aria-label="Subscribe" type="submit" disabled={state === "loading"}>
        {state === "loading" ? <LoaderCircle className="spin" size={15} /> : <ArrowUpRight size={16} />}
      </button>
    </form>
  );
}

export default function Home({
  mode = "human",
  onModeChange,
  defaultSection,
  onOpenContact,
}: {
  mode?: "human" | "agent";
  onModeChange?: (m: "human" | "agent") => void;
  defaultSection?: string;
  onOpenContact?: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState<AppCategoryOrAll>("all");
  const [query, setQuery] = useState("");
  const [openNote, setOpenNote] = useState<number | null>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : false
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!defaultSection || typeof window === "undefined") return;
    const timer = setTimeout(() => {
      const target = document.getElementById(defaultSection);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top - 80, behavior: "smooth" });
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [defaultSection]);

  // Filter applications across categories with search support
  const displayApps = useMemo(
    () =>
      appProducts.filter((product) => {
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        const matchesQuery =
          !query ||
          `${product.name} ${product.oneLiner} ${product.description} ${product.tags.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [activeCategory, query]
  );

  const cardSwapItems: CardSwapItem[] = useMemo(() => {
    return products
      .filter((p) => Boolean(p.image))
      .map((p) => ({
        title: p.name,
        image: p.image,
        category: getCategoryLabel(p.category),
        oneLiner: p.oneLiner,
        slug: p.slug,
        alt: p.name,
        icon: (
          <span style={{ color: "var(--orange, #ff5a1f)", display: "flex", alignItems: "center" }}>
            {p.category === "flagship" ? <Globe size={13} /> : p.category === "open-source" ? <Github size={13} /> : <Layers size={13} />}
          </span>
        ),
      }));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Refresh ScrollTrigger when DOM layout switches modes
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const ctx = gsap.context(() => {
      // 1. Manifesto Parallax Scrub (kinetic text & rule reveal)
      if (document.querySelector(".manifesto-section")) {
        gsap.fromTo(
          ".manifesto-section .old-hero-text-block",
          { opacity: 0.2, y: 50 },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: {
              trigger: ".manifesto-section",
              start: "top 85%",
              end: "top 45%",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".manifesto-lead",
          { y: 40, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            scrollTrigger: {
              trigger: ".manifesto-layout",
              start: "top 85%",
              end: "center center",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".manifesto-statement > p",
          { y: 35, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".manifesto-statement",
              start: "top 80%",
              end: "center 50%",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".manifesto-rule",
          { scaleX: 0, transformOrigin: "left" },
          {
            scaleX: 1,
            scrollTrigger: {
              trigger: ".manifesto-statement",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 1,
            },
          }
        );
      }

      // 2. Models Showcase 3D Angle Glide
      if (document.querySelector(".model-showcase-card")) {
        gsap.utils.toArray<HTMLElement>(".model-showcase-card").forEach((card, i) => {
          const angle = i === 0 ? -4 : i === 2 ? 4 : 0;
          gsap.fromTo(
            card,
            { y: 60, rotateY: angle, opacity: 0.3 },
            {
              y: 0,
              rotateY: 0,
              opacity: 1,
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                end: "top 45%",
                scrub: 1,
              },
            }
          );
        });
      }

      // 3. Product & Note Cards stay crisp and 100% opaque (no scrubbed opacity fade)

      // 5. Closing Studio Ring Kinetic Rotation Scrub
      if (document.querySelector(".closing-ring")) {
        gsap.to(".closing-ring", {
          rotate: 240,
          scale: 1.35,
          scrollTrigger: {
            trigger: ".closing-section",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1,
          },
        });
      }
    }, homeRef);

    // Dynamic 3D magnetic tilt & cursor spotlight on cards
    const handleCardPointerMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest(".product-card, .model-showcase-card, .note-card") as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    };

    const handleCardPointerLeave = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest(".product-card, .model-showcase-card, .note-card") as HTMLElement | null;
      if (!card) return;
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    };

    document.addEventListener("mousemove", handleCardPointerMove, { passive: true });
    document.addEventListener("mouseout", handleCardPointerLeave, { passive: true });

    return () => {
      clearTimeout(timer);
      ctx.revert();
      document.removeEventListener("mousemove", handleCardPointerMove);
      document.removeEventListener("mouseout", handleCardPointerLeave);
    };
  }, [mode]);

  if (mode === "agent") {
    return (
      <div className="agency-wrapper" ref={homeRef}>
        <AgencySection onSwitchToProducts={() => onModeChange?.("human")} onOpenContact={onOpenContact} />
      </div>
    );
  }

  return (
    <div className="home-page" ref={homeRef}>
      {mode === "human" ? (
        /* =========================================================================
           HUMAN MODE: SPATIAL HERO (STUDIO MANIFESTO), OPEN CORE APPS & ESSAYS
           Tactile floating widgets, QuietStudio manifesto content, and local-first software
           ========================================================================= */
        <>
          {/* Spatial Prioritize-Inspired Hero with Studio Manifesto Content */}
          <section className="human-spatial-canvas" id="overview">
            {/* Interactive FluxLines Background from React Bits */}
            <div className="hero-flux-backdrop" aria-hidden="true">
              <FluxLines
                colors={
                  isDark
                    ? ["#ff5a1f", "#ff844b", "#ffffff", "#fb923c"]
                    : ["#ff5a1f", "#3f3f46", "#ea580c", "#71717a"]
                }
                dpr={1}
                glow={2}
                rimWidth={0.2}
                lineWidth={1}
                speed={0.45}
                scale={1.5}
                turbulence={0.9}
                fluidity={0.12}
                flowDirection="down"
                mouseInteraction
                clickSwirl
                lightMode={!isDark}
                transparent
                opacity={isDark ? 0.9 : 0.65}
              />
            </div>

            {/* Top-Left Floating Post-It Sticky Note */}
            <div className="floating-widget-note" aria-hidden="true">
              <div className="pin-dot" />
              <p>
                The best technology doesn’t ask to be noticed. It becomes a quiet extension of what you were already trying to do.
              </p>
            </div>

            {/* Mid-Left Floating Widget: Interactive Strands Glass Orb from React Bits */}
            <div className="floating-widget-strands" aria-label="Interactive Strands Glass Orb" title="Click or hover to stir strands">
              <Strands
                colors={["#ff5a1f", "#ff7849", "#ffa07a", "#fff4ed", "#38bdf8", "#2563eb", "#1d4ed8"]}
                glass={true}
                glassSize={1.05}
                energy={0.7}
                maxDevicePixelRatio={1}
                interactive
                clickPulse
                lightMode={!isDark}
              />
            </div>

            {/* Top-Right Floating Widget: Interactive ElectricLogo from React Bits */}
            <div className="floating-widget-electric" aria-label="Zen AI Electric Runtime">
              <div className="electric-widget-header">
                <div className="electric-widget-title">
                  <span className="electric-live-dot" />
                  <span>Zen AI Runtime</span>
                </div>
                <span className="electric-tag-pill">QUANTIZED</span>
              </div>
              <div className="electric-logo-canvas-wrap">
                <ElectricLogo
                  color={isDark ? "#ffffff" : "#ff5a1f"}
                  glowColor={isDark ? "#ff5a1f" : "#ff7849"}
                  scale={0.75}
                  strands={4}
                  bend={0.6}
                  crackle={1.5}
                  arcs={1}
                  speed={2.2}
                  interactive
                  theme={isDark ? "dark" : "light"}
                />
              </div>
            </div>

            {/* Center Hero Content (Quiet Studio Manifesto Content) */}
            <div className="human-hero-brand-badge">
              <span className="brand-dot" />
            </div>

            <h1 className="human-hero-headline-prioritize">
              Technology should
              <span className="headline-light-line">get out of your way</span>
            </h1>

            <p className="human-hero-sub-prioritize">
              Quiet Studio is a one-person product studio exploring open-core apps, local-first computing, and tools
              that make the complex feel calm—without dashboards or productivity theatre.
            </p>

            <div className="human-hero-cta-group">
              <a
                href="#apps"
                className="human-hero-cta-btn"
                onClick={(e) => {
                  e.preventDefault();
                  playClick();
                  document.getElementById("apps")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Explore Open Core Apps</span>
                <ArrowRight size={14} />
              </a>
              <Link
                href="/thesis"
                className="human-hero-secondary-btn"
                onClick={() => playClick()}
              >
                <span>Read Studio Thesis</span>
                <ArrowUpRight size={13} />
              </Link>
              {onModeChange && (
                <button
                  type="button"
                  className="human-hero-secondary-btn"
                  onClick={() => {
                    playClick();
                    onModeChange("agent");
                  }}
                  title="Switch to Quiet Studio Agency: Dedicated Design & Engineering Sprints"
                >
                  <Sparkles size={13} />
                  <span>Agency ↗</span>
                </button>
              )}
            </div>

            {/* Bottom-Left Floating Widget: Interactive HalftoneReveal from React Bits */}
            <div className="floating-widget-halftone" aria-label="Interactive Halftone Reveal">
              <div className="halftone-widget-header">
                <div className="halftone-widget-title">
                  <span className="halftone-indicator-dot" />
                  <span>Halftone Reveal</span>
                </div>
                <span className="halftone-tag-pill">SCREEN // 60°</span>
              </div>
              <div className="halftone-canvas-wrap">
                <HalftoneReveal
                  src="https://images.unsplash.com/photo-1693250707557-a846a014b321?q=80&w=1400&auto=format&fit=crop"
                  mode="mono"
                  shape="ellipse"
                  cellSize={7}
                  angle={60}
                  inkColor={isDark ? "#f4f1ea" : "#141413"}
                  paperColor={isDark ? "#120f17" : "#faf9f5"}
                  revealRadius={140}
                  roughness={0.7}
                  clickBurst
                />
              </div>
            </div>

            {/* Bottom-Right Floating Sync Widget */}
            <div className="floating-widget-sync" aria-hidden="true">
              <div className="sync-header">Open Core Stack</div>
              <div className="sync-icon-row">
                <div className="sync-app-box" title="Rust Inference">
                  <Terminal size={18} />
                </div>
                <div className="sync-app-box" title="Local Intelligence">
                  <Cpu size={18} />
                </div>
                <div className="sync-app-box" title="Zero Telemetry">
                  <Zap size={18} />
                </div>
              </div>
            </div>
          </section>

          {/* Seamless Overlapping Ribbon: Interactive TextLoop from React Bits */}
          <div className="hero-textloop-bridge" aria-label="QuietStudio Labs Ribbon">
            <TextLoop
              text="QuietStudio ✦ Labs"
              shape="line"
              speed={120}
              direction="forward"
              separator="✦"
              curviness={90}
              tilt={0}
              fontSize={40}
              fontWeight={800}
              letterSpacing={1}
              uppercase
              ribbon
              ribbonColor="#ff5a36"
              ribbonWidth={76}
              edgeFade={0}
              cross
              crossAngle={14}
              draggable
              scrollBoost={0}
              outline={false}
              pauseOnHover
              color="#120f17"
              crossColor={isDark ? "#222220" : "#000000"}
            />
          </div>

          {/* Section 1: Applications & Software */}
          <section
            className="products-section"
            id="apps"
            style={{ padding: "7vw 9.2vw", background: "var(--background)" }}
          >
            <div className="section-heading compact-heading">
              <div>
                <div className="section-marker" style={{ color: "var(--orange)" }}>
                  [ 01 — APPLICATIONS &amp; SOFTWARE ]
                </div>
                <h2>
                  Things in
                  <br />
                  <em>motion.</em>
                </h2>
                <p className="section-description" style={{ marginTop: "12px", color: "var(--muted-ink)", maxWidth: "540px" }}>
                  Web, macOS, and mobile apps built for zero friction, local-first privacy, and continuous flow—including early access waitlists for Piko and Capture Mobile.
                </p>
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                <a
                  href="https://github.com/AbhiKrish07"
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button"
                >
                  Browse All on GitHub <Github size={14} />
                </a>
              </div>
            </div>

            {/* Category Filter Tabs (Apps Only) */}
            <div className="category-tabs" style={{ marginTop: "3.5vw" }}>
              {appFilterCategories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-tab ${activeCategory === cat.id ? "active" : ""}`}
                  onClick={() => {
                    playClick();
                    setActiveCategory(cat.id);
                  }}
                  aria-pressed={activeCategory === cat.id}
                >
                  <span className="tab-number">{cat.count}</span>
                  <span>{cat.label}</span>
                  <ArrowRight size={14} className="tab-arrow" />
                </button>
              ))}
            </div>

            {/* Seamless 3D Stacked Card Deck (React Bits CardSwap) - Native Canvas, No AI Container */}
            <div
              style={{
                width: "100%",
                height: "410px",
                position: "relative",
                margin: "48px 0 56px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <CardSwap
                width={480}
                height={330}
                cardDistance={60}
                verticalDistance={52}
                depth={90}
                skewAmount={5}
                visibleCards={4}
                delay={3800}
                autoplay={true}
                pauseOnHover={true}
                draggable={true}
                speed={1}
                bounce={0.35}
                parallax={0.5}
                hoverSpread={0.14}
                dim={0.52}
                cardRadius={16}
                theme="dark"
                onCardClick={() => {
                  playClick();
                }}
              >
                {appProducts.map((app) => (
                  <Card key={app.slug}>
                    <div className="card-swap-item" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                      <div className="card-swap-head">
                        <span className="card-swap-icon" style={{ color: "var(--orange, #ff5a1f)", display: "flex", alignItems: "center" }}>
                          <Globe size={13} />
                        </span>
                        <span className="card-swap-title">{app.name}</span>
                        <span
                          style={{
                            marginLeft: "auto",
                            fontSize: "10.5px",
                            fontFamily: "'DM Mono', monospace",
                            color: app.slug === "piko" ? "#3FB2FF" : "var(--orange, #ff5a1f)",
                            letterSpacing: "0.04em",
                            textTransform: "uppercase",
                          }}
                        >
                          {app.status}
                        </span>
                      </div>
                      {app.image ? (
                        <div className="card-swap-media" style={{ flex: 1 }}>
                          <img src={app.image} alt={app.name} draggable={false} />
                        </div>
                      ) : (
                        <div style={{ flex: 1, width: "100%", height: "100%", display: "flex", overflow: "hidden", borderRadius: "10px" }}>
                          <ProductVisual product={app} compact />
                        </div>
                      )}
                      <div
                        style={{
                          padding: "8px 8px 4px",
                          fontSize: "12px",
                          lineHeight: "1.4",
                          color: "rgba(255, 255, 255, 0.72)",
                          fontFamily: "'Cabinet Grotesk', sans-serif",
                        }}
                      >
                        {app.oneLiner}
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>

            <div className="product-grid" style={{ marginTop: "28px" }}>
              {displayApps.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  featured={false}
                />
              ))}
            </div>
          </section>

          {/* Section 2: Research Concepts & AI Systems */}
          <section
            className="products-section"
            id="research-concepts"
            style={{ padding: "7vw 9.2vw", background: "var(--card)", borderTop: "1px solid var(--line)" }}
          >
            <div className="section-heading compact-heading">
              <div>
                <div className="section-marker" style={{ color: "var(--orange)" }}>
                  [ 02 — RESEARCH CONCEPTS &amp; AI SYSTEMS ]
                </div>
                <h2>
                  Research
                  <br />
                  <em>concepts &amp; AI.</em>
                </h2>
                <p className="section-description" style={{ marginTop: "12px", color: "var(--muted-ink)", maxWidth: "540px" }}>
                  Independent AI memory architectures, quantum anomaly telemetry, and deterministic safety engines.
                </p>
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                <Link href="/research" className="outline-button">
                  View Research Lab <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="product-grid" style={{ marginTop: "3.5vw" }}>
              {researchProducts.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  featured={false}
                />
              ))}
            </div>
          </section>

          {/* Section 3: Blog & Research Journal */}
          <section className="notes-section" id="notes" style={{ padding: "7vw 9.2vw", background: "var(--background)", borderTop: "1px solid var(--line)" }}>
            <div className="section-heading compact-heading">
              <div>
                <div className="section-marker">[ 03 — THE RESEARCH JOURNAL &amp; BLOG ]</div>
                <h2>
                  Thinking
                  <br />
                  <em>out loud.</em>
                </h2>
                <p className="section-description">
                  In-depth essays and working notes on making AI a proactive life partner, building domain-vertical models, and the craft of calm software.
                </p>
                <div style={{ marginTop: "18px" }}>
                  <Link href="/blog" className="primary-button" style={{ padding: "10px 18px", fontSize: "11px" }}>
                    <span>Browse All Blog Essays</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
              <div className="newsletter-box">
                <span>Subscribe to Essays</span>
                <NewsletterForm />
              </div>
            </div>

            <div className="notes-grid" style={{ marginTop: "4vw" }}>
              {BLOG_POSTS.slice(0, 3).map((post, index) => (
                <article
                  className={`note-card ${index === 0 ? "note-featured" : ""} ${index === 2 ? "note-dark" : ""}`}
                  key={post.slug}
                >
                  <span className="note-type">{post.category} — {post.date}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "16px" }}>
                    <span style={{ font: "500 10px 'DM Mono', monospace", color: "var(--muted-ink)", textTransform: "uppercase" }}>
                      {post.readTime}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="note-read"
                    >
                      Read full essay <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Section 3: Theoretical Foundations */}
          <section className="research-preview-section" id="foundations" style={{ padding: "7vw 9.2vw", background: "var(--card)", borderTop: "1px solid var(--line)" }}>
            <div className="section-heading compact-heading">
              <div>
                <div className="section-marker">[ 04 — THEORETICAL FOUNDATIONS &amp; RESEARCH ]</div>
                <h2>
                  Theoretical
                  <br />
                  <em>foundations.</em>
                </h2>
                <p className="section-description">
                  Peer-reviewed whitepapers and open-access published research on Sparse Confident Tensor Memory and discrete authority gating.
                </p>
              </div>
              <Link href="/research" className="outline-button">
                View All Research <ArrowUpRight size={14} />
              </Link>
            </div>

            {/* Published SCTM Research Paper (Zenodo Record 24623646) */}
            <div className="research-preview-card" style={{ marginTop: "4vw", borderColor: "rgba(255, 90, 31, 0.35)", background: "radial-gradient(ellipse 70% 50% at 90% 50%, rgba(255, 90, 31, 0.12) 0%, transparent 70%), var(--card)" }}>
              <div className="research-preview-index" style={{ color: "var(--orange)" }}>01 / SCTM</div>
              <div className="research-preview-copy">
                <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", marginBottom: "8px" }}>
                  <span className="meta-label" style={{ color: "var(--orange)", fontWeight: 700 }}>
                    PUBLISHED RESEARCH PAPER • ZENODO
                  </span>
                  <span style={{ font: "500 10px 'DM Mono', monospace", color: "var(--muted-ink)", border: "1px solid var(--line)", padding: "2px 8px", borderRadius: "4px" }}>
                    DOI: 10.5281/zenodo.24623646
                  </span>
                </div>
                <h3>Sparse Confident Tensor Memory (SCTM): Solving Retrieval Drift in Autonomous AI</h3>
                <p>
                  A mathematical formulation for attention gating that suppresses distractor tokens prior to key-value cache commitment. Eliminates retrieval drift and attention degradation in multi-turn agent systems.
                </p>
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "18px" }}>
                  <a
                    href="https://zenodo.org/records/24623646"
                    target="_blank"
                    rel="noreferrer"
                    className="primary-button"
                    style={{ padding: "10px 18px", fontSize: "11px", display: "inline-flex", alignItems: "center", gap: "8px" }}
                  >
                    <span>Read Zenodo Publication (DOI)</span> <ArrowUpRight size={13} />
                  </a>
                  <Link
                    href="/research/sctm-memory-architecture"
                    className="outline-button"
                    style={{ padding: "10px 18px", fontSize: "11px", display: "inline-flex", alignItems: "center", gap: "8px" }}
                  >
                    <span>Architecture Whitepaper &amp; Simulator</span> <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
              <div className="research-preview-art">
                <div className="research-orbit" />
                <div className="research-orbit orbit-b" />
                <span>
                  SCTM<span>.</span>
                </span>
              </div>
            </div>

            <div className="research-preview-card" style={{ marginTop: "24px" }}>
              <div className="research-preview-index">02 / GATING</div>
              <div className="research-preview-copy">
                <span className="meta-label">ZERO-TRUST SYSTEMS WHITEPAPER</span>
                <h3>Discrete Authority Gating for Proactive Agents</h3>
                <p>
                  A deterministic capability-token runtime enforcing sub-millisecond local cryptographic proofs before ambient agent intents can mutate user environments.
                </p>
                <Link href="/research/discrete-authority-gating" className="note-read">
                  Read Full Paper <ArrowRight size={14} />
                </Link>
              </div>
              <div className="research-preview-art">
                <div className="research-orbit" />
                <div className="research-orbit orbit-b" />
                <span>
                  GATE<span>.</span>
                </span>
              </div>
            </div>
          </section>

          {/* =========================================================================
              CLOSING STUDIO FOOTER (PRODUCTS MODE ONLY)
              ========================================================================= */}
          <section className="closing-section">
            <div className="closing-ring" />
            <p className="eyebrow">If this sounds like your kind of quiet</p>
            <h2>
              Let’s make
              <br />
              <em>something useful.</em>
            </h2>
            <div className="closing-waitlist-wrap">
              <StudioWaitlistForm />
            </div>
            <button
              type="button"
              className="primary-button"
              onClick={() => {
                playClick();
                if (onOpenContact) {
                  onOpenContact();
                } else {
                  window.location.href = "mailto:hello@thequietstudio.space";
                }
              }}
            >
              Message the studio <ArrowUpRight size={16} />
            </button>
          </section>
        </>
      ) : (
        /* =========================================================================
           AGENCY SPRINT EXPERIENCE (DEDICATED STUDIO DESIGN & ENGINEERING SQUAD)
           ========================================================================= */
        <AgencySection onSwitchToProducts={() => onModeChange?.("human")} onOpenContact={onOpenContact} />
      )}
    </div>
  );
}

export { ProductVisual };
