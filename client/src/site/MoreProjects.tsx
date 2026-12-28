import { useCallback, useRef, useState } from "react";
import Reader from "./Reader";
import { scrollPage } from "./smooth";
import { ArrowUpRight } from "lucide-react";
import Folder, { type FolderEntry } from "./folder/Folder";
import { DOCS } from "./docs";
import PageTags from "./PageTags";
import TextType from "./texttype/TextType";
import { promptTemplates } from "@/lib/resources";

const STORE = "https://quietstudioo.gumroad.com/";

type Paper = { title: string; description: string; href?: string };

/** A folder holds six papers at most, so the templates are split between two. */
const FOLDERS: { label: string; color: string; note: string; about: string; items: Paper[] }[] = [
  {
    label: "Notion for work",
    color: "#52692f",
    note: "4 templates",
    about: "Notion templates for running a studio, a startup or a team.",
    items: [
      { title: "QuietStudio OS", description: "Studio workspace", href: STORE },
      { title: "Startup UI", description: "Founder command centre", href: STORE },
      { title: "Team UI", description: "Team hub", href: STORE },
      { title: "Creator OS", description: "For creators", href: STORE },
    ],
  },
  {
    label: "Notion for life",
    color: "#f08fa3",
    note: "4 templates",
    about: "Notion templates for your own days: a dashboard, a week planner and a year review.",
    items: [
      { title: "Aesthetic OS", description: "Student dashboard", href: STORE },
      { title: "Weekly Planner", description: "Simple week view", href: STORE },
      { title: "The Annual Reset", description: "Year review", href: STORE },
      { title: "Phone UI", description: "Launcher inside Notion", href: STORE },
    ],
  },
  {
    label: "Prompts",
    color: "#f2c14e",
    note: "read and copy",
    about: "Prompts I wrote. Open a page to read it, then copy it.",
    items: promptTemplates.map((p) => ({ title: p.title, description: "Read and copy" })),
  },
  {
    label: "Zen and Blitz",
    color: "#2f80d8",
    note: "where it began",
    about: "Where it began: Zen OS and the Blitz app, version by version.",
    items: [
      { title: "Zen OS", description: "Code on GitHub", href: "https://github.com/AbhiKrish07/zenai" },
      { title: "Blitz app", description: "Live on the web", href: "https://blitz-zen-app.vercel.app" },
      { title: "Blitz v5", description: "Code on GitHub", href: "https://github.com/AbhiKrish07/blitzv5" },
      { title: "Blitz v4", description: "Code on GitHub", href: "https://github.com/AbhiKrish07/blitzv4" },
      { title: "Blitz v3", description: "Code on GitHub", href: "https://github.com/AbhiKrish07/blitzv3" },
      { title: "Blitz v1", description: "Where it started", href: "https://github.com/AbhiKrish07/blitzv1" },
    ],
  },
  {
    label: "Experiments",
    color: "#a9d13f",
    note: "side quests",
    about: "Side quests: splitting bills, memory research and medical billing follow-ups.",
    items: [
      { title: "Campus QuickSplit", description: "Code on GitHub", href: "https://github.com/AbhiKrish07/campus_quicksplit" },
      { title: "Capture Recursion", description: "Code on GitHub", href: "https://github.com/AbhiKrish07/capturerecursion" },
      { title: "AR Follow-Up", description: "Medical billing triage", href: "https://github.com/AbhiKrish07/recursionproject" },
    ],
  },
];

/** The sheet in the folder shows what is on the page: its picture and the first words. */
function Preview({ paper }: { paper: Paper }) {
  const doc = DOCS[paper.title];
  const words = doc?.body?.[0] ?? doc?.points?.join(" · ") ?? promptTemplates.find((p) => p.title === paper.title)?.promptText;
  return (
    <span className={`more-paper${doc?.photo ? " has-photo" : ""}`}>
      {doc?.photo && <img src={doc.photo} alt="" loading="lazy" draggable={false} />}
      <strong>{paper.title}</strong>
      <small>{paper.description}</small>
      {words && <em>{words}</em>}
    </span>
  );
}

