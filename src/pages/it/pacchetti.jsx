export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap pk" aria-labelledby="h1">
        <div className="sec3">
          <ol className="stp lbl" aria-label="Passaggi">
            <li aria-current="step">
              <b>1</b>Scegli un pacchetto
            </li>
            <li>
              <b>2</b>Scrivimi
            </li>
          </ol>
          <h1 id="h1" className="disp page-t">
            Scegli da dove partire
          </h1>
          <p className="pk-s">
            Prezzi chiari, niente sorprese. Scegli quello che ti somiglia di
            più: poi ci parliamo.
          </p>
        </div>{" "}
        <ol className="pk-g">
          <li className="pk-c sq" id="vetrina" data-tk="">
            <h2 className="pk-n disp">Vetrina</h2>
            <p className="pk-d">
              Per chi vuole farsi trovare: ristorante, barbiere, studio.
            </p>{" "}
            <p className="pk-pr">
              <span className="pk-eur disp">650 €</span>
              <span className="lbl">pagamento unico · IVA non applicata</span>
              <span className="lbl pk-yr" hidden>
                + Manutenzione: 100 € all’anno
              </span>
              <span className="lbl pk-dep">
                {"Acconto 50% per iniziare: "}
                <b>325 €</b>
              </span>
              <span className="lbl pk-nc">
                Dominio, hosting e altri costi tuoi non sono inclusi
              </span>
            </p>{" "}
            <p className="pk-mn">
              1 pagina · 2 giri di modifiche · online incluso
            </p>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>
                  1 pagina su misura: chi sei, cosa offri, orari e contatti
                </li>
                <li>Pensata prima per il telefono</li>
                <li>Mappa, orari e link a WhatsApp</li>
                <li>Accessibile a tutti (WCAG 2.2 AA)</li>
                <li>SEO di base e messa online</li>
                <li>2 giri di modifiche inclusi</li>
              </ul>
              <div className="pk-xt">
                <p className="lbl pk-h">Aggiungi, se ti serve</p>
                <div className="ac-o sq">
                  <span className="ac-x">
                    <b>Pagine in più · 60 € l’una</b>
                    <small>pagine semplici, testo e immagini</small>
                  </span>
                  <span className="ac-n">
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="-1"
                      aria-label="Meno pagine"
                    >
                      −
                    </button>
                    <input
                      name="x"
                      type="number"
                      min="0"
                      max="10"
                      defaultValue="0"
                      inputMode="numeric"
                      aria-label="Pagine in più · 60 € l’una"
                    />
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="1"
                      aria-label="Più pagine"
                    >
                      +
                    </button>
                  </span>
                </div>
                <label className="ac-o sq">
                  <input type="checkbox" name="m" />
                  <span className="ac-b" aria-hidden="true" />
                  <span className="ac-x">
                    <b>Manutenzione</b>
                    <small>aggiornamenti, controlli, 1 modifica al mese</small>
                  </span>
                  <span className="ac-pp lbl">+100 €/anno</span>
                </label>
              </div>
              <div className="pk-exw">
                <p className="lbl pk-h">Esempi</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/#p6">
                      <img
                        src="/img/shitos-d.jpg"
                        srcSet="/img/shitos-d-320.webp 320w, /img/shitos-d-640.webp 640w, /img/shitos-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Shitos Barber</b>
                        <small>sito di un barbiere a Milano</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="pk-ex" href="/#p4">
                      <img
                        src="/img/holo-d.jpg"
                        srcSet="/img/holo-d-320.webp 320w, /img/holo-d-640.webp 640w, /img/holo-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Holo Service</b>
                        <small>sito di un’azienda di pulizie</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/contatti?p=vetrina#modulo">
              {"Richiedi Vetrina "}
              <span className="sr">(si apre il modulo di contatto)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Si apre il modulo con questo pacchetto già scelto. Non paghi nulla
              adesso.
            </p>
          </li>
          <li className="pk-c sq pk-rec" id="completo" data-tk="">
            <p className="pk-b lbl">Consigliato</p>{" "}
            <h2 className="pk-n disp">Sito completo</h2>
            <p className="pk-d">
              Per chi vuole raccontare tutta l’attività, non solo una pagina.
            </p>{" "}
            <p className="pk-pr">
              <span className="pk-eur disp">1.300 €</span>
              <span className="lbl">pagamento unico · IVA non applicata</span>
              <span className="lbl pk-yr" hidden>
                + Manutenzione: 100 € all’anno
              </span>
              <span className="lbl pk-x">Pagina in più: 60 €</span>
              <span className="lbl pk-dep">
                {"Acconto 50% per iniziare: "}
                <b>650 €</b>
              </span>
              <span className="lbl pk-nc">
                Dominio, hosting e altri costi tuoi non sono inclusi
              </span>
            </p>{" "}
            <p className="pk-mn">
              Fino a 5 pagine · accessibile WCAG 2.2 AA · 2 giri di modifiche
            </p>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Tutto ciò che c’è in Vetrina</li>
                <li>
                  Fino a 5 pagine: home, chi siamo, servizi, galleria, contatti
                </li>
                <li>Menu o listino prezzi</li>
                <li>Modulo che ti arriva via email</li>
                <li>Accessibile a tutti (WCAG 2.2 AA)</li>
                <li>2 giri di modifiche inclusi</li>
              </ul>
              <div className="pk-xt">
                <p className="lbl pk-h">Aggiungi, se ti serve</p>
                <div className="ac-o sq">
                  <span className="ac-x">
                    <b>Pagine in più · 60 € l’una</b>
                    <small>pagine semplici, testo e immagini</small>
                  </span>
                  <span className="ac-n">
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="-1"
                      aria-label="Meno pagine"
                    >
                      −
                    </button>
                    <input
                      name="x"
                      type="number"
                      min="0"
                      max="10"
                      defaultValue="0"
                      inputMode="numeric"
                      aria-label="Pagine in più · 60 € l’una"
                    />
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="1"
                      aria-label="Più pagine"
                    >
                      +
                    </button>
                  </span>
                </div>
                <label className="ac-o sq">
                  <input type="checkbox" name="m" />
                  <span className="ac-b" aria-hidden="true" />
                  <span className="ac-x">
                    <b>Manutenzione</b>
                    <small>aggiornamenti, controlli, 1 modifica al mese</small>
                  </span>
                  <span className="ac-pp lbl">+100 €/anno</span>
                </label>
              </div>
              <div className="pk-exw">
                <p className="lbl pk-h">Esempi</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/#p5">
                      <img
                        src="/img/antigravity-d.jpg"
                        srcSet="/img/antigravity-d-320.webp 320w, /img/antigravity-d-640.webp 640w, /img/antigravity-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Antigravity Bikes</b>
                        <small>progetto dimostrativo</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="pk-ex" href="/#p2">
                      <img
                        src="/img/forvalue-d.jpg"
                        srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>ForValue</b>
                        <small>progetto scolastico, 25 pagine</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-p sq" href="/contatti?p=completo#modulo">
              {"Richiedi Sito completo "}
              <span className="sr">(si apre il modulo di contatto)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Si apre il modulo con questo pacchetto già scelto. Non paghi nulla
              adesso.
            </p>
          </li>
          <li className="pk-c sq" id="shopify">
            <h2 className="pk-n disp">Negozio Shopify</h2>
            <p className="pk-d">
              Per chi ha già un negozio Shopify e lo vuole bello e veloce.
            </p>{" "}
            <p className="pk-pr">
              <span className="pk-eur disp">1.700 €</span>
              <span className="lbl">pagamento unico · IVA non applicata</span>
              <span className="lbl pk-dep">
                {"Acconto 50% per iniziare: "}
                <b>850 €</b>
              </span>
              <span className="lbl pk-nc">
                Piano Shopify, dominio, app e altri costi tuoi non sono inclusi
              </span>
            </p>{" "}
            <p className="pk-mn">
              Tema su misura sul tuo negozio · 2 giri di modifiche
            </p>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Tema Shopify su misura sul tuo negozio</li>
                <li>Pagine prodotto e carrello curate</li>
                <li>Ottimizzato per il telefono</li>
                <li>Accessibile a tutti (WCAG 2.2 AA)</li>
                <li>2 giri di modifiche inclusi</li>
                <li>Ti spiego come gestire i prodotti</li>
              </ul>
              <p className="pk-fine">
                Il piano Shopify resta a tuo carico. App, pagamenti e spedizioni
                non sono inclusi.
              </p>
              <div className="pk-exw">
                <p className="lbl pk-h">Un esempio</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/lavori/bendata">
                      <img
                        src="/img/bendata-d.jpg"
                        srcSet="/img/bendata-d-320.webp 320w, /img/bendata-d-640.webp 640w, /img/bendata-d.webp 1280w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Bendata</b>
                        <small>tema Shopify, vetrina e carrello</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/personalizza-shopify">
              {"Scegli cosa personalizzare "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Si apre una pagina dove spunti le cose da personalizzare. Non
              paghi nulla adesso.
            </p>
          </li>
          <li className="pk-c sq pk-wide" id="accessibile">
            <h2 className="pk-n disp">Rendere accessibile il mio sito</h2>
            <p className="pk-d">
              Per chi ha già un sito e vuole che lo usino tutti. Scegli tu cosa
              sistemare e vedi subito la stima.
            </p>{" "}
            <p className="pk-pr">
              <span className="pk-eur disp">da 450 €</span>
              <span className="lbl">fino a 3 pagine · IVA non applicata</span>
              <span className="lbl pk-x">Pagina in più: 60 €</span>
              <span className="lbl pk-dep">
                {"Acconto 50% per iniziare: "}
                <b>225 €</b>
              </span>
              <span className="lbl pk-nc">
                Dominio, hosting e altri costi tuoi non sono inclusi
              </span>
            </p>{" "}
            <p className="pk-mn">
              Fino a 3 pagine · controllo e correzioni · 2 giri di modifiche
            </p>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Controllo automatico (axe-core) e a mano di ogni pagina</li>
                <li>
                  Correzioni di base: titoli, lingua, struttura, focus leggibile
                </li>
                <li>Report prima e dopo, in italiano semplice</li>
                <li>2 giri di modifiche inclusi</li>
              </ul>
              <div className="pk-exw">
                <p className="lbl pk-h">Un esempio</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/#p2">
                      <img
                        src="/img/forvalue-d.jpg"
                        srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>ForValue</b>
                        <small>controllato con axe-core su 25 pagine</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/rendi-accessibile">
              {"Scegli cosa sistemare "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Si apre una pagina dove spunti le cose da sistemare. Non paghi
              nulla adesso.
            </p>
          </li>
        </ol>{" "}
        <div className="pk-fl">
          <h2 className="pk-hw lbl">Come funziona</h2>
          <ol className="pk-st">
            <li>
              <span className="lbl">01</span>Scegli un pacchetto e scrivimi
            </li>
            <li>
              <span className="lbl">02</span>Rispondo entro 2-3 giorni
              lavorativi
            </li>
            <li>
              <span className="lbl">03</span>Acconto del 50% e iniziamo
            </li>
            <li>
              <span className="lbl">04</span>2 giri di modifiche, poi il saldo
            </li>
            <li>
              <span className="lbl">05</span>Dopo il saldo ti consegno il sito,
              i file e gli accessi
            </li>
          </ol>
          <p className="pk-add">
            <b>Manutenzione, facoltativa:</b>
            {
              " 100 € all’anno. Aggiornamenti, controlli e una piccola modifica ai contenuti al mese. Dominio e hosting restano a carico tuo. "
            }
            <b>Modifiche oltre le due incluse</b>
            {" si pagano a parte."}
          </p>
        </div>
      </section>
    </main>
  );
}
