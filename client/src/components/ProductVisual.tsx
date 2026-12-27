import { type Product } from "@/lib/products";

export function ProductVisual({ product, compact = false }: { product: Product; compact?: boolean }) {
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
