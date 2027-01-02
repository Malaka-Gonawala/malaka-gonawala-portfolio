import { Notes, Steps } from "../../content/howto.jsx";
export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap pk" aria-labelledby="h1">
        <div className="sec3">
          <h1 id="h1" className="disp page-t">
            Services and prices
          </h1>
          <p className="pk-s">
            You know what you pay before I start. Every new site includes
            copywriting based on a 15-minute call, mobile-first design and basic
            SEO setup.
          </p>
        </div>{" "}
        <ul className="pk-sum" aria-label="Price summary">
          <li>
            <a href="#vetrina">
              <span>
                <b>Express showcase</b>
                <small>1 page</small>
              </span>
              <span className="disp">from €450</span>
            </a>
          </li>
          <li>
            <a href="#completo">
              <span>
                <b>Complete business site</b>
                <small>up to 5 pages</small>
              </span>
              <span className="disp">from €900</span>
            </a>
          </li>
          <li>
            <a href="#shopify">
              <span>
                <b>Shopify store redesign</b>
                <small>mobile-first store rebuild</small>
              </span>
              <span className="disp">from €1,200</span>
            </a>
          </li>
          <li>
            <a href="#accessibile">
              <span>
                <b>Accessibility & speed fix</b>
                <small>up to 3 pages</small>
              </span>
              <span className="disp">from €350</span>
            </a>
          </li>
        </ul>{" "}
        <ol className="pk-g">
          <li className="pk-c sq" id="vetrina">
            <h2 className="pk-n disp">Express showcase</h2>
            <p className="pk-d">
              Best for barbers, restaurants and local services that need
              customers to find prices, maps and WhatsApp fast.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€450</span>
              <span className="pk-vat">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>1 page, made for phones</li>
              <li>Copywriting included, I write it</li>
              <li>2 rounds of changes included</li>
              <li>Ready in 5–7 days</li>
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
                <li>Prices, map, opening hours and WhatsApp link</li>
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
                    <a className="pk-ex" href="/en/work/shitos-barber">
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
                    <a className="pk-ex" href="/en/work/holo-service">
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
              {"Request the showcase "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
          <li className="pk-c sq pk-rec" id="completo">
            <p className="pk-b lbl">Recommended</p>{" "}
            <h2 className="pk-n disp">Complete business site</h2>
            <p className="pk-d">
              Best for growing businesses that need dedicated service pages,
              galleries and lead capture.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€900</span>
              <span className="pk-vat">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>Up to 5 pages, made for phones</li>
              <li>Copywriting included, I write it</li>
              <li>2 rounds of changes included</li>
              <li>Ready in 2 weeks</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Everything in the Express showcase</li>
                <li>Up to 5 pages: home, about, services, gallery, contacts</li>
                <li>Menu or price list</li>
                <li>A contact or quote form that lands in your email</li>
                <li>
                  Easy for everyone to use, even with a keyboard or a screen
                  reader
                </li>
              </ul>
              <div className="pk-exw">
                <p className="lbl pk-h">Examples</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/en/work/antigravity-bikes">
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
                    <a className="pk-ex" href="/en/work/forvalue">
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
              {"Request the business site "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
          <li className="pk-c sq" id="shopify">
            <h2 className="pk-n disp">Shopify store redesign</h2>
            <p className="pk-d">
              For businesses that already have a Shopify store: built for brands
              selling drops or catalogs where fast phone checkout matters.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€1,200</span>
              <span className="pk-vat">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>Mobile-first store rebuild</li>
              <li>Products and cart easy to use on a phone</li>
              <li>2 rounds of changes included</li>
              <li>Ready in 3–4 weeks</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Your Shopify store, with a custom redesign</li>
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
              {"Request the redesign "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
          <li className="pk-c sq pk-wide" id="accessibile">
            <h2 className="pk-n disp">Accessibility & speed fix</h2>
            <p className="pk-d">
              Make your site usable for everyone, following the WCAG 2.2 AA
              standard. It is not a legal certification of the whole site.
            </p>{" "}
            <p className="pk-pr">
              <span className="lbl pk-from">from</span>
              <span className="pk-eur disp">€350</span>
              <span className="pk-vat">VAT not applied</span>
            </p>{" "}
            <ul className="pk-mn">
              <li>I check up to 3 pages and fix the problems</li>

              <li>Full contrast, keyboard and screen-reader fixes</li>
              <li>Before and after report, in plain English</li>
              <li>2 rounds of changes included</li>
              <li>Ready in 5 days</li>
            </ul>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>I check every page, with a program and by hand</li>
                <li>
                  Basic fixes: headings, language, structure, visible focus,
                  contrast
                </li>
                <li>I check and improve the loading speed</li>
                <li>Before and after report, in plain English</li>
              </ul>
              <div className="pk-exw">
                <p className="lbl pk-h">An example</p>
                <ul className="pk-exl">
                  <li>
                    <a className="pk-ex" href="/en/work/forvalue">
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
              {"Request accessibility & speed "}
              <span className="sr">(opens the contact form)</span>
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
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
          <div>
            <dt className="lbl">The words, in short</dt>
            <dd>
              Domain: the site's address, for example yourname.com. Hosting: the
              service that keeps the site online. Revision: a round of changes
              you ask for after seeing the work.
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
                and stay with you. Care plans are optional.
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
          <Steps lang="en" className="pk-st" />
          <Notes lang="en" />
        </div>
      </section>
    </main>
  );
}
