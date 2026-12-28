import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import Letter from "./Letter";
import { Isle, NoSky } from "./FarIslands";
import { RESEARCH } from "./content";
import { scrollPage } from "./smooth";

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: "Studio", links: [["Home", "/"], ["Services", "/services"], ["Research", "/research"], ["About", "/about"], ["Contact", "/contact"]] },
  { title: "Products", links: ["Capture", "Kivuu", "WreNote", "Tivex", "Qubit"].map((name) => [name, `/products#${name.toLowerCase()}`]) },
  { title: "Research", links: RESEARCH.map((r) => [r.name === "Sparse Confident Tensor Memory" ? "Tensor Memory (SCTM)" : r.name, r.url]) },
  { title: "Say hi", links: [["Send a message", "/contact"], ["hello@thequietstudio.space", "mailto:hello@thequietstudio.space"], ["GitHub", "https://github.com/AbhiKrish07"], ["LinkedIn", "https://www.linkedin.com/in/abhinav-krish-639bab314/"]] },
];

const clock = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

/** The card at the foot of every page; home also keeps the letter above it. */
export default function Footer({ letter = false }: { letter?: boolean }) {
  const [location] = useLocation();
  const [time, setTime] = useState(clock);
  useEffect(() => {
    const tick = window.setInterval(() => setTime(clock()), 15000);
    return () => window.clearInterval(tick);
  }, []);

  /* a product link pressed on the products page scrolls to it, as the address alone would not */
  const go = (href: string) => {
    const [path, id] = href.split("#");
    const el = id && path === location ? document.getElementById(id) : null;
    scrollPage(el ? el.getBoundingClientRect().top + window.scrollY - 100 : 0);
  };

  return (
    <footer className="foot">
      {letter && <Letter />}
      <div className="fcard">
        <div className="fcard-top">
          <NoSky />
          <Isle name="foot" trees={[["pine", 15, 30, 11], ["leaf", 29, 23, 20], ["leaf", 74, 23, 17], ["pine", 87, 31, 10]]} mascots={["capture", "kivuu", "wrenote", "tivex", "qubit"]} />
          <p className="fcard-name">
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <g fill="currentColor">
                {[[22, 9.5], [32.8, 15.75], [32.8, 28.25], [22, 34.5], [11.2, 28.25], [11.2, 15.75]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />)}
                <circle cx="22" cy="22" r="9" />
              </g>
              <circle cx="22" cy="22" r="4.5" fill="#fff" />
            </svg>
            Quiet Studio
          </p>
          <p className="fcard-line">An independent studio for apps, research and client work.</p>
        </div>
        <nav className="fcard-cols" aria-label="Footer">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("/")
                      ? <Link href={href} onClick={() => go(href)}>{label}</Link>
                      : <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{label}</a>}
                  </li>
                ))}
                {column.title === "Say hi" && <li className="fcard-time">India<br />{time} local time</li>}
              </ul>
            </div>
          ))}
        </nav>
        <small>© 2026 Quiet Studio</small>
      </div>
    </footer>
  );
}
