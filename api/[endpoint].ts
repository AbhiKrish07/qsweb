// Unknown API paths. Real ones have their own file, such as contact.ts.
export default function handler(_req: any, res: any) {
  res.status(404).json({ ok: false });
}
