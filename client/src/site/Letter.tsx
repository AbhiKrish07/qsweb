import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

// Same number of points, so one shape can fold into the other.
const FLAT =
  "polygon(0% 1.2%, 9% 0%, 23% 0.9%, 41% 0.1%, 58% 1%, 74% 0.2%, 90% 1.1%, 100% 0.3%, 99.2% 14%, 100% 31%, 99% 47%, 99.8% 66%, 98.9% 83%, 100% 99%, 86% 99.1%, 71% 100%, 52% 99%, 36% 99.8%, 19% 99%, 6% 100%, 0.2% 98.6%, 1% 80%, 0% 62%, 0.9% 44%, 0.1% 27%, 0.8% 12%)";
const WAD =
  "polygon(16% 18%, 25% 9%, 31% 22%, 43% 6%, 56% 17%, 68% 5%, 77% 19%, 90% 13%, 82% 27%, 96% 38%, 83% 49%, 94% 63%, 80% 71%, 87% 88%, 72% 80%, 63% 95%, 52% 82%, 39% 94%, 28% 79%, 12% 87%, 19% 72%, 4% 61%, 18% 51%, 6% 38%, 20% 31%, 9% 21%)";

/** The note at the foot of every page. Hold it and it crumples into your hand; let go and it flattens back. */
export default function Letter() {
  const wrap = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  /* not every browser has a mail app to open, so the address is copied as well */
  const copyAddress = () => {
    navigator.clipboard?.writeText("hello@thequietstudio.space").then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }, () => {});
  };

  useEffect(() => {
    const box = wrap.current;
    const paper = sheet.current;
    if (!box || !paper || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ball = document.createElement("img");
    ball.src = "/assets/art/paper-ball.png";
    ball.alt = "";
    ball.className = "paper-ball";
    document.body.appendChild(ball);
    gsap.set(paper, { clipPath: FLAT });

    let held = false;
    let timer = 0;
    let start = { x: 0, y: 0 };
    let last = 0;
    let timeline: gsap.core.Timeline | null = null;

    // where the sheet sits when flat, measured from the wrapper so the sheet's own scale does not matter
    const home = () => {
      const r = box.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    };
    const small = () => Math.min(1, 210 / Math.max(box.offsetWidth, box.offsetHeight));

    // the ball is placed directly, with no easing, so it never trails behind the hand
    const carry = (x: number, y: number) => gsap.set(ball, { x, y });

    const crumple = () => {
      held = true;
      last = start.x;
      box.classList.add("is-balled");
      document.body.classList.add("is-holding-paper");
      window.getSelection()?.removeAllRanges();
      const c = home();
      gsap.killTweensOf([ball, paper]);
      timeline?.kill();
      gsap.set(ball, { x: start.x, y: start.y, scale: 0.6, rotation: 0, opacity: 0 });
      timeline = gsap
        .timeline()
        .to(paper, { x: start.x - c.x, y: start.y - c.y, scale: small(), rotation: 18, clipPath: WAD, duration: 0.11, ease: "power2.in" })
        .set(paper, { opacity: 0 })
        .set(ball, { opacity: 1 }, "<")
        .to(ball, { scale: 1, rotation: 30, duration: 0.14, ease: "back.out(2.4)" }, "<");
    };

    const release = () => {
      window.clearTimeout(timer);
      if (!held) return;
      held = false;
      document.body.classList.remove("is-holding-paper");
      const c = home();
      timeline?.kill();
      gsap.killTweensOf([ball, paper]);
      const at = { x: Number(gsap.getProperty(ball, "x")), y: Number(gsap.getProperty(ball, "y")) };
      gsap.set(paper, { x: at.x - c.x, y: at.y - c.y, scale: small(), clipPath: WAD, opacity: 0 });
      timeline = gsap
        .timeline({ onComplete: () => box.classList.remove("is-balled") })
        .to(ball, { x: c.x, y: c.y, rotation: "+=200", duration: 0.22, ease: "power3.out" })
        .set(ball, { opacity: 0 })
        .set(paper, { x: 0, y: 0, opacity: 1 }, "<")
        .to(paper, { scale: 1, rotation: 0, clipPath: FLAT, duration: 0.24, ease: "back.out(1.4)" }, "<");
    };

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      // a press on a link, or just beside it, is meant for the link
      const nearLink = Array.from(paper.querySelectorAll("a")).some((link) => {
        const r = link.getBoundingClientRect();
        return event.clientX > r.left - 18 && event.clientX < r.right + 18 && event.clientY > r.top - 14 && event.clientY < r.bottom + 14;
      });
      if (nearLink) return;
      start = { x: event.clientX, y: event.clientY };
      if (event.pointerType === "mouse") {
        event.preventDefault();
        crumple();
      } else {
        // a finger has to rest for a moment, so scrolling past the letter still works
        timer = window.setTimeout(crumple, 260);
      }
    };
    const move = (event: PointerEvent) => {
      if (!held) {
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) window.clearTimeout(timer);
        return;
      }
      start = { x: event.clientX, y: event.clientY };
      const tilt = gsap.utils.clamp(-25, 25, (event.clientX - last) * 1.6);
      last = event.clientX;
      carry(event.clientX, event.clientY);
      gsap.to(ball, { rotation: 30 + tilt, duration: 0.12, overwrite: "auto" });
      // the sheet folds toward wherever the hand is now
      if (timeline?.isActive()) {
        timeline.progress(1);
      }
    };
    const holdStill = (event: TouchEvent) => {
      if (held) event.preventDefault();
    };

    paper.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", release);
    window.addEventListener("touchmove", holdStill, { passive: false });
    return () => {
      window.clearTimeout(timer);
      paper.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
      window.removeEventListener("touchmove", holdStill);
      document.body.classList.remove("is-holding-paper");
      timeline?.kill();
      gsap.killTweensOf([ball, paper]);
      ball.remove();
    };
  }, []);

  return (
    <div className="letter-wrap" ref={wrap}>
      <span className="letter-tape" aria-hidden="true" />
      <article className="letter" aria-label="A note from Abhinav" ref={sheet}>
        <p className="letter-hello">Hello, you made it to the end.</p>
        <p>Thank you for stopping by. And if you use anything I have made here, thank you for that too.</p>
        <p>Quiet Studio is small. It is me, a college student, building things I wanted for myself and hoping they are useful to you as well.</p>
        <p>Every time you try something, report a bug or tell me what confused you, the next version gets better. Please keep doing that.</p>
        <p>If you want to say hi, write to <a href="mailto:hello@thequietstudio.space" onClick={copyAddress}>hello@thequietstudio.space</a>.{copied && <span className="letter-copied" role="status">Address copied</span>}</p>
        <p className="letter-sign">Warmly,<span>Abhinav</span></p>
      </article>
      <p className="letter-hint" aria-hidden="true">
        <svg viewBox="0 0 40 34"><path d="M36 30C22 30 9 22 7 4M2 11l5-8 7 6" /></svg>
        <span>hold the note to crumple it</span>
      </p>
    </div>
  );
}
