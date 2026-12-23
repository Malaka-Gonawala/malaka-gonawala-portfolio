import { PROJECTS } from "../../content/projects.js";
import { projectPath } from "../../components/ProjectPage.jsx";

/* the next project is the first in the list, so reordering the list updates this link */
const next = PROJECTS[0];

export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <article className="case3">
        <header className="case3-h wrap">
          <a className="tl back" href="/#lavori">
            <span aria-hidden="true">←</span>
            {" Lavori"}
          </a>{" "}
          <p className="lbl">
            <span className="dot" aria-hidden="true" />
            Progetto per un cliente
          </p>{" "}
          <h1 className="disp case3-name ch" style={{ "--len": "7" }}>
            Bendata
          </h1>{" "}
          <div className="case3-intro">
            <p className="lede">
              Ho ridisegnato e ricostruito il negozio Shopify di Bendata, brand
              streetwear premium di Milano, pensandolo prima di tutto per chi
              compra i drop limitati dallo smartphone.
            </p>
            <a
              target="_blank"
              rel="noopener"
              className="btn btn-p btn-xl sq"
              href="https://officialbendata.com"
            >
              {"Visita il negozio "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
              <span className="sr">{" (si apre in una nuova scheda)"}</span>
            </a>
          </div>
        </header>{" "}
        <div className="cover wrap">
          <figure className="cover-i" data-cursor="look">
            <img
              fetchPriority="high"
              src="/img/pp-d1.jpg"
              srcSet="/img/pp-d1-320.webp 320w, /img/pp-d1-640.webp 640w, /img/pp-d1.webp 1280w"
              sizes="(max-width: 53.75em) 100vw, 50vw"
              alt=""
              width="1280"
              height="800"
            />
          </figure>
        </div>{" "}
        <section className="screens3" aria-labelledby="sc-h">
          <div className="wrap sec3">
            <h2 id="sc-h" className="h2 ch">
              Schermate
            </h2>
            <p className="lbl strip-h">
              {"Telefono 5 · Desktop 3 "}
              <button type="button" className="tool sq strip-go" data-strip="">
                {"Scorri "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </button>
            </p>
          </div>{" "}
          <ol
            className="strip"
            tabIndex="0"
            aria-label="Schermate"
            data-cursor="drag"
          >
            <li className="shot shot-p">
              <figure>
                <div className="frame">
                  <img
                    src="/img/bendata-p.jpg"
                    srcSet="/img/bendata-p-320.webp 320w, /img/bendata-p-640.webp 640w, /img/bendata-p.webp 780w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Home"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">01/08 · Home</figcaption>
              </figure>
            </li>
            <li className="shot shot-p">
              <figure>
                <div className="frame">
                  <img
                    src="/img/pp-p2.jpg"
                    srcSet="/img/pp-p2-320.webp 320w, /img/pp-p2-640.webp 640w, /img/pp-p2.webp 780w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Collezione"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">02/08 · Collezione</figcaption>
              </figure>
            </li>
            <li className="shot shot-p">
              <figure>
                <div className="frame">
                  <img
                    src="/img/pp-p3.jpg"
                    srcSet="/img/pp-p3-320.webp 320w, /img/pp-p3-640.webp 640w, /img/pp-p3.webp 780w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Prodotto"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">03/08 · Prodotto</figcaption>
              </figure>
            </li>
            <li className="shot shot-p">
              <figure>
                <div className="frame">
                  <img
                    src="/img/pp-p4.jpg"
                    srcSet="/img/pp-p4-320.webp 320w, /img/pp-p4-640.webp 640w, /img/pp-p4.webp 780w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Drop"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">04/08 · Drop</figcaption>
              </figure>
            </li>
            <li className="shot shot-p">
              <figure>
                <div className="frame">
                  <img
                    src="/img/pp-p5.jpg"
                    srcSet="/img/pp-p5-320.webp 320w, /img/pp-p5-640.webp 640w, /img/pp-p5.webp 780w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Carrello"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">05/08 · Carrello</figcaption>
              </figure>
            </li>
            <li className="shot shot-d">
              <figure>
                <div className="frame">
                  <img
                    src="/img/pp-d1.jpg"
                    srcSet="/img/pp-d1-320.webp 320w, /img/pp-d1-640.webp 640w, /img/pp-d1.webp 1280w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Home"
                    loading="lazy"
                    width="1280"
                    height="800"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">06/08 · Home</figcaption>
              </figure>
            </li>
            <li className="shot shot-d">
              <figure>
                <div className="frame">
                  <img
                    src="/img/pp-d2.jpg"
                    srcSet="/img/pp-d2-320.webp 320w, /img/pp-d2-640.webp 640w, /img/pp-d2.webp 1280w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Drop"
                    loading="lazy"
                    width="1280"
                    height="800"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">07/08 · Drop</figcaption>
              </figure>
            </li>
            <li className="shot shot-d">
              <figure>
                <div className="frame">
                  <img
                    src="/img/bendata-d.jpg"
                    srcSet="/img/bendata-d-320.webp 320w, /img/bendata-d-640.webp 640w, /img/bendata-d.webp 1280w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Prodotto"
                    loading="lazy"
                    width="1280"
                    height="800"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">08/08 · Prodotto</figcaption>
              </figure>
            </li>
          </ol>
        </section>{" "}
        <div className="wrap chaps">
          <h2 className="h2 ch chaps-t">Il progetto in 4 punti</h2>
          <section className="chap">
            <div className="chap-n">
              <span className="disp">01</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">Contesto</h2>
              <p>
                Bendata vende online felpe, t-shirt, tute e accessori, in
                edizioni limitate («drop»).
              </p>
            </div>
          </section>
          <section className="chap">
            <div className="chap-n">
              <span className="disp">02</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">Il problema</h2>
              <p>
                Il negozio usava un tema Shopify molto personalizzato, scomodo
                sul telefono: i testi erano troppo piccoli o illeggibili (nero
                su nero), il cambio taglia non funzionava e «Aggiungi al
                carrello» aggiungeva sempre la prima taglia. Inoltre due banner
                dei cookie si sovrapponevano e le pagine erano lente da
                caricare.
              </p>
            </div>
          </section>
          <section className="chap">
            <div className="chap-n">
              <span className="disp">03</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">Il mio ruolo</h2>
              <p>
                Ho pianificato e diretto tutto il progetto: ho fissato le regole
                di lavoro, scelto ogni design tra le anteprime, approvato ogni
                modifica prima della pubblicazione e gestito il rapporto con il
                titolare.
              </p>
              <p>
                Il codice, i test e la documentazione sono stati scritti da uno
                strumento di programmazione con IA, Claude Code, sotto la mia
                direzione.
              </p>
            </div>
          </section>{" "}
          <section className="chap">
            <div className="chap-n">
              <span className="disp">04</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">Cosa è cambiato</h2>
              <ol className="chg-grid">
                <li className="chg sq">
                  <span className="disp chg-n">01</span>
                  <p>
                    <strong>Leggibile dal telefono:</strong>
                    {
                      " testo più grande (16 px), pulsanti squadrati, intestazione fissa, e menu, ricerca, carrello laterale e piè di pagina rifatti."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">02</span>
                  <p>
                    <strong>Pagina prodotto:</strong>
                    {
                      " bug delle taglie corretto, nuovo design con taglie tonde, tabella delle spedizioni corretta e modulo «avvisami quando torna disponibile»."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">03</span>
                  <p>
                    <strong>Collezioni:</strong>
                    {
                      " scritta SOLD OUT sotto ogni foto, foto dei prodotti esauriti scurite e interruttore «nascondi esauriti», con pannelli per filtri e ordinamento."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">04</span>
                  <p>
                    <strong>Modalità drop:</strong>
                    {
                      " una pagina per il lancio delle nuove collezioni, con lista d'attesa via email, in inglese e italiano."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">05</span>
                  <p>
                    <strong>Modalità chiara e scura,</strong>
                    {" e tutto il negozio in italiano su /it."}
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">06</span>
                  <p>
                    <strong>Codice vecchio tolto:</strong>
                    {
                      " gli script che rallentavano il negozio (jQuery, Slick, AOS) sono stati sostituiti con codice più leggero."
                    }
                  </p>
                </li>
              </ol>
            </div>
          </section>
        </div>{" "}
        <section className="results3 inv" aria-labelledby="res-h">
          <div className="wrap">
            <div className="sec3">
              <h2 id="res-h" className="h2 ch">
                Risultati
              </h2>
            </div>{" "}
            <ul className="res3-grid">
              <li className="res3">
                <p className="lbl">
                  Punteggio di velocità Google · pagina prodotto da telefono
                </p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="82">
                    82
                  </span>
                </p>{" "}
                <p className="res-f">da 67</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "0.670" }}>
                    <i>Prima 67</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.820" }}
                    data-from="0.670"
                  >
                    <i>Dopo 82</i>
                  </span>
                </div>{" "}
                <p className="sr">Prima 67, Dopo 82</p>
              </li>
              <li className="res3">
                <p className="lbl">
                  Tempo di caricamento · pagina prodotto da telefono
                </p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="4,4">
                    4,4
                  </span>
                  <span className="u">s</span>
                </p>{" "}
                <p className="res-f">da 8,6 s</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "1.000" }}>
                    <i>Prima 8,6 s</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.512" }}
                    data-from="1.000"
                  >
                    <i>Dopo 4,4 s</i>
                  </span>
                </div>{" "}
                <p className="sr">Prima 8,6 s, Dopo 4,4 s</p>
              </li>
              <li className="res3">
                <p className="lbl">Immagini della home</p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="383">
                    383
                  </span>
                  <span className="u">KB</span>
                </p>{" "}
                <p className="res-f">da 610 KB</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "1.000" }}>
                    <i>Prima 610</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.628" }}
                    data-from="1.000"
                  >
                    <i>Dopo 383</i>
                  </span>
                </div>{" "}
                <p className="sr">Prima 610, Dopo 383</p>
              </li>
              <li className="res3">
                <p className="lbl">
                  Spostamenti durante il caricamento · collezioni
                </p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="0">
                    0
                  </span>
                </p>{" "}
                <p className="res-f">da 0,5–0,69</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "1.000" }}>
                    <i>Prima 0,5–0,69</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.004" }}
                    data-from="1.000"
                  >
                    <i>Dopo 0</i>
                  </span>
                </div>{" "}
                <p className="sr">Prima 0,5–0,69, Dopo 0</p>
              </li>{" "}
              <li className="res3 res-lh">
                <p className="lbl">Punteggio di accessibilità Google</p>
                <p className="res-v">
                  <span className="disp">92–97</span>
                </p>
              </li>
            </ul>
          </div>
        </section>{" "}
        <div className="wrap facts3">
          <section>
            <h2 className="lbl">Ambito del lavoro</h2>{" "}
            <dl className="scope">
              <div className="sq on">
                <dt className="h3">Mobile</dt>
                <dd>Incluso nel lavoro pagato, completamente ottimizzato</dd>
              </div>
              <div className="sq">
                <dt className="h3">Desktop</dt>
                <dd>
                  Aggiornamenti funzionali mirati e alcune schermate ridisegnate
                </dd>
              </div>
            </dl>{" "}
            <p>
              Il mobile era il perimetro pagato e completamente ottimizzato. Il
              desktop ha ricevuto aggiornamenti funzionali mirati e alcune
              schermate ridisegnate; altre schermate desktop possono ancora
              avere problemi di layout.
            </p>
          </section>{" "}
          <section>
            <h2 className="lbl">Negozio online</h2>
            <p>
              <a
                target="_blank"
                rel="noopener"
                className="tl big"
                href="https://officialbendata.com"
              >
                officialbendata.com
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
                <span className="sr">{" (si apre in una nuova scheda)"}</span>
              </a>
            </p>
            <p className="muted">
              (per ora mostra la pagina del drop fino all'apertura)
            </p>
          </section>
          <details className="tech">
            <summary className="btn btn-q sq">Dettagli tecnici</summary>
            <div className="tech-b">
              <section>
                <h2 className="lbl">Accessibilità</h2>
                <p className="big-p">
                  Testo a 16 px, contrasto corretto, aree di tocco da 44 px,
                  focus visibile da tastiera e menu del piè di pagina usabili da
                  tastiera, verificati con Lighthouse, controlli del contrasto e
                  test da tastiera. Non ancora una verifica WCAG completa né un
                  test con lettore di schermo.
                </p>
              </section>
              <section>
                <h2 className="lbl">Stack</h2>
                <ul className="tags">
                  <li>Shopify Online Store 2.0 (Dawn)</li>
                  <li>Liquid</li>
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                </ul>
                <h2 className="lbl">Strumenti</h2>
                <ul className="tags">
                  <li>Shopify CLI</li>
                  <li>GitHub</li>
                  <li>Claude Code</li>
                  <li>Playwright</li>
                  <li>Lighthouse</li>
                </ul>
              </section>
            </div>
          </details>
        </div>
      </article>{" "}
      <nav className="nextp3" aria-label="Prossimo progetto">
        <div className="wrap">
          <p className="lbl">Prossimo progetto</p>
          <p className="disp nextp3-h ch" style={{ "--len": next.name.length }}>
            <a href={projectPath("it", next.slug)}>{next.name}</a>
          </p>
          <p>{next.it.pitch}</p>
        </div>
      </nav>
    </main>
  );
}
