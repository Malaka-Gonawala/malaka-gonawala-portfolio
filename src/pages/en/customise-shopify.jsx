export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap ac" aria-labelledby="h1">
        <div className="sec3">
          <p className="lbl">
            <a className="tl" href="/en/packages">
              Packages
            </a>
            {" / Shopify store"}
          </p>
          <h1 id="h1" className="disp page-t">
            How do you want your store?
          </h1>
          <p className="pk-s">
            Start from the custom theme and add what you need: the estimate
            updates as you choose. I confirm the price after I’ve seen your
            store.
          </p>
        </div>{" "}
        <div className="ac-g">
          <form
            className="ac-f"
            id="acf"
            action="/en/contact"
            data-k="shopify"
            data-n="Shopify store"
            data-pl="Package"
            data-base="1700"
            data-free="0"
            data-w="extra page|extra pages|/year"
          >
            <fieldset className="ac-s">
              <legend className="lbl">Your store</legend>{" "}
              <label className="ac-l">
                Store address
                <input
                  name="sito"
                  type="url"
                  placeholder="https://"
                  autoComplete="url"
                />
              </label>{" "}
              <label className="ac-l">
                Which theme do you use now?
                <select name="tipo">
                  <option>I don’t know</option>
                  <option>Dawn (Shopify’s own)</option>
                  <option>Another free theme</option>
                  <option>A paid theme</option>
                  <option>The store isn’t open yet</option>
                </select>
              </label>{" "}
              <div className="ac-l">
                <label htmlFor="pg">
                  Extra content pages (about, FAQ, shipping) · €60 each
                </label>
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
                    id="pg"
                    name="pagine"
                    type="number"
                    min="0"
                    max="20"
                    defaultValue="0"
                    inputMode="numeric"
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
            </fieldset>{" "}
            <fieldset className="ac-s">
              <legend className="lbl">Already included</legend>
              <ul className="pk-l">
                <li>Custom Shopify theme on your store</li>
                <li>Polished product pages and cart</li>
                <li>Optimised for phones</li>
                <li>Accessible to everyone (WCAG 2.2 AA)</li>
                <li>2 rounds of changes included</li>
                <li>I show you how to manage products</li>
              </ul>
            </fieldset>{" "}
            <fieldset className="ac-s">
              <legend className="lbl">What to add</legend>
              <ul className="ac-ol">
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Menu and product search"
                      data-p="120"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Menu and product search</b>
                      <small>big menu, fast search, filters</small>
                    </span>
                    <span className="ac-pp lbl">+€120</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Advanced product page"
                      data-p="100"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Advanced product page</b>
                      <small>zoom gallery, variants, sizes</small>
                    </span>
                    <span className="ac-pp lbl">+€100</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Slide-out cart"
                      data-p="100"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Slide-out cart</b>
                      <small>
                        opens at the side, with a free-shipping threshold
                      </small>
                    </span>
                    <span className="ac-pp lbl">+€100</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="A page for a collection or campaign"
                      data-p="120"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>A page for a collection or campaign</b>
                      <small>a page just for your sales or launches</small>
                    </span>
                    <span className="ac-pp lbl">+€120</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Sections you can edit"
                      data-p="150"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Sections you can edit</b>
                      <small>
                        change text and images in the Shopify editor
                      </small>
                    </span>
                    <span className="ac-pp lbl">+€150</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Announcement bar and newsletter sign-up"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Announcement bar and newsletter sign-up</b>
                      <small>messages at the top and an email form</small>
                    </span>
                    <span className="ac-pp lbl">+€60</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Maintenance"
                      data-p="0"
                      data-y="100"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Maintenance</b>
                      <small>updates, checks, 1 change a month</small>
                    </span>
                    <span className="ac-pp lbl">+€100/year</span>
                  </label>
                </li>
              </ul>{" "}
              <label className="ac-l">
                Anything else (optional)
                <textarea
                  id="alt"
                  name="altro"
                  rows="5"
                  maxLength="5000"
                  placeholder="Tell me anything else: how you want the store to feel, sites you like, apps you use…"
                />
                <span className="lbl ac-c" aria-hidden="true">
                  <span id="cn">0</span>
                  {" / 5000"}
                </span>
              </label>
            </fieldset>{" "}
            <p className="pk-n2">
              Your Shopify plan stays with you. Apps, payments and shipping
              setup are not included.
            </p>
          </form>{" "}
          <aside className="ac-sm sq" aria-labelledby="sm-h">
            <h2 id="sm-h" className="lbl">
              Your estimate
            </h2>{" "}
            <dl className="ac-r">
              <div>
                <dt>Custom theme (base)</dt>
                <dd>€1,700</dd>
              </div>
              <div id="xp" hidden>
                <dt id="xpt" />
                <dd id="xpp" />
              </div>
            </dl>
            <ul id="ln" className="ac-r" />{" "}
            <p className="ac-tot">
              <span className="lbl">Estimate</span>
              <span className="pk-eur disp" id="tot" aria-live="polite">
                €1,700
              </span>
            </p>
            <p className="lbl pk-yr" id="yr" hidden>
              + Maintenance: €100 a year
            </p>
            <p className="lbl pk-dep">
              {"Deposit 50% to start: "}
              <b id="dep">€850</b>
            </p>{" "}
            <p className="pk-n2">
              Final price confirmed after I’ve seen your store. VAT not applied.
              Shopify plan, domain, apps and other costs of yours are not
              included. The store is handed over after the final payment.
            </p>{" "}
            <button className="btn btn-p sq" form="acf" type="submit">
              {"Send the request "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </button>{" "}
            <p className="pk-n2">
              Opens the contact form with your choices already written in. You
              pay nothing now.
            </p>
          </aside>
        </div>
      </section>{" "}
      <div className="ac-bar sq" aria-hidden="true">
        <span className="lbl">Estimate</span>
        <b className="disp" id="tot2">
          €1,700
        </b>
        <button className="btn btn-p sq" form="acf" type="submit" tabIndex="-1">
          Send
        </button>
      </div>
    </main>
  );
}
