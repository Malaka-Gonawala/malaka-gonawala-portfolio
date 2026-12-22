export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap ac" aria-labelledby="h1">
        <div className="sec3">
          <p className="lbl">
            <a className="tl" href="/pacchetti">
              Pacchetti
            </a>
            {" / Negozio Shopify"}
          </p>
          <h1 id="h1" className="disp page-t">
            Come lo vuoi, il tuo negozio?
          </h1>
          <p className="pk-s">
            Parti dal tema su misura e aggiungi quello che ti serve: la stima si
            aggiorna mentre scegli. Confermo il prezzo dopo aver visto il tuo
            negozio.
          </p>
        </div>{" "}
        <div className="ac-g">
          <form
            className="ac-f"
            id="acf"
            action="/contatti"
            data-k="shopify"
            data-n="Negozio Shopify"
            data-pl="Pacchetto"
            data-base="1700"
            data-free="0"
            data-w="pagina in più|pagine in più|/anno"
          >
            <fieldset className="ac-s">
              <legend className="lbl">Il tuo negozio</legend>{" "}
              <label className="ac-l">
                Indirizzo del negozio
                <input
                  name="sito"
                  type="url"
                  placeholder="https://"
                  autoComplete="url"
                />
              </label>{" "}
              <label className="ac-l">
                Che tema usi adesso?
                <select name="tipo">
                  <option>Non lo so</option>
                  <option>Dawn (quello di Shopify)</option>
                  <option>Un altro tema gratuito</option>
                  <option>Un tema a pagamento</option>
                  <option>Il negozio non è ancora aperto</option>
                </select>
              </label>{" "}
              <div className="ac-l">
                <label htmlFor="pg">
                  Pagine di contenuto in più (chi siamo, FAQ, spedizioni) · 60 €
                  l’una
                </label>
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
                    min="0"
                    max="20"
                    defaultValue="0"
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
                <li>Tema Shopify su misura sul tuo negozio</li>
                <li>Pagine prodotto e carrello curate</li>
                <li>Ottimizzato per il telefono</li>
                <li>Accessibile a tutti (WCAG 2.2 AA)</li>
                <li>2 giri di modifiche inclusi</li>
                <li>Ti spiego come gestire i prodotti</li>
              </ul>
            </fieldset>{" "}
            <fieldset className="ac-s">
              <legend className="lbl">Cosa vuoi aggiungere</legend>
              <ul className="ac-ol">
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Menu e ricerca prodotti"
                      data-p="120"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Menu e ricerca prodotti</b>
                      <small>menu grande, ricerca veloce, filtri</small>
                    </span>
                    <span className="ac-pp lbl">+120 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Pagina prodotto avanzata"
                      data-p="100"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Pagina prodotto avanzata</b>
                      <small>galleria con zoom, varianti, taglie</small>
                    </span>
                    <span className="ac-pp lbl">+100 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Carrello laterale"
                      data-p="100"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Carrello laterale</b>
                      <small>
                        si apre a lato, con soglia spedizione gratuita
                      </small>
                    </span>
                    <span className="ac-pp lbl">+100 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Pagina per una collezione o una campagna"
                      data-p="120"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Pagina per una collezione o una campagna</b>
                      <small>una pagina dedicata ai tuoi saldi o lanci</small>
                    </span>
                    <span className="ac-pp lbl">+120 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Sezioni modificabili da te"
                      data-p="150"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Sezioni modificabili da te</b>
                      <small>cambi testi e immagini dall’editor Shopify</small>
                    </span>
                    <span className="ac-pp lbl">+150 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Barra annunci e iscrizione newsletter"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Barra annunci e iscrizione newsletter</b>
                      <small>messaggi in alto e modulo email</small>
                    </span>
                    <span className="ac-pp lbl">+60 €</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Manutenzione"
                      data-p="0"
                      data-y="100"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Manutenzione</b>
                      <small>
                        aggiornamenti, controlli, 1 modifica al mese
                      </small>
                    </span>
                    <span className="ac-pp lbl">+100 €/anno</span>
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
                  placeholder="Scrivimi qualsiasi altra cosa: come vuoi che sia il negozio, siti che ti piacciono, app che usi…"
                />
                <span className="lbl ac-c" aria-hidden="true">
                  <span id="cn">0</span>
                  {" / 5000"}
                </span>
              </label>
            </fieldset>{" "}
            <p className="pk-n2">
              Il piano Shopify resta a tuo carico. App, pagamenti e spedizioni
              non sono inclusi.
            </p>
          </form>{" "}
          <aside className="ac-sm sq" aria-labelledby="sm-h">
            <h2 id="sm-h" className="lbl">
              La tua stima
            </h2>{" "}
            <dl className="ac-r">
              <div>
                <dt>Tema su misura (base)</dt>
                <dd>1.700 €</dd>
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
                1.700 €
              </span>
            </p>
            <p className="lbl pk-yr" id="yr" hidden>
              + Manutenzione: 100 € all’anno
            </p>
            <p className="lbl pk-dep">
              {"Acconto 50% per iniziare: "}
              <b id="dep">850 €</b>
            </p>{" "}
            <p className="pk-n2">
              Prezzo finale confermato dopo aver visto il tuo negozio. IVA non
              applicata. Piano Shopify, dominio, app e altri costi tuoi non sono
              inclusi. Il negozio ti viene consegnato dopo il saldo.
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
          1.700 €
        </b>
        <button className="btn btn-p sq" form="acf" type="submit" tabIndex="-1">
          Invia
        </button>
      </div>
    </main>
  );
}
