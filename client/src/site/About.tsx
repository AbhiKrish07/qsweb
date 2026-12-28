import Crew from "./Crew";
import { lazy, Suspense } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import "./about.css";

// loaded only here: it brings the 3D library with it
const Lanyard = lazy(() => import("./lanyard/Lanyard"));

const FACTS = ["B.Tech CS and Quantum Computing, VIT Chennai", "BS Data Science, IIT Madras", "Author of five books, including Artifact of the Shadows", "Published research on SCTM", "Built Reflect at the Gen AI Exchange Hackathon 2025",
  "Event software for 200+ AFS participants", "React, Flutter, Kotlin, Python", "Competitive badminton"];

const STUDIO = [
  ["capture", "Our own apps", "Capture, Kivuu, WreNote, Tivex and Qubit. We make them because we need them ourselves.", "/products", "See the products"],
  ["qubit", "Research", "How AI should remember, and what quantum methods can reliably do.", "/research", "Read the research"],
  ["tivex", "Client work", "A few projects at a time: apps, AI workflows, design and launch content.", "/services", "See the services"],
];

const THREAD = [
  ["2023", "Start with curiosity", "Published books and digital zines while building a foundation across code, design and storytelling."],
  ["2025", "Ship for real people", "Built Reflect at the Gen AI Exchange Hackathon and delivered event software for 200+ AFS participants."],
  ["Now", "Build Quiet Studio", "A product studio around Capture, Kivuu, WreNote, Tivex and Qubit, with a public research practice."],
  ["Next", "Make the invisible useful", "Push SCTM research forward, release open source and turn the strongest ideas into products people keep."],
];

export default function About() {
  return (
    <>
      <header className="head ab-head">
        <h1>About</h1>
        <p>Meet Abhinav, the brain behind all this. A college student who designs the apps, writes the code, runs the research and answers the emails. Quiet Studio is an independent product studio run by one person.</p>
        <Crew names={["capture", "wrenote", "tivex"]} onIsle />
      </header>

      <section className="wrap ab-studio">
        <h2 className="title">About the studio</h2>
        <p className="lead">Quiet Studio is where the apps, the research and the client work share one idea: technology should help you get on with your day, then get out of the way.</p>
        <ul>
          {STUDIO.map(([mascot, name, text, href, link]) => (
            <li key={name}>
              <img src={`/assets/mascots/${mascot}.svg`} alt="" loading="lazy" />
              <h3>{name}</h3>
              <p>{text}</p>
              <Link href={href} className="go">{link} <ArrowUpRight size={14} /></Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap split">
        <div className="ab-lanyard" role="img" aria-label="A name badge on a lanyard with Abhinav's photo. Drag it to swing it.">
          <Suspense fallback={<img src="/assets/lanyard/front.jpg" alt="" />}>
            <Lanyard
              frontImage="/assets/lanyard/front.jpg" backImage="/assets/lanyard/back.png" strapImage="/assets/lanyard/band.png"
              imageFit="cover" cardColor="#ffffff" orientation="portrait" finish="glossy" cornerRadius={0.3} size={0.6}
              anchor="center" strapLength={0.5} strapColor="#111111" strapWidth={0.65} metal="silver" gravity={1}
              damping={0.5} elasticity={0.5} breeze={0.5} interactive intro
            />
          </Suspense>
        </div>
        <div>
          <h2 className="title">Hi, I'm Abhinav</h2>
          <p className="lead">Founder and lead developer of Quiet Studio: a one-person product studio exploring AI, research, open source and the small systems that make life feel more effortless.</p>
          <ul className="ab-facts">{FACTS.map((fact) => <li key={fact}>{fact}</li>)}</ul>
          <p className="links">
            <a className="go" href="https://www.linkedin.com/in/abhinav-krish-639bab314/" target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={14} /></a>
            <a className="go" href="https://github.com/AbhiKrish07" target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={14} /></a>
            <a className="go" href="mailto:hello@thequietstudio.space"><Mail size={17} aria-hidden="true" /> Email <ArrowUpRight size={14} /></a>
          </p>
        </div>
      </section>

      <section className="wrap ab-story">
        <h2 className="title">The longer version</h2>
        <p>I'm building Quiet Studio as a home for useful software, independent research and open-source work. It is where the apps and the research share one point of view: technology should get out of your way.</p>
        <p>My work sits across product design, React, Flutter, Kotlin, Python, Tailwind CSS and SQL.</p>
        <p>My current research explores Sparse Confident Tensor Memory (SCTM): architectures for more stable memory and context retrieval in language models, using ideas including isotropic whitening and discrete authority gating.</p>
        <p>Before Quiet Studio, I built Reflect with Google Cloud NLP and Vertex AI during the Gen AI Exchange Hackathon 2025, developed event software for the AFS South Zone / India Regional Meet serving more than 200 international participants, and took part in Xavier University's Invisible Wars cyber defence challenge.</p>
        <p>Outside software, I've published five books and several digital zines, make minimalist visual systems and digital media, and play competitive badminton. The work is broad by design: the throughline is curiosity made practical.</p>
      </section>

      <section className="ab-quote">
        <figure>
          <blockquote>“The best technology doesn’t ask to be noticed.”</blockquote>
          <figcaption>Abhinav Krish, founder of Quiet Studio</figcaption>
        </figure>
      </section>

      <section className="wrap">
        <h2 className="title">The thread so far</h2>
        <ol className="ab-thread">
          {THREAD.map(([when, name, text]) => (
            <li key={when} className={when === "Now" ? "now" : ""}>
              <span>{when}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
