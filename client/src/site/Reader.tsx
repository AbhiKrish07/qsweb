import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { notionTemplates, promptTemplates } from "@/lib/resources";
import { DOCS } from "./docs";

type Props = { title: string; folder: string; at: number; total: number; onStep: (by: number) => void; onClose: () => void };

/** One page from a folder, opened to be read without leaving the board. */
export default function Reader({ title, folder, at, total, onStep, onClose }: Props) {
  const sheet = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const doc = DOCS[title];
  const template = doc?.template ? notionTemplates.find((t) => t.id === doc.template) : undefined;
  const prompt = promptTemplates.find((p) => p.title === title);
  const body = template ? [template.description] : prompt ? [prompt.description] : (doc?.body ?? []);
  const points = template ? template.features : (doc?.points ?? []);

  useEffect(() => {
    setCopied(false);
    sheet.current?.scrollTo(0, 0);
    sheet.current?.focus({ preventScroll: true });
    sheet.current?.scrollIntoView({ block: "center" });
  }, [title]);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onStep]);

  const copy = () => {
    void navigator.clipboard.writeText(prompt!.promptText).then(() => setCopied(true));
  };

  return (
    <div className="reader" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <article className="reader-sheet" data-lenis-prevent role="dialog" aria-label={title} tabIndex={-1} ref={sheet}>
        <header>
          <span>{folder} · {at + 1} of {total}</span>
          <button type="button" onClick={onClose} aria-label="Close this page"><X size={18} /></button>
        </header>
        <h3>{title}</h3>
        <p className="reader-note">{prompt ? prompt.category : doc?.note}</p>
        {doc?.photo && <img src={doc.photo} alt={`${title} preview`} />}
        {body.map((text) => <p key={text}>{text}</p>)}
        {points.length > 0 && <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>}
        {prompt && <pre data-lenis-prevent>{prompt.promptText}</pre>}
        <footer>
          {prompt && <button type="button" className="reader-main" onClick={copy}>{copied ? "Copied" : "Copy the prompt"}</button>}
          {doc?.links.map(([label, href], i) => (
            <a key={href} className={i === 0 ? "reader-main" : ""} href={href} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={15} /></a>
          ))}
          <span className="reader-steps">
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous page"><ArrowLeft size={16} /></button>
            <button type="button" onClick={() => onStep(1)} aria-label="Next page"><ArrowRight size={16} /></button>
          </span>
        </footer>
      </article>
    </div>
  );
}
