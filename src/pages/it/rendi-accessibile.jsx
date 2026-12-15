export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap ac" aria-labelledby="h1">
        <div className="sec3">
          <p className="lbl">
            <a className="tl" href="/pacchetti">
              Pacchetti
            </a>
            {" / Rendere accessibile il mio sito"}
          </p>
          <h1 id="h1" className="disp page-t">
            Cosa vuoi sistemare?
          </h1>
          <p className="pk-s">
            Spunta le cose che ti servono: la stima si aggiorna mentre scegli.
            Il prezzo definitivo lo confermo dopo aver visto il tuo sito.
          </p>
        </div>{" "}
        <div className="ac-g">
          <form
            className="ac-f"
            id="acf"
            action="/contatti"
            data-k="accessibile"
            data-n="Rendere accessibile il mio sito"
            data-pl="Pacchetto"
            data-base="450"
            data-free="3"
            data-w="pagina in più|pagine in più|/anno"
          >
            <fieldset className="ac-s">
              <legend className="lbl">Il tuo sito</legend>{" "}
              <label className="ac-l">
                Indirizzo del sito
                <input
                  name="sito"
                  type="url"
                  placeholder="https://"
                  autoComplete="url"
                />
              </label>{" "}
              <label className="ac-l">
                Com’è fatto
                <select name="tipo">
                  <option>Non lo so</option>
                  <option>Scritto a mano (HTML, CSS)</option>
                  <option>WordPress</option>
                  <option>Wix, Squarespace o simili</option>
                  <option>Shopify</option>
                </select>
              </label>{" "}
              <div className="ac-l">
                <label htmlFor="pg">Quante pagine ha?</label>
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
                    id="pg"
                    name="pagine"
                    type="number"
                    min="1"
                    max="30"
                    defaultValue="3"
                    inputMode="numeric"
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
            </fieldset>{" "}
            <fieldset className="ac-s">
              <legend className="lbl">Già incluso nella base</legend>
              <ul className="pk-l">
                <li>Controllo automatico (axe-core) e a mano di ogni pagina</li>
                <li>
                  Correzioni di base: titoli, lingua, struttura, focus leggibile
                </li>
                <li>Report prima e dopo, in italiano semplice</li>
                <li>2 giri di modifiche inclusi</li>
              </ul>
            </fieldset>{" "}
            <fieldset className="ac-s">
              <legend className="lbl">Cosa vuoi sistemare in più</legend>
              <ul className="ac-ol">
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Si naviga solo con la tastiera"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Si naviga solo con la tastiera</b>
                      <small>menu, link, ordine del focus</small>
                    </span>
                    <span className="ac-pp lbl">+60 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Colori e contrasto leggibili"
                      data-p="40"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Colori e contrasto leggibili</b>
                      <small>testi e pulsanti ben visibili</small>
                    </span>
                    <span className="ac-pp lbl">+40 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Immagini e link spiegati ai lettori di schermo"
                      data-p="40"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Immagini e link spiegati ai lettori di schermo</b>
                      <small>testi alternativi e nomi dei link</small>
                    </span>
                    <span className="ac-pp lbl">+40 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Moduli e pulsanti accessibili"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Moduli e pulsanti accessibili</b>
                      <small>etichette e messaggi di errore</small>
                    </span>
                    <span className="ac-pp lbl">+60 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Menu, gallerie e finestre pop-up"
                      data-p="80"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Menu, gallerie e finestre pop-up</b>
                      <small>le parti interattive</small>
                    </span>
                    <span className="ac-pp lbl">+80 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Video e animazioni"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Video e animazioni</b>
                      <small>pausa e movimento ridotto</small>
                    </span>
                    <span className="ac-pp lbl">+60 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Prova con un lettore di schermo"
                      data-p="80"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Prova con un lettore di schermo</b>
                      <small>VoiceOver o NVDA, con note scritte</small>
                    </span>
                    <span className="ac-pp lbl">+80 €</span>
                  </label>
                </li>
              </ul>{" "}
              <label className="ac-l">
                Altro (facoltativo)
                <textarea
                  id="alt"
                  name="altro"
                  rows="5"
                  maxLength="5000"
                  placeholder="Scrivimi qualsiasi altra cosa: problemi che hai notato, PDF, cosa ti preoccupa…"
                />
                <span className="lbl ac-c" aria-hidden="true">
                  <span id="cn">0</span>
                  {" / 5000"}
                </span>
              </label>
            </fieldset>{" "}
            <p className="pk-see">
              <a className="tl" href="/pacchetti">
                Vuoi rifare tutto il sito da capo? Vedi Vetrina o Sito completo
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </p>
          </form>{" "}
          <aside className="ac-sm sq" aria-labelledby="sm-h">
            <h2 id="sm-h" className="lbl">
              La tua stima
            </h2>{" "}
            <dl className="ac-r">
              <div>
                <dt>Base (fino a 3 pagine)</dt>
                <dd>450 €</dd>
              </div>
              <div id="xp" hidden>
                <dt id="xpt" />
                <dd id="xpp" />
              </div>
            </dl>
            <ul id="ln" className="ac-r" />{" "}
            <p className="ac-tot">
              <span className="lbl">Stima</span>
              <span className="pk-eur disp" id="tot" aria-live="polite">
                450 €
              </span>
            </p>
            <p className="lbl pk-yr" id="yr" hidden>
              + Manutenzione: 100 € all’anno
            </p>
            <p className="lbl pk-dep">
              {"Acconto 50% per iniziare: "}
              <b id="dep">225 €</b>
            </p>{" "}
            <p className="pk-n2">
              Prezzo finale confermato dopo aver visto il tuo sito. IVA non
              applicata. Dominio, hosting e altri costi tuoi non sono inclusi.
              Il sito ti viene consegnato dopo il saldo.
            </p>{" "}
            <button className="btn btn-p sq" form="acf" type="submit">
              {"Invia la richiesta "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </button>{" "}
            <p className="pk-n2">
              Si apre il modulo di contatto con le tue scelte già scritte. Non
              paghi nulla adesso.
            </p>
          </aside>
        </div>
      </section>{" "}
      <div className="ac-bar sq" aria-hidden="true">
        <span className="lbl">Stima</span>
        <b className="disp" id="tot2">
          450 €
        </b>
        <button className="btn btn-p sq" form="acf" type="submit" tabIndex="-1">
          Invia
        </button>
      </div>
    </main>
  );
}
