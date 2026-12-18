// Contact form endpoint, and the first-visit language redirect for HTML pages. Everything else is served from dist/ as static assets.
// MAIL_TO (a verified Email Routing destination) is a secret set in the Cloudflare dashboard.
const ok = (status = 200) =>
  Response.json({ success: status === 200 }, { status });

/* A first visit (no mg-lang cookie) goes to the same page in the language the browser ranks higher of IT and EN; other languages get EN.
   No Accept-Language header (crawlers) or a bot user agent: no redirect, so search engines see every page as it is. */
const page = async (req, env, url) => {
  const res = await env.ASSETS.fetch(req),
    h = req.headers,
    al = h.get("Accept-Language");
  if (
    res.status !== 200 ||
    !al ||
    /(^|;\s*)mg-lang=/.test(h.get("Cookie") || "") ||
    /bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|whatsapp|inspectiontool/i.test(
      h.get("User-Agent") || "",
    )
  )
    return res;
  const tags = al
      .split(",")
      .map((s) => s.trim().split(";q="))
      .filter(([, q = 1]) => +q > 0)
      .sort((a, b) => (b[1] ?? 1) - (a[1] ?? 1))
      .map(([t]) => t.slice(0, 2).toLowerCase()),
    rank = (l) => tags.indexOf(l) + 1 || 99,
    want = rank("it") < rank("en") ? "it" : "en";
  if (want === (/^\/en(\/|$)/.test(url.pathname) ? "en" : "it")) return res;
  const alt = (await res.clone().text()).match(
    `hrefLang="${want}" href="([^"]+)"`,
  )?.[1];
  if (!alt) return res;
  return new Response(null, {
    status: 302,
    headers: {
      Location: new URL(alt).pathname + url.search,
      "Set-Cookie": `mg-lang=${want}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`,
      Vary: "Accept-Language, Cookie",
    },
  });
};

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return page(req, env, url);
    if (url.pathname !== "/api/contact") return ok(404);
    if (req.method !== "POST") return ok(405);
    if (req.headers.get("Origin") !== url.origin) return ok(403);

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
