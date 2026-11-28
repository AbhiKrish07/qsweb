import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Route, Switch, useLocation } from "wouter";
import { ArrowRight, ArrowUpRight, ChevronDown, Github, Menu, Moon, Search, Sun, Volume2, VolumeX, X } from "lucide-react";
import { Toaster } from "sonner";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import NotFound from "./pages/NotFound";
import Research, { ResearchArticle } from "./pages/Research";
import About from "./pages/About";
import Notes, { NotesIssue } from "./pages/Notes";
import Thesis from "./pages/Thesis";
import Templates from "./pages/Templates";
import Changelog from "./pages/Changelog";
import System from "./pages/System";
import Models from "./pages/Models";
import ServicePage from "./pages/ServicePage";
import CommandPalette from "./components/CommandPalette";
import ContactModal from "./components/ContactModal";
import GooeyNav, { GooeyNavItem } from "./components/GooeyNav";
import Dock, { DockItemData } from "./components/Dock";
import CursorTrail from "./components/CursorTrail";
import {
  Sparkles,
  Layers,
  Eye,
  BookOpen,
  Cpu,
  ShieldCheck,
  FolderGit2,
  Mail,
  GraduationCap,
  LayoutTemplate,
  Newspaper,
} from "lucide-react";
import { isSoundEnabled, toggleSound, playClick } from "./lib/sound";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    if (window.location.hash) return;
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return null;
}

const MEGA_MENUS = {
  services: {
    lead: "Four practices, one",
    leadHighlight: "studio",
    allLink: { text: "All practices", href: "/#expertises" },
    items: [
      {
        title: "Product Strategy & Design",
        desc: "PRDs, UX/UI, wireframes, interaction design, token systems & prototypes.",
        href: "/services/product-strategy-design",
        shape: "sceau",
        color: "#b4a0e5",
      },
      {
        title: "Software & Product Engineering",
        desc: "Full-stack Next.js 15, TypeScript, PostgreSQL, low-latency APIs & dashboards.",
        href: "/services/software-product-engineering",
        shape: "fleur",
        color: "#ff5a1f",
      },
      {
        title: "Applied AI & Intelligent Systems",
        desc: "RAG architectures, multi-agent workflows, quantized edge inference & pipelines.",
        href: "/services/applied-ai-intelligent-systems",
        shape: "etoile-huit",
        color: "#eab308",
      },
      {
        title: "Brand, Experience & Launch",
        desc: "Product positioning, design systems, narrative, landing pages & conversion.",
        href: "/services/brand-experience-launch",
        shape: "trefle",
        color: "#22c55e",
      },
    ],
  },
  work: {
    lead: "Living brand systems built to",
    leadHighlight: "move",
    allLink: { text: "All Selected Work", href: "/#realisations" },
    items: [
      {
        title: "Capture Engine",
        desc: "Thought, without the tax. Ambient context capture with zero friction.",
        href: "/products/capture",
        shape: "sceau",
        color: "#ff5a1f",
      },
      {
        title: "LearnLoop Platform",
        desc: "Cognitive feedback loops turning curiosity into durable knowledge.",
        href: "/products/learnloop",
        shape: "fleur",
        color: "#ff5a1f",
      },
      {
        title: "SCTM Tensor Memory",
        desc: "Sparse Confident Tensor Memory with Isotropic Whitening for LLMs.",
        href: "/products/sctm",
        shape: "eclat",
        color: "#ff5a1f",
      },
      {
        title: "Capture Desktop",
        desc: "Ambient screen context and intent capture built for macOS.",
        href: "/products/capture",
        shape: "soleil",
        color: "#ff5a1f",
      },
      {
        title: "Q-UPI Quantum",
        desc: "Quantum computing algorithms for real-time banking and fraud telemetry.",
        href: "/products/quantum",
        shape: "etoile-dix",
        color: "#ff5a1f",
      },
    ],
  },
  about: {
    lead: "Quiet Studio, that's",
    leadHighlight: "us",
    allLink: { text: "About the studio", href: "/about" },
    items: [
      {
        title: "Studio Philosophy",
        desc: "Good products begin with good questions: Strategy, Design, Engineering & AI.",
        href: "/#agence",
        shape: "fleur",
        color: "#ff5a1f",
      },
      {
        title: "The Autonomous Squad",
        desc: "Dedicated senior squads shipping high-velocity product sprints.",
        href: "/about",
        shape: "etoile-quatre",
        color: "#a855f7",
      },
      {
        title: "The Method & Principles",
        desc: "6-stage product lifecycle: Discover, Define, Design, Engineer, Validate, Launch.",
        href: "/thesis",
        shape: "trefle",
        color: "#22c55e",
      },
      {
        title: "Frequently Asked Questions",
        desc: "Answers about product sprints, technology stacks, IP ownership & collaboration.",
        href: "/#faq",
        shape: "soleil",
        color: "#eab308",
      },
    ],
  },
};

