/** Each page's title and description, so tabs, history and search results say where you are. */
export const SITE = "https://thequietstudio.space";

export const PAGES: Record<string, [string, string]> = {
  "/": [
    "Quiet Studio | AI tools that help you get things done",
    "Quiet Studio is a one-person product studio by Abhinav. AI tools for studying and building, research in AI memory and quantum computing, and a few client projects."
  ],
  "/products": [
    "Products | Quiet Studio",
    "Capture, Kivuu, WreNote, Tivex and Qubit: AI tools for studying and building, made by Quiet Studio."
  ],
  "/products/capture": [
    "Capture: one shared context for your AI tools | Quiet Studio",
    "Save notes, links, photos, voice and files once, so your AI tools can use what you already told them. Join the waitlist."
  ],
  "/services": [
    "Services | Quiet Studio",
    "Apps and software, AI workflows, design and brand, and launch content, built by the studio that makes its own apps."
  ],
  "/research": [
    "Research | Quiet Studio",
    "Research in AI memory and quantum computing, including a published paper on Sparse Confident Tensor Memory."
  ],
  "/about": [
    "About Abhinav | Quiet Studio",
    "Meet Abhinav, the college student behind Quiet Studio."
  ],
  "/contact": [
    "Get in touch | Quiet Studio",
    "Tell us what you are building. A few client projects at a time."
  ]
};

export function setPageMeta(path: string) {
  const [title, description] = PAGES[path] ?? PAGES["/"];
  const url = `${SITE}${PAGES[path] && path !== "/" ? path : "/"}`;
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
}
