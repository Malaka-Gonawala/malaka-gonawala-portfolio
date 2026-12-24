export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap legal legal3" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">
            Documento · Ultimo aggiornamento: 25 dicembre 2026
          </p>
          <h1 id="h1" className="disp page-t">
            Privacy
          </h1>
          <p className="lede">
            Qui spiego in modo semplice quali dati raccoglie questo sito e
            perché.
          </p>
        </div>{" "}
        <div className="lg-cols">
          <nav className="lg-ix" data-spy="" aria-label="In questa pagina">
            <p className="lbl">In questa pagina</p>
            <ol>
              <li>
                <a href="#s01">
                  <span className="lbl">01</span>Chi gestisce questo sito
                </a>
              </li>
              <li>
                <a href="#s02">
                  <span className="lbl">02</span>Un sito statico
                </a>
              </li>
              <li>
                <a href="#s03">
                  <span className="lbl">03</span>Statistiche delle visite
                </a>
              </li>
              <li>
                <a href="#s04">
                  <span className="lbl">04</span>Il modulo di contatto
                </a>
              </li>
              <li>
                <a href="#s05">
                  <span className="lbl">05</span>Se mi scrivi per email
                </a>
              </li>
              <li>
                <a href="#s06">
                  <span className="lbl">06</span>Diritti e conservazione
                </a>
              </li>
              <li>
                <a href="#s07">
                  <span className="lbl">07</span>Ultimo aggiornamento
                </a>
              </li>
            </ol>
            <span className="lg-prog" aria-hidden="true">
              <i />
            </span>
          </nav>{" "}
          <div className="lg-body">
            <section id="s01" className="lgs rl" aria-labelledby="s01-h">
              <span className="lbl lgs-n" aria-hidden="true">
                01
              </span>
              <div>
                <h2 id="s01-h" className="h3">
                  Chi gestisce questo sito
                </h2>
                <p>
                  {
                    "Questo sito è gestito da Malaka Gonawala. Per qualsiasi domanda sui tuoi dati puoi scrivermi a "
                  }
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  .
                </p>
              </div>
            </section>
            <section id="s02" className="lgs rl" aria-labelledby="s02-h">
              <span className="lbl lgs-n" aria-hidden="true">
                02
              </span>
              <div>
                <h2 id="s02-h" className="h3">
                  Un sito statico
                </h2>
                <p>
                  Il sito è statico: non ha account, accessi riservati né un
                  database. Le pagine sono uguali per tutti i visitatori.
                </p>
                <p>
                  <strong>Lingua del sito.</strong>
                  {
                    " Alla prima visita il sito si apre nella lingua del tuo browser, in italiano o in inglese. Per ricordarla, il sito salva un cookie tecnico, "
                  }
                  <code>mg-lang</code>
                  {
                    " (serve solo a far funzionare il sito), che contiene soltanto «it» o «en» e dura un anno. Lo salva anche quando cambi lingua con il pulsante IT/EN. Il cookie non ti traccia e non contiene dati personali, e non lo condivido con nessuno. Se lo cancelli dalle impostazioni del browser, alla visita successiva sarà di nuovo il browser a scegliere la lingua."
                  }
                </p>
              </div>
            </section>
            <section id="s03" className="lgs rl" aria-labelledby="s03-h">
              <span className="lbl lgs-n" aria-hidden="true">
                03
              </span>
              <div>
                <h2 id="s03-h" className="h3">
                  Statistiche delle visite
                </h2>
                <p>{`Per sapere quante persone visitano il sito uso due strumenti.`}</p>
                <p>
                  <strong>Cloudflare Web Analytics</strong>
                  {` è il servizio di statistiche di Cloudflare, l'azienda che già ospita il sito. Non usa cookie, non ti segue su altri siti e non usa l'impronta del browser (fingerprinting). Registra solo la pagina visitata, il sito da cui arrivi, il browser, il sistema operativo, il tipo di dispositivo, il paese e la velocità di caricamento della pagina. Il tuo indirizzo IP non viene salvato per le statistiche. I totali li vedo solo io, e Cloudflare conserva i dati per al massimo 6 mesi.`}
                </p>
                <p>
                  <strong>GoatCounter</strong>
                  {` è uno strumento di statistiche attento alla privacy. Non usa cookie e non salva il tuo indirizzo IP. Registra solo la pagina visitata, il sito da cui arrivi, il tipo di browser e di dispositivo, la dimensione dello schermo e il paese.`}
                </p>
              </div>
            </section>
            <section id="s04" className="lgs rl" aria-labelledby="s04-h">
              <span className="lbl lgs-n" aria-hidden="true">
                04
              </span>
              <div>
                <h2 id="s04-h" className="h3">
                  Il modulo di contatto
                </h2>
                <p>
                  {"Il modulo nella pagina "}
                  <a className="tl" href="/contatti">
                    Contatti
                  </a>
                  {
                    " viene inviato tramite Cloudflare. Quello che scrivi (nome, email, indirizzo del tuo sito, tipo di progetto e messaggio) arriva a me per email. Uso questi dati solo per risponderti."
                  }
                </p>
              </div>
            </section>
            <section id="s05" className="lgs rl" aria-labelledby="s05-h">
              <span className="lbl lgs-n" aria-hidden="true">
                05
              </span>
              <div>
                <h2 id="s05-h" className="h3">
                  Se mi scrivi per email
                </h2>
                <p>
                  {"Se mi scrivi a "}
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  , uso il tuo indirizzo solo per risponderti.
                </p>
              </div>
            </section>
            <section id="s06" className="lgs rl" aria-labelledby="s06-h">
              <span className="lbl lgs-n" aria-hidden="true">
                06
              </span>
              <div>
                <h2 id="s06-h" className="h3">
                  Diritti e conservazione
                </h2>
                <p>
                  {
                    "Conservo i messaggi al massimo 12 mesi, poi li cancello. Puoi chiedermi in qualsiasi momento di vedere, correggere o cancellare i tuoi dati scrivendo a "
                  }
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  .
                </p>
              </div>
            </section>
            <section id="s07" className="lgs rl" aria-labelledby="s07-h">
              <span className="lbl lgs-n" aria-hidden="true">
                07
              </span>
              <div>
                <h2 id="s07-h" className="h3">
                  Ultimo aggiornamento
                </h2>
                <p>25 dicembre 2026</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
