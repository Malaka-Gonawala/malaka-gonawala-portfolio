export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap ctm" id="modulo" aria-labelledby="h1">
        <div className="ct3-me">
          <ol className="stp lbl" aria-label="Passaggi">
            <li>
              <a href="/pacchetti">
                <b>1</b>Scegli un pacchetto
              </a>
            </li>
            <li aria-current="step">
              <b>2</b>Scrivimi
            </li>
          </ol>
          <img
            className="ct3-ph"
            src="/img/portrait-640.webp"
            srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w"
            sizes="(max-width: 53.75em) 80px, 352px"
            alt=""
            width="640"
            height="640"
          />{" "}
          <div>
            <h1 id="h1" className="disp page-t">
              Parliamone. Ti rispondo di persona.
            </h1>
          </div>
          <p>
            Leggo ogni messaggio personalmente e rispondo entro 2-3 giorni
            lavorativi.
          </p>{" "}
          <p>
            <a className="tl" href="mailto:malaka@malakagonawala.dev">
              malaka@
              <wbr />
              malakagonawala.dev
            </a>
          </p>
        </div>{" "}
        <div className="ct3-app sq">
          <div className="ct3-top">
            <img
              className="ct3-av"
              src="/img/portrait-320.webp"
              srcSet="/img/portrait-320.webp 320w"
              sizes="44px"
              alt=""
              width="44"
              height="44"
            />
            <div>
              <p className="who-n">Malaka Gonawala</p>
              <p className="lbl">Di solito risponde entro 2-3 giorni</p>
            </div>
          </div>{" "}
          <form
            className="chat-f ct3-f"
            noValidate
            data-pk={
              '{"vetrina": ["Vetrina", "a partire da 400 €", "nessun abbonamento · IVA non applicata"], "completo": ["Sito completo", "a partire da 800 €", "nessun abbonamento · IVA non applicata"], "shopify": ["Negozio Shopify", "a partire da 1.000 €", "nessun abbonamento · IVA non applicata"], "accessibile": ["Rendere accessibile il mio sito", "a partire da 300 €", "fino a 3 pagine · IVA non applicata"]}'
            }
            data-q={
              '{"pre": "Piacere, {n}. ", "biz": {"vetrina": "Per la Vetrina mi serve conoscerti: che attività hai, e dove ti trovano i clienti?", "completo": "Raccontami la tua attività e quali pagine immagini: chi siete, servizi, galleria, contatti…", "shopify": "Cosa vendi nel tuo negozio, e cosa vorresti migliorare?", "accessibile": "Cosa ti preoccupa del sito attuale? Hai notato problemi, o qualcuno te li ha segnalati?", "altro": "Raccontami pure: di cosa hai bisogno?"}, "pre_m": "Le tue scelte sono già nel messaggio. Vuoi aggiungere qualcosa sulla tua attività?", "keep": "Va bene così", "skip": "Salta", "pick": "Scegli una delle risposte qui sopra", "wr": "Scrivi un messaggio…", "again": "Ricomincia", "send": "Invia il messaggio", "qr": "Risposte rapide", "end": "Grazie, {n}. Ho tutto quello che mi serve: quando vuoi, invia il messaggio e ti rispondo entro 2-3 giorni lavorativi.", "site": {"shopify": "Qual è l’indirizzo del tuo negozio Shopify?", "accessibile": "Qual è l’indirizzo del sito da rendere accessibile?", "altro": "Hai già un sito? Se sì, lasciami l’indirizzo, altrimenti puoi saltare questo passaggio."}, "mail": "Ultima cosa: a quale email posso risponderti?"}'
            }
            data-msgs={
              '{"err1": "1 campo da correggere.", "errn": "Ci sono {n} campi da correggere.", "e_name": "Scrivi il tuo nome.", "e_msg": "Scrivi un messaggio.", "e_mail": "Inserisci un\'email valida.", "sending": "Invio in corso…", "tick": "✓✓ Consegnato", "sent": "Messaggio inviato. Grazie! Rispondo entro 2-3 giorni lavorativi.", "fail": "Non sono riuscito a inviare il messaggio. Riprova, oppure scrivimi a malaka@malakagonawala.dev.", "again": "Scrivi un altro messaggio", "no": "Non inviato", "retry": "Riprova", "out": "Messaggio per Malaka"}'
            }
            action="/api/contact"
            method="post"
          >
            <input
              type="checkbox"
              name="botcheck"
              className="sr"
              style={{ display: "none" }}
              tabIndex="-1"
              autoComplete="off"
            />
            <p className="sumerr" role="alert" hidden />{" "}
            <p className="lbl ct3-day">
              Oggi
              <span className="ct3-time" />
            </p>{" "}
            <div className="ct3-s" data-s="hi">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <span
                      className="ct3-hi"
                      data-hi="Buongiorno|Buon pomeriggio|Buonasera"
                    >
                      Buonasera
                    </span>
                    {", sono Malaka. "}
                    <span
                      className="ct3-th"
                      data-t="Grazie per aver scelto il pacchetto"
                    >
                      Grazie per avermi scritto.
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-pk" hidden>
                <aside className="ct2-sum sq" aria-labelledby="sum-h">
                  <p className="lbl" id="sum-h">
                    Il tuo pacchetto
                  </p>
                  <p className="ct2-n" />{" "}
                  <p className="ct2-p">
                    <span className="lbl" hidden>
                      Stima
                    </span>
                    <span className="pk-eur disp" />
                  </p>
                  <ul className="ct2-l" />
                  <p className="lbl ct2-o" />{" "}
                  <p>
                    <a className="tl" href="/pacchetti">
                      Cambia pacchetto
                      <span className="ar" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 12h15m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                    </a>
                  </p>
                </aside>
              </div>
            </div>{" "}
            <div className="ct3-s" data-s="name">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="name">
                      Con chi ho il piacere di parlare?
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Nome e cognome"
                  aria-describedby="name-e"
                />
              </div>
              <p className="fe" id="name-e" hidden />
            </div>{" "}
            <div className="ct3-s" data-s="kind">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p id="kind-q" className="ct3-q">
                    Di cosa hai bisogno?
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq">
                <fieldset aria-labelledby="kind-q">
                  <div className="chips">
                    <label className="chip-r sq">
                      <input type="radio" name="tipo" defaultValue="Vetrina" />
                      <span>Vetrina</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Sito completo"
                      />
                      <span>Sito completo</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Negozio Shopify"
                      />
                      <span>Negozio Shopify</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Rendere accessibile il mio sito"
                      />
                      <span>Rendere accessibile il mio sito</span>
                    </label>
                    <label className="chip-r sq">
                      <input type="radio" name="tipo" defaultValue="Altro" />
                      <span>Altro</span>
                    </label>
                  </div>
                </fieldset>
              </div>{" "}
              <div className="ct2-none">
                <div className="ct3-r">
                  <img
                    className="ct3-av"
                    src="/img/portrait-320.webp"
                    srcSet="/img/portrait-320.webp 320w"
                    sizes="44px"
                    alt=""
                    width="40"
                    height="40"
                  />
                  <div className="bub in sq">
                    <p>
                      {
                        "Non sai ancora cosa scegliere? Nei pacchetti trovi cosa include ognuno e quanto costa. "
                      }
                      <a className="tl" href="/pacchetti">
                        Vedi i pacchetti
                        <span className="ar" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M4 12h15m-6-6 6 6-6 6" />
                          </svg>
                        </span>
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>{" "}
            <div className="ct3-s" data-s="biz">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="msg" className="ct3-q">
                      Di cosa si occupa la tua attività, e a chi si rivolge?
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <textarea
                  maxLength="3000"
                  id="msg"
                  name="message"
                  rows="4"
                  required
                  placeholder="Scrivi qui…"
                  aria-describedby="msg-e"
                />
              </div>
              <p className="fe" id="msg-e" hidden />
            </div>{" "}
            <div className="ct3-s" data-s="site">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="site" className="ct3-q">
                      Hai già un sito? Se sì, lasciami l’indirizzo.
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <input
                  id="site"
                  name="sito"
                  type="url"
                  autoComplete="url"
                  placeholder="https://"
                />
              </div>
            </div>{" "}
            <div className="ct3-s" data-s="mail">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="mail" className="ct3-q">
                      A quale email posso risponderti?
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq">
                <input
                  id="mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="nome@esempio.it"
                  aria-describedby="mail-e"
                />
              </div>
              <p className="fe" id="mail-e" hidden />{" "}
              <div className="send">
                <p className="lbl priv">
                  {
                    "Uso i tuoi dati solo per risponderti. Il modulo passa da Cloudflare. "
                  }
                  <a className="tl" href="/privacy">
                    Privacy
                    <span className="ar" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M4 12h15m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </p>
                <button className="btn btn-p btn-xl sq" type="submit">
                  {"Invia "}
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>{" "}
            <div className="ct3-log" role="log" data-lenis-prevent="" />{" "}
            <div className="ct3-cmp">
              <div
                className="ct3-qr"
                role="group"
                aria-label="Risposte rapide"
              />
              <p className="ct3-pv lbl" hidden>
                {
                  "Uso i tuoi dati solo per risponderti. Il modulo passa da Cloudflare. "
                }
                <a className="tl" href="/privacy">
                  Privacy
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </p>
              <p className="fe" id="cmp-e" hidden />{" "}
              <div className="ct3-bar sq">
                <label className="sr" htmlFor="cmp">
                  Scrivi un messaggio…
                </label>
                <textarea
                  id="cmp"
                  rows="1"
                  aria-describedby="cmp-e"
                  placeholder="Scrivi un messaggio…"
                />
                <button
                  className="ct3-send btn btn-p sq"
                  type="button"
                  aria-label="Invia"
                >
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>{" "}
            <div className="ct3-r ct3-typing" hidden>
              <img
                className="ct3-av"
                src="/img/portrait-320.webp"
                srcSet="/img/portrait-320.webp 320w"
                sizes="44px"
                alt=""
                width="40"
                height="40"
              />
              <p className="bub in sq" aria-label="Malaka sta scrivendo">
                <i />
                <i />
                <i />
              </p>
            </div>{" "}
            <p className="status" role="status" />
          </form>{" "}
          <div className="done" hidden tabIndex="-1">
            <p className="tick lbl">✓✓ Consegnato</p>
            <p className="h3">
              Messaggio inviato. Grazie! Rispondo entro 2-3 giorni lavorativi.
            </p>
            <button className="btn btn-q sq" type="button" data-again="">
              Scrivi un altro messaggio
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
