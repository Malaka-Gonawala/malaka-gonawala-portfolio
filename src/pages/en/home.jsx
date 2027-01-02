import { CopyMail } from "../../components/CopyMail.jsx";
import { Faq6, How, Trust } from "../../components/HomeMore.jsx";
import { HomeWork } from "../../components/HomeWork.jsx";
export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="hero wrap" aria-labelledby="h1">
        <p className="lbl hero-role rl">Websites for businesses · Milan</p>{" "}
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
        <p className="hero-price">
          Websites from <b>€450</b> · made for the phone
        </p>{" "}
        <div className="hero-foot">
          <p className="lede">
            I build and refresh websites for restaurants, barbers and shops, so
            your customers find you, see your services and get in touch.
          </p>{" "}
          <div className="ctas">
            <a className="btn btn-p sq" href="/en/contact">
              {"Request a quote "}
              <span className="ar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <a className="btn btn-q sq" href="/en/packages">
              See the prices
            </a>
          </div>
        </div>
        <Trust lang="en" />
      </section>{" "}
      <section className="work3 work5" id="lavori" aria-labelledby="work-h">
        <HomeWork lang="en" />{" "}
        <figure className="wx-pv" aria-hidden="true">
          <img
            src="/img/forvalue-d-640.webp"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <p className="wrap ox">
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
        </p>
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
            You know what you pay before I start. Every new site includes
            copywriting based on a 15-minute call, mobile-first design and basic
            SEO setup.
          </p>
          <ol className="pkm-g">
            <li>
              <a className="pkm-c sq" href="/en/packages#vetrina">
                <span className="lbl">01</span>
                <b className="pkm-n">Express showcase</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€450</span>
                <span className="pkm-m">
                  1 page · copywriting included · 2 rounds of changes · ready in
                  5–7 days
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
                <b className="pkm-n">Complete business site</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€900</span>
                <span className="pkm-m">
                  Up to 5 pages · copywriting included · 2 rounds of changes ·
                  ready in 2 weeks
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
                <b className="pkm-n">Shopify store redesign</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€1,200</span>
                <span className="pkm-m">
                  Mobile-first store rebuild · 2 rounds of changes · ready in
                  3–4 weeks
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
                <b className="pkm-n">Accessibility & speed fix</b>
                <span className="lbl pk-from">from</span>
                <span className="pkm-p disp">€350</span>
                <span className="pkm-m">
                  Up to 3 pages · full contrast, keyboard and screen-reader
                  fixes · ready in 5 days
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
      <How lang="en" />
      <Faq6 lang="en" />
      <section className="abm wrap" aria-labelledby="about-h">
        <div className="sec3">
          <h2 id="about-h" className="h2 ch">
            About
          </h2>
        </div>{" "}
        <div className="abm-g">
          <img
            className="abm-ph"
            data-cursor="view"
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
              I'm Malaka Gonawala, a website developer. I build websites for
              restaurants, barbers and small shops.
            </p>
            <dl className="cv3-dl">
              <div className="cvr">
                <dt className="lbl">I reply myself</dt>
                <dd>One contact, not an agency.</dd>
              </div>
              <div className="cvr">
                <dt className="lbl">Price in writing</dt>
                <dd>You know it before we start.</dd>
              </div>
              <div className="cvr">
                <dt className="lbl">The site stays yours</dt>
                <dd>With the files and logins.</dd>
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
          <p className="lbl">I reply within 24 hours</p>
        </div>{" "}
        <div className="cpm-r">
          <a className="mail disp" href="mailto:malaka@malakagonawala.dev">
            <span className="roll" data-t="malaka@malakagonawala.dev">
              malaka@
              <wbr />
              malakagonawala.dev
            </span>
          </a>
          <CopyMail lang="en" />
        </div>
        <p className="ct3-row">
          <a className="btn btn-p btn-xl sq" href="/en/contact">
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
