import Crew from "./Crew";
import { ArrowUpRight, Code, FileText, Globe } from "lucide-react";
import SourceStack, { type Citation } from "./sources/SourceStack";
import { RESEARCH } from "./content";

/** A card colour for each project, in the same order as RESEARCH. */
const COLORS = ["#a9c8f5", "#f6e3a1", "#cbec63", "#f4c6cf"];

/** Every real link for a project, as a source: the paper, the code and the running thing. */
function sourcesFor(item: (typeof RESEARCH)[number]): Citation[] {
  const links = [...item.links, [item.url.includes("github.com") ? "Code" : "Live demo", item.url]];
  return links.map(([label, href]) => {
    const [publisher, title, color, Icon] = label === "Read the paper" ? ["Zenodo", "Read the paper", "#2f80d8", FileText] as const
      : label === "Code" ? ["GitHub", "Read the code", "#12140f", Code] as const
      : [new URL(href).hostname.endsWith("vercel.app") ? "Vercel" : "Railway", "Try it live", "#52692f", Globe] as const;
    return { publisher, title, href, color, excerpt: item.name, icon: <Icon size={16} color="#fff" aria-hidden="true" /> };
  });
}

export default function ResearchStack() {
  return (
    <div className="research-stack research-list">
      {RESEARCH.map((item, i) => (
        <article key={item.name} className={`rs-card rs-${item.shot}`} style={{ backgroundColor: COLORS[i] }}>
          <Crew names={[{ sctm: "capture", qra: "qubit", qupi: "kivuu", autonav: "tivex" }[item.shot] ?? "qubit"]} className="crew-peek" />
        <div className="rs-copy">
            <h2>{item.name}</h2>
            <p>{item.text}</p>
            <div className="rs-src">
              <SourceStack
                sources={sourcesFor(item)} label={sourcesFor(item).length === 1 ? "Source" : "Sources"} defaultOpen={false} defaultIndex={0} iconSize={30} overlap={9}
                showExcerpt newTab surfaceColor="#f1f2ec" color="#12140f" duration={340} width={300} radius={22} className="show-sources"
              />
            </div>
            <a className="show-open" href={item.url} target="_blank" rel="noreferrer">Open it <ArrowUpRight size={16} /></a>
          </div>
          <img src={`/assets/showcase/research-${item.shot}.webp`} alt={`${item.name} screen`} />
        </article>
      ))}
    </div>
  );
}
