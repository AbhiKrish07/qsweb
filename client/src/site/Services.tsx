import { useEffect, useState, type CSSProperties } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Check, X } from "lucide-react";
import { Isle, NoSky, type Planting } from "./FarIslands";
import { PRODUCTS, SERVICES, landingOf } from "./content";
import RelayDemo from "./RelayDemo";
import Phone, { isPhone } from "./Phone";
import ScrollStack, { ScrollStackItem } from "./scrollstack/ScrollStack";
import FilmPhone from "./FilmPhone";
import MacBook from "./MacBook";
import "./services.css";

/** A real picture for each card, in the same order as DETAILS. */
const PICTURES = [
  ["/assets/products/wrenote-phone.jpg", "/assets/products/capture-home_day.jpg", "/assets/products/kivuu.jpg"],
  ["/assets/products/tivex-bots.jpg", "/assets/products/capture-context_night.jpg", "/assets/products/kivuu.jpg"],
  ["/assets/products/wrenote.jpg", "/assets/showcase/capture.webp", "/assets/showcase/research-sctm.webp"],
  ["/assets/art/tivex-intro.jpg", "/assets/quiet/capture-reel-poster.jpg", "/assets/showcase/wrenote.webp"],
];

const FEATURES = ["A landing page, feature or fix", "Design that works on phones", "Put online, with the code yours", "Two rounds of changes", "Two weeks of free fixes", "A full web, mobile or desktop app", "AI workflows and agents", "A launch video", "Ongoing work and content"];

/* has: how many of FEATURES, from the top, the plan includes */
const PLANS: { name: string; price: string; text: string; has: number; trees: Planting; mascots?: string[]; colour: string; action: string }[] = [
  { name: "Basic", price: "From ₹9,000", text: "One focused piece of work, done properly.", has: 5, trees: [], colour: "#3fae7f", action: "Get started" },
  { name: "Premium", price: "From ₹25,000", text: "A whole product, designed and built.", has: 8, trees: [["pine", 24, 27, 14], ["leaf", 42, 21, 27], ["pine", 63, 20, 17], ["leaf", 77, 29, 17]], colour: "#ff7a2f", action: "Get started" },
  { name: "Enterprise", price: "Custom", text: "Bigger or ongoing work, priced with you.", has: 9, trees: [["pine", 15, 29, 13], ["pine", 27, 19, 17], ["blossom", 45, 17, 25], ["pine", 60, 16, 12], ["palm", 74, 23, 30], ["palm", 90, 31, 22]], mascots: ["kivuu", "capture", "wrenote", "tivex", "qubit"], colour: "#4a8fe0", action: "Message us" },
];

