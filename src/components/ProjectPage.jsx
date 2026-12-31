import { PROJECTS, SIZE, nextOf } from "../content/projects.js";
import { PACKAGES } from "../content/packages.js";

/* Project page in the Bendata layout (case3), for the projects in content/projects.js. */
const T = {
  it: {
    home: "/",
    work: "Lavori",
    base: "/lavori/",
    live: "Sito online",
    code: "Vedi il codice",
    newTab: " (si apre in una nuova scheda)",
    screens: "Schermate",
    story: (n) =>
      n > 1 ? `Il progetto in ${n} punti` : "Il progetto in breve",
    phone: "Telefono",
    scroll: "Scorri",
    a11y: "Accessibilità",
    tech: "Dettagli tecnici",
    credit: "Crediti",
    note: "Nota",
    next: "Prossimo progetto",
    /* project CTA mix (Release 2) */
    contact: "/contatti",
    pk: "/pacchetti",
    biz: "Hai un'attività?",
    yours: (pr) => `Il tuo sito, a partire da ${pr}`,
    together: "Lavoriamo insieme",
    want: "Voglio un sito così",
    from: (n, pr) => `${n} · a partire da ${pr}`,
    terms:
      "Prima di iniziare ricevi il prezzo definitivo per iscritto. Paghi in due rate: 50% per iniziare, 50% a lavoro finito. Dominio e hosting non sono inclusi.",
    compare: "Confronta i pacchetti",
    see: "Guarda il progetto",
    try: "01 · Prova",
    visit: "Visita il sito",
    read: "02 · Leggi",
    ghp: (n) => `${n}, online su GitHub Pages`,
    hire: "Contattami",
  },
  en: {
    home: "/en/",
    work: "Work",
    base: "/en/work/",
    live: "Live site",
    code: "View code",
    newTab: " (opens in a new tab)",
    screens: "Screens",
    story: (n) =>
      n > 1 ? `The project in ${n} parts` : "The project in brief",
    phone: "Phone",
    scroll: "Scroll",
    a11y: "Accessibility",
    tech: "Technical details",
    credit: "Credit",
    note: "Note",
    next: "Next project",
    contact: "/en/contact",
    pk: "/en/packages",
    biz: "Got a business?",
    yours: (pr) => `Your site, from ${pr}`,
    together: "Let's work together",
    want: "I want a site like this",
    from: (n, pr) => `${n} · from ${pr}`,
    terms:
      "Before we start you get the final price in writing. You pay in two instalments: 50% to start, 50% when the work is done. Domain and hosting are not included.",
    compare: "Compare the packages",
    see: "See the project",
    try: "01 · Try",
    visit: "Visit the site",
    read: "02 · Read",
    ghp: (n) => `${n}, live on GitHub Pages`,
    hire: "Hire me",
  },
};

const Arrow = ({ d = "M7 17 17 7M9 7h8v8" }) => (
  <span className="ar" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  </span>
);
const Out = ({ href, t, children, ...props }) => (
  <a target="_blank" rel="noopener" href={href} {...props}>
    {children}
    <Arrow />
    <span className="sr">{t.newTab}</span>
  </a>
);
/* a paragraph is a string, or an array of strings and [href, text] links */
const Text = ({ v, t }) =>
  typeof v === "string"
    ? v
    : v.map((x, i) =>
        typeof x === "string" ? (
          x
        ) : (
          <Out key={i} href={x[0]} t={t} className="tl">
            {x[1]}
          </Out>
        ),
      );
// Projects added from /admin have one WebP each (no smaller copies or AVIF twins), so they get no srcset.
const Img = ({ file, ...props }) => (
  <img
    src={`/img/${file}.${SIZE[file][2] ?? "jpg"}`}
    srcSet={
      SIZE[file][2]
        ? undefined
        : `/img/${file}-320.webp 320w, /img/${file}-640.webp 640w, /img/${file}.webp ${SIZE[file][0]}w`
    }
    sizes="(max-width: 53.75em) 100vw, 50vw"
    width={SIZE[file][0]}
    height={SIZE[file][1]}
    {...props}
  />
);

