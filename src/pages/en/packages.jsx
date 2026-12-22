export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap pk" aria-labelledby="h1">
        <div className="sec3">
          <h1 id="h1" className="disp page-t">
            Services and prices
          </h1>
          <p className="pk-s">
            Clear prices, no surprises. Pick the one that fits you best, then we
            talk.
          </p>
        </div>{" "}
        <ul className="pk-sum" aria-label="Price summary">
          <li>
            <a href="#vetrina">
              <span>
                <b>Showcase site</b>
                <small>1 page</small>
              </span>
              <span className="disp">from €400</span>
            </a>
          </li>
          <li>
            <a href="#completo">
              <span>
                <b>Full website</b>
                <small>up to 5 pages</small>
              </span>
              <span className="disp">from €800</span>
            </a>
          </li>
          <li>
            <a href="#shopify">
              <span>
                <b>Shopify store</b>
                <small>your store, redesigned</small>
              </span>
              <span className="disp">from €1,000</span>
            </a>
          </li>
          <li>
            <a href="#accessibile">
              <span>
                <b>Make my site accessible</b>
                <small>up to 3 pages</small>
              </span>
              <span className="disp">from €300</span>
            </a>
          </li>
        </ul>{" "}
        <ol className="pk-g">
          <li className="pk-c sq" id="vetrina">
            <h2 className="pk-n disp">Showcase site</h2>
            <p className="pk-d">
              For businesses that want to be found: restaurant, barber, studio.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€400</span>
              <span className="lbl">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>1 page, made for phones</li>
              <li>Ready for Google, and I put it online</li>
              <li>2 rounds of changes included</li>
              <li>Ready in 2–3 weeks</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>
                  1 custom page: who you are, what you offer, hours and contacts
                </li>
                <li>Designed for phones first</li>
                <li>Map, opening hours and WhatsApp link</li>
                <li>
                  Easy for everyone to use, even with a keyboard or a screen
                  reader
                </li>
                <li>Ready for Google and put online</li>
              </ul>
              <div className="pk-exw">
                <p className="lbl pk-h">Examples</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/en/#p6">
                      <img
                        src="/img/shitos-d.jpg"
                        srcSet="/img/shitos-d-320.webp 320w, /img/shitos-d-640.webp 640w, /img/shitos-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Shitos Barber</b>
                        <small>website for a barber in Milan</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="pk-ex" href="/en/#p4">
                      <img
                        src="/img/holo-d.jpg"
                        srcSet="/img/holo-d-320.webp 320w, /img/holo-d-640.webp 640w, /img/holo-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Holo Service</b>
                        <small>website for a cleaning company</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/en/contact?p=vetrina#modulo">
              {"Request Showcase site "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Opens the contact form with this package already chosen. You pay
              nothing now.
            </p>
          </li>
          <li className="pk-c sq pk-rec" id="completo">
            <p className="pk-b lbl">Recommended</p>{" "}
            <h2 className="pk-n disp">Full website</h2>
            <p className="pk-d">
              For businesses that want to tell their whole story, not just one
              page.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€800</span>
              <span className="lbl">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>Up to 5 pages, made for phones</li>
              <li>Menu or price list and a contact form</li>
              <li>2 rounds of changes included</li>
              <li>Ready in 1–1.5 months</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Everything in the Showcase site</li>
                <li>Up to 5 pages: home, about, services, gallery, contacts</li>
                <li>Menu or price list</li>
                <li>A form that lands in your email</li>
                <li>
                  Easy for everyone to use, even with a keyboard or a screen
                  reader
                </li>
              </ul>
              <div className="pk-exw">
                <p className="lbl pk-h">Examples</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/en/#p5">
                      <img
                        src="/img/antigravity-d.jpg"
                        srcSet="/img/antigravity-d-320.webp 320w, /img/antigravity-d-640.webp 640w, /img/antigravity-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Antigravity Bikes</b>
                        <small>demo project</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="pk-ex" href="/en/#p2">
                      <img
                        src="/img/forvalue-d.jpg"
                        srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>ForValue</b>
                        <small>school project, 25 pages</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-p sq" href="/en/contact?p=completo#modulo">
              {"Request Full website "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Opens the contact form with this package already chosen. You pay
              nothing now.
            </p>
          </li>
          <li className="pk-c sq" id="shopify">
            <h2 className="pk-n disp">Shopify store</h2>
            <p className="pk-d">
              For businesses that already have a Shopify store and want it
              beautiful and fast.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€1,000</span>
              <span className="lbl">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>Your Shopify store, redesigned</li>
              <li>Products and cart easy to use on a phone</li>
              <li>2 rounds of changes included</li>
              <li>Ready in 2–2.5 months</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Your Shopify store, redesigned to measure</li>
                <li>Polished product pages and cart</li>
                <li>Optimised for phones</li>
                <li>
                  Easy for everyone to use, even with a keyboard or a screen
                  reader
                </li>
                <li>I show you how to manage products</li>
              </ul>
              <div className="pk-exw">
                <p className="lbl pk-h">An example</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/en/work/bendata">
                      <img
                        src="/img/bendata-d.jpg"
                        srcSet="/img/bendata-d-320.webp 320w, /img/bendata-d-640.webp 640w, /img/bendata-d.webp 1280w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>Bendata</b>
                        <small>Shopify theme, storefront and cart</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/en/contact?p=shopify#modulo">
              {"Request Shopify store "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Opens the contact form with this package already chosen. You pay
              nothing now.
            </p>
          </li>
          <li className="pk-c sq pk-wide" id="accessibile">
            <h2 className="pk-n disp">Make my site accessible</h2>
            <p className="pk-d">
              For businesses that already have a website and want everyone to be
              able to use it.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€300</span>
              <span className="lbl">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>I check up to 3 pages and fix the problems</li>
              <li>Before and after report, in plain English</li>
              <li>2 rounds of changes included</li>
              <li>Timing depends on how serious the problems are</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>I check every page, with a program and by hand</li>
                <li>
                  Basic fixes: headings, language, structure, visible focus
                </li>
                <li>Before and after report, in plain English</li>
              </ul>
              <div className="pk-exw">
                <p className="lbl pk-h">An example</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/en/#p2">
                      <img
                        src="/img/forvalue-d.jpg"
                        srcSet="/img/forvalue-d-320.webp 320w, /img/forvalue-d-640.webp 640w, /img/forvalue-d.webp 1200w"
                        sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                        alt=""
                        width="1200"
                        height="750"
                        loading="lazy"
                      />
                      <span>
                        <b>ForValue</b>
                        <small>
                          school project, 25 pages checked one by one
                        </small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/en/contact?p=accessibile#modulo">
              {"Make your site accessible "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Opens the contact form with this package already chosen. You pay
              nothing now.
            </p>
          </li>
        </ol>{" "}
        <dl className="pk-terms">
          <div>
            <dt className="lbl">How you pay</dt>
            <dd>
              In two instalments: 50% to start, 50% when the work is done. VAT
              not applied.
            </dd>
          </div>
          <div>
            <dt className="lbl">What is not included</dt>
            <dd>
              Domain and hosting, and for Shopify the Shopify plan, apps,
              payments and shipping. These stay with you.
            </dd>
          </div>
        </dl>{" "}
        <div className="pk-faq">
          <h2 className="pk-hw lbl">Questions about the price</h2>
          <dl>
            <div>
              <dt>What does it really cost?</dt>
              <dd>
                Before we start you get the final price in writing. You pay half
                at the start and half when the work is done.
              </dd>
            </div>
            <div>
              <dt>Are there yearly costs?</dt>
              <dd>
                Domain and hosting are not included: they are paid every year
                and stay with you. Maintenance is optional.
              </dd>
            </div>
            <div>
              <dt>Is the site mine?</dt>
              <dd>
                Yes. After the final payment I hand over the site, the files and
                the logins.
              </dd>
            </div>
            <div>
              <dt>How long does it take?</dt>
              <dd>
                The timing is on each package. Before we start we set the
                delivery date together.
              </dd>
            </div>
          </dl>
        </div>{" "}
        <div className="pk-fl">
          <h2 className="pk-hw lbl">How it works</h2>
          <ol className="pk-st">
            <li>
              <span className="lbl">01</span>Pick a package and write to me
            </li>
            <li>
              <span className="lbl">02</span>I reply within 2-3 working days
            </li>
            <li>
              <span className="lbl">03</span>50% deposit and we start
            </li>
            <li>
              <span className="lbl">04</span>2 rounds of changes, then the
              balance
            </li>
            <li>
              <span className="lbl">05</span>After the final payment I hand over
              the site, the files and the logins
            </li>
          </ol>
          <p className="pk-add">
            <b>Maintenance, optional:</b>
            {
              " €100 a year. Updates, checks and one small content change a month. Domain and hosting stay with you. "
            }
            <b>Changes beyond the two included rounds</b>
            {" are paid separately."}
            <br />
            <b>Extra pages or other changes?</b>
            {" We talk them through after your request."}
          </p>
        </div>
      </section>
    </main>
  );
}
