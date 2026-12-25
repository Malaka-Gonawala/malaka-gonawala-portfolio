export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap pk" aria-labelledby="h1">
        <div className="sec3">
          <h1 id="h1" className="disp page-t">
            Servizi e prezzi
          </h1>
          <p className="pk-s">
            Sai quanto spendi prima di iniziare. Scegli il pacchetto più adatto
            a te, poi ne parliamo insieme.
          </p>
        </div>{" "}
        <ul className="pk-sum" aria-label="Riepilogo dei prezzi">
          <li>
            <a href="#vetrina">
              <span>
                <b>Sito vetrina</b>
                <small>1 pagina</small>
              </span>
              <span className="disp">da 400 €</span>
            </a>
          </li>
          <li>
            <a href="#completo">
              <span>
                <b>Sito completo</b>
                <small>fino a 5 pagine</small>
              </span>
              <span className="disp">da 800 €</span>
            </a>
          </li>
          <li>
            <a href="#shopify">
              <span>
                <b>Negozio Shopify</b>
                <small>il tuo negozio, ridisegnato</small>
              </span>
              <span className="disp">da 1.000 €</span>
            </a>
          </li>
          <li>
            <a href="#accessibile">
              <span>
                <b>Rendi accessibile il tuo sito</b>
                <small>fino a 3 pagine</small>
              </span>
              <span className="disp">da 300 €</span>
            </a>
          </li>
        </ul>{" "}
        <ol className="pk-g">
          <li className="pk-c sq" id="vetrina">
            <h2 className="pk-n disp">Sito vetrina</h2>
            <p className="pk-d">
              Una pagina per presentare la tua attività e farti trovare. Ideale
              per ristoranti, barbieri e studi.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">a partire da</span>
              <span className="pk-eur disp">400 €</span>
              <span className="pk-vat">IVA non applicata</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>1 pagina, fatta per il telefono</li>
              <li>Pronta per Google, la metto online io</li>
              <li>2 revisioni incluse</li>
              <li>Pronto in 2–3 settimane</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>
                  1 pagina su misura: chi sei, cosa offri, orari e contatti
                </li>
                <li>Pensata prima di tutto per lo smartphone</li>
                <li>Mappa, orari e link a WhatsApp</li>
                <li>
                  Facile da usare per tutti, anche con la tastiera o un lettore
                  di schermo
                </li>
                <li>Pronta per Google e messa online</li>
              </ul>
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
                        <small>sito di un'azienda di pulizie</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/contatti?p=vetrina#modulo">
              {"Richiedi Sito vetrina "}
              <span className="sr">(si apre il modulo di contatto)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
          <li className="pk-c sq pk-rec" id="completo">
            <p className="pk-b lbl">Consigliato</p>{" "}
            <h2 className="pk-n disp">Sito completo</h2>
            <p className="pk-d">
              Per chi ha bisogno di più pagine per raccontare la sua attività.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">a partire da</span>
              <span className="pk-eur disp">800 €</span>
              <span className="pk-vat">IVA non applicata</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>Fino a 5 pagine, fatte per il telefono</li>
              <li>Menu o listino e modulo di contatto</li>
              <li>2 revisioni incluse</li>
              <li>Pronto in 1–1,5 mesi</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Tutto ciò che c'è nel Sito vetrina</li>
                <li>
                  Fino a 5 pagine: home, chi siamo, servizi, galleria, contatti
                </li>
                <li>Menu o listino prezzi</li>
                <li>Modulo di contatto: i messaggi ti arrivano via email</li>
                <li>
                  Facile da usare per tutti, anche con la tastiera o un lettore
                  di schermo
                </li>
              </ul>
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
          </li>
          <li className="pk-c sq" id="shopify">
            <h2 className="pk-n disp">Negozio Shopify</h2>
            <p className="pk-d">
              Per chi ha già un negozio Shopify e lo vuole bello e veloce.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">a partire da</span>
              <span className="pk-eur disp">1.000 €</span>
              <span className="pk-vat">IVA non applicata</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>Il tuo negozio Shopify, ridisegnato</li>
              <li>Prodotti e carrello comodi da usare sul telefono</li>
              <li>2 revisioni incluse</li>
              <li>Pronto in 2–2,5 mesi</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Il tuo negozio Shopify, ridisegnato su misura</li>
                <li>Pagine prodotto e carrello curate</li>
                <li>Ottimizzato per il telefono</li>
                <li>
                  Facile da usare per tutti, anche con la tastiera o un lettore
                  di schermo
                </li>
                <li>Ti spiego come gestire i prodotti</li>
              </ul>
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
            <a className="btn btn-q sq" href="/contatti?p=shopify#modulo">
              {"Richiedi Negozio Shopify "}
              <span className="sr">(si apre il modulo di contatto)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
          <li className="pk-c sq pk-wide" id="accessibile">
            <h2 className="pk-n disp">Rendi accessibile il tuo sito</h2>
            <p className="pk-d">
              Per chi ha già un sito e vuole che tutti possano usarlo. Non è una
              certificazione legale di tutto il sito.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">a partire da</span>
              <span className="pk-eur disp">300 €</span>
              <span className="pk-vat">IVA non applicata</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>Controllo fino a 3 pagine e correggo i problemi</li>

              <li>Report prima e dopo, in italiano semplice</li>
              <li>2 revisioni incluse</li>
              <li>I tempi dipendono da quanto sono gravi i problemi</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">Cosa ricevi</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>
                  Controllo ogni pagina con uno strumento automatico e a mano
                </li>
                <li>
                  Correzioni di base: titoli, lingua, ordine dei contenuti, uso
                  con la tastiera
                </li>
                <li>Report prima e dopo, in italiano semplice</li>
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
                        <small>
                          progetto scolastico, 25 pagine controllate una per una
                        </small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/contatti?p=accessibile#modulo">
              {"Rendi accessibile il tuo sito "}
              <span className="sr">(si apre il modulo di contatto)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
        </ol>{" "}
        <dl className="pk-terms">
          <div>
            <dt className="lbl">Come si paga</dt>
            <dd>
              In due rate: 50% per iniziare, 50% a lavoro finito. IVA non
              applicata.
            </dd>
          </div>
          <div>
            <dt className="lbl">Cosa non è incluso</dt>
            <dd>
              Dominio e hosting e, per Shopify, il piano, le app, i pagamenti e
              le spedizioni: restano a tuo carico.
            </dd>
          </div>
          <div>
            <dt className="lbl">Le parole, in breve</dt>
            <dd>
              Dominio: l'indirizzo del sito, per esempio iltuonome.it. Hosting:
              il servizio che tiene il sito online. Revisione: un giro di
              modifiche che chiedi dopo aver visto il lavoro.
            </dd>
          </div>
        </dl>{" "}
        <div className="pk-faq">
          <h2 className="pk-hw lbl">Domande sul prezzo</h2>
          <dl>
            <div>
              <dt>Quanto costa davvero?</dt>
              <dd>
                Prima di iniziare ricevi il prezzo definitivo per iscritto.
                Paghi metà all'inizio e metà a lavoro finito.
              </dd>
            </div>
            <div>
              <dt>Ci sono costi ogni anno?</dt>
              <dd>
                Dominio e hosting non sono inclusi: si pagano ogni anno e
                restano a tuo carico. La manutenzione è facoltativa.
              </dd>
            </div>
            <div>
              <dt>Il sito è mio?</dt>
              <dd>
                Sì. Dopo il saldo ti consegno il sito, i file e gli accessi.
              </dd>
            </div>
            <div>
              <dt>Quanto ci vuole?</dt>
              <dd>
                Trovi i tempi su ogni pacchetto. Prima di iniziare fissiamo
                insieme la data di consegna.
              </dd>
            </div>
          </dl>
        </div>{" "}
        <div className="pk-fl">
          <h2 className="pk-hw lbl">Come funziona</h2>
          <ol className="pk-st">
            <li>
              <span className="lbl">01</span>Scegli un pacchetto e scrivimi
            </li>
            <li>
              <span className="lbl">02</span>Rispondo entro 24 ore
            </li>
            <li>
              <span className="lbl">03</span>Videochiamata per capire cosa ti
              serve
            </li>
            <li>
              <span className="lbl">04</span>Contratto e acconto del 50%, poi
              inizio
            </li>
            <li>
              <span className="lbl">05</span>Una videochiamata a settimana sui
              progressi
            </li>
            <li>
              <span className="lbl">06</span>Sito online, saldo e consegna di
              tutto: dominio, codice e accessi
            </li>
          </ol>
          <ul className="pk-add">
            <li>
              <b>Manutenzione, facoltativa:</b>
              {
                " 100 € all'anno. Aggiornamenti, controlli e una piccola modifica ai contenuti al mese. Dominio e hosting restano a tuo carico."
              }
            </li>
            <li>
              Dopo le due revisioni incluse, le modifiche costano 30 € l'ora.
            </li>
            <li>
              Pagine in più o altre personalizzazioni? Ne parliamo insieme dopo
              la tua richiesta.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
