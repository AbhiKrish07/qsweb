import FarIslands from "./FarIslands";
import Crew from "./Crew";
import { FormEvent, useState } from "react";
import "./build-with-us.css";

/** Markup and styles follow build-with-us.html; only the words and links are Quiet Studio's. */

const EMAIL = "hello@thequietstudio.space";

const SERVICES = ["Website", "Mobile App", "Web App", "E-Commerce", "Visual Identity", "3D & Motion", "Digital Marketing", "Growth & Consulting", "Other"];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/AbhiKrish07", bg: "#f3f4f6", fg: "#1f2937", icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhinav-krish-639bab314/", bg: "#dbeafe", fg: "#2563eb", icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></> },
];

/** `inPage` is the same card used as the closing section of another page, so its headline steps down to an h2. */
export default function Contact({ inPage = false }: { inPage?: boolean }) {
  const Headline = inPage ? "h2" : "h1";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mail">("idle");

  const toggle = (tag: string) => setTags((t) => (t.includes(tag) ? t.filter((x) => x !== tag) : [...t, tag]));

  // Send through /api/contact; if that can't, open the message in the visitor's own email app.
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, tags, website }),
      });
      if (res.ok && (await res.json()).ok) return setStatus("sent");
    } catch {
      /* fall through to the email app */
    }
    const body = `${message}\n\nHelp with: ${tags.join(", ") || "not specified"}\n\n${name}\n${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    setStatus("mail");
  };

  return (
    <div className="bw">
      <div className="bw-card">
        <div className="bw-sky" aria-hidden="true" />
        <FarIslands />
        <Crew names={["capture", "kivuu", "wrenote", "tivex", "qubit"]} className="crew-contact" onIsle />
        {status === "sent" && (
          <svg className="bw-plane" viewBox="0 0 64 64" aria-hidden="true"><path d="M4 30 60 6 44 58 30 40z" fill="#fff" /><path d="M30 40 60 6 24 36v16z" fill="#cbdcf5" /></svg>
        )}
        <div className="bw-content">
          <div className="bw-spacer" />
          <div className="bw-bottom">
            <Headline className="bw-headline">
              We craft bold ideas
              <br />
              and ship them as <span>products</span>
            </Headline>
            <div className="bw-formwrap" id="hello">
              <div className="bw-fcard">
                <h2>Say hello! 👋</h2>
                <div className="bw-mailrow">
                  <div>
                    <small>Drop us a line</small>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </div>
                  <div className="bw-socials">
                    {SOCIALS.map((s) => (
                      <a key={s.label} href={s.href} className="bw-sb" style={{ background: s.bg, color: s.fg }} aria-label={s.label}
                        target="_blank" rel="noreferrer">
                        <svg viewBox="0 0 24 24">{s.icon}</svg>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="bw-or"><i /><span>OR</span><i /></div>
                {status === "sent" || status === "mail" ? (
                  <div className="bw-ok show" role="status">
                    <div className="bw-chk">✓</div>
                    <h3>{status === "sent" ? "Message sent" : "Almost there"}</h3>
                    <p>{status === "sent" ? "Thanks. We'll reply to the email you gave." : "Your email app should open with the message ready. Press send there."}</p>
                  </div>
                ) : (
                  <form onSubmit={submit}>
                    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1 }} />
                    <label className="bw-l">Tell us about your vision</label>
                    <div className="bw-row" style={{ marginTop: -8 }}>
                      <input className="bw-in" required placeholder="Full name" aria-label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                      <input className="bw-in" required type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <textarea className="bw-in" required rows={4} placeholder="What are you looking to build or improve..." aria-label="Your message" style={{ marginTop: -8 }} value={message} onChange={(e) => setMessage(e.target.value)} />
                    <div style={{ marginTop: -8 }}>
                      <span className="bw-l">I need help with...</span>
                      <div className="bw-tags">
                        {SERVICES.map((t) => (
                          <button key={t} type="button" className={`bw-tag ${tags.includes(t) ? "on" : ""}`} aria-pressed={tags.includes(t)} onClick={() => toggle(t)}>{t}</button>
                        ))}
                      </div>
                    </div>
                    <button className="bw-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send my message"}</button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
