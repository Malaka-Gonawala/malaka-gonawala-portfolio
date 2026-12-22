export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="rv3" aria-labelledby="h1">
        <header className="wrap rv3-h">
          <p className="lbl">Front-end developer</p>{" "}
          <h1 id="h1" className="disp rv3-name ch">
            Malaka Gonawala
          </h1>{" "}
          <div className="cv-bar">
            <p className="lbl">Download PDF</p>{" "}
            <a
              className="btn btn-q sq"
              href="/cv-malaka-gonawala-it.pdf"
              hrefLang="it"
              target="_blank"
              rel="noopener"
            >
              {"Italiano "}
              <span className="lbl">PDF</span>
              <span className="sr">{" (opens in a new tab)"}</span>
            </a>{" "}
            <a
              className="btn btn-q sq"
              href="/cv-malaka-gonawala-en.pdf"
              hrefLang="en"
              target="_blank"
              rel="noopener"
            >
              {"English "}
              <span className="lbl">PDF</span>
              <span className="sr">{" (opens in a new tab)"}</span>
            </a>{" "}
            <button
              className="btn btn-q sq"
              type="button"
              data-print="/cv-malaka-gonawala-en.pdf"
            >
              Print
            </button>
          </div>
        </header>{" "}
        <div className="wrap rv3-doc">
          <aside className="rv3-side">
            <div className="rv3-stick">
              <h2 className="lbl">Quick facts</h2>{" "}
              <dl className="facts-dl">
                <div>
                  <dt className="lbl">Role</dt>
                  <dd>Front-end developer</dd>
                </div>
                <div>
                  <dt className="lbl">Studying</dt>
                  <dd>Diploma expected 2027</dd>
                </div>
                <div>
                  <dt className="lbl">Languages</dt>
                  <dd>English, Italian, Sinhala</dd>
                </div>
                <div>
                  <dt className="lbl">CV</dt>
                  <dd>A4 · 1 page</dd>
                </div>
              </dl>{" "}
              <dl className="facts-dl cts">
                <div>
                  <dt className="lbl">Email</dt>
                  <dd>
                    malaka@
                    <wbr />
                    {"malakagonawala.dev"}
                  </dd>
                </div>{" "}
                <div>
                  <dt className="lbl">Web</dt>
                  <dd>malakagonawala.dev</dd>
                </div>{" "}
                <div>
                  <dt className="lbl">GitHub</dt>
                  <dd>
                    <a
                      target="_blank"
                      rel="noopener"
                      className="tl"
                      href="https://github.com/Malaka-Gonawala"
                    >
                      github.com/Malaka-Gonawala
                      <span className="sr">{" (opens in a new tab)"}</span>
                    </a>
                  </dd>
                </div>{" "}
                <div>
                  <dt className="lbl">LinkedIn</dt>
                  <dd>
                    <a
                      target="_blank"
                      rel="noopener"
                      className="tl"
                      href="https://www.linkedin.com/in/malaka-gonawala-a923813a6/"
                    >
                      linkedin.com/in/malaka-gonawala-a923813a6
                      <span className="sr">{" (opens in a new tab)"}</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>{" "}
          <div className="rv3-main">
            <section className="rs3 rs3-sum">
              <span className="rs3-l disp" aria-hidden="true">
                ·
              </span>
              <div>
                <h2 className="h3 ch">Who I am, in short</h2>
                <p className="cv-sum">
                  Websites for restaurants, barbers and small shops, built
                  sleek, modern and accessible to anyone.
                </p>
              </div>
            </section>{" "}
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                A
              </span>
              <div>
                <h2 className="h3 ch">Education</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>
                        {'Istituto Tecnico e Liceo "Enrico Mattei" '}
                        <span className="chip">Expected 2027</span>
                      </h3>
                      <span className="lbl">2023–2027</span>
                    </div>
                    <p>
                      Computer science track. Diploma (maturità) expected 2027.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>ENAC Lombardia CFP Canossa</h3>
                      <span className="lbl">2021–2023</span>
                    </div>
                    <p>Economics. First two years (biennio).</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Lyceum International School, Wattala, Sri Lanka</h3>
                      <span className="lbl">2014–2021</span>
                    </div>
                    <p>Cambridge curriculum. Primary and middle school.</p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                B
              </span>
              <div>
                <h2 className="h3 ch">Experience</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>Freelance front-end developer</h3>
                    </div>
                    <p>
                      Websites for clients: a cleaning and reception company
                      (holoservice.it) and a barber shop in Milan (Shitos
                      Barber), built from the clients' own designs and content,
                      including a contact form that sends messages straight to
                      the client's email.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>
                        Student intern, InfiniteWorld (CAF tax assistance
                        centre), Milan
                      </h3>
                      <span className="lbl">Jun–Aug 2023</span>
                    </div>
                    <p>Digitised the office's paper invoices.</p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                C
              </span>
              <div>
                <h2 className="h3 ch">Projects</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>Bendata</h3>
                      <span className="lbl">Client project</span>
                    </div>
                    <p>
                      Mobile-first redesign of a Milan streetwear brand’s
                      Shopify store.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>ForValue</h3>
                      <span className="lbl">Fifth-year school project</span>
                    </div>
                    <p>
                      A wood supply chain demo with a QR code for every batch,
                      WCAG 2.2 AA checked with axe-core and by hand.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>ForTheRoot</h3>
                      <span className="lbl">Fourth-year school project</span>
                    </div>
                    <p>
                      Cybersecurity mini-games for beginners, built with a
                      classmate.
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Antigravity Bikes</h3>
                      <span className="lbl">Concept project</span>
                    </div>
                    <p>
                      A motorbike dealership demo, built to test an AI coding
                      tool.
                    </p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                D
              </span>
              <div>
                <h2 className="h3 ch">Certifications</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>
                        <a
                          target="_blank"
                          rel="noopener"
                          className="tl"
                          href="https://www.codecademy.com/profiles/MalakaGonawala/certificates/a365cec2b37e43c583d3862e1d1477e4"
                        >
                          Codecademy: Learn HTML
                          <span className="ar" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                              <path d="M7 17 17 7M9 7h8v8" />
                            </svg>
                          </span>
                          <span className="sr">{" (opens in a new tab)"}</span>
                        </a>
                      </h3>
                      <span className="lbl">Jun 2024</span>
                    </div>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>
                        <a
                          target="_blank"
                          rel="noopener"
                          className="tl"
                          href="https://www.codecademy.com/profiles/MalakaGonawala/certificates/9eb0741e5ebef1f9f58a53bfac67d3a7"
                        >
                          Codecademy: Learn JavaScript
                          <span className="ar" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                              <path d="M7 17 17 7M9 7h8v8" />
                            </svg>
                          </span>
                          <span className="sr">{" (opens in a new tab)"}</span>
                        </a>
                      </h3>
                      <span className="lbl">Aug 2024</span>
                    </div>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>
                        <a
                          target="_blank"
                          rel="noopener"
                          className="tl"
                          href="https://www.codecademy.com/profiles/MalakaGonawala/certificates/705dcb15de0da4dd9d9fc4f3274b430e"
                        >
                          {"CSS Transitions & Animations"}
                          <span className="ar" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                              <path d="M7 17 17 7M9 7h8v8" />
                            </svg>
                          </span>
                          <span className="sr">{" (opens in a new tab)"}</span>
                        </a>
                      </h3>
                      <span className="lbl">Feb 2026</span>
                    </div>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                E
              </span>
              <div>
                <h2 className="h3 ch">Skills</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>Solid</h3>
                    </div>
                    <p>
                      HTML, CSS, JavaScript, Java (object-oriented programming,
                      methods, networking basics), Bootstrap, Working with AI
                      coding tools (Claude Code)
                    </p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Learning</h3>
                    </div>
                    <p>React, Accessibility</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>School</h3>
                    </div>
                    <p>C, C++, MariaDB, MySQL</p>
                  </li>
                </ul>
              </div>
            </section>
            <section className="rs3">
              <span className="rs3-l disp" aria-hidden="true">
                F
              </span>
              <div>
                <h2 className="h3 ch">Languages</h2>
                <ul className="rs-i">
                  <li>
                    <div className="ri-h">
                      <h3>English</h3>
                    </div>
                    <p>fluent</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Italian</h3>
                    </div>
                    <p>good understanding, working speaking and writing</p>
                  </li>
                  <li>
                    <div className="ri-h">
                      <h3>Sinhala</h3>
                    </div>
                    <p>fluent speaker</p>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
