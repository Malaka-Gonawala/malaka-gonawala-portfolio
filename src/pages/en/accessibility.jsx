export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap legal legal3" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">Document · Last updated: 1 January 2027</p>
          <h1 id="h1" className="disp page-t">
            Accessibility
          </h1>
          <p className="lede">
            I want everyone to be able to use this site. Here I say what I
            checked and what I haven't.
          </p>
        </div>{" "}
        <div className="lg-cols">
          <nav className="lg-ix" data-spy="" aria-label="On this page">
            <p className="lbl">On this page</p>
            <ol>
              <li>
                <a href="#s01">
                  <span className="lbl">01</span>My goal
                </a>
              </li>
              <li>
                <a href="#s02">
                  <span className="lbl">02</span>What I checked
                </a>
              </li>
              <li>
                <a href="#s03">
                  <span className="lbl">03</span>What I haven't done yet
                </a>
              </li>
              <li>
                <a href="#s04">
                  <span className="lbl">04</span>Known limits
                </a>
              </li>
              <li>
                <a href="#s05">
                  <span className="lbl">05</span>Last updated
                </a>
              </li>
              <li>
                <a href="#s06">
                  <span className="lbl">06</span>Tell me if something gets in
                  your way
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
                  My goal
                </h2>
                <p>
                  I want the site to work on any device and with a keyboard
                  alone. The goal is to follow WCAG 2.2 level AA. It is a goal,
                  not a certification.
                </p>
              </div>
            </section>
            <section id="s02" className="lgs rl" aria-labelledby="s02-h">
              <span className="lbl lgs-n" aria-hidden="true">
                02
              </span>
              <div>
                <h2 id="s02-h" className="h3">
                  What I checked
                </h2>
                <p>
                  <b>Lighthouse.</b>
                  {" I ran Lighthouse's accessibility check."}
                </p>
                <p>
                  <b>Contrast.</b>
                  {" I checked colour contrast in the light and dark themes."}
                </p>
                <p>
                  <b>Keyboard.</b>
                  {
                    " I tried using the whole site with the keyboard only, using Tab."
                  }
                </p>
                <p>
                  <b>Motion.</b>
                  {
                    ' The site uses animation: a loading screen, page transitions, a custom cursor and a background that reacts to the pointer. If your device has "reduce motion" turned on, I switch all of it off and the page stays still.'
                  }
                </p>
                <p>
                  <b>Settings.</b>
                  {
                    " You can make the text larger, raise the contrast, underline links and stop the animations on the "
                  }
                  <a className="tl" href="/en/settings">
                    Settings
                  </a>
                  {" page."}
                </p>
              </div>
            </section>
            <section id="s03" className="lgs rl" aria-labelledby="s03-h">
              <span className="lbl lgs-n" aria-hidden="true">
                03
              </span>
              <div>
                <h2 id="s03-h" className="h3">
                  What I haven't done yet
                </h2>
                <p>I haven't done a full WCAG audit yet.</p>
                <p>I haven't tested the site with a screen reader yet.</p>
              </div>
            </section>
            <section id="s04" className="lgs rl" aria-labelledby="s04-h">
              <span className="lbl lgs-n" aria-hidden="true">
                04
              </span>
              <div>
                <h2 id="s04-h" className="h3">
                  Known limits
                </h2>
                <p>
                  Some Lab demos and project websites are external pages or
                  older work, so they may not be as accessible as the rest of
                  the site.
                </p>
              </div>
            </section>
            <section id="s05" className="lgs rl" aria-labelledby="s05-h">
              <span className="lbl lgs-n" aria-hidden="true">
                05
              </span>
              <div>
                <h2 id="s05-h" className="h3">
                  Last updated
                </h2>
                <p>1 January 2027</p>
              </div>
            </section>
            <section
              id="s06"
              className="lgs rl lgs-cta"
              aria-labelledby="s06-h"
            >
              <span className="lbl lgs-n" aria-hidden="true">
                06
              </span>
              <div>
                <h2 id="s06-h" className="h3">
                  Tell me if something gets in your way
                </h2>
                <p>
                  {"If something doesn't work for you, write to "}
                  <a className="tl" href="mailto:malaka@malakagonawala.dev">
                    malaka@
                    <wbr />
                    malakagonawala.dev
                  </a>
                  {
                    " with the page and what happened. I reply within 24 hours and fix it as soon as I can."
                  }
                </p>
                <a
                  className="btn btn-p sq"
                  href="mailto:malaka@malakagonawala.dev"
                >
                  Write to me
                </a>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