const NAMES = FOLDERS.map((folder) => folder.items.map((paper) => paper.title));

export default function MoreProjects() {
  const [size] = useState(() => (window.matchMedia("(max-width: 700px)").matches ? 0.68 : window.matchMedia("(max-width: 1100px)").matches ? 0.98 : 1.1));

  const [spot, setSpot] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  /** Lights one folder, carries it to the middle of the board and brings that middle into view. */
  const light = (i: number) => {
    const board = grid.current;
    const cell = board?.querySelectorAll<HTMLElement>(".more-cell")[i];
    if (board && cell) {
      cell.style.setProperty("--dx", `${board.clientWidth / 2 - (cell.offsetLeft + cell.offsetWidth / 2)}px`);
      cell.style.setProperty("--dy", `${board.clientHeight / 2 - (cell.offsetTop + cell.offsetHeight / 2)}px`);
      const middle = board.getBoundingClientRect().top + window.scrollY + board.clientHeight / 2;
      scrollPage(middle - window.innerHeight / 2);
    }
    setSpot(i);
  };

  const [reading, setReading] = useState<{ folder: number; page: number } | null>(null);
  const close = useCallback(() => setReading(null), []);
  const step = useCallback((by: number) => {
    setReading((now) => {
      if (!now) return now;
      const count = FOLDERS[now.folder].items.length;
      return { folder: now.folder, page: (now.page + by + count) % count };
    });
  }, []);

  return (
    <section className="hs more">
      <div className="sec-head">
        <div><h2>More projects<br />we did</h2></div>
        <a className="more-store" href={STORE}>All templates on Gumroad <ArrowUpRight size={16} /></a>
      </div>
      <div className="more-board">
      <div ref={grid} className={`more-grid${spot === null ? "" : " has-spot"}`}>
        <span className="more-scrawl" aria-hidden="true">open a folder ↓</span>
        {FOLDERS.map((folder, i) => (
          <div key={folder.label} className={`more-cell${spot === i ? " is-spot" : ""}`}>
            <Folder
              label={folder.label} items={folder.items.map((paper): FolderEntry => ({
                title: paper.title,
                content: <Preview paper={paper} />,
              }))}
              onOpenChange={(open) => (open ? light(i) : setSpot((current) => (current === i ? null : current)))}
              onItemClick={(_, index) => setReading({ folder: i, page: index })}
              mode="flap" variant="solid" layout="spread" color={folder.color} paperColor="#ffffff" tabPosition="right"
              openOn="click" size={size} frost={0.25} tilt={0.5} speed={1} bounce={0.4}
              peek intro draggable={false} zoomOnClick theme="light"
            />
            {spot === i ? (
              <div className="more-typed">
                <TextType as="p" text={folder.about} loop={false} typingSpeed={35} cursorStyle="underscore" cursorCharacter="_" cursorBlinkDuration={0.5} />
              </div>
            ) : (
              <span className="more-tag" aria-hidden="true">{folder.note}</span>
            )}
          </div>
        ))}
        {spot !== null && !reading && (
          <p className="more-spot-title" key={spot}>
            <span>{FOLDERS[spot].label}</span>
            <svg viewBox="0 0 80 80" aria-hidden="true"><path d="M4 14C36 6 62 24 58 66M44 52l14 17 13-18" /></svg>
          </p>
        )}
        {spot !== null && !reading && <PageTags key={`tags-${spot}`} board={grid} folder={spot} names={NAMES[spot]} />}
      </div>
      {reading && (
        <Reader
          title={FOLDERS[reading.folder].items[reading.page].title} folder={FOLDERS[reading.folder].label}
          at={reading.page} total={FOLDERS[reading.folder].items.length} onStep={step} onClose={close}
        />
      )}
      </div>
    </section>
  );
}
