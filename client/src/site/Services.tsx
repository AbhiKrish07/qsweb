import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Check, X } from "lucide-react";
import { Isle, NoSky, type Planting } from "./FarIslands";
import { PRODUCTS, landingOf } from "./content";
import Phone from "./Phone";
import ScrollStack, { ScrollStackItem } from "./scrollstack/ScrollStack";
import FilmPhone from "./FilmPhone";
import "./services.css";

/* each plan lists only what it adds to the one before */
const PLANS: { name: string; price: string; text: string; plus?: string; get: string[]; trees: Planting; mascots?: string[]; colour: string; action: string }[] = [
  { name: "Basic", price: "From ₹9,000", text: "One focused piece of work, done properly.", get: ["A landing page, feature or fix", "Design that works on phones", "Put online, with the code yours", "Two rounds of changes, two weeks of free fixes"], trees: [], colour: "#3fae7f", action: "Start small" },
  { name: "Premium", price: "From ₹25,000", text: "A whole product, designed and built.", plus: "Basic", get: ["A full web, mobile or desktop app", "AI workflows and agents", "A launch video"], trees: [["pine", 24, 27, 14], ["leaf", 42, 21, 27], ["pine", 63, 20, 17], ["leaf", 77, 29, 17]], colour: "#ff7a2f", action: "Build my product" },
  { name: "Enterprise", price: "Custom", text: "Bigger or ongoing work, priced with you.", plus: "Premium", get: ["Ongoing work and content", "Your messages answered first", "A monthly arrangement, if you want one"], trees: [["pine", 15, 29, 13], ["pine", 27, 19, 17], ["blossom", 45, 17, 25], ["pine", 60, 16, 12], ["palm", 74, 23, 30], ["palm", 90, 31, 22]], mascots: ["kivuu", "capture", "wrenote", "tivex", "qubit"], colour: "#4a8fe0", action: "Talk it through" },
];

/** Each service spelled out: what it is, and what can be in the scope. */
const OFFER = [
  { name: "Apps and software", tone: "lime", pic: "/assets/products/capture-home_day.jpg", line: "You have an idea or a half-built thing. I turn it into something people can open and use.",
    get: ["Screens and flows agreed before the build", "A web app, phone app or desktop tool", "Accounts, data and the back end behind it", "Put online or packaged so people can use it", "Fixes and changes to something you already have"], fit: "A first version of a product, an internal tool, a club or event app." },
  { name: "AI workflows", tone: "sky", pic: "/assets/products/tivex-bots.jpg", line: "The chores you repeat every week, handed to an assistant that knows your context.",
    get: ["A look at where your time goes now", "Agents that carry out a task step by step", "Memory, so you stop explaining the same thing", "Your tools wired together", "A check by you before anything gets sent out"], fit: "Follow-ups, sorting and summarising, turning messy input into tidy records." },
  { name: "Design and brand", tone: "sand", pic: "/assets/products/wrenote-phone.jpg", line: "How it looks and what it says, so it feels like one thing.",
    get: ["Screen and flow design", "A name, mark, colours and type", "A website that says what you do in plain words", "Layouts for phone and computer"], fit: "A new project that needs a face, or an old one that looks pieced together." },
  { name: "Content", tone: "ink", pic: "/assets/video/capture-film.jpg", film: "/assets/video/capture-film.mp4", line: "Showing the thing you made, so people actually see it.",
    get: ["A short launch film with your product working in it", "Vertical clips for Reels and Shorts", "Posts and visuals for the announcement", "Captions and the right size for each place"], fit: "A launch, a new feature, or a product nobody has seen yet." },
];

const STEPS = [
  ["You write to me", "Say what you want to build or fix, in your own words. A rough note is enough."],
  ["We agree the scope", "What is in, what is out, what it costs and roughly when."],
  ["You watch it take shape", "Working pieces as they are made, so changes happen early."],
  ["It ships", "Put where people can use it, with what you need to keep it going."],
];

const BEFORE = [["Hire separately", "A developer, a designer and an editor, found one by one."], ["Explain it again", "Every new person needs the whole story."], ["Stitch it together", "You make the pieces match."]];
const AFTER = [["One message", "Say what you want to build or fix."], ["One agreed scope", "What is in, what is out and what it costs."], ["Working pieces", "You see them as they are made."]];

const FAQ = [
  ["Which plan do I need?", "Basic is for one focused job, such as a landing page, a feature or a fix. Premium is for a whole app. Enterprise is for bigger or ongoing work. If you are not sure, tell me what you want and I will say which fits."],
  ["Is the price on the plan the final price?", "It is the starting price. You get the scope and the final price in writing before any work starts."],
  ["How long will it take?", "That depends on the size of the job. We agree on a rough date along with the scope, and you see working pieces as they are made."],
  ["What if I want changes?", "Every plan includes two rounds of changes and two weeks of free fixes. Anything beyond that we talk about and price first."],
  ["Can you fix something that already exists?", "Yes. Send me what you have and tell me what is wrong with it. A single fix or feature fits the Basic plan."],
];

