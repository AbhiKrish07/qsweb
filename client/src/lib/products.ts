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
  paperUrl?: string;
};

export type ProductCategoryOrAll = "all" | ProductCategory;

export const allProductCategories = [
  { id: "all" as const, label: "All Projects", short: "All", count: "06" },
  { id: "flagship" as const, label: "Flagship Products", short: "Flagship", count: "02" },
  { id: "open-source" as const, label: "Open Source", short: "Open Source", count: "01" },
  { id: "research" as const, label: "Research & Systems", short: "Research", count: "03" },
];

export const categories: { id: ProductCategory; label: string; short: string; count: string }[] = [
  { id: "flagship", label: "Flagship products", short: "Products", count: "02" },
  { id: "open-source", label: "Open source", short: "Open source", count: "01" },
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
    slug: "sctm",
    name: "SCTM",
    kicker: "Sparse Confident Tensor Memory & Traffic Research.",
    category: "research",
    status: "Published Paper & Demo",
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
    index: "04",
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
    index: "05",
    slug: "campus-quicksplit",
    name: "Campus QuickSplit",
    kicker: "Smart Campus Debt & Shared Expense Platform.",
    category: "open-source",
    status: "GDG Build",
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
  {
    index: "06",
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
