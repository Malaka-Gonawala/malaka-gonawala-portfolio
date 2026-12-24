export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap legal legal3" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">Document · Last updated: 25 December 2026</p>
          <h1 id="h1" className="disp page-t">
            Privacy
          </h1>
          <p className="lede">
            Here I explain simply what data this site collects and why.
          </p>
        </div>{" "}
        <div className="lg-cols">
          <nav className="lg-ix" data-spy="" aria-label="On this page">
            <p className="lbl">On this page</p>
            <ol>
              <li>
                <a href="#s01">
                  <span className="lbl">01</span>Who runs this site
                </a>
              </li>
              <li>
                <a href="#s02">
                  <span className="lbl">02</span>A static site
                </a>
              </li>
              <li>
                <a href="#s03">
                  <span className="lbl">03</span>Visit statistics
                </a>
              </li>
              <li>
                <a href="#s04">
                  <span className="lbl">04</span>The contact form
                </a>
              </li>
              <li>
                <a href="#s05">
                  <span className="lbl">05</span>If you email me
                </a>
              </li>
              <li>
                <a href="#s06">
                  <span className="lbl">06</span>Rights and retention
                </a>
              </li>
              <li>
                <a href="#s07">
                  <span className="lbl">07</span>Last updated
                </a>
              </li>
            </ol>
            <span className="lg-prog" aria-hidden="true">
              <i />
            </span>
          </nav>{" "}
          <div className="lg-body">
            <section id="s01" className="lgs rl" aria-labelledby="s01-h">
              <span className="lbl lgs-n" aria-hidden="true">
                01
              </span>
              <div>
                <h2 id="s01-h" className="h3">
                  Who runs this site
                </h2>
                <p>
                  {
                    "This site is run by Malaka Gonawala. For any question about your data, write to me at "
                  }
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  .
                </p>
              </div>
            </section>
            <section id="s02" className="lgs rl" aria-labelledby="s02-h">
              <span className="lbl lgs-n" aria-hidden="true">
                02
              </span>
              <div>
                <h2 id="s02-h" className="h3">
                  A static site
                </h2>
                <p>
                  The site is static: no accounts, no private areas and no
                  database. Pages are shown as they are.
                </p>
                <p>
                  <strong>Site language.</strong>
                  {
                    " On your first visit the site opens in your browser's language, Italian or English. To remember it, the site saves a technical cookie, "
                  }
                  <code>mg-lang</code>
                  {
                    ' (one the site needs to work), which holds only "it" or "en" and lasts one year. It\'s also saved when you switch language with the IT/EN button. The cookie doesn\'t track you and holds no personal data, and I don\'t share it with anyone. If you delete it in your browser settings, the browser picks the language again on your next visit.'
                  }
                </p>
              </div>
            </section>
            <section id="s03" className="lgs rl" aria-labelledby="s03-h">
              <span className="lbl lgs-n" aria-hidden="true">
                03
              </span>
              <div>
                <h2 id="s03-h" className="h3">
                  Visit statistics
                </h2>
                <p>{`To know how many people visit, I use two tools.`}</p>
                <p>
                  <strong>Cloudflare Web Analytics</strong>
                  {` is a tool from Cloudflare, which already hosts the site. It uses no cookies and doesn't follow you across other sites or fingerprint your browser. It records only the page visited, the site you came from, your browser, operating system, device type, country and how fast the page loaded. Your IP address isn't stored for analytics. Only I see the totals, and Cloudflare keeps the data for up to 6 months.`}
                </p>
                <p>
                  <strong>GoatCounter</strong>
                  {` is a privacy-friendly analytics tool. It uses no cookies and does not store your IP address. It only records the page visited, the site you came from, browser and device type, screen size and country.`}
                </p>
              </div>
            </section>
            <section id="s04" className="lgs rl" aria-labelledby="s04-h">
              <span className="lbl lgs-n" aria-hidden="true">
                04
              </span>
              <div>
                <h2 id="s04-h" className="h3">
                  The contact form
                </h2>
                <p>
                  {"The form on the "}
                  <a className="tl" href="/en/contact">
                    Contact
                  </a>
                  {
                    " page goes through Cloudflare. What you write (name, email, your site address, project type and message) reaches me by email. I use it only to reply to you."
                  }
                </p>
              </div>
            </section>
            <section id="s05" className="lgs rl" aria-labelledby="s05-h">
              <span className="lbl lgs-n" aria-hidden="true">
                05
              </span>
              <div>
                <h2 id="s05-h" className="h3">
                  If you email me
                </h2>
                <p>
                  {"If you write to "}
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  , I use your address only to reply.
                </p>
              </div>
            </section>
            <section id="s06" className="lgs rl" aria-labelledby="s06-h">
              <span className="lbl lgs-n" aria-hidden="true">
                06
              </span>
              <div>
                <h2 id="s06-h" className="h3">
                  Rights and retention
                </h2>
                <p>
                  {
                    "I keep messages for up to 12 months, then delete them. You can ask me at any time to see, correct or delete your data by writing to "
                  }
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  .
                </p>
              </div>
            </section>
            <section id="s07" className="lgs rl" aria-labelledby="s07-h">
              <span className="lbl lgs-n" aria-hidden="true">
                07
              </span>
              <div>
                <h2 id="s07-h" className="h3">
                  Last updated
                </h2>
                <p>25 December 2026</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