/** The four services as cards that stack as you scroll. Small or short screens get a plain list. */
function Offer() {
  const [stacked, setStacked] = useState(() => window.matchMedia(STACK).matches);
  useEffect(() => {
    const query = window.matchMedia(STACK);
    const change = () => setStacked(query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);

  /* narrow or short screens: a card taller than the screen scrolls through, holds at its foot, and the next slides over it */
  const deck = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = deck.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(box.children) as HTMLElement[];
    let frame = 0;
    const update = () => {
      frame = 0;
      const tops = cards.map((card) => card.getBoundingClientRect().top);
      cards.forEach((card, i) => {
        const hold = Math.min(84, window.innerHeight - card.offsetHeight - 12);
        card.style.top = `${hold}px`;
        /* how far the next card has come up over this one */
        const covered = i + 1 < cards.length ? Math.min(1, Math.max(0, (window.innerHeight - tops[i + 1]) / (window.innerHeight * 0.85))) : 0;
        card.style.scale = String(1 - covered * 0.1);
        card.style.filter = covered ? `brightness(${1 - covered * 0.22})` : "";
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const sized = new ResizeObserver(schedule);
    cards.forEach((card) => sized.observe(card));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [stacked]);

  const cards = OFFER.map((service, i) => {
    const name = `sv-svc sv-${service.tone}${i % 2 ? " is-flip" : ""}`;
    const body = (
      <>
            <div>
              <b>0{i + 1}</b>
              <h3>{service.name}</h3>
              <p>{service.line}</p>
              <ul>{service.get.map((item) => <li key={item}><Check size={17} /> {item}</li>)}</ul>
              <p className="sv-fit"><strong>Good for:</strong> {service.fit}</p>
              <Link href="/contact" className="sv-btn">Ask about this <ArrowRight size={16} /></Link>
            </div>
            {service.film
              ? <figure className="has-film"><FilmPhone src={service.film} poster={service.pic} label="The Capture launch film" /></figure>
              : <figure className="has-phone"><Phone src={service.pic} /></figure>}
      </>
    );
    return stacked
      ? <ScrollStackItem key={service.name} itemClassName={name}>{body}</ScrollStackItem>
      : <article key={service.name} className={name}>{body}</article>;
  });

  if (!stacked) return <div className="svc-deck" ref={deck}>{cards}</div>;
  return (
    <ScrollStack useWindowScroll smoothScroll={false} stackPosition={88} itemStackDistance={18} itemDistance={120} baseScale={0.9} itemScale={0.03} dimAmount={0.1} holdDistance={120} className="svc-stack">
      {cards}
    </ScrollStack>
  );
}

const STACK = "(min-width: 761px) and (min-height: 640px)";

export default function Services() {
  const [, go] = useLocation();
  const open = (to: string) => (to.startsWith("/") ? go(to) : window.location.assign(to));

  return (
    <>
      <header className="sv-hero">
        <h1 className="sv-title">Services<svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M6 22 C 70 4, 180 4, 294 16" /></svg></h1>
        <h2 className="sv-claim">One studio that designs, builds and <em>shows</em> your product</h2>
        <p>We build for a few teams at a time, with the same hands that build our own apps.</p>
        <Link href="/contact" className="sv-btn">Start a project <ArrowRight size={16} /></Link>
        <div className="sv-fan">
          {PRODUCTS.map((p) => (
            <img
              key={p.name} src={`/assets/products/${p.shots[0]}.jpg`} alt={`See ${p.name}`} role="link" tabIndex={0}
              onClick={() => open(landingOf(p))}
              onKeyDown={(event) => event.key === "Enter" && open(landingOf(p))}
            />
          ))}
        </div>
      </header>

      <section className="sv-sec sv-offer">
        <h2>Exactly what you get</h2>
        <Offer />
      </section>

      <section className="sv-sec">
        <h2>How a project runs</h2>
        <ol className="sv-steps">
          {STEPS.map(([name, text], i) => <li key={name} className="sv-step"><i>{i + 1}</i><h3>{name}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="sv-sec">
        <h2>Before and after</h2>
        <div className="sv-two">
          <div className="sv-way sv-old">
            <small>The usual way</small>
            <ul>
              {BEFORE.map(([name, text]) => <li key={name}><i aria-hidden="true"><X size={14} strokeWidth={3} /></i><h3>{name}</h3><p>{text}</p></li>)}
            </ul>
          </div>
          <svg className="sv-turn" viewBox="0 0 90 60" aria-hidden="true"><path d="M6 40 C 24 8, 58 6, 80 30" /><path d="M66 28 L 82 33 L 80 16" /></svg>
          <div className="sv-way sv-new">
            <small>With Quiet Studio</small>
            <ul>
              {AFTER.map(([name, text]) => <li key={name}><i aria-hidden="true"><Check size={14} strokeWidth={3} /></i><h3>{name}</h3><p>{text}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="sv-sec sv-price" id="pricing">
        <h2>Pricing</h2>
        <p className="sv-lede">You get the scope and the final price in writing before any work starts.</p>
        <NoSky />
        <div className="sv-plans">
          {PLANS.map((plan) => (
            <div key={plan.name} className="sv-plan" style={{ "--plan": plan.colour } as CSSProperties}>
              <div className="sv-plan-in">
                <span className="sv-plan-isle"><Isle name={`plan-${plan.name.toLowerCase()}`} trees={plan.trees} mascots={plan.mascots} /></span>
                <h3>{plan.name} plan</h3>
                <strong>{plan.price}</strong>
                <p>{plan.text}</p>
                <span className="sv-plan-rule" aria-hidden="true">✳</span>
                <ul>
                  {plan.plus && <li className="sv-plan-plus">Everything in {plan.plus}, and:</li>}
                  {plan.get.map((feature) => <li key={feature}><i aria-hidden="true"><Check size={12} strokeWidth={3} /></i>{feature}</li>)}
                </ul>
                <Link href="/contact" className="sv-plan-btn">{plan.action}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sv-sec sv-faq">
        <h2>Questions, answered</h2>
        <p className="sv-ask">Something else on your mind? <Link href="/contact">Ask me</Link></p>
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