function Header({
  dark,
  onToggle,
  onOpenCommand,
  onOpenContact,
  studioMode,
  onStudioModeChange,
}: {
  dark: boolean;
  onToggle: () => void;
  onOpenCommand: () => void;
  onOpenContact: () => void;
  studioMode: "human" | "agent";
  onStudioModeChange: (mode: "human" | "agent") => void;
}) {
  const [location, setLocation] = useLocation();
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"services" | "work" | "about" | null>(null);
  const dropdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isProduct = location.startsWith("/products/");

  // Navigation active tabs & sliding orange highlight pill state
  const [activeProductsKey, setActiveProductsKey] = useState<string>("apps");
  const [activeAgencyKey, setActiveAgencyKey] = useState<string>("services");

  // Sync active key with route/hash
  useEffect(() => {
    if (location.startsWith("/blog") || location.startsWith("/notes")) {
      setActiveProductsKey("blog");
      setActiveAgencyKey("news");
    } else if (location.startsWith("/research") || location.startsWith("/foundations")) {
      setActiveProductsKey("foundations");
    } else if (location.startsWith("/about") || location.startsWith("/thesis")) {
      setActiveProductsKey("about");
      setActiveAgencyKey("about");
    } else if (location.startsWith("/services")) {
      setActiveAgencyKey("services");
    } else if (location === "/") {
      if (studioMode === "human") {
        setActiveProductsKey("apps");
      }
    }
  }, [location, studioMode, onStudioModeChange]);

  const gooeyItems: GooeyNavItem[] = useMemo(() => {
    if (studioMode === "human") {
      return [
        {
          label: "Open Core Apps",
          href: "/#apps",
          onClick: () => {
            setActiveProductsKey("apps");
            handleNavClick("/#apps");
          },
        },
        {
          label: "Blog & Notes",
          href: "/blog",
          onClick: () => {
            setActiveProductsKey("blog");
            handleNavClick("/blog");
          },
        },
        {
          label: "Foundations",
          href: "/research",
          onClick: () => {
            setActiveProductsKey("foundations");
            handleNavClick("/research");
          },
        },
        {
          label: "About",
          href: "/about",
          onClick: () => {
            setActiveProductsKey("about");
            handleNavClick("/about");
          },
        },
      ];
    } else {
      return [
        {
          label: "Services",
          href: "/#expertises",
          icon: <ChevronDown size={11} className="capsule-chevron" />,
          iconPosition: "end",
          onMouseEnter: () => handleDropdownEnter("services"),
          onClick: () => {
            setActiveAgencyKey("services");
            handleNavClick("/#expertises");
          },
        },
        {
          label: "Work",
          href: "/#realisations",
          icon: <ChevronDown size={11} className="capsule-chevron" />,
          iconPosition: "end",
          onMouseEnter: () => handleDropdownEnter("work"),
          onClick: () => {
            setActiveAgencyKey("work");
            handleNavClick("/#realisations");
          },
        },
        {
          label: "About",
          href: "/#agence",
          icon: <ChevronDown size={11} className="capsule-chevron" />,
          iconPosition: "end",
          onMouseEnter: () => handleDropdownEnter("about"),
          onClick: () => {
            setActiveAgencyKey("about");
            handleNavClick("/#agence");
          },
        },
        {
          label: "News",
          href: "/blog",
          onClick: () => {
            setActiveAgencyKey("news");
            handleNavClick("/blog");
          },
        },
      ];
    }
  }, [studioMode, location]);

  const activeNavIndex = useMemo(() => {
    if (studioMode === "human") {
      if (location.startsWith("/blog") || location.startsWith("/notes")) return 1;
      if (
        location.startsWith("/research") ||
        location.startsWith("/foundations") ||
        activeProductsKey === "foundations"
      )
        return 2;
      if (location.startsWith("/about") || location.startsWith("/thesis")) return 3;
      return 0; // Open Core Apps
    } else {
      if (location.startsWith("/blog") || location.startsWith("/notes")) return 3;
      if (activeAgencyKey === "work") return 1;
      if (activeAgencyKey === "about" || location.startsWith("/about")) return 2;
      return 0; // Services
    }
  }, [studioMode, location, activeAgencyKey, activeProductsKey]);

  const handleDropdownEnter = (menu: "services" | "work" | "about") => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setActiveDropdown(menu);
  };

  const handleDropdownLeave = () => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
    }
    dropdownTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 240);
  };

  const handleDropdownItemClick = (href: string) => {
    playClick();
    setActiveDropdown(null);
    if (href === "#contact" || href === "/#contact") {
      onOpenContact();
      return;
    }
    handleNavClick(href);
  };

  const handleSoundToggle = () => {
    const nextState = toggleSound();
    setSoundOn(nextState);
  };

  const navLinks =
    studioMode === "human"
      ? [
          { label: "Open Core Apps", href: "/#apps" },
          { label: "Blog & Notes", href: "/blog" },
          { label: "Research", href: "/research" },
          { label: "About", href: "/about" },
        ]
      : [
          { label: "Overview", href: "/#hh" },
          { label: "Services", href: "/#expertises" },
          { label: "Work", href: "/#realisations" },
          { label: "Agency", href: "/#agence" },
          { label: "Impact", href: "/#engagements" },
        ];

  const handleNavClick = (href: string) => {
    playClick();
    setMobileNavOpen(false);

    if (href === "/#foundations" || href === "/foundations" || href === "/research") {
      if (studioMode !== "human") {
        onStudioModeChange("human");
      }
      setActiveProductsKey("foundations");
      setLocation("/research");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href === "/#squad") {
      setLocation("/about");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href === "/#method") {
      setLocation("/thesis");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href === "/#apps" || href === "/#products") {
      if (studioMode !== "human") {
        onStudioModeChange("human");
      }
      if (location !== "/") {
        setLocation("/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Auto-switch studioMode if navigating across mode sections
    if (
      href.startsWith("/#expertises") ||
      href.startsWith("/#realisations") ||
      href.startsWith("/#agence") ||
      href.startsWith("/#faq") ||
      href.startsWith("/#hh")
    ) {
      if (studioMode !== "agent") {
        onStudioModeChange("agent");
      }
    } else if (href.startsWith("/#apps") || href.startsWith("/#foundations")) {
      if (studioMode !== "human") {
        onStudioModeChange("human");
      }
    }

    if (href === "/models" || href === "/#models") {
      setLocation("/models");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (href.startsWith("/#")) {
      const targetId = href.replace("/#", "");
      const findElement = (id: string) => {
        if (id === "engagements") {
          return document.getElementById("pricing") || document.getElementById("confiance") || document.getElementById("workspace");
        }
        return document.getElementById(id);
      };

      const scrollToTarget = (id: string) => {
        if (id === "overview" || id === "hh") {
          if ((window as any).lenis) {
            (window as any).lenis.scrollTo(0, { duration: 1.2 });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
          return;
        }
        const target = findElement(id);
        if (target) {
          if ((window as any).lenis) {
            (window as any).lenis.scrollTo(target, { offset: -80, duration: 1.2 });
          } else {
            const top = target.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: top - 80, behavior: "smooth" });
          }
        }
      };

      if (location !== "/") {
        setLocation("/");
        setTimeout(() => {
          scrollToTarget(targetId);
        }, 150);
      } else {
        scrollToTarget(targetId);
      }
      return;
    }

    setLocation(href);
  };

  return (
    <>
      <header className="site-header site-header--capsule">
        {/* Three Line Collapsible Menu Icon (Mobile Left) */}
        <button
          className="mobile-menu-toggle"
          onClick={(e) => {
            e.stopPropagation();
            playClick();
            setMobileNavOpen((prev) => !prev);
          }}
          aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
          title="Toggle Navigation Menu"
        >
          {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Floating Rounded Capsule Navigation (Exact Quiet Studio Reference) */}
        <div className="quiet-capsule-bar">
          {/* Brand Logo */}
          <Link
            href="/"
            className="capsule-logo"
            aria-label="Quiet Studio home"
            onClick={() => {
              playClick();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="capsule-logo-dot" />
            <span className="capsule-logo-text">quiet studio</span>
          </Link>

          {/* Studio Mode Switcher: Products vs Agency (Placed right after Logo) */}
          <div className="capsule-mode-toggle" role="group" aria-label="Studio Mode Switcher">
            <button
              type="button"
              className={`capsule-mode-btn ${studioMode === "human" ? "active mode-products" : ""}`}
              onClick={() => {
                playClick();
                onStudioModeChange("human");
                if (location !== "/") {
                  setLocation("/");
                }
              }}
              title="Products: Open Core Apps & Systems"
            >
              <span className="capsule-mode-symbol">✦</span>
              <span>PRODUCTS</span>
            </button>
            <button
              type="button"
              className={`capsule-mode-btn ${studioMode === "agent" ? "active mode-agency" : ""}`}
              onClick={() => {
                playClick();
                onStudioModeChange("agent");
                if (location !== "/") {
                  setLocation("/");
                }
              }}
              title="Agency: Independent Design & Software Studio"
            >
              <span className="capsule-mode-symbol">✱</span>
              <span>AGENCY</span>
            </button>
          </div>

          {/* Nav Links with GooeyNav Particle Animation */}
          <div className="capsule-gooey-nav-wrap" onMouseLeave={handleDropdownLeave}>
            <GooeyNav
              items={gooeyItems}
              activeIndex={activeNavIndex}
              theme={dark ? "dark" : "light"}
              color="#ff5a1f"
              activeTextColor="#ffffff"
              colors={["#ff5a1f", "#ff844b", "#ffa07a"]}
              size="sm"
              frame={false}
              particleCount={14}
              spread={48}
              animationTime={520}
              timeVariance={250}
              gooeyness={0.5}
              wobble={0.45}
              hoverEffect={true}
              onChange={(index) => {
                const item = gooeyItems[index];
                if (item?.onClick) {
                  item.onClick();
                } else if (item?.href) {
                  handleNavClick(item.href);
                }
              }}
            />
          </div>

          {/* Action Controls */}
          <div className="capsule-actions">
            <button className="capsule-icon-btn" onClick={onOpenCommand} title="Search studio (⌘K)">
              <Search size={13} />
            </button>

            <button
              className="capsule-icon-btn"
              onClick={handleSoundToggle}
              title={soundOn ? "Mute studio sound" : "Enable studio sound"}
              aria-label={soundOn ? "Mute studio sound" : "Enable studio sound"}
            >
              {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
            </button>

            <button
              className="capsule-icon-btn"
              onClick={onToggle}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun size={13} /> : <Moon size={13} />}
            </button>
          </div>

          {/* Mega-Menu Dropdown Panel */}
          {activeDropdown && MEGA_MENUS[activeDropdown] && (
            <div
              className="capsule-mega-dropdown"
              onMouseEnter={() => {
                if (dropdownTimerRef.current) {
                  clearTimeout(dropdownTimerRef.current);
                  dropdownTimerRef.current = null;
                }
              }}
              onMouseLeave={handleDropdownLeave}
            >
              <div className="capsule-mega-aside">
                <div>
                  <span className="capsule-mega-kicker">DISCIPLINE OVERVIEW</span>
                  <p className="capsule-mega-lead">
                    {MEGA_MENUS[activeDropdown].lead}{" "}
                    <span className="capsule-mega-highlight">
                      {MEGA_MENUS[activeDropdown].leadHighlight}
                      <span className="capsule-mega-star">✦</span>
                    </span>
                  </p>
                </div>
                <a
                  href={MEGA_MENUS[activeDropdown].allLink.href}
                  className="capsule-mega-all"
                  onClick={(e) => {
                    e.preventDefault();
                    handleDropdownItemClick(MEGA_MENUS[activeDropdown].allLink.href);
                  }}
                >
                  {MEGA_MENUS[activeDropdown].allLink.text}
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="capsule-mega-main">
                {MEGA_MENUS[activeDropdown].items.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="capsule-mega-row"
                    onClick={(e) => {
                      e.preventDefault();
                      handleDropdownItemClick(item.href);
                    }}
                  >
                    <div className="capsule-mega-row-txt">
                      <span className="capsule-mega-row-title">
                        <span
                          className="capsule-glyph"
                          style={{
                            WebkitMaskImage: `url(/assets/img/formes/${item.shape}.svg)`,
                            maskImage: `url(/assets/img/formes/${item.shape}.svg)`,
                            backgroundColor: item.color,
                          }}
                        />
                        {item.title}
                      </span>
                      <span className="capsule-mega-row-desc">{item.desc}</span>
                    </div>
                    <ArrowRight size={14} className="capsule-mega-arrow" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {isProduct && <Link href="/" className="mobile-back">← back to studio</Link>}
      </header>

      {/* Collapsible Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="mobile-nav-drawer-overlay" onClick={() => setMobileNavOpen(false)}>
          <div className="mobile-nav-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-nav-head">
              <span className="section-marker">[ NAVIGATION MENU ]</span>
              <button className="icon-button" onClick={() => setMobileNavOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Mobile Studio Mode Switcher */}
            <div style={{ padding: "16px 0 6px" }}>
              <div className="header-mode-toggle" style={{ width: "100%", justifyContent: "center" }} role="group" aria-label="Mobile Studio Mode Switcher">
                <button
                  type="button"
                  className={`mode-toggle-btn ${studioMode === "human" ? "active" : ""}`}
                  style={{ flex: 1, justifyContent: "center" }}
                  onClick={() => {
                    playClick();
                    onStudioModeChange("human");
                    setMobileNavOpen(false);
                    if (location !== "/") {
                      setLocation("/");
                    }
                  }}
                >
                  <span className="mode-btn-symbol">✦</span>
                  <span>Products</span>
                </button>
                <button
                  type="button"
                  className={`mode-toggle-btn ${studioMode === "agent" ? "active" : ""}`}
                  style={{ flex: 1, justifyContent: "center" }}
                  onClick={() => {
                    playClick();
                    onStudioModeChange("agent");
                    setMobileNavOpen(false);
                    if (location !== "/") {
                      setLocation("/");
                    }
                  }}
                >
                  <span className="mode-btn-symbol">✱</span>
                  <span>Agency</span>
                </button>
              </div>
            </div>

            {/* Mobile Quick Search (⌘K) */}
            <button
              className="mobile-search-trigger"
              onClick={() => {
                setMobileNavOpen(false);
                onOpenCommand();
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                width: "100%",
                padding: "10px 14px",
                margin: "8px 0 6px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "8px",
                color: "rgba(255, 255, 255, 0.7)",
                font: "500 11.5px 'DM Mono', monospace",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <Search size={14} style={{ color: "#ff5a1f" }} />
              <span style={{ flex: 1 }}>Search studio (⌘K)...</span>
              <span style={{ font: "600 9px 'DM Mono', monospace", color: "rgba(255, 255, 255, 0.4)", border: "1px solid rgba(255, 255, 255, 0.15)", padding: "2px 5px", borderRadius: "4px" }}>⌘K</span>
            </button>

            <div className="mobile-nav-links">
              {navLinks.map((link, idx) => {
                const isActive =
                  link.href === "/#products"
                    ? location === "/"
                    : location.startsWith(link.href);
                return (
                  <button
                    key={link.href}
                    className={`mobile-nav-link-btn ${isActive ? "active" : ""}`}
                    onClick={() => handleNavClick(link.href)}
                  >
                    <span className="nav-idx">0{idx + 1}</span>
                    <span className="nav-label">{link.label}</span>
                    {isActive && <span className="active-tag">CURRENT</span>}
                    <ArrowRight size={16} className="nav-arrow" />
                  </button>
                );
              })}
            </div>

            {/* Direct Practices Links */}
            <div style={{ padding: "12px 0 16px", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
              <span style={{ display: "block", font: "700 9.5px 'DM Mono', monospace", color: "#ff5a1f", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
                CORE PRACTICES
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "6px" }}>
                {MEGA_MENUS.services.items.map((srv, idx) => (
                  <a
                    key={idx}
                    href={srv.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileNavOpen(false);
                      setLocation(srv.href);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 12px",
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                      borderRadius: "6px",
                      color: "rgba(255, 255, 255, 0.8)",
                      textDecoration: "none",
                      fontSize: "12.5px",
                      fontWeight: 500,
                    }}
                  >
                    <span>{srv.title}</span>
                    <ArrowRight size={12} style={{ color: "rgba(255, 255, 255, 0.35)" }} />
                  </a>
                ))}
              </div>
            </div>

            <div className="mobile-nav-foot">
              <button className="primary-button" onClick={() => { setMobileNavOpen(false); onOpenContact(); }} style={{ width: "100%", justifyContent: "center" }}>
                Start a conversation <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Footer({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand"><span className="brand-dot" /> quiet studio</div>
          <p className="footer-line">Making the future feel obvious.</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="meta-label">Explore</span>
            <Link href="/" onClick={() => playClick()}>Products</Link>
            <Link href="/thesis" onClick={() => playClick()}>Thesis</Link>
            <Link href="/research" onClick={() => playClick()}>Research</Link>
            <Link href="/templates" onClick={() => playClick()}>Templates</Link>
            <Link href="/changelog" onClick={() => playClick()}>Changelog</Link>
            <Link href="/system" onClick={() => playClick()}>Design System</Link>
            <Link href="/notes" onClick={() => playClick()}>Notes</Link>
            <Link href="/about" onClick={() => playClick()}>About Abhinav</Link>
          </div>
          <div>
            <span className="meta-label">Elsewhere</span>
            <a href="https://github.com/AbhiKrish07" target="_blank" rel="noreferrer">GitHub <Github size={13} /></a>
            <button onClick={onOpenContact} className="footer-contact-link">
              Contact <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 Quiet Studio</span><span>Built slowly. Shipped often.</span><span>India / Everywhere</span></div>
    </footer>
  );
}

function AppShell() {
  const [location, setLocation] = useLocation();
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("quiet-studio-theme");
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true;
  });
  const [commandOpen, setCommandOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [studioMode, setStudioMode] = useState<"human" | "agent">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("quiet-studio-mode");
      if (saved === "human" || saved === "agent") return saved;
      const p = window.location.pathname;
      if (
        p.startsWith("/research") ||
        p.startsWith("/foundations") ||
        p.startsWith("/products")
      ) {
        return "human";
      }
    }
    return "agent";
  });

  const handleStudioModeChange = (nextMode: "human" | "agent") => {
    playClick();
    setStudioMode(nextMode);
    if (typeof window !== "undefined") {
      localStorage.setItem("quiet-studio-mode", nextMode);
      document.documentElement.setAttribute("data-studio-mode", nextMode);
      document.documentElement.classList.add("js", "is-ready", "has-curseur");
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    if (typeof window !== "undefined") {
      localStorage.setItem("quiet-studio-theme", dark ? "dark" : "light");
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.setAttribute("data-studio-mode", studioMode);
  }, [studioMode]);

  useEffect(() => {
    const handleOpenCommand = () => setCommandOpen(true);
    const handleOpenContact = () => setContactOpen(true);
    window.addEventListener("open-command-palette", handleOpenCommand);
    window.addEventListener("open-contact-modal", handleOpenContact);
    return () => {
      window.removeEventListener("open-command-palette", handleOpenCommand);
      window.removeEventListener("open-contact-modal", handleOpenContact);
    };
  }, []);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Initialize Lenis smooth scroll for butter-smooth momentum scrolling
    const lenis = new Lenis({
      lerp: 0.08,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
      infinite: false,
      autoRaf: false,
    });

    (window as any).lenis = lenis;

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis through GSAP's 120fps hardware-synced ticker
    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(500, 33);

    // Global smooth anchor link scrolling
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const elem = document.querySelector(href);
        if (elem) {
          e.preventDefault();
          lenis.scrollTo(elem as HTMLElement, { offset: -70, duration: 1.2 });
        }
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tickerUpdate);
      lenis.destroy();
      delete (window as any).lenis;
    };
  }, []);

  // Universal Scroll Text Animation Engine for Smooth Scroll
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed", "is-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    const observeTargets = () => {
      const selectors = [
        "h1", "h2", "h3", "h4",
        ".head__t", ".head__k", ".head__i",
        ".qs-text-reveal", ".qs-scroll-reveal",
        ".piste__intro h2", ".piste__intro p",
        ".mj__lead", ".mj__phr",
        ".sensee__txt p", ".qs-service-info p",
        ".quiet-sub", ".section-title", ".section-subtitle"
      ].join(", ");

      const els = document.querySelectorAll(selectors);
      els.forEach((el) => {
        if (!el.classList.contains("is-revealed")) {
          el.classList.add("qs-scroll-reveal");
          observer.observe(el);
        }
      });
    };

    observeTargets();
    const t1 = setTimeout(observeTargets, 200);

    return () => {
      clearTimeout(t1);
      observer.disconnect();
    };
  }, [location, studioMode]);

  const isAgencyHome = studioMode === "agent" && location === "/";

  const dockItems: DockItemData[] = useMemo(() => {
    return [
      {
        icon: <Sparkles size={20} color={studioMode === "agent" ? "#ff5a1f" : "currentColor"} />,
        label: "Agency Studio",
        active: studioMode === "agent",
        onClick: () => {
          playClick();
          handleStudioModeChange("agent");
          if (location !== "/") setLocation("/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        menu: [
          {
            label: "About Quiet Studio",
            onClick: () => {
              handleStudioModeChange("agent");
              setLocation("/#agence");
            },
          },
          {
            label: "Core Services",
            onClick: () => {
              handleStudioModeChange("agent");
              setLocation("/#expertises");
            },
          },
          {
            label: "Selected Work (06 Projects)",
            onClick: () => {
              handleStudioModeChange("agent");
              setLocation("/#realisations");
            },
          },
          {
            label: "Creative OS",
            onClick: () => {
              handleStudioModeChange("agent");
              setLocation("/#workspace");
            },
          },
          {
            label: "Transparent Pricing",
            onClick: () => {
              handleStudioModeChange("agent");
              setLocation("/#pricing");
            },
          },
          {
            label: "FAQ",
            onClick: () => {
              handleStudioModeChange("agent");
              setLocation("/#faq");
            },
          },
        ],
      },
      {
        icon: <Layers size={20} color={studioMode === "human" ? "#ff5a1f" : "currentColor"} />,
        label: "Products Mode",
        active: studioMode === "human",
        onClick: () => {
          playClick();
          handleStudioModeChange("human");
          if (location !== "/") setLocation("/");
          setTimeout(() => {
            const el = document.getElementById("apps");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }, 100);
        },
        menu: [
          {
            label: "Things in Motion (#apps)",
            onClick: () => {
              handleStudioModeChange("human");
              setLocation("/#apps");
            },
          },
          {
            label: "System Models & Runtimes",
            onClick: () => setLocation("/models"),
          },
          {
            label: "Research & Systems",
            onClick: () => setLocation("/research"),
          },
        ],
      },
      { separator: true },
      {
        icon: <Eye size={19} />,
        label: "Capture",
        active: location === "/products/capture",
        onClick: () => {
          playClick();
          setLocation("/products/capture");
        },
        menu: [
          {
            label: "View Capture System Rationale",
            onClick: () => setLocation("/products/capture"),
          },
          {
            label: "Open Live Web App ↗",
            onClick: () => window.open("https://capture-beta-two.vercel.app", "_blank"),
          },
          {
            label: "GitHub Source (capturerecursion) ↗",
            onClick: () => window.open("https://github.com/AbhiKrish07/capturerecursion", "_blank"),
          },
        ],
      },
      {
        icon: <BookOpen size={19} />,
        label: "LearnLoop",
        active: location === "/products/learnloop",
        onClick: () => {
          playClick();
          setLocation("/products/learnloop");
        },
        menu: [
          {
            label: "View LearnLoop Architecture",
            onClick: () => setLocation("/products/learnloop"),
          },
          {
            label: "Open Live Web App ↗",
            onClick: () => window.open("https://learnloop-qs.vercel.app", "_blank"),
          },
          {
            label: "GitHub Source (learnloop) ↗",
            onClick: () => window.open("https://github.com/AbhiKrish07/learnloop", "_blank"),
          },
        ],
      },
      {
        icon: <Cpu size={19} />,
        label: "SCTM Research",
        active: location === "/products/sctm",
        onClick: () => {
          playClick();
          setLocation("/products/sctm");
        },
        menu: [
          {
            label: "Read Published Paper (Zenodo DOI) ↗",
            onClick: () => window.open("https://zenodo.org/records/24623646", "_blank"),
          },
          {
            label: "Open Traffic Telemetry Simulator ↗",
            onClick: () => window.open("https://sctm.vercel.app", "_blank"),
          },
          {
            label: "View SCTM System Rationale",
            onClick: () => setLocation("/products/sctm"),
          },
          {
            label: "GitHub Source (SCTM) ↗",
            onClick: () => window.open("https://github.com/AbhiKrish07/SCTM", "_blank"),
          },
        ],
      },
      {
        icon: <ShieldCheck size={19} />,
        label: "Q-UPI Quantum",
        active: location === "/products/quantum",
        onClick: () => {
          playClick();
          setLocation("/products/quantum");
        },
        menu: [
          {
            label: "View IBM Quantum Telemetry",
            onClick: () => setLocation("/products/quantum"),
          },
          {
            label: "Open Live Demo ↗",
            onClick: () => window.open("https://ibmquant.vercel.app", "_blank"),
          },
          {
            label: "GitHub Source (IBMQUANT) ↗",
            onClick: () => window.open("https://github.com/AbhiKrish07/IBMQUANT", "_blank"),
          },
        ],
      },
      {
        icon: <GraduationCap size={19} />,
        label: "Research Paper",
        badge: "DOI",
        active: ["/research", "/foundations"].includes(location),
        onClick: () => {
          playClick();
          window.open("https://zenodo.org/records/24623646", "_blank");
        },
        menu: [
          {
            label: "Read Published Paper (Zenodo DOI) ↗",
            onClick: () => window.open("https://zenodo.org/records/24623646", "_blank"),
          },
          {
            label: "Theoretical Foundations (/research)",
            onClick: () => setLocation("/research"),
          },
          {
            label: "SCTM Tensor Architecture",
            onClick: () => setLocation("/products/sctm"),
          },
          { separator: true },
          {
            label: "Campus QuickSplit (GDG FinTech) ↗",
            onClick: () => setLocation("/products/campus-quicksplit"),
          },
          {
            label: "AutoNav FSD (Safety Net) ↗",
            onClick: () => setLocation("/products/autonav-fsd"),
          },
          {
            label: "All Repositories (@AbhiKrish07) ↗",
            onClick: () => window.open("https://github.com/AbhiKrish07", "_blank"),
          },
        ],
      },
      {
        icon: <LayoutTemplate size={19} />,
        label: "Templates",
        active: location === "/templates",
        onClick: () => {
          playClick();
          setLocation("/templates");
        },
        menu: [
          {
            label: "Browse All Templates (/templates)",
            onClick: () => setLocation("/templates"),
          },
          {
            label: "Next.js 15 Full-Stack Starter",
            onClick: () => setLocation("/templates"),
          },
          {
            label: "Quiet UI Design System & Tokens",
            onClick: () => setLocation("/templates"),
          },
        ],
      },
      {
        icon: <Newspaper size={19} />,
        label: "Blog & Notes",
        active: location.startsWith("/blog") || location.startsWith("/notes"),
        onClick: () => {
          playClick();
          setLocation("/blog");
        },
        menu: [
          {
            label: "The Research Journal & Blog (/blog)",
            onClick: () => setLocation("/blog"),
          },
          {
            label: "Issue #01 — Designing for Silence",
            onClick: () => setLocation("/notes/01-designing-for-silence"),
          },
          {
            label: "Issue #02 — The Context Tax",
            onClick: () => setLocation("/notes/02-the-context-tax"),
          },
          {
            label: "Issue #03 — Discrete Authority & Memory",
            onClick: () => setLocation("/notes/03-discrete-authority-and-memory"),
          },
        ],
      },
      { separator: true },
      {
        icon: <Search size={18} />,
        label: "Search (⌘K)",
        onClick: () => {
          playClick();
          setCommandOpen(true);
        },
      },
      {
        icon: <Mail size={18} />,
        label: "Book Sprint",
        badge: "Open",
        onClick: () => {
          playClick();
          setContactOpen(true);
        },
      },
    ];
  }, [studioMode, location]);

  return (
    <div className={`app-shell ${isAgencyHome ? "agency-shell" : ""}`}>
      <CursorTrail />
      <ScrollToTop />
      <Header
        dark={dark}
        onToggle={() => setDark((value) => !value)}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        studioMode={studioMode}
        onStudioModeChange={handleStudioModeChange}
      />
      <main>
        <div key={`${String(location)}-${studioMode}`} className="page-transition">
          <Switch>
            <Route path="/">{() => <Home mode={studioMode} onModeChange={handleStudioModeChange} onOpenContact={() => setContactOpen(true)} />}</Route>
            <Route path="/contact">
              {() => {
                setTimeout(() => setContactOpen(true), 50);
                return <Home mode={studioMode} onModeChange={handleStudioModeChange} onOpenContact={() => setContactOpen(true)} />;
              }}
            </Route>
            <Route path="/en/contact">
              {() => {
                setTimeout(() => setContactOpen(true), 50);
                return <Home mode={studioMode} onModeChange={handleStudioModeChange} onOpenContact={() => setContactOpen(true)} />;
              }}
            </Route>
            <Route path="/services/:slug">
              {() => <ServicePage onOpenContact={() => setContactOpen(true)} />}
            </Route>
            <Route path="/models" component={Models} />
            <Route path="/products/:slug" component={ProductPage} />
            <Route path="/research" component={Research} />
            <Route path="/research/:slug" component={ResearchArticle} />
            <Route path="/foundations" component={Research} />
            <Route path="/foundations/:slug" component={ResearchArticle} />
            <Route path="/templates" component={Templates} />
            <Route path="/notion-templates" component={Templates} />
            <Route path="/prompt-templates" component={Templates} />
            <Route path="/coding-assets" component={Templates} />
            <Route path="/changelog" component={Changelog} />
            <Route path="/system" component={System} />
            <Route path="/blog" component={Notes} />
            <Route path="/blog/:slug" component={NotesIssue} />
            <Route path="/notes" component={Notes} />
            <Route path="/notes/:slug" component={NotesIssue} />
            <Route path="/about" component={About} />
            <Route path="/thesis" component={Thesis} />
            <Route path="/404" component={NotFound} />
            <Route component={NotFound} />
          </Switch>
        </div>
      </main>

      {!isAgencyHome && <Footer onOpenContact={() => setContactOpen(true)} />}

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Floating Bottom Quick-Travel Dock (React Bits Component) */}
      <div
        className="quiet-dock-portal"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: "92px",
          pointerEvents: "none",
          zIndex: 9995,
        }}
      >
        <Dock
          items={dockItems}
          position="bottom"
          theme={dark ? "dark" : "light"}
          baseItemSize={44}
          magnification={64}
          panelHeight={60}
          gap={8}
          distance={180}
          accentColor="#ff5a1f"
          badgeColor="#ff5a1f"
        />
      </div>

      <Toaster theme={dark ? "dark" : "light"} position="bottom-right" toastOptions={{ className: "q-toast" }} />
    </div>
  );
}

export default function App() {
  return <AppShell />;
}