// phone shots end in -p1, -p2…; a project's own address can hold "-p" too (bar-pavia)
const isPhone = (file) => /-p\d*$/.test(file);

export const projectPath = (lang, slug) => T[lang].base + slug;

export default function ProjectPage({ lang, slug }) {
  const t = T[lang];
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[i];
  const c = p[lang];
  const phones = p.shots.filter((s) => isPhone(s[0])).length;
  const total = String(p.shots.length).padStart(2, "0");
  const chaps = String(c.chaps.length).padStart(2, "0");
  return (
    <main id="main" tabIndex="-1">
      <article className="case3">
        <header className="case3-h wrap">
          <a className="tl back" href={t.home + "#lavori"}>
            <span aria-hidden="true">←</span> {t.work}
          </a>
          <p className="lbl">
            <span className="dot" aria-hidden="true" />
            {c.kick}
          </p>
          <h1
            className="disp case3-name ch"
            style={{ "--len": String(p.name.length) }}
          >
            {p.name}
          </h1>
          <div className="case3-intro">
            <p className="lede">{c.pitch}</p>
            <Out href={p.live} t={t} className="btn btn-p btn-xl sq">
              {t.live}{" "}
            </Out>
          </div>
        </header>
        <div className="cover wrap">
          <figure className="cover-i" data-cursor="look">
            <Img
              file={p.shots.find((s) => s[0].endsWith("-d1"))[0]}
              fetchPriority="high"
              alt=""
            />
          </figure>
        </div>
        <section className="screens3" aria-labelledby="sc-h">
          <div className="wrap sec3">
            <h2 id="sc-h" className="h2 ch">
              {t.screens}
            </h2>
            <p className="lbl strip-h">
              {`${t.phone} ${phones} · Desktop ${p.shots.length - phones} `}
              <button type="button" className="tool sq strip-go" data-strip="">
                {t.scroll} <Arrow d="M4 12h15m-6-6 6 6-6 6" />
              </button>
            </p>
          </div>
          <ol
            className="strip"
            tabIndex="0"
            aria-label={t.screens}
            data-cursor="drag"
          >
            {p.shots.map(([file, it, en, , , ai, ae], k) => (
              <li
                key={file}
                className={"shot " + (isPhone(file) ? "shot-p" : "shot-d")}
              >
                <figure>
                  <div className="frame">
                    <Img
                      file={file}
                      sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                      alt={lang === "it" ? ai || it : ae || en}
                      loading="lazy"
                      draggable="false"
                    />
                  </div>
                  <figcaption className="lbl">
                    {String(k + 1).padStart(2, "0")}/{total} ·{" "}
                    {lang === "it" ? it : en}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>
        <div className="wrap chaps">
          <h2 className="h2 ch chaps-t">{t.story(c.chaps.length)}</h2>
          {c.chaps.map(([h, body], k) => (
            <section key={h} className="chap">
              <div className="chap-n">
                <span className="disp">{String(k + 1).padStart(2, "0")}</span>
                <span className="lbl">/ {chaps}</span>
              </div>
              <div className="chap-b">
                <h2 className="h3 ch">{h}</h2>
                <p>
                  <Text v={body} t={t} />
                </p>
              </div>
            </section>
          ))}
        </div>
        <Cta3 lang={lang} pkg={p.pkg} />
        <div className="wrap facts3">
          {p.credit && (
            <section>
              <h2 className="lbl">{t.credit}</h2>
              <p>
                {c.credit}{" "}
                <Out href={p.credit[1]} t={t} className="tl">
                  {p.credit[0]}
                </Out>
              </p>
            </section>
          )}
          {c.note && (
            <section>
              <h2 className="lbl">{t.note}</h2>
              <p>{c.note}</p>
            </section>
          )}
          <details className="tech">
            <summary className="btn btn-q sq">{t.tech}</summary>
            <div className="tech-b">
              {c.a11y && (
                <section>
                  <h2 className="lbl">{t.a11y}</h2>
                  <p className="big-p">{c.a11y}</p>
                </section>
              )}
              <section>
                <h2 className="lbl">Stack</h2>
                <p>{c.stack}</p>
              </section>
            </div>
          </details>
        </div>
      </article>
      <See3
        lang={lang}
        name={p.name}
        live={p.live}
        code={p.code}
        codeNote={c.codeNote}
        hire={!p.pkg}
      />
      <NextProject lang={lang} slug={slug} />
    </main>
  );
}

/* Project CTA mix (Malaka 12-24): the package this kind of site belongs to, with its "a partire da" price and a big button to the contact form */
const GO = "M4 12h15m-6-6 6 6-6 6";
const cap = (v = "") =>
  v.replace(/^\(|\)$/g, "").replace(/^./, (m) => m.toUpperCase());
export function Cta3({ lang, pkg }) {
  if (!pkg) return null;
  const t = T[lang],
    [n, pr, inc] = PACKAGES[pkg][lang];
  return (
    <section className="wrap cta3" aria-labelledby="cta3-h">
      <div>
        <p className="lbl">{t.biz}</p>
        <h2 id="cta3-h" className="h2">
          {t.yours(pr)}
        </h2>
        <p className="lede">
          {n}: {inc[0].toLowerCase() + inc.slice(1)}.
        </p>
      </div>
      <div className="cta3-a">
        <a className="cta3-big sq" href={`${t.contact}?p=${pkg}#modulo`}>
          <span className="lbl">{t.together}</span>
          <b>
            {t.want} <Arrow d={GO} />
          </b>
          <span>{t.from(n, pr)}</span>
        </a>
        <p className="muted">{t.terms}</p>
        <p>
          <a className="tl" href={t.pk}>
            {t.compare}
          </a>
        </p>
      </div>
    </section>
  );
}

/* "Guarda il progetto": the live site and the code as two tiles (they replace the old Link block); without a package, a Contattami tile */
export function See3({ lang, name, live, liveNote, code, codeNote, hire }) {
  const t = T[lang];
  const tile = (href, lbl, title, sub) => (
    <li>
      <a className="sq" target="_blank" rel="noopener" href={href}>
        <span className="lbl">{lbl}</span>
        <b>
          {title} <Arrow />
        </b>
        {sub && <span className="muted">{sub}</span>}
        <span className="sr">{t.newTab}</span>
      </a>
    </li>
  );
  return (
    <section className="wrap see3" aria-labelledby="see3-h">
      <h2 id="see3-h" className="h3">
        {t.see}
      </h2>
      <ul>
        {tile(
          live,
          t.try,
          t.visit,
          liveNote
            ? cap(liveNote)
            : /github\.io/.test(live)
              ? t.ghp(name)
              : new URL(live).host,
        )}
        {code && tile(code, t.read, t.code, cap(codeNote))}
        {hire && (
          <li>
            <a className="sq" href={t.contact}>
              <span className="lbl">{t.together}</span>
              <b>
                {t.hire} <Arrow d={GO} />
              </b>
            </a>
          </li>
        )}
      </ul>
    </section>
  );
}

/* "Next project": the project after this one in the order set in /admin, the last one wraps to the first */
export function NextProject({ lang, slug }) {
  const t = T[lang],
    n = nextOf(slug);
  return (
    <nav className="nextp3" aria-label={t.next}>
      <div className="wrap">
        <p className="lbl">{t.next}</p>
        <p className="disp nextp3-h ch" style={{ "--len": n.name.length }}>
          <a href={projectPath(lang, n.slug)}>{n.name}</a>
        </p>
        <p>{n[lang].pitch}</p>
      </div>
    </nav>
  );
}
