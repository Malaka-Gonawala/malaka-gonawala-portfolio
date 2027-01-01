import { Fragment } from "react";
import { HOME, SIZE } from "../content/projects.js";

/* Home "Lavori selezionati": the groups and the order Malaka saves in /admin (order.json). The first group's name is the section
   heading; Bendata gets the large card while it is the first project (only it has the pictures for it), every other project is a row. */
const UI = {
  it: {
    dir: "/lavori/",
    view: "Vedi il progetto",
    tab: " (si apre in una nuova scheda)",
  },
  en: {
    dir: "/en/work/",
    view: "View project",
    tab: " (opens in a new tab)",
  },
};
/* what only the home says about the launch projects; a project added in /admin shows its first desktop picture, kicker and pitch */
const ROWS = {
  bendata: { id: "p1", img: "bendata-d", tags: "Shopify,Liquid,JavaScript" },
  "shitos-barber": {
    id: "p6",
    img: "shitos-d",
    it: "Barberia a Milano: prezzi, foto e le due sedi",
    en: "Milan barbershop: prices, photos and both shops",
    tags: "HTML,CSS,JavaScript",
  },
  "holo-service": {
    id: "p4",
    img: "holo-d",
    it: "Impresa di pulizie: servizi e richieste",
    en: "Cleaning company: services and requests",
    tags: "HTML,CSS,JavaScript",
  },
  forvalue: {
    id: "p2",
    img: "forvalue-d",
    it: "Scuola, quinta",
    en: "School, fifth year",
    tags: "HTML,CSS,JavaScript",
  },
  fortheroot: {
    id: "p3",
    img: "fortheroot-d",
    left: true,
    it: "Scuola, quarta",
    en: "School, fourth year",
    tags: "HTML,CSS,JavaScript",
  },
  "antigravity-bikes": {
    id: "p5",
    img: "antigravity-d",
    it: "Progetto dimostrativo, senza cliente",
    en: "Demo project, no client",
    tags: "React,Vite",
    note: {
      it: "Le foto appartengono ai rispettivi proprietari. Le rimuovo su richiesta.",
      en: "Photos belong to their owners. I'll remove them on request.",
    },
  },
};
const n2 = (n) => String(n).padStart(2, "0");

const Arrow = () => (
  <span className="ar" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  </span>
);
const Tags = ({ list }) =>
  list ? (
    <ul className="tags">
      {list.split(",").map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  ) : null;
/* launch pictures have a jpg and three widths; pictures added in /admin are webp, full and 640 */
const shot = (p) => {
  const img = ROWS[p.slug]?.img;
  if (img)
    return {
      src: `/img/${img}.jpg`,
      srcSet: `/img/${img}-320.webp 320w, /img/${img}-640.webp 640w, /img/${img}.webp ${img === "bendata-d" ? 1280 : 1200}w`,
      sizes: "auto, (max-width: 53.75em) 100vw, 50vw",
      alt: "",
      loading: "lazy",
      width: "1200",
      height: "750",
    };
  const file = p.shots.find(([f]) => /-d\d*$/.test(f))[0],
    [width, height] = SIZE[file];
  return { src: `/img/${file}.webp`, alt: "", loading: "lazy", width, height };
};

function Featured({ p, lang, total }) {
  const t = UI[lang],
    href = t.dir + p.slug,
    { loading, ...img } = shot(p);
  return (
    <article className="wf" id="p1">
      <p className="wf-n lbl">
        <span>01</span>
        {` / ${n2(total)} · ${p[lang].kick}`}
      </p>{" "}
      <h3 className="wf-h disp">{p.name}</h3>{" "}
      <div className="wf-m sq" data-cursor="view">
        <img loading={loading} decoding="async" {...img} />
        <figure className="wf-ph">
          <img
            src="/img/bendata-p.jpg"
            srcSet="/img/bendata-p-320.webp 320w, /img/bendata-p-640.webp 640w, /img/bendata-p.webp 780w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="780"
            height="1688"
          />
        </figure>
      </div>{" "}
      <div className="wf-t">
        <p className="wf-d">{p[lang].pitch}</p>
        <Tags list={ROWS[p.slug].tags} />
        <a
          className="btn btn-p btn-xl sq"
          href={href}
          aria-label={`${t.view}: ${p.name}`}
        >
          {`${t.view} `}
          <Arrow />
        </a>
      </div>
    </article>
  );
}

function Row({ p, lang, n }) {
  const t = UI[lang],
    r = ROWS[p.slug] ?? {},
    img = shot(p),
    small = img.src.replace(/\.\w+$/, "-640.webp");
  return (
    <li className="wr" id={r.id}>
      <details>
        <summary data-img={small}>
          <span className="wr-n lbl">{n2(n)}</span>
          <img className="wr-th" {...img} src={r.img ? img.src : small} />
          <h3 className="wr-h disp">{p.name}</h3>
          <span className="wr-m">{r[lang] ?? p[lang].kick}</span>
          <span className="wr-x" aria-hidden="true">
            <i />
            <i />
          </span>
        </summary>{" "}
        <div className="wr-b">
          <figure className="wr-i sq" data-cursor="view">
            <img
              {...img}
              style={r.left ? { objectPosition: "left top" } : undefined}
            />
          </figure>
          <div className="wr-t">
            <p>{p[lang].pitch}</p>
            <Tags list={r.tags} />
            {p.credit && p[lang].credit && (
              <p className="muted">
                {`${p[lang].credit} `}
                <a
                  className="tl"
                  href={p.credit[1]}
                  target="_blank"
                  rel="noopener"
                >
                  {p.credit[0]}
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </span>
                  <span className="sr">{t.tab}</span>
                </a>
              </p>
            )}
            <a className="btn btn-p sq" href={t.dir + p.slug}>
              {`${t.view} `}
              <Arrow />
              <span className="sr">{`: ${p.name}`}</span>
            </a>
            {r.note && <p className="note">{r.note[lang]}</p>}
          </div>
        </div>
      </details>
    </li>
  );
}

export function HomeWork({ lang }) {
  const total = HOME.flatMap((g) => g.projects).length,
    big = HOME[0].projects[0].slug === "bendata";
  let n = big ? 1 : 0;
  return (
    <>
      <div className="wrap sec3">
        <h2 id="work-h" className="h2 ch">
          {HOME[0][lang]}
        </h2>
        <span className="lbl">{n2(total)}</span>
      </div>{" "}
      <div className="wrap">
        {big && (
          <>
            <Featured p={HOME[0].projects[0]} lang={lang} total={total} />{" "}
          </>
        )}
        {HOME.map((g, i) => {
          const rows = g.projects.slice(i || !big ? 0 : 1);
          return (
            <Fragment key={g.it}>
              {i > 0 && <p className="lbl wx-h">{g[lang]}</p>}
              {rows.length > 0 && (
                <ol className="wx">
                  {rows.map((p) => (
                    <Row key={p.slug} p={p} lang={lang} n={++n} />
                  ))}
                </ol>
              )}
            </Fragment>
          );
        })}
      </div>
    </>
  );
}
