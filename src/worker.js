// Contact form endpoint. Every other path is served from dist/ as static assets.
// MAIL_TO (a verified Email Routing destination) is a secret set in the Cloudflare dashboard.
const ok = (status = 200) =>
  Response.json({ success: status === 200 }, { status });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== "/api/contact") return ok(404);
    if (req.method !== "POST") return ok(405);
    const origin = req.headers.get("Origin");
    if (origin && new URL(origin).host !== url.host) return ok(403);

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
    const name = v("name", 100),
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
