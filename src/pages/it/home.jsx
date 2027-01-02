import { CopyMail } from "../../components/CopyMail.jsx";
import { Faq6, How, Trust } from "../../components/HomeMore.jsx";
import { HomeWork } from "../../components/HomeWork.jsx";
export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="hero wrap" aria-labelledby="h1">
        <p className="lbl hero-role rl">Siti web per attività · Milano</p>{" "}
        <h1 id="h1" className="disp hero-name">
          <span className="w1">Malaka</span>{" "}
          <span className="seal" aria-hidden="true">
            <img
              src="/img/portrait.jpg"
              srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w, /img/portrait.webp 720w"
              sizes="16vw"
              alt=""
              width="360"
              height="360"
            />
          </span>{" "}
          <span className="w2">Gonawala</span>
        </h1>{" "}
        <p className="hero-price">
          Siti web a partire da <b>450 €</b> · pensati per il telefono
        </p>{" "}
        <div className="hero-foot">
          <p className="lede">
            Creo e rinnovo siti per ristoranti, barbieri e negozi: così i tuoi
            clienti ti trovano, vedono cosa offri e ti contattano.
          </p>{" "}
          <div className="ctas">
            <a className="btn btn-p sq" href="/contatti">
              {"Richiedi un preventivo "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <a className="btn btn-q sq" href="/pacchetti">
              Vedi i prezzi
            </a>
          </div>
        </div>
        <Trust lang="it" />
      </section>{" "}
      <section className="work3 work5" id="lavori" aria-labelledby="work-h">
        <HomeWork lang="it" />{" "}
        <figure className="wx-pv" aria-hidden="true">
          <img
            src="/img/forvalue-d-640.webp"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <p className="wrap ox">
          <a className="biglink" href="/lab">
            <span>Esperimenti e primi lavori</span>{" "}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="arw">
              <path
                d="M4 12h15m-6-6 6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </a>
        </p>
      </section>{" "}
      <section className="pkm" aria-labelledby="pkm-h">
        <div className="wrap sec3">
          <h2 id="pkm-h" className="h2 ch">
            Pacchetti
          </h2>
          <span className="lbl">04</span>
        </div>{" "}
        <div className="wrap">
          <p className="pkm-s">
            Sai esattamente quanto spendi prima di iniziare. Ogni sito nuovo
            include testi scritti da me dopo una chiamata di 15 minuti, design
            pensato per smartphone e configurazione SEO di base.
          </p>
          <ol className="pkm-g">
            <li>
              <a className="pkm-c sq" href="/pacchetti#vetrina">
                <span className="lbl">01</span>
                <b className="pkm-n">Sito vetrina express</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">450 €</span>
                <span className="pkm-m">
                  1 pagina · testi inclusi · 2 revisioni · pronto in 5–7 giorni
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a className="pkm-c sq pkm-rec" href="/pacchetti#completo">
                <span className="lbl">Consigliato</span>
                <b className="pkm-n">Sito aziendale completo</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">900 €</span>
                <span className="pkm-m">
                  Fino a 5 pagine · testi inclusi · 2 revisioni · pronto in 2
                  settimane
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a className="pkm-c sq" href="/pacchetti#shopify">
                <span className="lbl">03</span>
                <b className="pkm-n">Restyling negozio Shopify</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">1.200 €</span>
                <span className="pkm-m">
                  Negozio ricostruito per smartphone · 2 revisioni · pronto in
                  3–4 settimane
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a className="pkm-c sq" href="/pacchetti#accessibile">
                <span className="lbl">04</span>
                <b className="pkm-n">Accessibilità e velocità</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">350 €</span>
                <span className="pkm-m">
                  Fino a 3 pagine · correzioni per contrasto, tastiera e lettore
                  di schermo · pronto in 5 giorni
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
          </ol>
          <p className="pkm-all">
            <a className="btn btn-q btn-xl sq" href="/pacchetti">
              {"Vedi tutti i pacchetti "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </p>
        </div>
      </section>{" "}
      <How lang="it" />
      <Faq6 lang="it" />
      <section className="abm wrap" aria-labelledby="about-h">
        <div className="sec3">
          <h2 id="about-h" className="h2 ch">
            Chi sono
          </h2>
        </div>{" "}
        <div className="abm-g">
          <img
            className="abm-ph"
            data-cursor="view"
            src="/img/portrait-640.webp"
            srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w"
            sizes="auto, 288px"
            alt=""
            width="640"
            height="640"
            loading="lazy"
          />{" "}
          <div>
            <p className="stmt q2">
              Sono Malaka Gonawala, sviluppatore di siti web. Creo siti web per
              ristoranti, barbieri e piccoli negozi.
            </p>
            <dl className="cv3-dl">
              <div className="cvr">
                <dt className="lbl">Rispondo io</dt>
                <dd>Un solo referente, non un'agenzia.</dd>
              </div>
              <div className="cvr">
                <dt className="lbl">Prezzo per iscritto</dt>
                <dd>Lo sai prima di iniziare.</dd>
              </div>
              <div className="cvr">
                <dt className="lbl">Il sito resta tuo</dt>
                <dd>File e accessi compresi.</dd>
              </div>
            </dl>{" "}
            <p className="abm-go">
              <a className="btn btn-q sq" href="/chi-sono">
                {"Scopri di più su di me "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
              <a className="btn btn-q sq" href="/curriculum">
                {"Vedi il curriculum "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </p>
          </div>
        </div>
      </section>{" "}
      <section className="ct3 ct5 wrap" aria-labelledby="ct-h">
        <div className="sec3">
          <h2 id="ct-h" className="h2 ch">
            Contatti
          </h2>
          <p className="lbl">Rispondo entro 24 ore</p>
        </div>{" "}
        <div className="cpm-r">
          <a className="mail disp" href="mailto:malaka@malakagonawala.dev">
            <span className="roll" data-t="malaka@malakagonawala.dev">
              malaka@
              <wbr />
              malakagonawala.dev
            </span>
          </a>
          <CopyMail lang="it" />
        </div>
        <p className="ct3-row">
          <a className="btn btn-p btn-xl sq" href="/contatti">
            {"Scrivimi un messaggio "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </span>
          </a>
        </p>
      </section>
    </main>
  );
}
