import { CopyMail } from "../../components/CopyMail.jsx";
export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap ctm" id="modulo" aria-labelledby="h1">
        <div className="ct3-me">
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
              Parliamone. Ti rispondo io, personalmente.
            </h1>
          </div>
          <p>
            Al massimo cinque domande veloci. È un modulo guidato, non una chat
            dal vivo: leggo io ogni messaggio e rispondo entro 24 ore.
          </p>
          <p>
            Non sai quale sito ti serve? Nessun problema: raccontami della tua
            attività e ti aiuto a scegliere.
          </p>{" "}
          <p className="cpm-r">
            <a className="tl" href="mailto:malaka@malakagonawala.dev">
              malaka@
              <wbr />
              malakagonawala.dev
            </a>
            <CopyMail lang="it" />
          </p>
        </div>{" "}
        <noscript>
          <style>{".ct3-app{display:none}"}</style>
        </noscript>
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
              <p className="lbl">Di solito risponde entro 24 ore</p>
            </div>
          </div>{" "}
          <form
            className="chat-f ct3-f"
            noValidate
            data-pk={
              '{"vetrina": ["Sito vetrina express", "a partire da 450 €", "in due rate · IVA non applicata"], "completo": ["Sito aziendale completo", "a partire da 900 €", "in due rate · IVA non applicata"], "shopify": ["Restyling negozio Shopify", "a partire da 1.200 €", "in due rate · IVA non applicata"], "accessibile": ["Accessibilità e velocità", "a partire da 350 €", "fino a 3 pagine · IVA non applicata"]}'
            }
            data-q={
              '{"pre": "Piacere, {n}. ", "biz": {"vetrina": "Per il sito vetrina mi serve conoscerti: che attività hai e dove ti trovano i clienti?", "completo": "Raccontami la tua attività e quali pagine immagini: chi siamo, servizi, galleria, contatti…", "shopify": "Cosa vendi nel tuo negozio e cosa vorresti migliorare?", "accessibile": "Cosa ti preoccupa del sito attuale? Hai notato problemi, o qualcuno te li ha segnalati?", "altro": "Raccontami pure: di cosa hai bisogno?"}, "pre_m": "Questa è la richiesta preparata con l\'assistente. Vuoi aggiungere o correggere qualcosa?", "skip": "Salta", "pick": "Scegli una delle risposte qui sopra", "wr": "Scrivi un messaggio…", "again": "Ricomincia", "send": "Invia il messaggio", "qr": "Risposte rapide", "end": "Grazie, {n}. Ho tutto quello che mi serve: quando vuoi, invia il messaggio e ti rispondo entro 24 ore.", "site": {"shopify": "Qual è l\'indirizzo del tuo negozio Shopify?", "accessibile": "Qual è l\'indirizzo del sito da rendere accessibile?", "altro": "Hai già un sito? Se sì, lasciami l\'indirizzo, altrimenti puoi saltare questo passaggio."}, "mail": "Ultima cosa: a quale email posso risponderti?", "new": "Mandami un nuovo codice", "edit": "Cambia email", "num": "6 cifre", "code": "Manca un passo: il messaggio non è ancora partito. Ti ho mandato un codice di 6 cifre a {m}: scrivilo qui entro 15 minuti e il messaggio mi arriva. Se non vedi il codice, controlla lo spam.", "code2": "Ti ho mandato un nuovo codice. Quello di prima non vale più."}'
            }
            data-msgs={
              '{"err1": "C\'è 1 campo da correggere.", "errn": "Ci sono {n} campi da correggere.", "e_name": "Scrivi il tuo nome.", "e_msg": "Scrivi un messaggio.", "e_mail": "Inserisci un\'email valida.", "sending": "Invio in corso…", "tick": "✓✓ Consegnato", "sent": "Messaggio inviato. Grazie! Rispondo entro 24 ore.", "fail": "Non sono riuscito a inviare il messaggio. Riprova, oppure scrivimi a malaka@malakagonawala.dev.", "again": "Scrivi un altro messaggio", "no": "Non inviato", "retry": "Riprova", "out": "Messaggio per Malaka", "e_code": "Il codice ha 6 cifre.", "bad": "Questo codice non è giusto o è scaduto. Ricontrollalo, oppure premi «Mandami un nuovo codice».", "week": "Questo messaggio non è partito: da questo indirizzo ne ho già ricevuti 3 negli ultimi 7 giorni. Se hai altro da dirmi, scrivimi a malaka@malakagonawala.dev."}'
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
                      Come posso aiutarti?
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
                  maxLength="100"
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
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Sito vetrina express"
                      />
                      <span>Sito vetrina express</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Sito aziendale completo"
                      />
                      <span>Sito aziendale completo</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Restyling negozio Shopify"
                      />
                      <span>Restyling negozio Shopify</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Accessibilità e velocità"
                      />
                      <span>Accessibilità e velocità</span>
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
                      Di cosa si occupa la tua attività e a chi si rivolge?
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <textarea
                  maxLength="5000"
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
                      Hai già un sito? Se sì, lasciami l'indirizzo.
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <input
                  id="site"
                  name="sito"
                  type="text"
                  autoComplete="url"
                  maxLength="300"
                  placeholder="Es. iltuosito.it"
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
                  maxLength="200"
                  required
                  placeholder="nome@esempio.it"
                  aria-describedby="mail-e"
                />
                <input id="code" name="code" type="hidden" />
              </div>
              <p className="fe" id="mail-e" hidden />{" "}
              <div className="send">
                <p className="lbl priv">
                  {
                    "Uso i tuoi dati solo per risponderti e per evitare lo spam. Prima dell'invio ti mando un codice via email per conferma. "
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
                  "Uso i tuoi dati solo per risponderti e per evitare lo spam. Prima dell'invio ti mando un codice via email per conferma. "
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
                  disabled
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
              Messaggio inviato. Grazie! Rispondo entro 24 ore.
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
