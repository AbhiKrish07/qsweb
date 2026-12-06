export type ProductCategory = "flagship" | "waitlist" | "open-source" | "research";
export type ProductSection = "apps" | "research";
export type ProductVisual = "capture" | "learnloop" | "whitespace" | "aethel" | "piko" | "capture-mobile";

export type ProductFeatureGroup = {
  title: string;
  items: string[];
};

export type Product = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  section: ProductSection;
  category: ProductCategory;
  status: string;
  platform?: string;
  hasWaitlist?: boolean;
  color: string;
  oneLiner: string;
  description: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  visual: ProductVisual;
  image?: string;
  problem: string;
  approach: string;
  bullets: string[];
  features?: ProductFeatureGroup[];
  github?: string;
  liveUrl?: string;
  paperUrl?: string;
};

export type AppCategoryOrAll = "all" | "flagship" | "waitlist" | "open-source";
export type ProductCategoryOrAll = "all" | ProductCategory;

export const appFilterCategories = [
  { id: "all" as const, label: "All Apps (Waitlist)", short: "All", count: "05" },
  { id: "flagship" as const, label: "Web & AI Apps", short: "Web", count: "02" },
  { id: "waitlist" as const, label: "Desktop & Mobile", short: "Native", count: "02" },
  { id: "open-source" as const, label: "Open Source", short: "OSS", count: "01" },
];

export const allProductCategories = [
  { id: "all" as const, label: "All Projects", short: "All", count: "08" },
  { id: "flagship" as const, label: "Web & AI Apps", short: "Web", count: "02" },
  { id: "waitlist" as const, label: "Desktop & Mobile", short: "Native", count: "02" },
  { id: "open-source" as const, label: "Open Source", short: "Open Source", count: "01" },
  { id: "research" as const, label: "Research & AI", short: "Research", count: "03" },
];

export const categories: { id: ProductCategory; label: string; short: string; count: string }[] = [
  { id: "flagship", label: "Web & AI Apps", short: "Apps", count: "02" },
  { id: "waitlist", label: "Desktop & Mobile", short: "Waitlist", count: "02" },
  { id: "open-source", label: "Open source", short: "Open source", count: "01" },
  { id: "research", label: "Research & AI", short: "Research", count: "03" },
];