/** Three things under each service, in the same order as SERVICES. */
const DETAILS: [string, string][][] = [
  [["Web apps", "From the first screen to the deployed site, with the accounts and data behind it."], ["Mobile apps", "Phone apps designed around the one thing people open them to do."], ["Desktop apps", "Small, fast tools that live on your computer, next to your work."]],
  [["Agents", "Assistants that carry out a task for you, step by step."], ["Memory", "Context your tools keep, so you stop explaining the same thing."], ["Automation", "The repeated chores between your tools, wired together."]],
  [["Product design", "Screens and flows worked out before anything is built."], ["Identity", "A name, a mark, colours and type that hang together."], ["Website", "A site that says what you do in plain words."]],
  [["Launch videos", "A short film that shows the product working."], ["Short clips", "Vertical edits made for the feed."], ["Posts", "Writing and visuals to announce what you shipped."]],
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

const SWAPS = [
  ["A development team", "Apps and software"],
  ["An automation consultant", "AI workflows"],
  ["A design agency", "Design and brand"],
  ["A video editor", "Content"],
];

const BEFORE = [["Hire separately", "A developer, a designer and an editor, found one by one."], ["Explain it again", "Every new person needs the whole story."], ["Stitch it together", "You make the pieces match."]];
const AFTER = [["One message", "Say what you want to build or fix."], ["One agreed scope", "What is in, what is out and what it costs."], ["Working pieces", "You see them as they are made."]];

const FAQ = [
  ["Which plan do I need?", "Basic is for one focused job, such as a landing page, a feature or a fix. Premium is for a whole app. Enterprise is for bigger or ongoing work. If you are not sure, tell me what you want and I will say which fits."],
  ["Is the price on the plan the final price?", "It is the starting price. It depends on the scope, so you get the scope and the final price in writing before any work starts."],
  ["How long will it take?", "That depends on the size of the job. We agree on a rough date along with the scope, and you see working pieces as they are made."],
  ["What if I want changes?", "Every plan includes two rounds of changes. Anything beyond that, or outside the agreed scope, we talk about and price first."],
  ["What happens after it is delivered?", "It is put online and the code is yours. Every plan includes two weeks of free fixes."],
  ["Who does the work?", "I do. You talk to the same person who designs and builds it."],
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

  if (!stacked) return <>{cards}</>;
  return (
    <ScrollStack useWindowScroll smoothScroll={false} stackPosition={88} itemStackDistance={18} itemDistance={120} baseScale={0.9} itemScale={0.03} dimAmount={0.1} holdDistance={120} className="svc-stack">
      {cards}
    </ScrollStack>
  );
}

const STACK = "(min-width: 761px) and (min-height: 640px)";

export default function Services() {
  const [tab, setTab] = useState(0);
  const [, go] = useLocation();
  useEffect(() => {
    PICTURES.flat().forEach((src) => { new Image().src = src; });
  }, []);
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

      <section className="sv-sec">
        <h2>Everything you need to ship it</h2>
        <div className="sv-tabs" role="tablist" aria-label="Services">
          {SERVICES.map((service, i) => (
            <button key={service.name} type="button" role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>{service.name}</button>
          ))}
        </div>
        <p className="sv-lede">{SERVICES[tab].text}</p>
        <div className="sv-three" role="tabpanel" key={tab}>
          {DETAILS[tab].map(([name, text], i) => (
            <div key={name} className="sv-card" data-tab={tab}>
              <figure className={isPhone(PICTURES[tab][i]) ? "has-phone" : "has-mac"}>{isPhone(PICTURES[tab][i]) ? <Phone src={PICTURES[tab][i]} /> : <MacBook src={PICTURES[tab][i]} />}</figure>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        {SERVICES[tab].name === "AI workflows" && <RelayDemo />}
      </section>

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

      <section className="sv-band">
        <h2>One place instead of four</h2>
        <p>Most projects get split across people who never meet. Here it stays with one.</p>
        <p className="sv-us">that’s us, all four
          <svg viewBox="0 0 70 60" aria-hidden="true"><path d="M6 8 C 40 4, 58 22, 50 50" /><path d="M38 40 L 50 52 L 60 38" /></svg>
        </p>
        <ul>
          {SWAPS.map(([old, service]) => (
            <li key={old}>
              <s>{old}</s>
              <svg className="sv-arrow" viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 14 C 30 6, 70 20, 112 12" /><path d="M101 4 L 115 12 L 102 21" />
              </svg>
              <span><Check size={16} /> {service}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="sv-sec">
        <h2>Before and after</h2>
        <div className="sv-two">
          <div className="sv-way">
            <small>The usual way</small>
            {BEFORE.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
          </div>
          <div className="sv-way sv-new">
            <small>With Quiet Studio</small>
            {AFTER.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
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
                  {FEATURES.map((feature, i) => {
                    const has = i < plan.has;
                    return (
                      <li key={feature} className={has ? undefined : "is-off"}>
                        <i aria-hidden="true">{has ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}</i>
                        {feature}
                        {has ? null : <span className="sv-sr"> (not included)</span>}
                      </li>
                    );
                  })}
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
