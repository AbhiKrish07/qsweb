import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Hero from "./Hero";
import Statement from "./Statement";
import Showcase from "./Showcase";
import ServicesBento from "./ServicesBento";
import MoreProjects from "./MoreProjects";
import Waterway from "./Waterway";
import Footer from "./Footer";
import "./hero.css";
import "./home.css";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="flow">
      <Waterway />

      <section className="hs hs-say">
        <Statement />
      </section>

      <section className="hs">
        <div className="sec-head">
          <div><h2>What we're<br />building</h2></div>
          <p>Tools for remembering, studying, building and researching. We make each one because we need it ourselves.</p>
        </div>
        <Showcase />
      </section>

      <section className="hs">
        <div className="sec-head">
          <div><h2>We build for<br />others too</h2></div>
          <p>A few client projects at a time, with the same hands that build our own apps.</p>
        </div>
        <ServicesBento />
      </section>

      <section className="hs hs-lime">
        <div>
            {["atom", "chart", "flask", "glass", "graph", "ket", "chip", "spark", "spark"].map((art, i) => (
              <img key={i} className={`rx rx-${i + 1}`} src={`/assets/art/bg/research/home-${art}.svg`} alt="" aria-hidden="true" loading="lazy" />
            ))}
            <h2>And we research</h2>
            <p>Memory for AI systems and quantum computing, including a published paper.</p>
            <Link href="/research">Read the research <ArrowRight size={16} /></Link>
        </div>
      </section>

      <MoreProjects />

      <Footer letter />
      </div>
    </>
  );
}
