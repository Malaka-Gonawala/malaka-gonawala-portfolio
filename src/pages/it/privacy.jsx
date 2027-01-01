export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap legal legal3" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">
            Documento · Ultimo aggiornamento: 1 gennaio 2027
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
                  <span className="lbl">02</span>Come funziona il sito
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
                  <span className="lbl">05</span>L'assistente IA
                </a>
              </li>
              <li>
                <a href="#s06">
                  <span className="lbl">06</span>Se mi scrivi per email
                </a>
              </li>
              <li>
                <a href="#s07">
                  <span className="lbl">07</span>Diritti e conservazione
                </a>
              </li>
              <li>
                <a href="#s08">
                  <span className="lbl">08</span>Ultimo aggiornamento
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
                  Come funziona il sito
                </h2>
                <p>{`Per visitare il sito non devi registrarti né creare un account.`}</p>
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
                <p>
                  <strong>Le tue impostazioni.</strong>
                  {` Il tema chiaro o scuro e le scelte che fai nella pagina `}
                  <a className="tl" href="/impostazioni">
                    Impostazioni
                  </a>
                  {` restano salvati nel tuo browser, su questo dispositivo. Non mi vengono inviati. Puoi cancellarli con «Ripristina tutto» nella stessa pagina.`}
                </p>
                <p>
                  <strong>Il vecchio sito.</strong>
                  {` Se apri il vecchio sito dal logo, la pagina che stavi guardando resta nella scheda del tuo browser, così quando torni ritrovi lo stesso punto. Non viene inviata a nessuno. Di norma si cancella quando chiudi la scheda.`}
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
                  {` è il servizio di statistiche di Cloudflare, l'azienda che già ospita il sito. Non usa cookie, non ti segue su altri siti e non usa l'impronta del browser (fingerprinting). Registra solo la pagina visitata, il sito da cui arrivi, il browser, il sistema operativo, il tipo di dispositivo, il paese e quanto la pagina è veloce e stabile (tempo di caricamento, tempo di risposta ai clic, spostamenti degli elementi). Il tuo indirizzo IP non viene salvato per le statistiche. Cloudflare conserva i dati al massimo per 6 mesi. Di questi dati io conservo, senza scadenza, solo i totali di ogni giorno (visite, pagine, siti di provenienza, paesi e dispositivi): li vedo solo io e non dicono chi ha visitato il sito.`}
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
                    " viene inviato tramite Cloudflare. Quello che scrivi (nome, email, indirizzo del tuo sito, tipo di progetto e messaggio) arriva a me per email. Uso questi dati solo per risponderti e per evitare lo spam. Finché non invii il messaggio, le tue risposte restano nella scheda del tuo browser, così le ritrovi se cambi lingua o pagina. Di norma si cancellano quando chiudi la scheda."
                  }
                </p>
                <p>
                  {`Per evitare lo spam, prima dell'invio ricevi per email un codice di conferma di 6 cifre. Lo spedisce Resend, un'azienda statunitense che per farlo riceve il tuo indirizzo email e conserva l'email con il codice per 30 giorni. Il tuo messaggio non passa da Resend.`}
                </p>
                <p>
                  {`Da ogni indirizzo email accetto al massimo 3 messaggi in 7 giorni, e c'è un limite anche ai codici che puoi chiedere. Per contarli, un piccolo database conserva due identificativi, uno ricavato dal tuo indirizzo email e uno dal tuo indirizzo IP, ma non gli indirizzi stessi. Gli identificativi legati ai codici vengono cancellati entro 2 giorni, quelli legati ai messaggi inviati entro 8.`}
                </p>
              </div>
            </section>
            <section id="s05" className="lgs rl" aria-labelledby="s05-h">
              <span className="lbl lgs-n" aria-hidden="true">
                05
              </span>
              <div>
                <h2 id="s05-h" className="h3">
                  L'assistente IA
                </h2>
                {/* Groq paragraph: version A (Zero Data Retention on in Groq). If it stays off, use version B from plan/release2/chat-groq/s34-privacy-page.md */}
                <p>{`Se usi l'assistente, i tuoi messaggi vengono inviati a Groq, l'azienda statunitense che fa funzionare l'IA, per ottenere la risposta. Ho attivato l'opzione che impedisce a Groq di conservare i messaggi, e non li salvo nemmeno io. Per evitare abusi c'è un limite giornaliero di domande: per contarle uso un codice temporaneo, ricavato dal tuo indirizzo IP e dal tuo browser, che cambia ogni giorno. Il tuo indirizzo IP non viene salvato. Non scrivere nella chat dati personali o informazioni riservate.`}</p>
                <p>{`Un piccolo database conserva il codice temporaneo e il numero di domande. I codici dei giorni precedenti vengono cancellati automaticamente ogni giorno. Per capire se l'assistente funziona bene, tengo anche un conteggio giornaliero delle domande per lingua, pagina del sito e risultato: risposta data, domanda fuori tema, limite raggiunto o errore. Il conteggio non contiene né il codice né quello che scrivi, e lo conservo per 12 mesi.`}</p>
                <p>
                  {`La conversazione resta nella scheda del tuo browser, così la ritrovi quando cambi pagina. Di norma si cancella quando chiudi la scheda. Se non vuoi usare l'assistente, puoi nasconderlo nelle `}
                  <a className="tl" href="/impostazioni">
                    Impostazioni
                  </a>
                  {`.`}
                </p>
              </div>
            </section>
            <section id="s06" className="lgs rl" aria-labelledby="s06-h">
              <span className="lbl lgs-n" aria-hidden="true">
                06
              </span>
              <div>
                <h2 id="s06-h" className="h3">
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
            <section id="s07" className="lgs rl" aria-labelledby="s07-h">
              <span className="lbl lgs-n" aria-hidden="true">
                07
              </span>
              <div>
                <h2 id="s07-h" className="h3">
                  Diritti e conservazione
                </h2>
                <p>
                  {
                    "Conservo le email e i messaggi inviati tramite il modulo di contatto al massimo per 12 mesi, poi li cancello. Puoi chiedermi in qualsiasi momento di vedere, correggere o cancellare i tuoi dati scrivendo a "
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
            <section id="s08" className="lgs rl" aria-labelledby="s08-h">
              <span className="lbl lgs-n" aria-hidden="true">
                08
              </span>
              <div>
                <h2 id="s08-h" className="h3">
                  Ultimo aggiornamento
                </h2>
                <p>1 gennaio 2027</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
