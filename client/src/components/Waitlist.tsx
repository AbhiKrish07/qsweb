import { FormEvent, useId, useState } from "react";
import { playClick } from "@/lib/sound";

const LOOPS_FORM_ACTION = "https://app.loops.so/api/newsletter-form/cmatylqt31ghsxb0izxxyerf0";

export function Waitlist() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    playClick();
    setStatus("loading");
    try {
      const res = await fetch(LOOPS_FORM_ACTION, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email: email.trim(), userGroup: "Capture", mailingLists: "" }).toString(),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return <p className="qs-done" role="status">You're on the list. We'll email you when Capture opens.</p>;
  }

  return (
    <form className="qs-form" onSubmit={submit}>
      <label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} type="email" required placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Joining…" : "Join waitlist"}
      </button>
      {status === "error" && <p className="qs-error" role="alert">That didn't go through. Please try again.</p>}
    </form>
  );
}
