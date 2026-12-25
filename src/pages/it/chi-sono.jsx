import { REWIND } from "../../components/Layout.jsx";

export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap page-h about-h" aria-labelledby="h1">
        <h1 id="h1" className="disp page-t">
          Chi sono
        </h1>{" "}
        <figure className="ab-p">
          <img
            src="/img/portrait.jpg"
            srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w, /img/portrait.webp 720w"
            sizes="(max-width: 53.75em) 100vw, 50vw"
            alt="Malaka Gonawala"
            width="720"
            height="720"
          />
        </figure>{" "}
        <p className="stmt big">
          Sono Malaka Gonawala, sviluppatore di siti web. Creo siti web per
          ristoranti, barbieri e piccoli negozi.
        </p>{" "}
        <p className="lede ab-more">
          {
            "Frequento la quinta all'Istituto Tecnico e Liceo «Enrico Mattei», indirizzo informatica. La cattiva UX mi irrita, perciò costruisco siti facili da usare per tutti. La soluzione è "
          }
          <span className="he">l'accessibilità</span>
          {
            ": un sito accessibile funziona per chiunque, anche per chi usa solo la tastiera o un lettore di schermo (un programma che legge ad alta voce i contenuti)."
          }
        </p>
      </section>{" "}
      <section className="wrap ab-cl" aria-labelledby="cl-h">
        <div className="sec3">
          <h2 id="cl-h" className="h2 ch">
            Lavori per clienti
          </h2>
        </div>{" "}
        <p className="lede">
          Oltre alla scuola, creo siti per attività reali: un negozio di
          streetwear, un'azienda di pulizie e reception e una barberia a Milano.
        </p>
        <ul className="ab-cl-l">
          <li>
            <a className="tl" href="/lavori/bendata">
              Bendata
            </a>
            {" · negozio Shopify di streetwear"}
          </li>
          <li>
            <a className="tl" href="/lavori/holo-service">
              Holo Service
            </a>
            {" · azienda di pulizie e reception"}
          </li>
          <li>
            <a className="tl" href="/lavori/shitos-barber">
              Shitos Barber
            </a>
            {" · barberia a Milano"}
          </li>
        </ul>
      </section>{" "}
      <section
        id="impegno"
        className="wrap aiteam ethic"
        aria-labelledby="et-h"
      >
        <div className="sec-h rl">
          <h2 id="et-h" className="h2 ai-t">
            Il mio impegno
          </h2>
          <p className="lede">
            Queste sono le regole che seguo nel mio lavoro.
          </p>
        </div>{" "}
        <ol className="ai-grid">
          <li className="ai sq">
            <span className="lbl">01</span>
            <h3 className="h3">Privacy</h3>
            <p>
              {
                "Rispetto il GDPR (Regolamento UE 2016/679). Raccolgo solo i dati che mi servono, ti dico perché e li cancello quando me lo chiedi. Niente pubblicità, niente cookie di tracciamento, niente vendita di dati."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">02</span>
            <h3 className="h3">Leggi italiane ed europee</h3>
            <p>
              {
                "Mi impegno a rispettare le leggi italiane e dell'UE che riguardano il mio lavoro, dalla protezione dei dati alle regole sui cookie. Se ho un dubbio su una regola, lo dico e la verifico."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">03</span>
            <h3 className="h3">Accessibilità</h3>
            <p>
              {
                "Progetto i siti in modo che tutti possano usarli, prendendo come riferimento le WCAG 2.2, livello AA."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">04</span>
            <h3 className="h3">{"Onestà sull'IA"}</h3>
            <p>
              {
                "Uso l'intelligenza artificiale per costruire i siti. Io progetto, dirigo e controllo il risultato. Se parli con un assistente IA, lo saprai."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">05</span>
            <h3 className="h3">Il lavoro degli altri</h3>
            <p>
              {
                "Uso font, immagini e codice rispettando le licenze. Il lavoro di gruppo lo presento come lavoro di gruppo."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">06</span>
            <h3 className="h3">Riservatezza</h3>
            <p>
              {
                "Quello che mi affidi resta tra noi. Pubblico il progetto di un cliente solo con il suo permesso."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">07</span>
            <h3 className="h3">Parole chiare</h3>
            <p>
              {
                "Metto per iscritto prezzi e condizioni prima di iniziare. Non prometto risultati che non posso garantire."
              }
            </p>
          </li>
        </ol>
      </section>{" "}
      <section className="git3" aria-labelledby="pl-h">
        <div className="wrap sec3">
          <h2 id="pl-h" className="h2 ch">
            Il mio percorso
          </h2>
        </div>{" "}
        <ol className="wrap gl3">
          <span className="gl3-line" aria-hidden="true">
            <i />
          </span>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>3fa91c2</code>
                <span className="st">Fatto</span>
              </p>{" "}
              <h3 className="gn-h disp">Pretty Sri Lanka</h3>
              <p className="gn-sub lbl">Dove tutto è iniziato</p>
              <p>
                Tutto è iniziato alla fine del 2020 con Pretty Sri Lanka: un
                esercizio per un corso, e il primo sito che ho messo online.
              </p>
              <figure className="gn-i sq">
                <img
                  src="/img/psl-d.jpg"
                  srcSet="/img/psl-d-320.webp 320w, /img/psl-d-640.webp 640w, /img/psl-d.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  loading="lazy"
                  width="1200"
                  height="750"
                />
              </figure>
              <p>
                <a
                  target="_blank"
                  rel="noopener"
                  className="tl"
                  href="https://prettysrilanka.netlify.app/"
                >
                  Pretty Sri Lanka
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                  <span className="sr">{" (si apre in una nuova scheda)"}</span>
                </a>
              </p>
              <p className="note">
                Le foto appartengono ai rispettivi proprietari. Le rimuovo su
                richiesta.
              </p>
            </div>
          </li>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>8d04be7</code>
                <span className="st">Fatto</span>
              </p>{" "}
              <h3 className="gn-h disp">Terza superiore</h3>
              <p>Russian Roulette in Java e il manuale HTML/CSS/JS.</p>
            </div>
          </li>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>c5e7a10</code>
                <span className="st">Fatto</span>
              </p>{" "}
              <h3 className="gn-h disp">Quarta superiore</h3>
              <p>
                Il mio primo sito portfolio, Cavalleria su due ruote,
                ForTheRoot, Antigravity Bikes.
              </p>
            </div>
          </li>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>1b92f3d</code>
                <span className="st">Fatto</span>
              </p>{" "}
              <h3 className="gn-h disp">Clienti</h3>
              <p>
                Oltre alla scuola ho realizzato siti web per clienti, tra cui
                un'azienda di pulizie e reception e una barberia a Milano.
              </p>
              <figure className="gn-i sq">
                <img
                  src="/img/bendata-d.jpg"
                  srcSet="/img/bendata-d-320.webp 320w, /img/bendata-d-640.webp 640w, /img/bendata-d.webp 1280w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  loading="lazy"
                  width="1280"
                  height="800"
                />
              </figure>
              <p>
                <a className="tl" href="/lavori/bendata">
                  Bendata
                </a>
                {" · Progetto per un cliente · settembre–ottobre 2026"}
              </p>
            </div>
          </li>
          <li className="gn cur">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>e60a4cc</code>
                <span className="st">In corso</span>
              </p>{" "}
              <h3 className="gn-h disp">Quinta superiore</h3>
              <p className="gn-sub lbl">Oggi</p>
              <p>
                Frequento la quinta all'Istituto Tecnico e Liceo «Enrico
                Mattei». Ci sto lavorando: ForValue, siti per clienti e questo
                sito.
              </p>
            </div>
          </li>
          <li className="gn plan">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>Obiettivo</code>
                <span className="st">Previsto</span>
              </p>
              <h3 className="gn-h disp">UNIMI</h3>
              <p>
                Studiare sicurezza informatica e intelligenza artificiale
                all'UNIMI.
              </p>
            </div>
          </li>
          <li className="gn plan">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>Obiettivo</code>
                <span className="st">Previsto</span>
              </p>
              <h3 className="gn-h disp">CCNA</h3>
              <p>Ottenere la certificazione Cisco CCNA.</p>
            </div>
          </li>
          <li className="gn plan">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>Obiettivo</code>
                <span className="st">Previsto</span>
              </p>
              <h3 className="gn-h disp">Full-stack</h3>
              <p>
                Diventare sviluppatore full-stack, specializzato in sicurezza
                web e accessibilità, e lavorare come agentic engineer, cioè
                costruire software con agenti IA.
              </p>
            </div>
          </li>
        </ol>{" "}
        <p className="wrap lbl gl3-f">
          {
            "Gli ultimi tre passi sono obiettivi per il futuro: non li ho ancora raggiunti."
          }
        </p>
        {REWIND && (
          <p className="wrap lbl gl3-f">
            Vuoi tornare indietro nel tempo? Fai doppio clic sul logo.
          </p>
        )}
      </section>{" "}
      <section className="wrap aiteam" aria-labelledby="ai-h">
        <div className="sec-h rl">
          <h2 id="ai-h" className="h2 ai-t">
            Come uso l'intelligenza artificiale
          </h2>
          <p className="lede">
            Uso l'intelligenza artificiale per bozze, ricerche e codice, non per
            sostituire il mio controllo. Seguo io ogni progetto, dall'inizio
            alla messa online: controllo il codice, verifico il risultato e
            approvo ogni modifica prima della consegna.
          </p>
        </div>{" "}
        <details className="ai-more">
          <summary className="btn btn-q sq">
            Come funziona, nel dettaglio
          </summary>
          <ol className="ai-grid">
            <li className="ai sq">
              <span className="lbl">01</span>
              <h3 className="h3">La struttura</h3>
              <p>
                Parlo con la chat principale del progetto, che apre un thread
                (una conversazione separata) per ogni obiettivo. Ogni thread
                divide il suo obiettivo in compiti più piccoli e li assegna a
                nuovi thread in base alla difficoltà: più compiti semplici
                possono condividere un thread, mentre un compito grande ne ha
                uno tutto suo. Tre thread gestiscono i file condivisi (la
                checklist, il diario e il regolamento) e nessun altro può
                modificarli. In pochi giorni si è arrivati a circa 30 thread.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">02</span>
              <h3 className="h3">Le regole</h3>
              <p>
                C'è un regolamento scritto con oltre 50 regole e un thread
                «Giudice»: tutti gli altri thread gli fanno rapporto e lui
                segnala le violazioni. Le regole rigide le posso cambiare solo
                io. L'IA non inventa mai contenuti, non pubblica mai da sola il
                proprio lavoro (ogni modifica al codice la approvo e la unisco
                io) e non aggiunge mai un servizio a pagamento senza il mio
                permesso. Ogni violazione viene segnalata con la sua
                motivazione.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">03</span>
              <h3 className="h3">Il modello giusto per ogni compito</h3>
              <p>
                Le risposte rapide e le piccole modifiche le gestisce un modello
                IA piccolo e veloce; ricerca, pianificazione, design e revisione
                passano al modello più potente. Finito il lavoro difficile, si
                torna a quello piccolo.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">04</span>
              <h3 className="h3">I controlli di qualità</h3>
              <p>
                Prima che io veda un lavoro, un'IA «critica» rivede il design
                finché non trova più errori gravi. Ogni correzione la prova
                un'IA «tester» diversa da quella che l'ha scritta: se qualcosa
                non va, torna indietro finché non funziona. Quando c'è da
                scegliere, l'IA mi propone da due a cinque opzioni e mi dice
                quale consiglia.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">05</span>
              <h3 className="h3">La memoria</h3>
              <p>
                Una memoria di progetto, un diario e una checklist tengono
                traccia di tutto quello che è stato fatto e deciso, così una
                nuova sessione IA riparte da dove si era fermata la precedente.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">06</span>
              <h3 className="h3">Per il codice</h3>
              <p>
                Un'IA «pianificatrice» parla con me; le IA «esecutrici» scrivono
                il codice e le fanno rapporto in due righe.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">07</span>
              <h3 className="h3">La mia parte</h3>
              <p>
                Stabilisco obiettivi e regole, rispondo alle domande, scelgo tra
                le opzioni, approvo ogni testo parola per parola e pubblico le
                modifiche. L'IA scrive bozze, fa ricerche e scrive il codice.
              </p>
            </li>
          </ol>
        </details>
      </section>
    </main>
  );
}
