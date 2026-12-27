import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Waitlist } from "@/components/Waitlist";
import "./home.css";

const STEPS = [
  { title: "Drop it in", text: "Notes, links, photos, voice, files. No folders to choose first." },
  { title: "Capture sorts it", text: "It organises what you saved, so you can find it again when you need it." },
  { title: "Your AI reads it", text: "Copy a context card into any AI chat, or connect tools that support MCP." },
];

export default function Capture() {
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="qs-home qs-capture">
      <section className="qs-hero">
        <div className="qs-scene">
          <div className="qs-hero-inner">
            <div>
              <h1>
                Your AI, finally <em>in the picture.</em>
              </h1>
              <p>Capture is one shared context for your AI tools. Save something once and stop explaining it again in every new chat.</p>
              <div className="qs-card" id="waitlist">
                <p>Early access is on Android first.</p>
                <Waitlist />
              </div>
            </div>
            <video
              className="qs-reel"
              src="/assets/video/capture-reel.mp4"
              poster="/assets/quiet/capture-reel-poster.jpg"
              autoPlay={!reduceMotion}
              muted
              loop
              playsInline
              controls
              preload="metadata"
              aria-label="A short film showing the Capture app"
            />
          </div>
        </div>
      </section>

      <section className="qs-section">
        <h2 className="qs-title">Every AI chat starts from zero</h2>
        <p className="qs-lead">
          What it needs to know is spread across notes, screenshots, tabs and old chats. So you paste it in again, or you
          get a generic answer.
        </p>
        <ol className="qs-steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="qs-kind">{i + 1}</span>
              <strong>{step.title}</strong>
              <span className="qs-line">{step.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="qs-section qs-split">
        <div>
          <h2 className="qs-title">You stay in charge</h2>
          <p>
            One screen shows what your AI knows about you. Read it, fix what's wrong, or delete it.
          </p>
        </div>
        <div>
          <h3>Keep looking</h3>
          <ul className="qs-list">
            <li><Link href="/products/capture-mobile"><span>Capture on your phone</span><ArrowRight size={16} /></Link></li>
            <li><a href="https://github.com/AbhiKrish07/capturerecursion" target="_blank" rel="noreferrer"><span>Source on GitHub</span><ArrowRight size={16} /></a></li>
            <li><Link href="/products"><span>Everything else we're making</span><ArrowRight size={16} /></Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