export const products: Product[] = [
  // ===========================================================================
  // SECTION 1: APPLICATIONS & SOFTWARE
  // ===========================================================================
  {
    index: "01",
    slug: "capture",
    name: "Capture",
    kicker: "Thought, without the tax.",
    section: "apps",
    category: "flagship",
    status: "Waitlist",
    platform: "Web",
    hasWaitlist: true,
    color: "orange",
    oneLiner: "The quiet layer between having an idea and losing it.",
    description: "Ambient screen context and intent capture built for creative directors and software engineers who build fast. Captures fragments and unifies them into local searchable intelligence with zero friction.",
    tags: ["AI-native", "Context Engine", "Local Storage"],
    metric: "3.2s",
    metricLabel: "from thought to saved",
    visual: "capture",
    image: "/assets/quiet/project-capture.jpg",
    problem: "Your best thinking happens in fragments across windows, with just enough app switching friction to make high-value insights disappear.",
    approach: "Capture treats the moment of intention as sacred. One lightweight gesture secures thought immediately while local embeddings handle organization.",
    bullets: [
      "One global gesture to capture anything",
      "Local-first memory index with zero telemetry",
      "Native context synthesis without altering your voice",
    ],
    github: "https://github.com/AbhiKrish07/capturerecursion",
    liveUrl: "https://capture-beta-two.vercel.app",
  },
  {
    index: "02",
    slug: "learnloop",
    name: "LearnLoop",
    kicker: "Learning, with less ceremony.",
    section: "apps",
    category: "flagship",
    status: "Waitlist",
    platform: "Web",
    hasWaitlist: true,
    color: "cream",
    oneLiner: "Notebook-native learning coach & resonance synthesis engine.",
    description: "A frictionless loop for turning curiosity into durable understanding. Connects notes, source documents, and adaptive recall prompts with tight feedback loops and zero productivity theatre.",
    tags: ["Cognitive Systems", "Adaptive AI", "Recall Loops"],
    metric: "17m",
    metricLabel: "to first useful loop",
    visual: "learnloop",
    image: "/assets/quiet/project-learnloop.jpg",
    problem: "The web gives you infinite information to consume, but offers no cognitive bridge to convert reading into long-term personal knowledge.",
    approach: "LearnLoop turns learning into an interactive conversation with source material—short, adaptive, recall-driven, and grounded in active synthesis.",
    bullets: [
      "Turn any source paper into a living recall loop",
      "Adaptive prompts tailored to concept retention gaps",
      "Visual concept maps that compound over time",
    ],
    github: "https://github.com/AbhiKrish07/learnloop",
    liveUrl: "https://learnloop-qs.vercel.app",
  },
  {
    index: "03",
    slug: "piko",
    name: "Piko",
    kicker: "Your Mac, alive instead of silent.",
    section: "apps",
    category: "waitlist",
    status: "Waitlist",
    platform: "macOS 14+",
    hasWaitlist: true,
    color: "orange",
    oneLiner: "A macOS desktop companion with Wisp the pet, a notch dynamic island, quick capture, music controls, and living lyrics.",
    description: "Piko lives at the top of your screen in the menu bar with no Dock icon. A small blue water-drop pet called Wisp and a notch dynamic island hold quick capture (⌃⌥P), notes, tasks with @time reminders, music controls, 8+ animated lyric styles, an ambient screen saver, and mechanical switch sounds—all stored locally on your Mac.",
    tags: ["macOS 14+", "Swift / SwiftUI", "Local-First", "Waitlist"],
    metric: "48",
    metricLabel: "PocketCore logic tests",
    visual: "piko",
    problem: "Most Mac utilities are sterile menu-bar popovers that scatter your notes, timers, music controls, and quick thoughts across disconnected windows.",
    approach: "Piko pairs Wisp—an expressive desktop companion—with a notch dynamic island, local pocket storage (~/Library/Application Support/PocketPet/pocket.json), and zero cloud sync or accounts.",
    bullets: [
      "Wisp pet & notch Dynamic Island with drag-to-swap widgets (Music, Tasks, CPU, Bluetooth, Per-app Mixer)",
      "Global quick capture (⌃⌥P), sticky notes, checklists, and @5pm / @tomorrow 9am reminder notifications",
      "8 lyric styles (Classic, Stars, Wall, Cinema, Pop-ups, Bloom, Notebook, Tide) & Desktop living wallpaper",
      "Custom ambient screen saver, CC0 mechanical switch sounds, and strict local-first privacy",
    ],
    features: [
      {
        title: "1. Wisp, the Pet & Menu Bar",
        items: [
          "Blue water-drop companion with a dark visor, eyes, and orbiting sparks",
          "Mood states (resting, happy, and more), speech bubbles, and sings lyric lines with music",
          "Click to open your pocket, right-click for menu, drag anywhere or dock near the Dock",
        ],
      },
      {
        title: "2. Notch Dynamic Island & Widgets",
        items: [
          "Hover to peek or click to open; optional floating pill with album-art or wallpaper glass",
          "Music widget with cover art, seekable timeline, and source app badge (Spotify, Apple Music, macOS)",
          "Live Tasks from all notes, Busiest apps CPU monitor, Bluetooth battery & instant toggle, Per-app Mixer",
        ],
      },
      {
        title: "3. Quick Capture, Pocket & Reminders",
        items: [
          "Global hotkey ⌃⌥P to capture anywhere and ⌃⌥O to pull up your last note; Escape closes from any app",
          "Smart lists: Return continues checklists/bullets, [] creates checkboxes, ⌘L toggles, Shift-Return adds description",
          "Natural reminders (@5pm, @tomorrow 9am, @in 10 min) with Done and Snooze notifications",
        ],
      },
      {
        title: "4. Lyrics, Ambient Screen Saver & Privacy",
        items: [
          "Timed lyrics from lrclib.net across 8 visual styles + Lyrics on Desktop living wallpaper",
          "Full-screen ambient mode & idle screen saver that pauses during video playback and never locks your Mac",
          "CC0 mechanical switch sounds (Red, Blue, Brown, Black) using event counts only; zero accounts or cloud sync",
        ],
      },
    ],
  },
  {
    index: "04",
    slug: "capture-mobile",
    name: "Capture Mobile",
    kicker: "Drop it all in. Memory for any AI.",
    section: "apps",
    category: "waitlist",
    status: "Waitlist",
    platform: "Android (Flutter) / iOS",
    hasWaitlist: true,
    color: "cream",
    oneLiner: "A private, local-first mobile notes app that turns your unorganized drops into MCP context for Claude, ChatGPT, or Gemini.",
    description: "Drop notes, photos, voice, links, files, and reminders without sorting them. Capture Mobile keeps everything local-first on your phone with Four Skies time-of-day themes, semantic search, Context Packs, and an OAuth 2.1 MCP server so your AI assistants can read the memories you explicitly allow.",
    tags: ["Flutter", "MCP + OAuth 2.1", "Local-First", "Waitlist"],
    metric: "148",
    metricLabel: "71 backend + 77 app tests",
    visual: "capture-mobile",
    problem: "Every AI chat starts from zero unless you manually copy-paste old notes, photos, and trip plans—while typical notes apps force you into folders or lock you into one AI vendor.",
    approach: "Capture Mobile separates capture from organization: one-tap Drop on Android, local-first outbox sync to Supabase Postgres with RLS, and scoped MCP tools where assistants can only read or propose memories.",
    bullets: [
      "One-tap Drop for text, photos, voice dictation, web links, files, and local phone reminders",
      "MCP server & OAuth 2.1 connector for Claude, ChatGPT, and Gemini—with per-note/folder privacy gates",
      "Ask Capture, Timeline, On This Day, Context Packs (e.g. 'Goa 2026'), and Four Skies real-time theme",
      "Bring your own AI key (Groq, Ollama, or compatible), encrypted GitHub backups, and 100 MB scoped storage",
    ],
    features: [
      {
        title: "1. Effortless Capture & Four Skies",
        items: [
          "One-tap Drop box for text, photos, voice dictation, links (with private-IP SSRF guard), and files",
          "Android share-sheet integration ('Drop it' & companion widget) plus offline-first outbox sync",
          "Four Skies visual theme adapting to real time of day, with Capture wordmark in Kaushan Script",
        ],
      },
      {
        title: "2. Finding, Recaps & Memory Facts",
        items: [
          "Ask Capture questions about any trip, event, or timeframe grounded in your saved notes",
          "Semantic search (when Smart features are on), Timeline, Calendar, On This Day, and Year in Review",
          "Context Packs ('Goa 2026') and transparent Memory Facts ('What Capture knows')",
        ],
      },
      {
        title: "3. MCP Server & Bring Your Own Key",
        items: [
          "Custom MCP + OAuth 2.1 connector exposing search, read entry, read memory, and propose memory tools",
          "Global Smart features toggle, per-note & per-folder permissions, access log, and instant revoke",
          "Use your own Groq, OpenAI-compatible, or local Ollama key instead of a shared endpoint",
        ],
      },
      {
        title: "4. Under the Hood & Honest Limits",
        items: [
          "Flutter Android-first (APK 1.2.0) + Fastify/Zod TypeScript server + Supabase Postgres with RLS",
          "71 backend tests + 77 app tests, app lock, data export, and passphrase-encrypted GitHub backups",
          "Honest limits: 100 MB storage per person; server-side TLS/RLS rather than E2E encryption today",
        ],
      },
    ],
  },
  {
    index: "05",
    slug: "campus-quicksplit",
    name: "Campus QuickSplit",
    kicker: "Smart Campus Debt & Shared Expense Platform.",
    section: "apps",
    category: "open-source",
    status: "Waitlist",
    platform: "Flutter / Mobile",
    hasWaitlist: true,
    color: "orange",
    oneLiner: "Mathematically exact expense splitting and peer debt settlement.",
    description: "Built for GDG with Flutter: net-flow circular debt minimization, OCR receipt item extraction, dual UPI and tokenized card checkouts, and collaborative campus group hubs.",
    tags: ["Flutter / Dart", "FinTech", "GDG Campus", "Open Source"],
    metric: "O(V+E)",
    metricLabel: "debt simplification efficiency",
    visual: "aethel",
    image: "/assets/quiet/project-quicksplit.jpg",
    problem: "Multi-person group expenses in student campus life lead to tangled circular IOUs and chaotic settlement math.",
    approach: "QuickSplit models group debt as a directed flow network, simplifying complex circular debts down to minimum direct payments.",
    bullets: [
      "Net-flow circular debt minimization algorithm",
      "OCR camera scanner for paper receipt itemization",
      "Direct UPI app deep-linking and in-app settlement",
    ],
    github: "https://github.com/AbhiKrish07/campus_quicksplit",
  },

  // ===========================================================================
  // SECTION 2: RESEARCH CONCEPTS & AI SYSTEMS
  // ===========================================================================
  {
    index: "01",
    slug: "sctm",
    name: "SCTM",
    kicker: "Sparse Confident Tensor Memory & Traffic Research.",
    section: "research",
    category: "research",
    status: "Published Paper & Demo",
    platform: "AI Research",
    color: "cream",
    oneLiner: "Published research on adaptive tensor memory & real-time city lane simulation.",
    description: "Published research on Sparse Confident Tensor Memory with isotropic whitening and dynamic confidence gating to solve retrieval drift in autonomous systems. Includes real-time multi-agent smart city traffic simulator.",
    tags: ["Published Paper", "Zenodo DOI", "Tensor Memory", "Simulation"],
    metric: "Zenodo",
    metricLabel: "doi:10.5281/zenodo.24623646",
    visual: "aethel",
    image: "/assets/quiet/project-sctm.jpg",
    problem: "Standard RAG and attention architectures suffer from retrieval drift when unbonded distractor tokens corrupt the KV-cache during multi-turn agent reasoning.",
    approach: "SCTM introduces isotropic whitening and variance-bounded confidence gating, suppressing distractors prior to KV-cache commitment.",
    bullets: [
      "Published Paper: Zenodo Record 24623646 (DOI: 10.5281/zenodo.24623646)",
      "Isotropic whitening eliminates attention pollution and distractor tokens",
      "Deterministic lane arbitration tested on real-time city telemetry simulator",
    ],
    github: "https://github.com/AbhiKrish07/SCTM",
    liveUrl: "https://sctm.vercel.app",
    paperUrl: "https://zenodo.org/records/24623646",
  },
  {
    index: "02",
    slug: "quantum",
    name: "Q-UPI Quantum",
    kicker: "Quantum-Enhanced UPI Anomaly & Fraud Console.",
    section: "research",
    category: "research",
    status: "Live Console",
    platform: "Quantum / AI",
    color: "orange",
    oneLiner: "Real-time UPI telemetry and quantum algorithmic anomaly detection.",
    description: "Analyst console developed for the IBM Quantum Fall Fest, pairing quantum state circuit simulation with high-throughput UPI transactional verification and anomaly detection.",
    tags: ["Quantum Computing", "Fintech Security", "Qubit Telemetry"],
    metric: "99.8%",
    metricLabel: "anomaly detection fidelity",
    visual: "aethel",
    image: "/assets/quiet/project-ibmquant.jpg",
    problem: "High-volume transactional streams overwhelm classical rule-based fraud detection heuristics during sudden anomaly bursts.",
    approach: "Combines quantum state vector analysis with classical streaming verification to spot non-linear anomaly patterns in sub-second time windows.",
    bullets: [
      "Quantum state circuit and qubit telemetry simulation",
      "Sub-second UPI transaction fraud categorization",
      "Interactive dark-mode analyst control console",
    ],
    github: "https://github.com/AbhiKrish07/IBMQUANT",
    liveUrl: "https://ibmquant.vercel.app",
  },
  {
    index: "03",
    slug: "autonav-fsd",
    name: "AutoNav FSD",
    kicker: "Intelligent Hazard Perception & Risk Justification.",
    section: "research",
    category: "research",
    status: "Hackatronics",
    platform: "Autonomous AI",
    color: "cream",
    oneLiner: "Deterministic multi-factor risk analysis & sensor safety net.",
    description: "Production-grade Python backend and ML pipeline with decoupled occupancy gates, Scikit-Learn hazard classifiers, deterministic risk scoring, and evidence-grounded safety justification telemetry.",
    tags: ["Autonomous Driving", "Sensor Safety", "FastAPI"],
    metric: "10Hz",
    metricLabel: "telemetry stream rate",
    visual: "aethel",
    image: "/assets/quiet/project-autonav.jpg",
    problem: "Autonomous driving perception systems often fail silently when sensor noise causes low classifier confidence on physical hazards.",
    approach: "Separates physical presence occupancy from classification confidence, ensuring physical obstacles are never dropped.",
    bullets: [
      "Decoupled occupancy gatekeeper with zero-drop safety",
      "Deterministic multi-factor risk formula arbitration",
      "10Hz WebSocket streaming to telemetry HUD",
    ],
    github: "https://github.com/AbhiKrish07/HACKATRONICS",
  },
];

export const appProducts = products.filter((p) => p.section === "apps");
export const researchProducts = products.filter((p) => p.section === "research");

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategoryLabel(category: ProductCategory) {
  return categories.find((item) => item.id === category)?.label ?? category;
}
