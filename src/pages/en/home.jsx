export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="hero wrap" aria-labelledby="h1">
        <p className="lbl hero-role rl">Front-end developer</p>{" "}
        <h1 id="h1" className="disp hero-name">
          <span className="w1">Malaka</span>{" "}
          <span className="seal" aria-hidden="true">
            <img
              src="/img/portrait.jpg"
              srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w, /img/portrait.webp 720w"
              sizes="16vw"
              alt=""
              width="360"
              height="360"
            />
          </span>{" "}
          <span className="w2">Gonawala</span>
        </h1>{" "}
        <div className="mq mq-h" aria-hidden="true">
          <div className="mq-t">
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
            <span>Sleek</span>
            <i />
            <span>Modern</span>
            <i />
            <span>Accessible to anyone</span>
            <i />
          </div>
        </div>{" "}
        <div className="hero-foot">
          <p className="lede">
            Websites for restaurants, barbers and small shops, built sleek,
            modern and accessible to anyone.
          </p>{" "}
          <div className="ctas">
            <a className="btn btn-p sq" href="#lavori">
              {"Open the projects "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <a className="btn btn-q sq" href="/en/resume">
              View my resume
            </a>
          </div>
        </div>
      </section>{" "}
      <section className="work3 work5" id="lavori" aria-labelledby="work-h">
        <div className="wrap sec3">
          <h2 id="work-h" className="h2 ch">
            Selected work
          </h2>
          <span className="lbl">06</span>
        </div>{" "}
        <div className="wrap">
          <article className="wf" id="p1">
            <p className="wf-n lbl">
              <span>01</span>
              {" / 06 · Client project"}
            </p>{" "}
            <h3 className="wf-h disp">Bendata</h3>{" "}
            <div
              className="wf-m sq"
              data-cursor="view"
              data-href="/en/work/bendata"
            >
              <img
                loading="lazy"
                decoding="async"
                src="/img/bendata-d.jpg"
                srcSet="/img/bendata-d-320.webp 320w, /img/bendata-d-640.webp 640w, /img/bendata-d.webp 1280w"
                sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                alt=""
                width="1200"
                height="750"
              />
              <figure className="wf-ph">
                <img
                  src="/img/bendata-p.jpg"
                  srcSet="/img/bendata-p-320.webp 320w, /img/bendata-p-640.webp 640w, /img/bendata-p.webp 780w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  loading="lazy"
                  width="780"
                  height="1688"
                />
              </figure>
            </div>{" "}
            <div className="wf-t">
              <p className="wf-d">
                A mobile-first redesign and rebuild of the Shopify store for
                Bendata, a premium streetwear brand from Milan, built for
                shoppers who buy limited clothing drops on their phones.
              </p>
              <ul className="tags">
                <li>Shopify</li>
                <li>Liquid</li>
                <li>JavaScript</li>
              </ul>
              <a
                className="btn btn-p btn-xl sq"
                href="/en/work/bendata"
                aria-label="View project: Bendata"
              >
                {"View project "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </div>
          </article>{" "}
          <ol className="wx">
            <li className="wr" id="p2">
              <details>
                <summary data-img="/img/forvalue-d-640.webp">
                  <span className="wr-n lbl">02</span>
                  <img
                    className="wr-th"
                    src="/img/forvalue-d.jpg"
                    srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt=""
                    loading="lazy"
                    width="1200"
                    height="750"
                  />
                  <h3 className="wr-h disp">ForValue</h3>
                  <span className="wr-m">Fifth-year school project</span>
                  <span className="wr-x" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>{" "}
                <div className="wr-b">
                  <figure className="wr-i sq">
                    <img
                      src="/img/forvalue-d.jpg"
                      srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                      sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                      alt=""
                      loading="lazy"
                      width="1200"
                      height="750"
                    />
                  </figure>
                  <div className="wr-t">
                    <p>
                      A working demo of a wood supply chain, from forest to
                      buyer, where every batch carries a QR code with its full
                      history.
                    </p>
                    <ul className="tags">
                      <li>HTML</li>
                      <li>CSS</li>
                      <li>JavaScript</li>
                    </ul>
                    <a className="btn btn-p sq" href="/en/work/forvalue">
                      {"View project "}
                      <span className="ar" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 12h15m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                      <span className="sr">: ForValue</span>
                    </a>
                  </div>
                </div>
              </details>
            </li>
            <li className="wr" id="p3">
              <details>
                <summary data-img="/img/fortheroot-d-640.webp">
                  <span className="wr-n lbl">03</span>
                  <img
                    className="wr-th"
                    src="/img/fortheroot-d.jpg"
                    srcSet="/img/fortheroot-d-320.webp 320w, /img/fortheroot-d-640.webp 640w, /img/fortheroot-d.webp 1200w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt=""
                    loading="lazy"
                    width="1200"
                    height="750"
                  />
                  <h3 className="wr-h disp">ForTheRoot</h3>
                  <span className="wr-m">Fourth-year school project</span>
                  <span className="wr-x" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>{" "}
                <div className="wr-b">
                  <figure className="wr-i sq">
                    <img
                      src="/img/fortheroot-d.jpg"
                      srcSet="/img/fortheroot-d-320.webp 320w, /img/fortheroot-d-640.webp 640w, /img/fortheroot-d.webp 1200w"
                      sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                      alt=""
                      loading="lazy"
                      width="1200"
                      height="750"
                      style={{ objectPosition: "left top" }}
                    />
                  </figure>
                  <div className="wr-t">
                    <p>
                      A website that teaches the basics of cybersecurity through
                      three playable mini-games.
                    </p>
                    <ul className="tags">
                      <li>HTML</li>
                      <li>CSS</li>
                      <li>JavaScript</li>
                    </ul>
                    <p className="muted">
                      {"Made with "}
                      <a
                        className="tl"
                        href="https://github.com/h9go"
                        target="_blank"
                        rel="noopener"
                      >
                        Hugo Batoon
                        <span className="ar" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M7 17 17 7M9 7h8v8" />
                          </svg>
                        </span>
                        <span className="sr"> (opens in a new tab)</span>
                      </a>
                    </p>
                    <a className="btn btn-p sq" href="/en/work/fortheroot">
                      {"View project "}
                      <span className="ar" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 12h15m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                      <span className="sr">: ForTheRoot</span>
                    </a>
                  </div>
                </div>
              </details>
            </li>
            <li className="wr" id="p4">
              <details>
                <summary data-img="/img/holo-d-640.webp">
                  <span className="wr-n lbl">04</span>
                  <img
                    className="wr-th"
                    src="/img/holo-d.jpg"
                    srcSet="/img/holo-d-320.webp 320w, /img/holo-d-640.webp 640w, /img/holo-d.webp 1200w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt=""
                    loading="lazy"
                    width="1200"
                    height="750"
                  />
                  <h3 className="wr-h disp">Holo Service</h3>
                  <span className="wr-m">Client project</span>
                  <span className="wr-x" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>{" "}
                <div className="wr-b">
                  <figure className="wr-i sq">
                    <img
                      src="/img/holo-d.jpg"
                      srcSet="/img/holo-d-320.webp 320w, /img/holo-d-640.webp 640w, /img/holo-d.webp 1200w"
                      sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                      alt=""
                      loading="lazy"
                      width="1200"
                      height="750"
                    />
                  </figure>
                  <div className="wr-t">
                    <p>
                      A one-page website for a Milan cleaning and reception
                      company, with a quote form that sends requests straight to
                      the owner's email.
                    </p>
                    <ul className="tags">
                      <li>HTML</li>
                      <li>CSS</li>
                      <li>JavaScript</li>
                    </ul>
                    <a className="btn btn-p sq" href="/en/work/holo-service">
                      {"View project "}
                      <span className="ar" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 12h15m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                      <span className="sr">: Holo Service</span>
                    </a>
                  </div>
                </div>
              </details>
            </li>
            <li className="wr" id="p5">
              <details>
                <summary data-img="/img/antigravity-d-640.webp">
                  <span className="wr-n lbl">05</span>
                  <img
                    className="wr-th"
                    src="/img/antigravity-d.jpg"
                    srcSet="/img/antigravity-d-320.webp 320w, /img/antigravity-d-640.webp 640w, /img/antigravity-d.webp 1200w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt=""
                    loading="lazy"
                    width="1200"
                    height="750"
                  />
                  <h3 className="wr-h disp">Antigravity Bikes</h3>
                  <span className="wr-m">Concept project</span>
                  <span className="wr-x" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>{" "}
                <div className="wr-b">
                  <figure className="wr-i sq">
                    <img
                      src="/img/antigravity-d.jpg"
                      srcSet="/img/antigravity-d-320.webp 320w, /img/antigravity-d-640.webp 640w, /img/antigravity-d.webp 1200w"
                      sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                      alt=""
                      loading="lazy"
                      width="1200"
                      height="750"
                    />
                  </figure>
                  <div className="wr-t">
                    <p>
                      A motorbike dealership demo website with a model catalog,
                      test-drive booking, a simulated job portal and a user
                      profile.
                    </p>
                    <ul className="tags">
                      <li>React</li>
                      <li>Vite</li>
                    </ul>
                    <a
                      className="btn btn-p sq"
                      href="/en/work/antigravity-bikes"
                    >
                      {"View project "}
                      <span className="ar" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 12h15m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                      <span className="sr">: Antigravity Bikes</span>
                    </a>
                    <p className="note">
                      Photos belong to their owners. I'll remove them on
                      request.
                    </p>
                  </div>
                </div>
              </details>
            </li>
            <li className="wr" id="p6">
              <details>
                <summary data-img="/img/shitos-d-640.webp">
                  <span className="wr-n lbl">06</span>
                  <img
                    className="wr-th"
                    src="/img/shitos-d.jpg"
                    srcSet="/img/shitos-d-320.webp 320w, /img/shitos-d-640.webp 640w, /img/shitos-d.webp 1200w"
                    sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                    alt=""
                    loading="lazy"
                    width="1200"
                    height="750"
                  />
                  <h3 className="wr-h disp">Shitos Barber</h3>
                  <span className="wr-m">Client project</span>
                  <span className="wr-x" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>{" "}
                <div className="wr-b">
                  <figure className="wr-i sq">
                    <img
                      src="/img/shitos-d.jpg"
                      srcSet="/img/shitos-d-320.webp 320w, /img/shitos-d-640.webp 640w, /img/shitos-d.webp 1200w"
                      sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                      alt=""
                      loading="lazy"
                      width="1200"
                      height="750"
                    />
                  </figure>
                  <div className="wr-t">
                    <p>
                      A one-page website for a barber shop in Milan, with a
                      price list, a photo gallery and a map of both shops.
                    </p>
                    <ul className="tags">
                      <li>HTML</li>
                      <li>CSS</li>
                      <li>JavaScript</li>
                    </ul>
                    <a className="btn btn-p sq" href="/en/work/shitos-barber">
                      {"View project "}
                      <span className="ar" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 12h15m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                      <span className="sr">: Shitos Barber</span>
                    </a>
                  </div>
                </div>
              </details>
            </li>
          </ol>
        </div>{" "}
        <figure className="wx-pv" aria-hidden="true">
          <img
            src="/img/forvalue-d-640.webp"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <div className="wrap origin">
          <figure className="origin-i sq" data-cursor="look">
            <img
              src="/img/psl-d.jpg"
              srcSet="/img/psl-d-320.webp 320w, /img/psl-d-640.webp 640w, /img/psl-d.webp 1200w"
              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
              alt=""
              loading="lazy"
              width="1200"
              height="750"
            />
          </figure>{" "}
          <div className="origin-t">
            <p className="lbl">Pretty Sri Lanka</p>
            <p className="origin-h">Where it all started: my first website.</p>
            <p className="note">
              Photos belong to their owners. I'll remove them on request.
            </p>
          </div>{" "}
          <a className="biglink" href="/en/lab">
            <span>Experiments and early work</span>{" "}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="arw">
              <path
                d="M4 12h15m-6-6 6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </a>
        </div>
      </section>{" "}
      <section className="pkm" aria-labelledby="pkm-h">
        <div className="wrap sec3">
          <h2 id="pkm-h" className="h2 ch">
            Packages
          </h2>
          <span className="lbl">04</span>
        </div>{" "}
        <div className="wrap">
          <p className="pkm-s">
            Clear prices, no surprises. Pick the one that fits you best, then we
            talk.
          </p>
          <ol className="pkm-g">
            <li>
              <a className="pkm-c sq" href="/en/packages#vetrina">
                <span className="lbl">01</span>
                <b className="pkm-n">Showcase</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€400</span>
                <span className="pkm-m">
                  1 page · 2 rounds of changes · going live included
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a className="pkm-c sq pkm-rec" href="/en/packages#completo">
                <span className="lbl">Recommended</span>
                <b className="pkm-n">Full website</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€800</span>
                <span className="pkm-m">
                  Up to 5 pages · accessible WCAG 2.2 AA · 2 rounds of changes
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a className="pkm-c sq" href="/en/packages#shopify">
                <span className="lbl">03</span>
                <b className="pkm-n">Shopify store</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€1,000</span>
                <span className="pkm-m">
                  Custom theme on your store · 2 rounds of changes
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a className="pkm-c sq" href="/en/packages#accessibile">
                <span className="lbl">04</span>
                <b className="pkm-n">Make my site accessible</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€300</span>
                <span className="pkm-m">
                  Up to 3 pages · check and fixes · 2 rounds of changes
                </span>
                <span className="pkm-go" aria-hidden="true">
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
          </ol>
          <p className="pkm-all">
            <a className="btn btn-q btn-xl sq" href="/en/packages">
              {"See all packages "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </p>
        </div>
      </section>{" "}
      <section className="abm wrap" aria-labelledby="about-h">
        <div className="sec3">
          <h2 id="about-h" className="h2 ch">
            About
          </h2>
        </div>{" "}
        <div className="abm-g">
          <img
            className="abm-ph"
            src="/img/portrait-640.webp"
            srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w"
            sizes="auto, 288px"
            alt=""
            width="640"
            height="640"
            loading="lazy"
          />{" "}
          <div>
            <p className="stmt q2">
              I'm Malaka Gonawala, a front-end developer. I build websites for
              restaurants, barbers and small shops.
            </p>
            <dl className="cv3-dl">
              <div className="cvr">
                <dt className="lbl">Education</dt>
                <dd>
                  Istituto Tecnico e Liceo "Enrico Mattei", computer science
                  track, 2023-2027.
                </dd>
              </div>
              <div className="cvr">
                <dt className="lbl">Experience</dt>
                <dd>Freelance front-end developer.</dd>
              </div>
              <div className="cvr">
                <dt className="lbl">Certifications</dt>
                <dd>3 Codecademy certificates (HTML, JavaScript, CSS)</dd>
              </div>
            </dl>{" "}
            <p className="abm-go">
              <a className="btn btn-q sq" href="/en/about">
                {"More about me "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
              <a className="btn btn-q sq" href="/en/resume">
                {"View my resume "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </p>
          </div>
        </div>
      </section>{" "}
      <section className="ct3 ct5 wrap" aria-labelledby="ct-h">
        <div className="sec3">
          <h2 id="ct-h" className="h2 ch">
            Contact
          </h2>
          <p className="lbl">I reply within 2-3 working days</p>
        </div>{" "}
        <a className="mail disp" href="mailto:malaka@malakagonawala.dev">
          <span className="roll" data-t="malaka@malakagonawala.dev">
            malaka@
            <wbr />
            malakagonawala.dev
          </span>
        </a>
        <p className="ct3-row">
          <a
            className="btn btn-p btn-xl sq"
            href="/en/packages"
            data-step="Hire me|Step 1 of 2 · Pick a package"
          >
            {"Send me a message "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </span>
          </a>
        </p>
      </section>
    </main>
  );
}
