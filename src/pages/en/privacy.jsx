export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap legal legal3" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">Document · Last updated: 1 January 2027</p>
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
                  <span className="lbl">02</span>How the site works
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
                  <span className="lbl">05</span>The AI assistant
                </a>
              </li>
              <li>
                <a href="#s06">
                  <span className="lbl">06</span>If you email me
                </a>
              </li>
              <li>
                <a href="#s07">
                  <span className="lbl">07</span>Rights and retention
                </a>
              </li>
              <li>
                <a href="#s08">
                  <span className="lbl">08</span>Last updated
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
                  How the site works
                </h2>
                <p>{`You don't need to sign up or create an account to visit the site.`}</p>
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
                <p>
                  <strong>Your settings.</strong>
                  {` The light or dark theme and the choices you make on the `}
                  <a className="tl" href="/en/settings">
                    Settings
                  </a>
                  {` page are saved in your browser, on this device. They aren't sent to me. You can delete them with "Reset all" on the same page.`}
                </p>
                <p>
                  <strong>The old site.</strong>
                  {` If you open the old site from the logo, the page you were on stays in your browser tab, so you return to the same spot. It isn't sent to anyone. It's normally deleted when you close the tab.`}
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
                  {` is a tool from Cloudflare, which already hosts the site. It uses no cookies and doesn't follow you across other sites or fingerprint your browser. It records only the page visited, the site you came from, your browser, operating system, device type, country, and how fast and stable the page is (loading time, response time to clicks, elements moving). Your IP address isn't stored for analytics. Cloudflare keeps the data for up to 6 months. Of that data I keep only daily totals (visits, pages, referring sites, countries and devices), with no time limit: only I can see them, and they don't show who visited the site.`}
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
                    " page goes through Cloudflare. What you write (name, email, your site address, project type and message) reaches me by email. I use it only to reply to you and to prevent spam. Until you send the message, your answers stay in your browser tab, so they're still there if you change language or page. They're normally deleted when you close the tab."
                  }
                </p>
                <p>
                  {`To prevent spam, you get a 6-digit confirmation code by email before the message is sent. Resend, a US company, sends it: to do so it receives your email address, and it keeps the email with the code for 30 days. Your message doesn't go through Resend.`}
                </p>
                <p>
                  {`I accept at most 3 messages in 7 days from each email address, and there's also a limit on how many codes you can ask for. To count them, a small database keeps two identifiers, one made from your email address and one from your IP address, but not the addresses themselves. Identifiers linked to codes are deleted within 2 days, those linked to sent messages within 8.`}
                </p>
              </div>
            </section>
            <section id="s05" className="lgs rl" aria-labelledby="s05-h">
              <span className="lbl lgs-n" aria-hidden="true">
                05
              </span>
              <div>
                <h2 id="s05-h" className="h3">
                  The AI assistant
                </h2>
                {/* Groq paragraph: version A (Zero Data Retention on in Groq). If it stays off, use version B from plan/release2/chat-groq/s34-privacy-page.md */}
                <p>{`If you use the assistant, your messages are sent to Groq, the US company that runs the AI, to get the answer. I've turned on the option that stops Groq from keeping the messages, and I don't save them either. To prevent abuse there's a daily limit on questions: to count them I use a temporary code, made from your IP address and browser, that changes every day. Your IP address isn't saved. Don't type personal or confidential information in the chat.`}</p>
                <p>{`A small database keeps the temporary code and the number of questions. Codes from earlier days are deleted automatically every day. To see whether the assistant works well, I also keep a daily count of questions by language, site page and result: answered, off topic, limit reached or error. The count contains neither the code nor what you write, and I keep it for 12 months.`}</p>
                <p>
                  {`The conversation stays in your browser tab, so it's still there when you change page. It's normally deleted when you close the tab. If you don't want to use the assistant, you can hide it in `}
                  <a className="tl" href="/en/settings">
                    Settings
                  </a>
                  {`.`}
                </p>
              </div>
            </section>
            <section id="s06" className="lgs rl" aria-labelledby="s06-h">
              <span className="lbl lgs-n" aria-hidden="true">
                06
              </span>
              <div>
                <h2 id="s06-h" className="h3">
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
            <section id="s07" className="lgs rl" aria-labelledby="s07-h">
              <span className="lbl lgs-n" aria-hidden="true">
                07
              </span>
              <div>
                <h2 id="s07-h" className="h3">
                  Rights and retention
                </h2>
                <p>
                  {
                    "I keep emails and contact form messages for up to 12 months, then delete them. You can ask me at any time to see, correct or delete your data by writing to "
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
            <section id="s08" className="lgs rl" aria-labelledby="s08-h">
              <span className="lbl lgs-n" aria-hidden="true">
                08
              </span>
              <div>
                <h2 id="s08-h" className="h3">
                  Last updated
                </h2>
                <p>1 January 2027</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
