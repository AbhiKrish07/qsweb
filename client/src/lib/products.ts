export type ProductCategory = "flagship" | "open-source" | "research";
export type ProductVisual = "capture" | "learnloop" | "whitespace" | "aethel";

export type Product = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  category: ProductCategory;
  status: string;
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
  github?: string;
  liveUrl?: string;
};

export type ProductCategoryOrAll = "all" | ProductCategory;

export const allProductCategories = [
  { id: "all" as const, label: "All Projects", short: "All", count: "08" },
  { id: "flagship" as const, label: "Flagship Products", short: "Flagship", count: "02" },
  { id: "open-source" as const, label: "Open Source", short: "Open Source", count: "03" },
  { id: "research" as const, label: "Research & Systems", short: "Research", count: "03" },
];

export const categories: { id: ProductCategory; label: string; short: string; count: string }[] = [
  { id: "flagship", label: "Flagship products", short: "Products", count: "02" },
  { id: "open-source", label: "Open source", short: "Open source", count: "03" },
  { id: "research", label: "Research & Systems", short: "Research", count: "03" },
];

export const products: Product[] = [
  {
    index: "01",
    slug: "capture",
    name: "Capture",
    kicker: "Thought, without the tax.",
    category: "flagship",
    status: "Live App",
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
    category: "flagship",
    status: "Live App",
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
    slug: "zen-ai",
    name: "Zen AI",
    kicker: "Serene, local-first AI system layer.",
    category: "open-source",
    status: "Open Source",
    color: "orange",
    oneLiner: "A serene, local-first open source AI engine running on-device.",
    description: "An opinionated, local-first open source AI launcher and UI runtime designed to keep intelligence calm, fast, and entirely on-device with zero network latency and no telemetry bloat.",
    tags: ["Open Source", "On-Device AI", "MIT License"],
    metric: "0.2ms",
    metricLabel: "local inference latency",
    visual: "aethel",
    image: "/assets/quiet/project-zenai.jpg",
    problem: "Cloud-hosted AI assistants introduce network round-trips, privacy compromises, and noisy UI interruptions into personal computing environments.",
    approach: "Zen AI embeds lightweight neural quantizations directly into your shell, pairing instant intent parsing with absolute offline privacy.",
    bullets: [
      "Local-first intelligence without background telemetry",
      "Sub-millisecond intent parsing and app dispatch",
      "Fully open-source MIT licensed architecture",
    ],
    github: "https://github.com/AbhiKrish07/zenai",
    liveUrl: "https://blitz-zen-app.vercel.app",
  },
  {
    index: "04",
    slug: "sctm",
    name: "SCTM",
    kicker: "Sparse Confident Tensor Memory & Traffic Research.",
    category: "research",
    status: "Research Demo",
    color: "cream",
    oneLiner: "Adaptive memory research & dark edition smart city traffic simulation.",
    description: "Sparse Confident Tensor Memory research platform applying isotropic whitening and confidence gating to solve attention degradation, showcased in a real-time smart city lane telemetry simulator.",
    tags: ["Tensor Memory", "Adaptive Logic", "Simulation"],
    metric: "< 12ms",
    metricLabel: "lane tensor arbitration",
    visual: "aethel",
    image: "/assets/quiet/project-sctm.jpg",
    problem: "Attention pollution degrades long-context neural models when distractor noise crowds out high-signal decision tokens.",
    approach: "SCTM introduces isotropic whitening and dynamic confidence thresholds to discard distractor noise before key-value caching.",
    bullets: [
      "Isotropic whitening for distractor elimination",
      "Deterministic risk scoring and lane arbitration",
      "Real-time interactive multi-agent city simulation",
    ],
    github: "https://github.com/AbhiKrish07/SCTM",
    liveUrl: "https://sctm.vercel.app",
  },
  {
    index: "05",
    slug: "quantum",
    name: "Q-UPI Quantum",
    kicker: "Quantum-Enhanced UPI Anomaly & Fraud Console.",
    category: "research",
    status: "Live Console",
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
    index: "06",
    slug: "blitz-v5",
    name: "Blitz V5",
    kicker: "Proactive AI personal operating system.",
    category: "open-source",
    status: "Active Lab",
    color: "cream",
    oneLiner: "An AI personal operating system with persistent memory and voice.",
    description: "An autonomous developer environment featuring the Jarvis CEO orchestration agent, spatial HUD interface, proactive background workflow engine, and persistent memory across developer sessions.",
    tags: ["Agent OS", "Persistent Memory", "Voice Engine"],
    metric: "v5.2",
    metricLabel: "runtime version",
    visual: "aethel",
    image: "/assets/quiet/project-blitz.jpg",
    problem: "AI assistants are typically trapped in stateless chat bubbles that forget context the moment the window closes.",
    approach: "Blitz V5 treats memory, voice, and system telemetry as unified background state, enabling autonomous agent delegation.",
    bullets: [
      "Jarvis CEO multi-agent orchestration",
      "Persistent session memory vector engine",
      "Proactive background task scheduling and voice HUD",
    ],
    github: "https://github.com/AbhiKrish07/blitzv5",
  },
  {
    index: "07",
    slug: "campus-quicksplit",
    name: "Campus QuickSplit",
    kicker: "Smart Campus Debt & Shared Expense Platform.",
    category: "research",
    status: "GDG Build",
    color: "orange",
    oneLiner: "Mathematically exact expense splitting and peer debt settlement.",
    description: "Built for GDG with Flutter: net-flow circular debt minimization, OCR receipt item extraction, dual UPI and tokenized card checkouts, and collaborative campus group hubs.",
    tags: ["Flutter / Dart", "FinTech", "GDG Campus"],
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
  {
    index: "08",
    slug: "autonav-fsd",
    name: "AutoNav FSD",
    kicker: "Intelligent Hazard Perception & Risk Justification.",
    category: "research",
    status: "Hackatronics",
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

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategoryLabel(category: ProductCategory) {
  return categories.find((item) => item.id === category)?.label ?? category;
}
