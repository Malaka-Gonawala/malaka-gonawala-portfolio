export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap pk" aria-labelledby="h1">
        <div className="sec3">
          <ol className="stp lbl" aria-label="Steps">
            <li aria-current="step">
              <b>1</b>Pick a package
            </li>
            <li>
              <b>2</b>Write to me
            </li>
          </ol>
          <h1 id="h1" className="disp page-t">
            Pick a starting point
          </h1>
          <p className="pk-s">
            Clear prices, no surprises. Pick the one that fits you best, then we
            talk.
          </p>
        </div>{" "}
        <ol className="pk-g">
          <li className="pk-c sq" id="vetrina" data-tk="">
            <h2 className="pk-n disp">Showcase</h2>
            <p className="pk-d">
              For businesses that want to be found: restaurant, barber, studio.
            </p>{" "}
            <p className="pk-pr">
              <span className="pk-eur disp">€650</span>
              <span className="lbl">one-off payment · VAT not applied</span>
              <span className="lbl pk-yr" hidden>
                + Maintenance: €100 a year
              </span>
              <span className="lbl pk-dep">
                {"Deposit 50% to start: "}
                <b>€325</b>
              </span>
              <span className="lbl pk-nc">
                Domain, hosting and other costs of yours are not included
              </span>
            </p>{" "}
            <p className="pk-mn">
              1 page · 2 rounds of changes · going live included
            </p>{" "}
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
                <li>Accessible to everyone (WCAG 2.2 AA)</li>
                <li>Basic SEO and going live</li>
                <li>2 rounds of changes included</li>
              </ul>
              <div className="pk-xt">
                <p className="lbl pk-h">Add if you need it</p>
                <div className="ac-o sq">
                  <span className="ac-x">
                    <b>Extra pages · €60 each</b>
                    <small>simple pages, text and images</small>
                  </span>
                  <span className="ac-n">
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="-1"
                      aria-label="Fewer pages"
                    >
                      −
                    </button>
                    <input
                      name="x"
                      type="number"
                      min="0"
                      max="10"
                      defaultValue="0"
                      inputMode="numeric"
                      aria-label="Extra pages · €60 each"
                    />
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="1"
                      aria-label="More pages"
                    >
                      +
                    </button>
                  </span>
                </div>
                <label className="ac-o sq">
                  <input type="checkbox" name="m" />
                  <span className="ac-b" aria-hidden="true" />
                  <span className="ac-x">
                    <b>Maintenance</b>
                    <small>updates, checks, 1 change a month</small>
                  </span>
                  <span className="ac-pp lbl">+€100/year</span>
                </label>
              </div>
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
              {"Request Showcase "}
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
          <li className="pk-c sq pk-rec" id="completo" data-tk="">
            <p className="pk-b lbl">Recommended</p>{" "}
            <h2 className="pk-n disp">Full website</h2>
            <p className="pk-d">
              For businesses that want to tell their whole story, not just one
              page.
            </p>{" "}
            <p className="pk-pr">
              <span className="pk-eur disp">€1,300</span>
              <span className="lbl">one-off payment · VAT not applied</span>
              <span className="lbl pk-yr" hidden>
                + Maintenance: €100 a year
              </span>
              <span className="lbl pk-x">Extra page: €60</span>
              <span className="lbl pk-dep">
                {"Deposit 50% to start: "}
                <b>€650</b>
              </span>
              <span className="lbl pk-nc">
                Domain, hosting and other costs of yours are not included
              </span>
            </p>{" "}
            <p className="pk-mn">
              Up to 5 pages · accessible WCAG 2.2 AA · 2 rounds of changes
            </p>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Everything in Showcase</li>
                <li>Up to 5 pages: home, about, services, gallery, contacts</li>
                <li>Menu or price list</li>
                <li>A form that lands in your email</li>
                <li>Accessible to everyone (WCAG 2.2 AA)</li>
                <li>2 rounds of changes included</li>
              </ul>
              <div className="pk-xt">
                <p className="lbl pk-h">Add if you need it</p>
                <div className="ac-o sq">
                  <span className="ac-x">
                    <b>Extra pages · €60 each</b>
                    <small>simple pages, text and images</small>
                  </span>
                  <span className="ac-n">
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="-1"
                      aria-label="Fewer pages"
                    >
                      −
                    </button>
                    <input
                      name="x"
                      type="number"
                      min="0"
                      max="10"
                      defaultValue="0"
                      inputMode="numeric"
                      aria-label="Extra pages · €60 each"
                    />
                    <button
                      type="button"
                      className="btn btn-q sq"
                      data-d="1"
                      aria-label="More pages"
                    >
                      +
                    </button>
                  </span>
                </div>
                <label className="ac-o sq">
                  <input type="checkbox" name="m" />
                  <span className="ac-b" aria-hidden="true" />
                  <span className="ac-x">
                    <b>Maintenance</b>
                    <small>updates, checks, 1 change a month</small>
                  </span>
                  <span className="ac-pp lbl">+€100/year</span>
                </label>
              </div>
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
              <span className="pk-eur disp">€1,700</span>
              <span className="lbl">one-off payment · VAT not applied</span>
              <span className="lbl pk-dep">
                {"Deposit 50% to start: "}
                <b>€850</b>
              </span>
              <span className="lbl pk-nc">
                Shopify plan, domain, apps and other costs of yours are not
                included
              </span>
            </p>{" "}
            <p className="pk-mn">
              Custom theme on your store · 2 rounds of changes
            </p>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Custom Shopify theme on your store</li>
                <li>Polished product pages and cart</li>
                <li>Optimised for phones</li>
                <li>Accessible to everyone (WCAG 2.2 AA)</li>
                <li>2 rounds of changes included</li>
                <li>I show you how to manage products</li>
              </ul>
              <p className="pk-fine">
                Your Shopify plan stays with you. Apps, payments and shipping
                setup are not included.
              </p>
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
            <a className="btn btn-q sq" href="/en/customise-shopify">
              {"Choose what to customise "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Opens a page where you tick what to customise. You pay nothing
              now.
            </p>
          </li>
          <li className="pk-c sq pk-wide" id="accessibile">
            <h2 className="pk-n disp">Make my site accessible</h2>
            <p className="pk-d">
              For businesses that already have a website and want everyone to be
              able to use it. Pick what to fix and see the estimate straight
              away.
            </p>{" "}
            <p className="pk-pr">
              <span className="pk-eur disp">from €450</span>
              <span className="lbl">up to 3 pages · VAT not applied</span>
              <span className="lbl pk-x">Extra page: €60</span>
              <span className="lbl pk-dep">
                {"Deposit 50% to start: "}
                <b>€225</b>
              </span>
              <span className="lbl pk-nc">
                Domain, hosting and other costs of yours are not included
              </span>
            </p>{" "}
            <p className="pk-mn">
              Up to 3 pages · check and fixes · 2 rounds of changes
            </p>{" "}
            <details className="pk-dt">
              <summary className="pk-sm">
                <span className="lbl">What you get</span>
                <span className="pk-pm" aria-hidden="true" />
              </summary>
              <ul className="pk-l">
                <li>Automatic (axe-core) and manual check of every page</li>
                <li>
                  Basic fixes: headings, language, structure, visible focus
                </li>
                <li>Before and after report, in plain English</li>
                <li>2 rounds of changes included</li>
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
                        <small>checked with axe-core across 25 pages</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </details>{" "}
            <a className="btn btn-q sq" href="/en/make-accessible">
              {"Choose what to fix "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="pk-n2">
              Opens a page where you tick what to fix. You pay nothing now.
            </p>
          </li>
        </ol>{" "}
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
          </p>
        </div>
      </section>
    </main>
  );
}
