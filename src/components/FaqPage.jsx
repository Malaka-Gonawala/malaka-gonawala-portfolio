import { FAQ } from "../content/faq.js";

const T = {
  it: {
    h: "Domande frequenti",
    lede: [
      "Risposte rapide su prezzi, tempi e modo di lavorare. Se non trovi la tua domanda, ",
      "scrivimi",
      "/contatti",
    ],
    ix: "In questa pagina",
  },
  en: {
    h: "Frequently asked questions",
    lede: [
      "Quick answers on prices, timing and how I work. If your question isn't here, ",
      "write to me",
      "/en/contact",
    ],
    ix: "On this page",
  },
};

const n2 = (i) => String(i + 1).padStart(2, "0");

/* page 08: the groups follow the Privacy layout (side index), each question opens like the package details */
export default function FaqPage({ lang }) {
  const t = T[lang];
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap legal legal3" aria-labelledby="h1">
        <div className="page-h">
          <h1 id="h1" className="disp page-t">
            {t.h}
          </h1>
          <p className="lede">
            {t.lede[0]}
            <a className="tl" href={t.lede[2]}>
              {t.lede[1]}
            </a>
            .
          </p>
        </div>
        <div className="lg-cols">
          <nav className="lg-ix" data-spy="" aria-label={t.ix}>
            <p className="lbl">{t.ix}</p>
            <ol>
              {FAQ.map((g, i) => (
                <li key={i}>
                  <a href={`#s${n2(i)}`}>
                    <span className="lbl">{n2(i)}</span>
                    {g[lang]}
                  </a>
                </li>
              ))}
            </ol>
            <span className="lg-prog" aria-hidden="true">
              <i />
            </span>
          </nav>
          <div className="lg-body">
            {FAQ.map((g, i) => (
              <section
                key={i}
                id={`s${n2(i)}`}
                className="lgs rl"
                aria-labelledby={`s${n2(i)}-h`}
              >
                <span className="lbl lgs-n" aria-hidden="true">
                  {n2(i)}
                </span>
                <div>
                  <h2 id={`s${n2(i)}-h`} className="h3">
                    {g[lang]}
                  </h2>
                  {g.q.map((q) => (
                    <details className="pk-dt fq-d" key={q[lang][0]}>
                      <summary className="pk-sm">
                        <span className="fq-q">{q[lang][0]}</span>
                        <span className="pk-pm" aria-hidden="true" />
                      </summary>
                      <p>{q[lang][1]}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
