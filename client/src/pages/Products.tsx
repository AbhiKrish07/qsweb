import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products as earlier } from "@/lib/products";
import "./home.css";

const LINEUP = [
  { name: "Capture", line: "One shared context for all your AI agents and models.", kind: "Flagship", color: "#ff5a1f", href: "/products/capture" },
  { name: "Kivuu", line: "An assistant that lives on your Mac.", kind: "Mac", color: "#7c6cf0" },
  { name: "WreNote", line: "A study partner that points out your mistakes.", kind: "Study", color: "#2f9e6b" },
  { name: "Tivex", line: "Reach and use your desktop from anywhere.", kind: "Desktop", color: "#2b7fd4" },
  { name: "QRA", line: "Checks quantum research against simulators and papers.", kind: "Research", color: "#b8862b" },
];

export default function Products({ onOpenContact }: { onOpenContact?: () => void }) {
  return (
    <div className="qs-home qs-products">
      <section className="qs-section" id="products">
        <h2 className="qs-title">What we're making</h2>
        <ul className="qs-lineup">
          {LINEUP.map((p) => {
            const body = (
              <>
                <span className="qs-kind">{p.kind}</span>
                <strong>{p.name}</strong>
                <span className="qs-line">{p.line}</span>
                <span className="qs-state">{p.href ? <>See Capture <ArrowRight size={13} /></> : "In development"}</span>
              </>
            );
            return (
              <li key={p.name} style={{ ["--c" as string]: p.color }}>
                {p.href ? <Link href={p.href}>{body}</Link> : <div>{body}</div>}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="qs-section qs-split">
        <div>
          <h2 className="qs-title">Built by one person, in public</h2>
          <p>
            I'm Abhinav, a college student building these apps and showing the work as I go, including what breaks.
          </p>
          <p className="qs-links">
            <Link href="/about">About me</Link>
            <Link href="/notes">Journal</Link>
            <a href="https://github.com/AbhiKrish07" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
          </p>
          <p className="qs-aside">
            I also take on a little client work. <button type="button" onClick={onOpenContact}>Get in touch</button>
          </p>
        </div>
        <div>
          <h3>Earlier projects and research</h3>
          <ul className="qs-list">
            {earlier
              .filter((p) => p.slug !== "capture")
              .map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`}>
                    <span>{p.name}</span>
                    <small>{p.section === "research" ? "Research" : "App"}</small>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
