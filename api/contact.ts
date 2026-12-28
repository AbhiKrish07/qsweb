import nodemailer from "nodemailer";

/**
 * Emails a contact-form message to the studio. Set in Vercel (Settings, Environment Variables):
 *   SMTP_USER, SMTP_PASS   the sending mailbox and its app password
 *   CONTACT_TO             where messages arrive (defaults to SMTP_USER)
 *   SMTP_HOST, SMTP_PORT   optional, default to Gmail
 * Until then it answers 503 and the form opens the visitor's email app instead.
 */
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });

  const { SMTP_USER, SMTP_PASS, CONTACT_TO, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465" } = process.env;

  let body: Record<string, unknown> = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  } catch {
    return res.status(400).json({ ok: false });
  }
  const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
  const name = text(body.name, 100).replace(/[\r\n]+/g, " ");
  const email = text(body.email, 200);
  const message = text(body.message, 5000);
  const tags = Array.isArray(body.tags) ? body.tags.map((tag) => text(tag, 40)).filter(Boolean).slice(0, 12) : [];

  // "website" is a hidden field people never see; only bots fill it
  if (text(body.website, 200)) return res.status(200).json({ ok: true });
  if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return res.status(400).json({ ok: false });
  if (!SMTP_USER || !SMTP_PASS) return res.status(503).json({ ok: false });

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_PORT === "465",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: { name: "Quiet Studio website", address: SMTP_USER },
      to: CONTACT_TO || SMTP_USER,
      replyTo: { name, address: email },
      subject: `Project enquiry from ${name}`,
      text: `${message}\n\nHelp with: ${tags.join(", ") || "not specified"}\n\n${name}\n${email}`,
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("contact: sending failed", error instanceof Error ? error.message : error);
    return res.status(502).json({ ok: false });
  }
}
