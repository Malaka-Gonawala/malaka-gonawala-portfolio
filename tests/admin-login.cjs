// /admin login (src/admin.js): Access token check, and the session cookie that ends with the browser. Runs the Worker in Node with its own key pair: no build, no server, no real login.
// Run: node tests/admin-login.cjs
const path = require("path");
const TEAM = "team.test",
  AUD = "aud1",
  ORIGIN = "https://site.test";
let fails = 0;
const same = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log(
    `${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + JSON.stringify(got)}`,
  );
  if (!ok) fails++;
};
const b64 = (x) => Buffer.from(x).toString("base64url");

(async () => {
  const { default: worker } = await import(
    path.join(__dirname, "../src/worker.js")
  );
  const alg = {
      name: "RSASSA-PKCS1-v1_5",
      hash: "SHA-256",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
    },
    pair = () => crypto.subtle.generateKey(alg, true, ["sign", "verify"]),
    key = await pair(),
    other = await pair(),
    jwk = await crypto.subtle.exportKey("jwk", key.publicKey);
  globalThis.fetch = async (u) => {
    if (u !== `https://${TEAM}/cdn-cgi/access/certs`) throw new Error(u);
    return Response.json({ keys: [{ ...jwk, kid: "k1" }] });
  };
  // a token issued `age` seconds ago, valid 24 hours
  const token = async (age, k = key, c = {}) => {
    const iat = Math.floor(Date.now() / 1000) - age,
      body = [
        { alg: "RS256", kid: "k1" },
        { iss: `https://${TEAM}`, aud: [AUD], iat, exp: iat + 86400, ...c },
      ]
        .map((x) => b64(JSON.stringify(x)))
        .join("."),
      sig = await crypto.subtle.sign(alg.name, k.privateKey, Buffer.from(body));
    return `${body}.${b64(sig)}`;
  };
  const env = {
    ACCESS_TEAM: TEAM,
    ACCESS_AUD: AUD,
    ASSETS: { fetch: async (u) => new Response(new URL(u).pathname) },
  };
  const get = async (p, jwt, cookie) => {
    const r = await worker.fetch(
      new Request(ORIGIN + p, {
        headers: {
          ...(jwt && { "Cf-Access-Jwt-Assertion": jwt }),
          ...(cookie && { Cookie: cookie }),
        },
      }),
      env,
    );
    return {
      s: r.status,
      body: await r.text(),
      set: r.headers.get("Set-Cookie"),
      to: r.headers.get("Location"),
    };
  };
  const API = "/api/admin/stats",
    OUT = "/cdn-cgi/access/logout",
    BACK = `${OUT}?returnTo=${encodeURIComponent(ORIGIN + "/admin?in")}`,
    MINE = "a=b; mg-admin=1";

  let r = await get("/admin", await token(2));
  same("just logged in: the panel", [r.s, r.body], [200, "/admin"]);
  same(
    "with a cookie that has no end date",
    r.set,
    "mg-admin=1; Path=/; HttpOnly; Secure; SameSite=Lax",
  );
  const c = r.set.split(";")[0];
  same("its API calls work", (await get(API, await token(5), c)).s, 200);
  r = await get("/admin", await token(80000), MINE);
  same("hours later, same browser: the panel", [r.s, r.set], [200, null]);
  same("and the API", (await get(API, await token(80000), MINE)).s, 200);

  r = await get("/admin", await token(61));
  same("browser closed since: log out, then back", [r.s, r.to], [302, BACK]);
  same("no cookie on that answer", r.set, null);
  same("API without the cookie", (await get(API, await token(61))).s, 403);
  same(
    "API without the cookie, just logged in",
    (await get(API, await token(2))).s,
    403,
  );
  r = await get("/admin?in", await token(61));
  same("still the old token after logging out: no loop", r.to, OUT);
  r = await get("/admin?in", await token(2));
  same(
    "new login: the cookie, then the plain address",
    [r.s, r.to, !!r.set],
    [302, "/admin", true],
  );
  r = await get("/admin", await token(61), "xmg-admin=1; mg-admin=10");
  same("another cookie doesn't count", r.s, 302);

  /* the cookie alone opens nothing */
  for (const [name, jwt] of [
    ["no token", null],
    ["garbage", "a.b.c"],
    ["another key", await token(2, other)],
    ["expired", await token(90000)],
    ["another application", await token(2, key, { aud: ["x"] })],
  ])
    same(
      `cookie with ${name}: 404 page and 403`,
      [(await get("/admin", jwt, MINE)).s, (await get(API, jwt, MINE)).s],
      [404, 403],
    );
  env.DEV_ADMIN = "1";
  same("DEV_ADMIN does nothing on a real address", (await get(API)).s, 403);
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
