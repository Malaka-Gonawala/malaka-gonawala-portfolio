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
          Sono Malaka Gonawala, sviluppatore front-end. Creo siti web per
          ristoranti, barbieri e piccoli negozi.
        </p>{" "}
        <p className="lede ab-more">
          {
            'Frequento la quinta all\'Istituto Tecnico e Liceo "Enrico Mattei", indirizzo informatica. La cattiva UX mi irrita, perciò costruisco siti facili da usare per tutti. Per questo mi sto concentrando '
          }
          <span className="he">sull'accessibilità</span>.
        </p>
      </section>{" "}
      <section className="git3" aria-labelledby="pl-h">
        <div className="wrap sec3">
          <h2 id="pl-h" className="h2 ch">
            Il mio percorso
          </h2>
          <p className="lbl git3-c">
            <span aria-hidden="true">{"$ "}</span>git log --graph --reverse
            --oneline
          </p>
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
                È iniziato verso la fine del 2020 con Pretty Sri Lanka, un
                esercizio di un corso e il primo sito web che ho messo online.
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
                Oggi frequento la quinta all'Istituto Tecnico e Liceo "Enrico
                Mattei", indirizzo informatica. ForValue, siti per clienti,
                questo sito.
              </p>
            </div>
          </li>
          <li className="gn plan">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>??</code>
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
                <code>??</code>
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
                <code>??</code>
                <span className="st">Previsto</span>
              </p>
              <h3 className="gn-h disp">Full-stack</h3>
              <p>
                Diventare uno sviluppatore full-stack specializzato in sicurezza
                web e accessibilità, e un agentic engineer (che costruisce con
                agenti IA).
              </p>
            </div>
          </li>
        </ol>{" "}
        <p className="wrap lbl gl3-f">
          {"Dove sto andando "}
          <span className="sub">(piani, non ancora realizzati)</span>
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
            Guido un team di agenti IA. Ecco come li tengo onesti.
          </h2>
        </div>{" "}
        <ol className="ai-grid">
          <li className="ai sq">
            <span className="lbl">01</span>
            <h3 className="h3">La struttura</h3>
            <p>
              Parlo con la chat principale del progetto, che apre un thread per
              ogni obiettivo. Ogni thread di obiettivo divide il lavoro in
              compiti più piccoli e li affida a thread nuovi e più piccoli in
              base alla difficoltà: un gruppo di compiti piccoli può condividere
              un thread, mentre un compito enorme ne ha uno tutto suo. Tre
              thread possiedono i file condivisi: uno tiene la checklist, uno il
              diario, uno il regolamento, e nessun altro può modificarli. In
              pochi giorni sono stati circa 30 thread.
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">02</span>
            <h3 className="h3">Le regole</h3>
            <p>
              Un regolamento scritto di oltre 50 regole, con un thread Giudice a
              cui tutti gli altri thread fanno rapporto e che segnala le
              violazioni. Le regole rigide le posso cambiare solo io. L'IA non
              inventa mai contenuti, non unisce mai il proprio lavoro (unisco io
              ogni pull request) e non aggiunge mai un servizio a pagamento
              senza il mio permesso. Ogni violazione viene segnalata con un
              motivo.
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">03</span>
            <h3 className="h3">Il modello giusto per il lavoro</h3>
            <p>
              Risposte e piccole modifiche vanno a un modello piccolo e veloce;
              ricerca, pianificazione, design e revisione salgono al più capace,
              poi tornano giù.
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">04</span>
            <h3 className="h3">I cicli di qualità</h3>
            <p>
              Un critico rivede il lavoro di design finché non dice "nessun
              difetto bloccante", prima che io lo veda. Le correzioni le prova
              un tester separato che non le ha scritte e gli errori tornano
              indietro finché tutto passa. Quando devo scegliere, l'IA mi dà da
              due a cinque opzioni e una raccomandazione.
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">05</span>
            <h3 className="h3">La memoria</h3>
            <p>
              Una memoria di progetto, un diario e una checklist conservano lo
              stato, così una nuova sessione IA riparte da dove si era fermata
              la precedente.
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">06</span>
            <h3 className="h3">Per il codice</h3>
            <p>
              Un planner parla con me; gli esecutori costruiscono e riferiscono
              al planner in due righe.
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">07</span>
            <h3 className="h3">La mia parte</h3>
            <p>
              Stabilisco obiettivi e regole, rispondo alle domande, scelgo tra
              le opzioni, approvo ogni testo parola per parola e unisco il
              lavoro. L'IA scrive bozze, fa ricerche e costruisce.
            </p>
          </li>
        </ol>
      </section>
    </main>
  );
}
