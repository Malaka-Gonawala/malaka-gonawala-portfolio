import { ORDERED } from "../../content/projects.js";

/* the two lists keep their groups; inside each, projects follow the order set in /admin (Bendata stays the featured one) */
const CLIENT = ["shitos-barber", "holo-service"],
  SCHOOL = ["forvalue", "fortheroot", "antigravity-bikes"];
const inOrder = (g) => ORDERED.map((p) => p.slug).filter((s) => g.includes(s));
const ROWS = [...inOrder(CLIENT), ...inOrder(SCHOOL)];
const num = (s) => String(ROWS.indexOf(s) + 2).padStart(2, "0");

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
          Siti web a partire da <b>400 €</b> · pensati per il telefono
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
      </section>{" "}
      <section className="work3 work5" id="lavori" aria-labelledby="work-h">
        <div className="wrap sec3">
          <h2 id="work-h" className="h2 ch">
            Lavori selezionati
          </h2>
          <span className="lbl">06</span>
        </div>{" "}
        <div className="wrap">
          <article className="wf" id="p1">
            <p className="wf-n lbl">
              <span>01</span>
              {" / 06 · Progetto per un cliente"}
            </p>{" "}
            <h3 className="wf-h disp">Bendata</h3>{" "}
            <div
              className="wf-m sq"
              data-cursor="view"
              data-href="/lavori/bendata"
            >
              <img
                loading="lazy"
                decoding="async"
                src="/img/bendata-d.jpg"
                srcSet="/img/bendata-d-320.webp 320w, /img/bendata-d-640.webp 640w, /img/bendata-d.webp 1280w"
                sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                alt=""
                width="1200"
                height="750"
              />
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
              <p className="wf-d">
                Redesign e ricostruzione, pensati prima di tutto per il
                telefono, del negozio Shopify di Bendata, brand streetwear
                premium di Milano, per chi acquista drop limitati dallo
                smartphone.
              </p>
              <ul className="tags">
                <li>Shopify</li>
                <li>Liquid</li>
                <li>JavaScript</li>
              </ul>
              <a
                className="btn btn-p btn-xl sq"
                href="/lavori/bendata"
                aria-label="Vedi il progetto: Bendata"
              >
                {"Vedi il progetto "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </div>
          </article>{" "}
          <p className="lbl wx-h">Altri lavori per clienti</p>
          <ol className="wx">
            {inOrder(CLIENT).map(
              (s) =>
                ({
                  "shitos-barber": (
                    <li className="wr" id="p6" key="shitos-barber">
                      <details>
                        <summary data-img="/img/shitos-d-640.webp">
                          <span className="wr-n lbl">
                            {num("shitos-barber")}
                          </span>
                          <img
                            className="wr-th"
                            src="/img/shitos-d.jpg"
                            srcSet="/img/shitos-d-320.webp 320w, /img/shitos-d-640.webp 640w, /img/shitos-d.webp 1200w"
                            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                            alt=""
                            loading="lazy"
                            width="1200"
                            height="750"
                          />
                          <h3 className="wr-h disp">Shitos Barber</h3>
                          <span className="wr-m">
                            Barberia a Milano: prezzi, foto e le due sedi
                          </span>
                          <span className="wr-x" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </summary>{" "}
                        <div className="wr-b">
                          <figure className="wr-i sq">
                            <img
                              src="/img/shitos-d.jpg"
                              srcSet="/img/shitos-d-320.webp 320w, /img/shitos-d-640.webp 640w, /img/shitos-d.webp 1200w"
                              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                              alt=""
                              loading="lazy"
                              width="1200"
                              height="750"
                            />
                          </figure>
                          <div className="wr-t">
                            <p>
                              Un sito di una pagina per una barberia di Milano,
                              con listino prezzi, galleria fotografica e mappa
                              dei due negozi.
                            </p>
                            <ul className="tags">
                              <li>HTML</li>
                              <li>CSS</li>
                              <li>JavaScript</li>
                            </ul>
                            <a
                              className="btn btn-p sq"
                              href="/lavori/shitos-barber"
                            >
                              {"Vedi il progetto "}
                              <span className="ar" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                  <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                              </span>
                              <span className="sr">: Shitos Barber</span>
                            </a>
                          </div>
                        </div>
                      </details>
                    </li>
                  ),
                  "holo-service": (
                    <li className="wr" id="p4" key="holo-service">
                      <details>
                        <summary data-img="/img/holo-d-640.webp">
                          <span className="wr-n lbl">
                            {num("holo-service")}
                          </span>
                          <img
                            className="wr-th"
                            src="/img/holo-d.jpg"
                            srcSet="/img/holo-d-320.webp 320w, /img/holo-d-640.webp 640w, /img/holo-d.webp 1200w"
                            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                            alt=""
                            loading="lazy"
                            width="1200"
                            height="750"
                          />
                          <h3 className="wr-h disp">Holo Service</h3>
                          <span className="wr-m">
                            Impresa di pulizie: servizi e richieste
                          </span>
                          <span className="wr-x" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </summary>{" "}
                        <div className="wr-b">
                          <figure className="wr-i sq">
                            <img
                              src="/img/holo-d.jpg"
                              srcSet="/img/holo-d-320.webp 320w, /img/holo-d-640.webp 640w, /img/holo-d.webp 1200w"
                              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                              alt=""
                              loading="lazy"
                              width="1200"
                              height="750"
                            />
                          </figure>
                          <div className="wr-t">
                            <p>
                              Un sito di una pagina per un'azienda milanese di
                              pulizie e reception, con un modulo per i
                              preventivi che invia le richieste direttamente
                              all'email del titolare.
                            </p>
                            <ul className="tags">
                              <li>HTML</li>
                              <li>CSS</li>
                              <li>JavaScript</li>
                            </ul>
                            <a
                              className="btn btn-p sq"
                              href="/lavori/holo-service"
                            >
                              {"Vedi il progetto "}
                              <span className="ar" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                  <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                              </span>
                              <span className="sr">: Holo Service</span>
                            </a>
                          </div>
                        </div>
                      </details>
                    </li>
                  ),
                })[s],
            )}
          </ol>
          <p className="lbl wx-h">Scuola ed esperimenti</p>
          <ol className="wx">
            {inOrder(SCHOOL).map(
              (s) =>
                ({
                  forvalue: (
                    <li className="wr" id="p2" key="forvalue">
                      <details>
                        <summary data-img="/img/forvalue-d-640.webp">
                          <span className="wr-n lbl">{num("forvalue")}</span>
                          <img
                            className="wr-th"
                            src="/img/forvalue-d.jpg"
                            srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                            alt=""
                            loading="lazy"
                            width="1200"
                            height="750"
                          />
                          <h3 className="wr-h disp">ForValue</h3>
                          <span className="wr-m">Scuola, quinta</span>
                          <span className="wr-x" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </summary>{" "}
                        <div className="wr-b">
                          <figure className="wr-i sq">
                            <img
                              src="/img/forvalue-d.jpg"
                              srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                              alt=""
                              loading="lazy"
                              width="1200"
                              height="750"
                            />
                          </figure>
                          <div className="wr-t">
                            <p>
                              Una demo funzionante di una filiera del legno, dal
                              bosco all'acquirente, in cui ogni lotto ha un QR
                              con tutta la sua storia.
                            </p>
                            <ul className="tags">
                              <li>HTML</li>
                              <li>CSS</li>
                              <li>JavaScript</li>
                            </ul>
                            <a className="btn btn-p sq" href="/lavori/forvalue">
                              {"Vedi il progetto "}
                              <span className="ar" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                  <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                              </span>
                              <span className="sr">: ForValue</span>
                            </a>
                          </div>
                        </div>
                      </details>
                    </li>
                  ),
                  fortheroot: (
                    <li className="wr" id="p3" key="fortheroot">
                      <details>
                        <summary data-img="/img/fortheroot-d-640.webp">
                          <span className="wr-n lbl">{num("fortheroot")}</span>
                          <img
                            className="wr-th"
                            src="/img/fortheroot-d.jpg"
                            srcSet="/img/fortheroot-d-320.webp 320w, /img/fortheroot-d-640.webp 640w, /img/fortheroot-d.webp 1200w"
                            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                            alt=""
                            loading="lazy"
                            width="1200"
                            height="750"
                          />
                          <h3 className="wr-h disp">ForTheRoot</h3>
                          <span className="wr-m">Scuola, quarta</span>
                          <span className="wr-x" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </summary>{" "}
                        <div className="wr-b">
                          <figure className="wr-i sq">
                            <img
                              src="/img/fortheroot-d.jpg"
                              srcSet="/img/fortheroot-d-320.webp 320w, /img/fortheroot-d-640.webp 640w, /img/fortheroot-d.webp 1200w"
                              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                              alt=""
                              loading="lazy"
                              width="1200"
                              height="750"
                              style={{ objectPosition: "left top" }}
                            />
                          </figure>
                          <div className="wr-t">
                            <p>
                              Un sito web che insegna le basi della
                              cybersicurezza con tre minigiochi da giocare.
                            </p>
                            <ul className="tags">
                              <li>HTML</li>
                              <li>CSS</li>
                              <li>JavaScript</li>
                            </ul>
                            <p className="muted">
                              {"Realizzato con "}
                              <a
                                className="tl"
                                href="https://github.com/h9go"
                                target="_blank"
                                rel="noopener"
                              >
                                Hugo Batoon
                                <span className="ar" aria-hidden="true">
                                  <svg viewBox="0 0 24 24">
                                    <path d="M7 17 17 7M9 7h8v8" />
                                  </svg>
                                </span>
                                <span className="sr">
                                  {" "}
                                  (si apre in una nuova scheda)
                                </span>
                              </a>
                            </p>
                            <a
                              className="btn btn-p sq"
                              href="/lavori/fortheroot"
                            >
                              {"Vedi il progetto "}
                              <span className="ar" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                  <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                              </span>
                              <span className="sr">: ForTheRoot</span>
                            </a>
                          </div>
                        </div>
                      </details>
                    </li>
                  ),
                  "antigravity-bikes": (
                    <li className="wr" id="p5" key="antigravity-bikes">
                      <details>
                        <summary data-img="/img/antigravity-d-640.webp">
                          <span className="wr-n lbl">
                            {num("antigravity-bikes")}
                          </span>
                          <img
                            className="wr-th"
                            src="/img/antigravity-d.jpg"
                            srcSet="/img/antigravity-d-320.webp 320w, /img/antigravity-d-640.webp 640w, /img/antigravity-d.webp 1200w"
                            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                            alt=""
                            loading="lazy"
                            width="1200"
                            height="750"
                          />
                          <h3 className="wr-h disp">Antigravity Bikes</h3>
                          <span className="wr-m">
                            Progetto dimostrativo, senza cliente
                          </span>
                          <span className="wr-x" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </summary>{" "}
                        <div className="wr-b">
                          <figure className="wr-i sq">
                            <img
                              src="/img/antigravity-d.jpg"
                              srcSet="/img/antigravity-d-320.webp 320w, /img/antigravity-d-640.webp 640w, /img/antigravity-d.webp 1200w"
                              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                              alt=""
                              loading="lazy"
                              width="1200"
                              height="750"
                            />
                          </figure>
                          <div className="wr-t">
                            <p>
                              Un sito dimostrativo per una concessionaria di
                              moto, con catalogo dei modelli, prenotazione di
                              test drive, un portale di candidature simulato e
                              un profilo utente.
                            </p>
                            <ul className="tags">
                              <li>React</li>
                              <li>Vite</li>
                            </ul>
                            <a
                              className="btn btn-p sq"
                              href="/lavori/antigravity-bikes"
                            >
                              {"Vedi il progetto "}
                              <span className="ar" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                  <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                              </span>
                              <span className="sr">: Antigravity Bikes</span>
                            </a>
                            <p className="note">
                              Le foto appartengono ai rispettivi proprietari. Le
                              rimuovo su richiesta.
                            </p>
                          </div>
                        </div>
                      </details>
                    </li>
                  ),
                })[s],
            )}
          </ol>
        </div>{" "}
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
            Prezzi chiari, niente sorprese. Scegli quello che ti somiglia di
            più: poi ci parliamo.
          </p>
          <ol className="pkm-g">
            <li>
              <a className="pkm-c sq" href="/pacchetti#vetrina">
                <span className="lbl">01</span>
                <b className="pkm-n">Sito vetrina</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">400 €</span>
                <span className="pkm-m">
                  1 pagina · 2 revisioni · pronto in 2–3 settimane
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
                <b className="pkm-n">Sito completo</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">800 €</span>
                <span className="pkm-m">
                  Fino a 5 pagine · 2 revisioni · pronto in 1–1,5 mesi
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
                <b className="pkm-n">Negozio Shopify</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">1.000 €</span>
                <span className="pkm-m">
                  Il tuo negozio ridisegnato · 2 revisioni · pronto in 2–2,5
                  mesi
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
                <b className="pkm-n">Rendi accessibile il tuo sito</b>
                <span className="lbl pk-from">a partire da</span>
                <span className="pkm-p disp">300 €</span>
                <span className="pkm-m">
                  Fino a 3 pagine · controllo e correzioni · tempi in base ai
                  problemi da correggere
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
      <section className="abm wrap" aria-labelledby="about-h">
        <div className="sec3">
          <h2 id="about-h" className="h2 ch">
            Chi sono
          </h2>
        </div>{" "}
        <div className="abm-g">
          <img
            className="abm-ph"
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
              Sono Malaka Gonawala, sviluppatore front-end. Creo siti web per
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
        <a className="mail disp" href="mailto:malaka@malakagonawala.dev">
          <span className="roll" data-t="malaka@malakagonawala.dev">
            malaka@
            <wbr />
            malakagonawala.dev
          </span>
        </a>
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
