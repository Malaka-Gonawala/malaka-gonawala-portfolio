export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap legal legal3" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">
            Documento · Ultimo aggiornamento: [giorno del lancio]
          </p>
          <h1 id="h1" className="disp page-t">
            Accessibilità
          </h1>
          <p className="lede">
            Voglio che questo sito si possa usare da tutti. Qui dico cosa ho
            controllato e cosa no.
          </p>
        </div>{" "}
        <div className="lg-cols">
          <nav className="lg-ix" data-spy="" aria-label="In questa pagina">
            <p className="lbl">In questa pagina</p>
            <ol>
              <li>
                <a href="#s01">
                  <span className="lbl">01</span>Il mio obiettivo
                </a>
              </li>
              <li>
                <a href="#s02">
                  <span className="lbl">02</span>Cosa ho controllato
                </a>
              </li>
              <li>
                <a href="#s03">
                  <span className="lbl">03</span>Cosa non ho ancora fatto
                </a>
              </li>
              <li>
                <a href="#s04">
                  <span className="lbl">04</span>Limiti noti
                </a>
              </li>
              <li>
                <a href="#s05">
                  <span className="lbl">05</span>Scrivimi se trovi un ostacolo
                </a>
              </li>
              <li>
                <a href="#s06">
                  <span className="lbl">06</span>Ultimo aggiornamento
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
                  Il mio obiettivo
                </h2>
                <p>
                  Voglio che il sito si possa usare con qualsiasi dispositivo e
                  anche con la sola tastiera. L'obiettivo è seguire le linee
                  guida WCAG 2.2 livello AA. È un obiettivo, non una
                  certificazione.
                </p>
              </div>
            </section>
            <section id="s02" className="lgs rl" aria-labelledby="s02-h">
              <span className="lbl lgs-n" aria-hidden="true">
                02
              </span>
              <div>
                <h2 id="s02-h" className="h3">
                  Cosa ho controllato
                </h2>
                <p>
                  <b>Lighthouse.</b>
                  {" Ho eseguito il controllo di accessibilità di Lighthouse."}
                </p>
                <p>
                  <b>Contrasto.</b>
                  {
                    " Ho controllato il contrasto dei colori nel tema chiaro e in quello scuro."
                  }
                </p>
                <p>
                  <b>Tastiera.</b>
                  {
                    " Ho provato a usare il sito solo con la tastiera, con il tasto Tab."
                  }
                </p>
                <p>
                  <span className="bz">bozza</span>
                  {
                    ' Movimento. Il sito ha pochissime animazioni e rispetta l\'impostazione "riduci movimento" del tuo dispositivo.'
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
                  Cosa non ho ancora fatto
                </h2>
                <p>Non ho ancora fatto un audit completo secondo le WCAG.</p>
                <p>Non ho ancora provato il sito con uno screen reader.</p>
              </div>
            </section>
            <section id="s04" className="lgs rl" aria-labelledby="s04-h">
              <span className="lbl lgs-n" aria-hidden="true">
                04
              </span>
              <div>
                <h2 id="s04-h" className="h3">
                  Limiti noti
                </h2>
                <p>
                  Alcune demo nei Lab e i siti dei progetti sono pagine esterne
                  o vecchi lavori: potrebbero non essere accessibili come il
                  resto del sito.
                </p>
                <div className="pbx">
                  <span className="bz">da inserire</span>
                  {
                    " Altri problemi trovati nei test prima del lancio, se ce ne sono."
                  }
                </div>
              </div>
            </section>
            <section id="s05" className="lgs rl" aria-labelledby="s05-h">
              <span className="lbl lgs-n" aria-hidden="true">
                05
              </span>
              <div>
                <h2 id="s05-h" className="h3">
                  Scrivimi se trovi un ostacolo
                </h2>
                <p>
                  {"Se qualcosa non funziona per te, scrivimi a "}
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  {
                    " dicendomi quale pagina e cosa è successo. Rispondo entro 2-3 giorni lavorativi e lo sistemo appena posso."
                  }
                </p>
              </div>
            </section>
            <section id="s06" className="lgs rl" aria-labelledby="s06-h">
              <span className="lbl lgs-n" aria-hidden="true">
                06
              </span>
              <div>
                <h2 id="s06-h" className="h3">
                  Ultimo aggiornamento
                </h2>
                <div className="pbx">
                  <span className="bz">da inserire</span>
                  {" giorno del lancio"}
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
