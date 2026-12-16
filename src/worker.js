// /api/contact (contact form), /api/hit (first-party visit count), /api/admin/* (admin.js). Every other path is served from dist/ as static assets.
// MAIL_TO (a verified Email Routing destination) is a secret set in the Cloudflare dashboard.
import { admin } from "./admin.js";

const ok = (status = 200) =>
  Response.json({ success: status === 200 }, { status });

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|http|curl|wget|python/i;

// One page view: no cookie, raw IP never stored; the visitor id changes every day with a salt kept only for that day.
async function hit(req, env) {
  const ua = req.headers.get("User-Agent") || "";
  if (!ua || BOT.test(ua)) return ok();
  let b;
  try {
    b = await req.json();
  } catch {
    return ok(400);
  }
  const day = new Date().toISOString().slice(0, 10),
    db = env.DB;
  const [, , salt] = await db.batch([
    db.prepare("DELETE FROM salt WHERE day < ?").bind(day),
    db
      .prepare("INSERT OR IGNORE INTO salt VALUES (?, ?)")
      .bind(day, crypto.randomUUID()),
    db.prepare("SELECT s FROM salt WHERE day = ?").bind(day),
  ]);
  const ip = req.headers.get("CF-Connecting-IP") || "";
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(ip + ua + day + salt.results[0].s),
  );
  const vid = [...new Uint8Array(hash)]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
  const v = (x, max) => String(x || "").slice(0, max);
  await db
    .prepare("INSERT INTO hits VALUES (?, ?, ?, ?, ?)")
    .bind(day, v(b.p, 200), b.l === "en" ? "en" : "it", v(b.r, 100), vid)
    .run();
  return ok();
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/admin/")) return admin(req, env, url);
    if (!["/api/contact", "/api/hit"].includes(url.pathname)) return ok(404);
    if (req.method !== "POST") return ok(405);
    if (req.headers.get("Origin") !== url.origin) return ok(403);
    if (url.pathname === "/api/hit") return hit(req, env);

    let f;
    try {
      f = await req.formData();
    } catch {
      return ok(400);
    }
    const v = (k, max) =>
      String(f.get(k) || "")
        .trim()
        .slice(0, max);
    if (f.get("botcheck")) return ok(); // honeypot: pretend it worked
    const name = v("name", 100).replace(/\s+/g, " "),
      email = v("email", 200),
      message = v("message", 5000);
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return ok(400);

    const lines = [
      ["Nome", name],
      ["Email", email],
      ["Tipo", v("tipo", 100)],
      ["Sito", v("sito", 300)],
    ].filter(([, x]) => x);
    try {
      await env.EMAIL.send({
        to: env.MAIL_TO,
        from: { email: "sito@malakagonawala.dev", name: "malakagonawala.dev" },
        replyTo: email,
        subject: `Nuovo messaggio dal sito: ${name}`,
        text: `${lines.map(([k, x]) => `${k}: ${x}`).join("\n")}\n\n${message}`,
      });
    } catch (e) {
      console.error("send failed", e.code, e.message);
      return ok(502);
    }
    return ok();
  },
};
