import { FAQ } from "../content/faq.js";
import { Notes, STEPS } from "../content/howto.jsx";

/* Home blocks (Malaka 12-24): a trust line under the hero, "Come funziona" and six frequent questions, all read from the shared content */
const T = {
  it: {
    trust: [
      "Prezzo definitivo per iscritto",
      "Un solo referente, non un'agenzia",
      "Rispondo entro 24 ore",
      "Siti pensati anche per chi vede poco",
    ],
    how: "Come funziona",
    steps: (n) => `${n} ${n === 1 ? "passo" : "passi"}`,
    quote: "Richiedi un preventivo",
    contact: "/contatti",
    faq: "Domande frequenti",
    faqS: "Risposte rapide su prezzi, tempi e modo di lavorare.",
    all: "Tutte le domande",
    faqU: "/faq",
  },
  en: {
    trust: [
      "Final price in writing",
      "One contact, not an agency",
      "I reply within 24 hours",
      "Sites designed for poor eyesight too",
    ],
    how: "How it works",
    steps: (n) => `${n} ${n === 1 ? "step" : "steps"}`,
    quote: "Request a quote",
    contact: "/en/contact",
    faq: "Frequently asked questions",
    faqS: "Quick answers on prices, timing and how I work.",
    all: "All questions",
    faqU: "/en/faq",
  },
};
/* the six questions picked for the home, by their Italian wording in faq.js */
const PICK = [
  "Quanto costa un sito?",
  "Quanto ci vuole?",
  "Con chi parlo?",
  "Ci sono altri costi oltre al prezzo?",
  "Il sito è mio?",
  "Cosa devo preparare?",
];
const ALLQ = FAQ.flatMap((g) => g.q),
  SIX = PICK.map((q) => {
    const f = ALLQ.find((x) => x.it[0] === q);
    if (!f) throw new Error("FAQ question missing: " + q);
    return f;
  });
const Go = () => (
  <span className="ar" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  </span>
);

export const Trust = ({ lang }) => (
  <ul className="hm-tr lbl">
    {T[lang].trust.map((s) => (
      <li key={s}>{s}</li>
    ))}
  </ul>
);

export const How = ({ lang }) => {
  const t = T[lang],
    st = STEPS[lang];
  return (
    <section className="hm-how wrap" aria-labelledby="how-h">
      <div className="sec3">
        <h2 id="how-h" className="h2 ch">
          {t.how}
        </h2>
        <span className="lbl">{t.steps(st.length)}</span>
      </div>
      <ol className="hm-st">
        {st.map((s, i) => (
          <li key={i}>
            <span className="hm-n" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p>{s}</p>
          </li>
        ))}
      </ol>
      <Notes lang={lang} n={4} />
      <p>
        <a className="btn btn-p btn-xl sq" href={t.contact}>
          {t.quote} <Go />
        </a>
      </p>
    </section>
  );
};

export const Faq6 = ({ lang }) => {
  const t = T[lang];
  return (
    <section className="hm-fq wrap" aria-labelledby="fq-h">
      <div className="sec3">
        <h2 id="fq-h" className="h2 ch">
          {t.faq}
        </h2>
      </div>
      <div className="hm-fq-g">
        <div>
          <p className="muted">{t.faqS}</p>
          <a className="btn btn-q btn-xl sq" href={t.faqU}>
            {t.all} <Go />
          </a>
        </div>
        <div>
          {SIX.map((q, i) => (
            <details className="pk-dt fq-d" key={i} open={!i}>
              <summary className="pk-sm">
                <span className="fq-q">{q[lang][0]}</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <p>{q[lang][1]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
