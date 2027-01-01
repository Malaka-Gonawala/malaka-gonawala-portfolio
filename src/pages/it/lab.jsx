export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap lab" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">08 voci</p>{" "}
          <h1 id="h1" className="disp page-t">
            Lab
          </h1>{" "}
          <p className="lede">
            Progetti scolastici, piccoli esperimenti e il mio primo sito.
          </p>
        </div>{" "}
        <div className="table">
          <div className="pv sq" aria-hidden="true">
            <div className="pv-i" />
            <ul className="pv-rest">
              <li className="sq" data-card="c1" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/cav.jpg"
                  srcSet="/img/cav-320.webp 320w, /img/cav-640.webp 640w, /img/cav.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c3" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/leet.jpg"
                  srcSet="/img/leet-320.webp 320w, /img/leet-640.webp 640w, /img/leet.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c4" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/man.jpg"
                  srcSet="/img/man-320.webp 320w, /img/man-640.webp 640w, /img/man.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c5" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/col.jpg"
                  srcSet="/img/col-320.webp 320w, /img/col-640.webp 640w, /img/col.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c6" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/msg.jpg"
                  srcSet="/img/msg-320.webp 320w, /img/msg-640.webp 640w, /img/msg.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c8" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/v1.jpg"
                  srcSet="/img/v1-320.webp 320w, /img/v1-640.webp 640w, /img/v1.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
            </ul>
            <div className="pv-t">
              <p className="lbl">
                Passa il mouse su un progetto per vedere l'anteprima, cliccalo
                per aprire la scheda.
              </p>
              <ul className="legend">
                <li className="lg-web">
                  <i />
                  Sito web
                </li>
                <li className="lg-java">
                  <i />
                  Java · terminale
                </li>
              </ul>
            </div>
          </div>{" "}
          <p className="lbl ph-only hint-p">
            Tocca un progetto per vedere l'anteprima e la scheda.
          </p>{" "}
          <ol className="els">
            <li className="el el-web" style={{ "--i": "1" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c1"
                data-img="cav.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">01</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Cr</span>
                <span className="el-name">Cavalleria su due ruote</span>
                <span className="el-o">Scuola · quarta · gruppo di 4</span>
              </button>
            </li>
            <li className="el el-java" style={{ "--i": "2" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c2"
                data-img=""
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">02</span>
                <span className="el-f lbl">Java</span>{" "}
                <span className="el-s">Rr</span>
                <span className="el-name">Russian Roulette</span>
                <span className="el-o">Scuola · terza · da solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "3" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c3"
                data-img="leet.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">03</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Ls</span>
                <span className="el-name">LeetSpeak Encoder/Decoder</span>
                <span className="el-o">Da solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "4" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c4"
                data-img="man.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">04</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Mh</span>
                <span className="el-name">Manuale HTML CSS JS</span>
                <span className="el-o">Scuola · terza · da solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "5" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c5"
                data-img="col.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">05</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Rc</span>
                <span className="el-name">Random Color Generator</span>
                <span className="el-o">Da solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "6" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c6"
                data-img="msg.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">06</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Rm</span>
                <span className="el-name">Random Message Generator</span>
                <span className="el-o">Corso</span>
              </button>
            </li>
            <li className="el el-java" style={{ "--i": "7" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c7"
                data-img=""
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">07</span>
                <span className="el-f lbl">Java</span>{" "}
                <span className="el-s">Mt</span>
                <span className="el-name">Morse Translator</span>
                <span className="el-o">Da solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "8" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c8"
                data-img="v1.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">08</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">V1</span>
                <span className="el-name">v1, scritto a mano</span>
                <span className="el-o">Il mio primo portfolio · quarta</span>
              </button>
            </li>
          </ol>
        </div>
        <div className="origin">
          <a
            className="origin-i sq"
            data-cursor="view"
            href="https://prettysrilanka.netlify.app/"
            target="_blank"
            rel="noopener"
            aria-label="Pretty Sri Lanka (si apre in una nuova scheda)"
          >
            <img
              src="/img/psl-d.jpg"
              srcSet="/img/psl-d-320.webp 320w, /img/psl-d-640.webp 640w, /img/psl-d.webp 1200w"
              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
              alt=""
              loading="lazy"
              width="1200"
              height="750"
            />
          </a>{" "}
          <div className="origin-t">
            <p className="lbl">Pretty Sri Lanka</p>
            <p className="origin-h">
              Dove tutto è iniziato: il mio primo sito.
            </p>
            <p className="note">
              Le foto appartengono ai rispettivi proprietari. Le rimuovo su
              richiesta.
            </p>
          </div>
        </div>
      </section>{" "}
      <dialog className="card sq" id="c1" aria-labelledby="c1-h">
        <div className="card-top">
          <span className="lbl">01 · Sito web</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/cav.jpg"
            srcSet="/img/cav-320.webp 320w, /img/cav-640.webp 640w, /img/cav.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>
        <p className="note">
          Le foto appartengono ai rispettivi proprietari. Le rimuovo su
          richiesta.
        </p>{" "}
        <h2 id="c1-h" className="h3">
          <span className="card-s">Cr</span>
          {" Cavalleria su due ruote"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Sito web</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Scuola · quarta · gruppo di 4</dd>
          </div>
        </dl>{" "}
        <p>
          Un sito dimostrativo per una concessionaria di moto, in italiano, con
          catalogo dei modelli e prenotazione simulata del test drive.
        </p>
        <p>
          Progetto scolastico di quarta per TPSIT (Tecnologie e Progettazione di
          Sistemi Informatici e di Telecomunicazioni), svolto in gruppo di
          quattro. Ho progettato e realizzato l'intero sito, scritto a mano con
          alcuni frammenti di codice generati dall'IA, usando HTML, CSS,
          JavaScript e Bootstrap. I miei compagni hanno trovato le immagini e
          raccolto le informazioni. In seguito ho rimosso la pagina del team su
          richiesta dei miei compagni.
        </p>
        <ul className="tags">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>Bootstrap</li>
          <li>Ionicons</li>
        </ul>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Cavalleria_su_due_ruote/"
          >
            {"Apri il sito "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Cavalleria_su_due_ruote"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c2" aria-labelledby="c2-h">
        <div className="card-top">
          <span className="lbl">02 · Java · terminale</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <div className="card-sym sq" aria-hidden="true">
          Rr
        </div>{" "}
        <h2 id="c2-h" className="h3">
          <span className="card-s">Rr</span>
          {" Russian Roulette"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Java · terminale</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Scuola · terza · da solo</dd>
          </div>
        </dl>{" "}
        <p>
          Un gioco da terminale in Java ispirato alla seconda stagione di Squid
          Game, realizzato in terza come progetto scolastico individuale mentre
          imparavo il linguaggio. Si gioca a sasso-carta-forbici contro il
          computer e chi perde un round spara un colpo, finché uno dei due non
          viene eliminato. Ha tre modalità: normale (un'unica camera carica),
          inversa (un'unica camera vuota) e progressiva (il tamburo non viene
          fatto girare). Scritto quasi interamente da me.
        </p>
        <ul className="tags">
          <li>Java</li>
          <li>terminale</li>
        </ul>
        <h3 className="lbl">Modalità</h3>
        <ul className="dash">
          <li>normale · un'unica camera carica</li>
          <li>inversa · un'unica camera vuota</li>
          <li>progressiva · il tamburo non viene fatto girare</li>
        </ul>{" "}
        <div className="card-a">
          <span className="lbl">Nessuna versione online</span>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/russian_roulette"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c3" aria-labelledby="c3-h">
        <div className="card-top">
          <span className="lbl">03 · Sito web</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/leet.jpg"
            srcSet="/img/leet-320.webp 320w, /img/leet-640.webp 640w, /img/leet.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c3-h" className="h3">
          <span className="card-s">Ls</span>
          {" LeetSpeak Encoder/Decoder"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Sito web</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Da solo</dd>
          </div>
        </dl>{" "}
        <p>
          Un sito che trasforma il testo in leetspeak e viceversa, con un
          pulsante per copiare il risultato. Progetto individuale, scritto quasi
          interamente a mano.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/LeetSpeak/"
          >
            {"Apri il sito "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/LeetSpeak"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c4" aria-labelledby="c4-h">
        <div className="card-top">
          <span className="lbl">04 · Sito web</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/man.jpg"
            srcSet="/img/man-320.webp 320w, /img/man-640.webp 640w, /img/man.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c4-h" className="h3">
          <span className="card-s">Mh</span>
          {" Manuale HTML CSS JS"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Sito web</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Scuola · terza · da solo</dd>
          </div>
        </dl>{" "}
        <p>
          Un manuale in italiano di HTML, CSS e JavaScript, con esempi di codice
          su paragrafi, titoli, elenchi, tabelle e pulsanti. Progetto scolastico
          individuale di terza, scritto interamente a mano.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Manuale_html/"
          >
            {"Apri il sito "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Manuale_html"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c5" aria-labelledby="c5-h">
        <div className="card-top">
          <span className="lbl">05 · Sito web</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/col.jpg"
            srcSet="/img/col-320.webp 320w, /img/col-640.webp 640w, /img/col.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c5-h" className="h3">
          <span className="card-s">Rc</span>
          {" Random Color Generator"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Sito web</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Da solo</dd>
          </div>
        </dl>{" "}
        <p>
          Un clic per generare un colore e copiarlo. Progetto individuale,
          scritto a mano.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Random-Color/"
          >
            {"Apri il sito "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Random-Color"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c6" aria-labelledby="c6-h">
        <div className="card-top">
          <span className="lbl">06 · Sito web</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/msg.jpg"
            srcSet="/img/msg-320.webp 320w, /img/msg-640.webp 640w, /img/msg.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c6-h" className="h3">
          <span className="card-s">Rm</span>
          {" Random Message Generator"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Sito web</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Corso</dd>
          </div>
        </dl>{" "}
        <p>
          Genera un messaggio motivazionale, una citazione di un anime o una
          battuta a tema informatico. Realizzato per un corso che stavo
          seguendo, interamente scritto a mano; ho usato l'IA solo per scrivere
          i messaggi.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Random_Massage_Generator/"
          >
            {"Apri il sito "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Random_Massage_Generator"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c7" aria-labelledby="c7-h">
        <div className="card-top">
          <span className="lbl">07 · Java · terminale</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <div className="card-sym sq" aria-hidden="true">
          Mt
        </div>{" "}
        <h2 id="c7-h" className="h3">
          <span className="card-s">Mt</span>
          {" Morse Translator"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Java · terminale</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Da solo</dd>
          </div>
        </dl>{" "}
        <p>
          Un programma Java da terminale che codifica il testo in codice Morse e
          lo decodifica. Progetto individuale, scritto interamente a mano.
        </p>
        <ul className="tags">
          <li>Java</li>
          <li>terminale</li>
        </ul>
        <h3 className="lbl">Funzioni</h3>
        <ul className="dash">
          <li>testo → codice Morse</li>
          <li>codice Morse → testo</li>
        </ul>{" "}
        <div className="card-a">
          <span className="lbl">Nessuna versione online</span>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/traduttore_morse"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c8" aria-labelledby="c8-h">
        <div className="card-top">
          <span className="lbl">08 · Sito web</span>
          <button type="button" className="tool sq" data-close="">
            Chiudi
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/v1.jpg"
            srcSet="/img/v1-320.webp 320w, /img/v1-640.webp 640w, /img/v1.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c8-h" className="h3">
          <span className="card-s">V1</span>
          {" v1, scritto a mano"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Tipo</dt>
            <dd>Sito web</dd>
          </div>
          <div>
            <dt className="lbl">Contesto</dt>
            <dd>Il mio primo portfolio · quarta</dd>
          </div>
        </dl>{" "}
        <p>
          Il mio primo sito portfolio, realizzato in quarta. Scritto quasi
          interamente a mano, con un po' di aiuto dell'IA.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="/v1/"
          >
            {"Apri il sito "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/malaka-gonawala-portfolio"
          >
            {"Vedi il codice "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (si apre in una nuova scheda)"}</span>
          </a>
        </div>
      </dialog>
    </main>
  );
}
