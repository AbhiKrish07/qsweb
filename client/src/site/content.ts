/** One place for the words about products and research. */
export const PRODUCTS = [
  { name: "Capture", does: ["Save notes, links, photos, voice and files without picking a folder.", "Copy a context card into any AI chat, or connect tools that support MCP.", "See what your AI knows about you, and fix or delete it."], line: "One shared context for your AI tools.", detail: "Save notes, links, photos, voice and files once. Capture organises them so your AI tools can use what you already told them.", for: "For people who use more than one AI tool", color: "#f2682a", status: "Waitlist open", href: "/products/capture", landing: "https://captureapp.vercel.app/", phone: true, shots: ["capture-home_day", "capture-context_night"] },
  { name: "Kivuu", does: ["Agents and the web sit in one panel that drops from the top of your screen.", "When an agent wants to change a file, you see the change first.", "Allow it once, always allow it, or deny it without switching windows."], line: "Your AIs, in the notch.", detail: "Help that sits on your desktop, with a personality of its own.", for: "For Mac users", color: "#2f80d8", status: "In development", shots: ["kivuu"] },
  { name: "WreNote", does: ["Keep notebooks for subjects like biology, physics, history and calculus.", "Write out your working, and the coach points to the step where it breaks.", "It explains the missing link, so you fix the idea and not just the answer."], line: "A notebook that checks your thinking.", detail: "Write it out. Your coach catches the exact step where it breaks and helps you understand why.", for: "For students", color: "#1f9d6b", status: "Live on web and Android", site: "https://wrenoteweb.vercel.app/", shots: ["wrenote-phone", "wrenote-coach"], phone: true },
  { name: "Tivex", does: ["See what is running on your Mac and what is waiting for you.", "Bots with their own jobs: planning, building, reviewing and working the screen.", "Approve the things that matter from your phone."], line: "Your computer, in your pocket.", detail: "Control your Mac from your phone, or let a bot do the work and approve what matters.", for: "For people who leave their main computer at home", color: "#1b6fc2", status: "Waitlist open", site: "https://tivex-landing.vercel.app/", phone: true, shots: ["tivex-home", "tivex-bots"], mac: "tivex-mac" },
  { name: "Qubit", does: ["Build a quantum circuit and run it in the simulator.", "Look at the circuit in 3D while you change it.", "Check claims and results against published papers."], line: "A research assistant for quantum work.", detail: "A fine-tuned model with simulators, which checks results against published papers.", for: "For quantum researchers and students", color: "#a9761c", status: "Live on the web", site: "https://qubit-research-production-83343c5a.up.railway.app/", shots: ["qra-simulator"] },
];

export const RESEARCH = [
  { name: "Sparse Confident Tensor Memory", shot: "sctm", url: "https://sctm.vercel.app", text: "How an autonomous system can keep its memory from drifting, using whitening and confidence gating.", links: [["Read the paper", "https://zenodo.org/records/24623646"], ["Code", "https://github.com/AbhiKrish07/SCTM"]] },
  { name: "Qubit", shot: "qra", url: "https://qubit-research-production-83343c5a.up.railway.app/", text: "A quantum research assistant that tests claims in simulators and compares them with other papers.", links: [] },
  { name: "Q-UPI Quantum", shot: "qupi", url: "https://ibmquant.vercel.app", text: "An analyst console pairing quantum circuit simulation with UPI transaction anomaly detection, built for IBM Quantum Fall Fest.", links: [["Code", "https://github.com/AbhiKrish07/IBMQUANT"]] },
  { name: "AutoNav FSD", shot: "autonav", url: "https://github.com/AbhiKrish07/HACKATRONICS", text: "A safety net for self-driving: hazard classification and rule-based risk scoring that can explain its decision.", links: [] },
];

export const SERVICES = [
  { name: "Apps and software", text: "Web, mobile and desktop products, from the first screen to the deployed thing." },
  { name: "AI workflows", text: "Agents, memory and automation wired into the tools you already use." },
  { name: "Design and brand", text: "Product design, identity and a site that says what you do." },
  { name: "Content", text: "Launch videos, short-form clips and posts that show the product working." },
];

/** Where a product's card leads: its own landing page, or its entry here when it has none. */
export const landingOf = (p: (typeof PRODUCTS)[number]) =>
  ("landing" in p && p.landing) || ("site" in p && p.site) || `/products#${p.name.toLowerCase()}`;
