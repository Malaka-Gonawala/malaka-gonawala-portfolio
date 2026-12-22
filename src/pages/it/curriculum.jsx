export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="rv3" aria-labelledby="h1">
        <header className="wrap rv3-h">
          <p className="lbl">Sviluppatore front-end</p>{" "}
          <h1 id="h1" className="disp rv3-name ch">
            Malaka Gonawala
          </h1>{" "}
          <div className="cv-bar">
            <p className="lbl">Scarica il PDF</p>{" "}
            <a
              className="btn btn-q sq"
              href="/cv-malaka-gonawala-it.pdf"
              hrefLang="it"
              target="_blank"
              rel="noopener"
            >
              {"Italiano "}
              <span className="lbl">PDF</span>
              <span className="sr">{" (si apre in una nuova scheda)"}</span>
            </a>{" "}
            <a
              className="btn btn-q sq"
              href="/cv-malaka-gonawala-en.pdf"
              hrefLang="en"
              target="_blank"
              rel="noopener"
            >
              {"English "}
              <span className="lbl">PDF</span>
              <span className="sr">{" (si apre in una nuova scheda)"}</span>
            </a>{" "}
            <button
              className="btn btn-q sq"
              type="button"
              data-print="/cv-malaka-gonawala-it.pdf"
            >
              Stampa
            </button>
          </div>
        </header>{" "}
        <div className="wrap rv3-doc">
          <aside className="rv3-side">
            <div className="rv3-stick">
              <h2 className="lbl">In breve</h2>{" "}
              <dl className="facts-dl">
                <div>
                  <dt className="lbl">Ruolo</dt>
                  <dd>Sviluppatore front-end</dd>
                </div>
                <div>
                  <dt className="lbl">Formazione</dt>
                  <dd>Diploma previsto nel 2027</dd>
                </div>
                <div>
                  <dt className="lbl">Lingue</dt>
                  <dd>Inglese, italiano, singalese</dd>
                </div>
                <div>
                  <dt className="lbl">CV</dt>
                  <dd>A4 · 1 pagina</dd>
                </div>
              </dl>{" "}
              <dl className="facts-dl cts">
                <div>
                  <dt className="lbl">Email</dt>
                  <dd>
                    malaka@
                    <wbr />
                    {"malakagonawala.dev"}
                  </dd>
                </div>{" "}
                <div>
                  <dt className="lbl">Web</dt>
                  <dd>malakagonawala.dev</dd>
                </div>{" "}
                <div>
                  <dt className="lbl">GitHub</dt>
                  <dd>
                    <a
                      target="_blank"
                      rel="noopener"
                      className="tl"
                      href="https://github.com/Malaka-Gonawala"
                    >
                      github.com/Malaka-Gonawala
                      <span className="sr">
                        {" (si apre in una nuova scheda)"}
                      </span>
                    </a>
                  </dd>
                </div>{" "}
                <div>
                  <dt className="lbl">LinkedIn</dt>
                  <dd>
                    <a
                      target="_blank"
                      rel="noopener"
                      className="tl"
                      href="https://www.linkedin.com/in/malaka-gonawala-a923813a6/"
                    >
                      linkedin.com/in/malaka-gonawala-a923813a6
                      <span className="sr">
                        {" (si apre in una nuova scheda)"}
                      </span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>{" "}
          <div className="rv3-main">
            <section className="rs3 rs3-sum">
              <span className="rs3-l disp" aria-hidden="true">
                ·
              </span>
              <div>
                <h2 className="h3 ch">Chi sono, in breve</h2>
                <p className="cv-sum">
                  Creo siti web eleganti, moderni e accessibili a tutti per
                  ristoranti, barbieri e piccoli negozi.
                </p>
              </div>
            </section>{" "}
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                A
              </span>
              <div>
                <h2 className="h3 ch">Istruzione</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>
                        {"Istituto Tecnico e Liceo «Enrico Mattei» "}
                        <span className="chip">Previsto 2027</span>
                      </h3>
                      <span className="lbl">2023–2027</span>
                    </div>
                    <p>
                      Indirizzo informatica. Diploma di maturità previsto nel
                      2027.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>ENAC Lombardia CFP Canossa</h3>
                      <span className="lbl">2021–2023</span>
                    </div>
                    <p>Indirizzo economico. Biennio.</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Lyceum International School, Wattala (Sri Lanka)</h3>
                      <span className="lbl">2014–2021</span>
                    </div>
                    <p>Programma Cambridge. Scuola primaria e media.</p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                B
              </span>
              <div>
                <h2 className="h3 ch">Esperienza</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>Sviluppatore front-end freelance</h3>
                    </div>
                    <p>
                      Siti web per clienti: un'azienda di pulizie e reception
                      (holoservice.it) e una barberia a Milano (Shitos Barber),
                      realizzati a partire dai design e dai contenuti dei
                      clienti, con un modulo di contatto che invia i messaggi
                      direttamente alla loro email.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Stagista, InfiniteWorld (CAF), Milano</h3>
                      <span className="lbl">giu–ago 2023</span>
                    </div>
                    <p>Digitalizzazione delle fatture cartacee.</p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                C
              </span>
              <div>
                <h2 className="h3 ch">Progetti</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>Bendata</h3>
                      <span className="lbl">Progetto per un cliente</span>
                    </div>
                    <p>
                      Redesign mobile del negozio Shopify di un brand streetwear
                      milanese.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>ForValue</h3>
                      <span className="lbl">Progetto scolastico di quinta</span>
                    </div>
                    <p>
                      Demo della filiera del legno con un codice QR per ogni
                      lotto; accessibilità verificata secondo le WCAG 2.2 AA con
                      axe-core e a mano.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>ForTheRoot</h3>
                      <span className="lbl">Progetto scolastico di quarta</span>
                    </div>
                    <p>
                      Minigiochi di cybersicurezza per principianti, realizzati
                      con un compagno.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Antigravity Bikes</h3>
                      <span className="lbl">Progetto concept</span>
                    </div>
                    <p>
                      Sito dimostrativo per una concessionaria di moto, nato per
                      provare uno strumento di programmazione con IA.
                    </p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                D
              </span>
              <div>
                <h2 className="h3 ch">Certificazioni</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>
                        <a
                          target="_blank"
                          rel="noopener"
                          className="tl"
                          href="https://www.codecademy.com/profiles/MalakaGonawala/certificates/a365cec2b37e43c583d3862e1d1477e4"
                        >
                          Codecademy: Learn HTML
                          <span className="ar" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                              <path d="M7 17 17 7M9 7h8v8" />
                            </svg>
                          </span>
                          <span className="sr">
                            {" (si apre in una nuova scheda)"}
                          </span>
                        </a>
                      </h3>
                      <span className="lbl">giu 2024</span>
                    </div>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>
                        <a
                          target="_blank"
                          rel="noopener"
                          className="tl"
                          href="https://www.codecademy.com/profiles/MalakaGonawala/certificates/9eb0741e5ebef1f9f58a53bfac67d3a7"
                        >
                          Codecademy: Learn JavaScript
                          <span className="ar" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                              <path d="M7 17 17 7M9 7h8v8" />
                            </svg>
                          </span>
                          <span className="sr">
                            {" (si apre in una nuova scheda)"}
                          </span>
                        </a>
                      </h3>
                      <span className="lbl">ago 2024</span>
                    </div>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>
                        <a
                          target="_blank"
                          rel="noopener"
                          className="tl"
                          href="https://www.codecademy.com/profiles/MalakaGonawala/certificates/705dcb15de0da4dd9d9fc4f3274b430e"
                        >
                          {"Codecademy: Learn CSS: Transitions and Animations"}
                          <span className="ar" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                              <path d="M7 17 17 7M9 7h8v8" />
                            </svg>
                          </span>
                          <span className="sr">
                            {" (si apre in una nuova scheda)"}
                          </span>
                        </a>
                      </h3>
                      <span className="lbl">feb 2026</span>
                    </div>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                E
              </span>
              <div>
                <h2 className="h3 ch">Competenze</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>Basi solide</h3>
                    </div>
                    <p>
                      HTML, CSS, JavaScript, Java (programmazione a oggetti,
                      metodi, basi di networking), Bootstrap, lavoro con
                      strumenti di programmazione IA (Claude Code)
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>In apprendimento</h3>
                    </div>
                    <p>React, accessibilità</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>A scuola</h3>
                    </div>
                    <p>C, C++, MariaDB, MySQL</p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                F
              </span>
              <div>
                <h2 className="h3 ch">Lingue</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>Inglese</h3>
                    </div>
                    <p>fluente</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Italiano</h3>
                    </div>
                    <p>buona comprensione, parlato e scritto discreti</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Singalese</h3>
                    </div>
                    <p>parlato fluente</p>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
