export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap ac" aria-labelledby="h1">
        <div className="sec3">
          <p className="lbl">
            <a className="tl" href="/en/packages">
              Packages
            </a>
            {" / Make my site accessible"}
          </p>
          <h1 id="h1" className="disp page-t">
            What do you want to fix?
          </h1>
          <p className="pk-s">
            Tick what you need: the estimate updates as you choose. I confirm
            the final price after I’ve seen your site.
          </p>
        </div>{" "}
        <div className="ac-g">
          <form
            className="ac-f"
            id="acf"
            action="/en/contact"
            data-k="accessibile"
            data-n="Make my site accessible"
            data-pl="Package"
            data-base="450"
            data-free="3"
            data-w="extra page|extra pages|/year"
          >
            <fieldset className="ac-s">
              <legend className="lbl">Your website</legend>{" "}
              <label className="ac-l">
                Website address
                <input
                  name="sito"
                  type="url"
                  placeholder="https://"
                  autoComplete="url"
                />
              </label>{" "}
              <label className="ac-l">
                How it’s built
                <select name="tipo">
                  <option>I don’t know</option>
                  <option>Hand-coded (HTML, CSS)</option>
                  <option>WordPress</option>
                  <option>Wix, Squarespace or similar</option>
                  <option>Shopify</option>
                </select>
              </label>{" "}
              <div className="ac-l">
                <label htmlFor="pg">How many pages does it have?</label>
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
                    min="1"
                    max="30"
                    defaultValue="3"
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
                <li>Automatic (axe-core) and manual check of every page</li>
                <li>
                  Basic fixes: headings, language, structure, visible focus
                </li>
                <li>Before and after report, in plain English</li>
                <li>2 rounds of changes included</li>
              </ul>
            </fieldset>{" "}
            <fieldset className="ac-s">
              <legend className="lbl">What else to fix</legend>
              <ul className="ac-ol">
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Works with the keyboard alone"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Works with the keyboard alone</b>
                      <small>menus, links, focus order</small>
                    </span>
                    <span className="ac-pp lbl">+€60</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Readable colours and contrast"
                      data-p="40"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Readable colours and contrast</b>
                      <small>text and buttons easy to see</small>
                    </span>
                    <span className="ac-pp lbl">+€40</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Images and links explained to screen readers"
                      data-p="40"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Images and links explained to screen readers</b>
                      <small>alt text and link names</small>
                    </span>
                    <span className="ac-pp lbl">+€40</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Accessible forms and buttons"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Accessible forms and buttons</b>
                      <small>labels and error messages</small>
                    </span>
                    <span className="ac-pp lbl">+€60</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Menus, galleries and pop-ups"
                      data-p="80"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Menus, galleries and pop-ups</b>
                      <small>the interactive parts</small>
                    </span>
                    <span className="ac-pp lbl">+€80</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Videos and animations"
                      data-p="60"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Videos and animations</b>
                      <small>pause and reduced motion</small>
                    </span>
                    <span className="ac-pp lbl">+€60</span>
                  </label>
                </li>
                <li>
                  <label className="ac-o sq">
                    <input
                      type="checkbox"
                      name="o"
                      defaultValue="Screen reader test"
                      data-p="80"
                    />
                    <span className="ac-b" aria-hidden="true" />
                    <span className="ac-x">
                      <b>Screen reader test</b>
                      <small>VoiceOver or NVDA, with written notes</small>
                    </span>
                    <span className="ac-pp lbl">+€80</span>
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
                  placeholder="Tell me anything else: problems you’ve noticed, PDFs, what worries you…"
                />
                <span className="lbl ac-c" aria-hidden="true">
                  <span id="cn">0</span>
                  {" / 5000"}
                </span>
              </label>
            </fieldset>{" "}
            <p className="pk-see">
              <a className="tl" href="/en/packages">
                Want to rebuild the whole site from scratch? See Showcase or
                Full website
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </p>
          </form>{" "}
          <aside className="ac-sm sq" aria-labelledby="sm-h">
            <h2 id="sm-h" className="lbl">
              Your estimate
            </h2>{" "}
            <dl className="ac-r">
              <div>
                <dt>Base (up to 3 pages)</dt>
                <dd>€450</dd>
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
                €450
              </span>
            </p>
            <p className="lbl pk-yr" id="yr" hidden>
              + Maintenance: €100 a year
            </p>
            <p className="lbl pk-dep">
              {"Deposit 50% to start: "}
              <b id="dep">€225</b>
            </p>{" "}
            <p className="pk-n2">
              Final price confirmed after I’ve seen your site. VAT not applied.
              Domain, hosting and other costs of yours are not included. The
              site is handed over after the final payment.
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
          €450
        </b>
        <button className="btn btn-p sq" form="acf" type="submit" tabIndex="-1">
          Send
        </button>
      </div>
    </main>
  );
}
