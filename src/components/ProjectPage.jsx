import { PROJECTS, SIZE } from "../content/projects.js";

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
    story: (n) => `Il progetto in ${n} punti`,
    phone: "Telefono",
    scroll: "Scorri",
    a11y: "Accessibilità",
    tech: "Dettagli tecnici",
    credit: "Crediti",
    note: "Nota",
    links: "Link",
    next: "Prossimo progetto",
  },
  en: {
    home: "/en/",
    work: "Work",
    base: "/en/work/",
    live: "Live site",
    code: "View code",
    newTab: " (opens in a new tab)",
    screens: "Screens",
    story: (n) => `The project in ${n} parts`,
    phone: "Phone",
    scroll: "Scroll",
    a11y: "Accessibility",
    tech: "Technical details",
    credit: "Credit",
    note: "Note",
    links: "Links",
    next: "Next project",
  },
};
const BENDATA = {
  name: "Bendata",
  it: [
    "/lavori/bendata",
    "Redesign e ricostruzione, pensati prima di tutto per il telefono, del negozio Shopify di Bendata, brand streetwear premium di Milano, per chi acquista drop limitati dallo smartphone.",
  ],
  en: [
    "/en/work/bendata",
    "A mobile-first redesign and rebuild of the Shopify store for Bendata, a premium streetwear brand from Milan, built for shoppers who buy limited clothing drops on their phones.",
  ],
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

export const projectPath = (lang, slug) => T[lang].base + slug;

export default function ProjectPage({ lang, slug }) {
  const t = T[lang];
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[i];
  const c = p[lang];
  const n = PROJECTS[i + 1];
  const [nextHref, nextPitch] = n
    ? [projectPath(lang, n.slug), n[lang].pitch]
    : BENDATA[lang];
  const phones = p.shots.filter((s) => s[0].includes("-p")).length;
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
                className={
                  "shot " + (file.includes("-p") ? "shot-p" : "shot-d")
                }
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
          <section>
            <h2 className="lbl">{t.links}</h2>
            <p>
              <Out href={p.live} t={t} className="tl big">
                {t.live}
              </Out>
            </p>
            {p.code && (
              <>
                <p>
                  <Out href={p.code} t={t} className="tl big">
                    {t.code}
                  </Out>
                </p>
                <p className="muted">{c.codeNote}</p>
              </>
            )}
          </section>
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
      <nav className="nextp3" aria-label={t.next}>
        <div className="wrap">
          <p className="lbl">{t.next}</p>
          <p
            className="disp nextp3-h ch"
            style={{ "--len": (n ? n.name : BENDATA.name).length }}
          >
            <a href={nextHref}>{n ? n.name : BENDATA.name}</a>
          </p>
          <p>{nextPitch}</p>
        </div>
      </nav>
    </main>
  );
}
