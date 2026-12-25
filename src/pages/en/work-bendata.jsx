import { PROJECTS } from "../../content/projects.js";
import { projectPath } from "../../components/ProjectPage.jsx";

/* the next project is the first in the list, so reordering the list updates this link */
const next = PROJECTS[0];

export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <article className="case3">
        <header className="case3-h wrap">
          <a className="tl back" href="/en/#lavori">
            <span aria-hidden="true">←</span>
            {" Work"}
          </a>{" "}
          <p className="lbl">
            <span className="dot" aria-hidden="true" />
            Client project
          </p>{" "}
          <h1 className="disp case3-name ch" style={{ "--len": "7" }}>
            Bendata
          </h1>{" "}
          <div className="case3-intro">
            <p className="lede">
              A mobile-first redesign and rebuild of the Shopify store for
              Bendata, a premium streetwear brand from Milan, built for shoppers
              who buy limited clothing drops on their phones.
            </p>
            <a
              target="_blank"
              rel="noopener"
              className="btn btn-p btn-xl sq"
              href="https://officialbendata.com"
            >
              {"Visit the store "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
              <span className="sr">{" (opens in a new tab)"}</span>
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
              Screens
            </h2>
            <p className="lbl strip-h">
              {"Phone 5 · Desktop 3 "}
              <button type="button" className="tool sq strip-go" data-strip="">
                {"Scroll "}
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
            aria-label="Screens"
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
                    alt="Collection"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">02/08 · Collection</figcaption>
              </figure>
            </li>
            <li className="shot shot-p">
              <figure>
                <div className="frame">
                  <img
                    src="/img/pp-p3.jpg"
                    srcSet="/img/pp-p3-320.webp 320w, /img/pp-p3-640.webp 640w, /img/pp-p3.webp 780w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt="Product"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">03/08 · Product</figcaption>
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
                    alt="Cart"
                    loading="lazy"
                    width="780"
                    height="1688"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">05/08 · Cart</figcaption>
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
                    alt="Product"
                    loading="lazy"
                    width="1280"
                    height="800"
                    draggable="false"
                  />
                </div>
                <figcaption className="lbl">08/08 · Product</figcaption>
              </figure>
            </li>
          </ol>
        </section>{" "}
        <div className="wrap chaps">
          <h2 className="h2 ch chaps-t">The project in 4 parts</h2>
          <section className="chap">
            <div className="chap-n">
              <span className="disp">01</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">Context</h2>
              <p>
                Bendata sells hoodies, T-shirts, tracksuits and accessories
                online, released as limited drops.
              </p>
            </div>
          </section>
          <section className="chap">
            <div className="chap-n">
              <span className="disp">02</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">The problem</h2>
              <p>
                The store ran on a heavily customised Shopify theme that was
                hard to use on phones. Text was too small or unreadable (black
                on black), changing the size never worked so “Add to cart”
                always added the first size, two cookie banners stacked on top
                of each other, and pages were heavy.
              </p>
            </div>
          </section>
          <section className="chap">
            <div className="chap-n">
              <span className="disp">03</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">My role</h2>
              <p>
                I planned and directed the whole project: I set the working
                rules, chose every design from preview options, approved each
                change before it went live and worked with the owner.
              </p>
              <p>
                The code, tests and documentation were written by an AI coding
                tool, Claude Code, under my direction.
              </p>
            </div>
          </section>{" "}
          <section className="chap">
            <div className="chap-n">
              <span className="disp">04</span>
              <span className="lbl">/ 04</span>
            </div>
            <div className="chap-b">
              <h2 className="h3 ch">What changed</h2>
              <ol className="chg-grid">
                <li className="chg sq">
                  <span className="disp chg-n">01</span>
                  <p>
                    <strong>Readable on a phone:</strong>
                    {
                      " larger text (16 px), square buttons, a solid header, and a rebuilt menu, search, cart drawer and footer."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">02</span>
                  <p>
                    <strong>Product page:</strong>
                    {
                      " the size bug fixed, a redesign with round size pills, a correct shipping table and a “notify me when back in stock” form."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">03</span>
                  <p>
                    <strong>Collections:</strong>
                    {
                      " a SOLD OUT strip under each photo, dimmed sold-out photos and a “hide sold out” switch, plus filter and sort panels."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">04</span>
                  <p>
                    <strong>Drop mode:</strong>
                    {
                      " a page for launching new collections, with an email waitlist, in English and Italian."
                    }
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">05</span>
                  <p>
                    <strong>Light and dark mode,</strong>
                    {" and the whole store in Italian on /it."}
                  </p>
                </li>
                <li className="chg sq">
                  <span className="disp chg-n">06</span>
                  <p>
                    <strong>Old code removed:</strong>
                    {
                      " the scripts that slowed the store down (jQuery, Slick, AOS) were replaced with lighter code."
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
                Results
              </h2>
            </div>{" "}
            <ul className="res3-grid">
              <li className="res3">
                <p className="lbl">
                  Google speed score · product page on a phone
                </p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="82">
                    82
                  </span>
                </p>{" "}
                <p className="res-f">from 67</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "0.670" }}>
                    <i>Before 67</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.820" }}
                    data-from="0.670"
                  >
                    <i>After 82</i>
                  </span>
                </div>{" "}
                <p className="sr">Before 67, After 82</p>
              </li>
              <li className="res3">
                <p className="lbl">Time to open · product page on a phone</p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="4.4">
                    4.4
                  </span>
                  <span className="u">s</span>
                </p>{" "}
                <p className="res-f">from 8.6 s</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "1.000" }}>
                    <i>Before 8.6 s</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.512" }}
                    data-from="1.000"
                  >
                    <i>After 4.4 s</i>
                  </span>
                </div>{" "}
                <p className="sr">Before 8.6 s, After 4.4 s</p>
              </li>
              <li className="res3">
                <p className="lbl">Home page images</p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="383">
                    383
                  </span>
                  <span className="u">KB</span>
                </p>{" "}
                <p className="res-f">from 610 KB</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "1.000" }}>
                    <i>Before 610</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.628" }}
                    data-from="1.000"
                  >
                    <i>After 383</i>
                  </span>
                </div>{" "}
                <p className="sr">Before 610, After 383</p>
              </li>
              <li className="res3">
                <p className="lbl">
                  Jumps while the page loads · collection pages
                </p>{" "}
                <p className="res-v">
                  <span className="disp count" data-v="0">
                    0
                  </span>
                </p>{" "}
                <p className="res-f">from 0.5–0.69</p>{" "}
                <div className="bars" aria-hidden="true">
                  <span className="b0" style={{ "--w": "1.000" }}>
                    <i>Before 0.5–0.69</i>
                  </span>
                  <span
                    className="b1"
                    style={{ "--w": "0.004" }}
                    data-from="1.000"
                  >
                    <i>After 0</i>
                  </span>
                </div>{" "}
                <p className="sr">Before 0.5–0.69, After 0</p>
              </li>{" "}
              <li className="res3 res-lh">
                <p className="lbl">Google accessibility score</p>
                <p className="res-v">
                  <span className="disp">92–97</span>
                </p>
              </li>
            </ul>
          </div>
        </section>{" "}
        <div className="wrap facts3">
          <section>
            <h2 className="lbl">Scope</h2>{" "}
            <dl className="scope">
              <div className="sq on">
                <dt className="h3">Mobile</dt>
                <dd>Paid scope, fully optimised</dd>
              </div>
              <div className="sq">
                <dt className="h3">Desktop</dt>
                <dd>
                  Selected functional updates and a few redesigned screens
                </dd>
              </div>
            </dl>{" "}
            <p>
              Mobile was the paid, fully optimised scope. Desktop received
              selected functional updates and a few redesigned screens, and
              other desktop screens may still show layout issues.
            </p>
          </section>{" "}
          <section>
            <h2 className="lbl">Live store</h2>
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
                <span className="sr">{" (opens in a new tab)"}</span>
              </a>
            </p>
            <p className="muted">
              (currently shows the drop page until the store opens)
            </p>
          </section>
          <details className="tech">
            <summary className="btn btn-q sq">Technical details</summary>
            <div className="tech-b">
              <section>
                <h2 className="lbl">Accessibility</h2>
                <p className="big-p">
                  16 px text, contrast fixes, 44 px tap targets, a visible
                  keyboard focus ring and keyboard-friendly footer menus,
                  checked with Lighthouse, contrast checks and keyboard tests.
                  No full WCAG audit and no screen reader test yet.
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
                <h2 className="lbl">Tools</h2>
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
      <nav className="nextp3" aria-label="Next project">
        <div className="wrap">
          <p className="lbl">Next project</p>
          <p className="disp nextp3-h ch" style={{ "--len": next.name.length }}>
            <a href={projectPath("en", next.slug)}>{next.name}</a>
          </p>
          <p>{next.en.pitch}</p>
        </div>
      </nav>
    </main>
  );
}
