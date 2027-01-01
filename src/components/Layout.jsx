import { HEAD_JS, LOADER_CSS, LOADER_JS, PT_JS } from "./inline.js";
import { PROJECTS as OTHERS } from "../content/projects.js";

const SITE = "https://malakagonawala.dev";
const GH = "https://github.com/Malaka-Gonawala";
const LI = "https://www.linkedin.com/in/malaka-gonawala-a923813a6/";
const IG = "https://www.instagram.com/malaka_gonawala/";
const MAIL = "malaka@malakagonawala.dev";

/* the hint line about the time machine in the home footer (double click on the logo, src/client/time.js) */
export const REWIND = true;

const T = {
  it: {
    skip: "Salta al contenuto",
    other: "en",
    switchTo: "Passa all'inglese",
    theme: "Cambia tema",
    hire: "Contattami",
    langName: "English",
    close: "Chiudi",
    main: "Principale",
    work: "Lavori selezionati",
    nav: [
      ["/#lavori", "Lavori"],
      ["/lab", "Lab"],
      ["/chi-sono", "Chi sono"],
      ["/curriculum", "Curriculum"],
      ["/pacchetti", "Pacchetti"],
    ],
    projects: "/lavori/",
    contact: "/contatti",
    contactName: "Contatti",
    faq: ["/faq", "FAQ"],
    newTab: " (si apre in una nuova scheda)",
    footer: "Piè di pagina",
    write: "Scrivimi",
    idea: "Hai un'idea? Costruiamola ",
    together: "insieme.\u00a0",
    reach: "Altri contatti",
    settings: ["/impostazioni", "Impostazioni"],
    legal: [
      ["/privacy", "Privacy"],
      ["/accessibilita", "Accessibilità"],
      ["/chi-sono#impegno", "Il mio impegno"],
    ],
    top: "Torna su ↑",
    rewind: "Il sito ha una macchina del tempo: doppio clic sul logo.",
    locale: "it_IT",
  },
  en: {
    skip: "Skip to content",
    other: "it",
    switchTo: "Switch to Italian",
    theme: "Switch theme",
    hire: "Hire me",
    langName: "Italiano",
    close: "Close",
    main: "Main",
    work: "Selected work",
    nav: [
      ["/en/#lavori", "Work"],
      ["/en/lab", "Lab"],
      ["/en/about", "About"],
      ["/en/resume", "Resume"],
      ["/en/packages", "Packages"],
    ],
    projects: "/en/work/",
    contact: "/en/contact",
    contactName: "Contact",
    faq: ["/en/faq", "FAQ"],
    newTab: " (opens in a new tab)",
    footer: "Footer",
    write: "Write to me",
    idea: "Got an idea? Let's build it ",
    together: "together.\u00a0",
    reach: "Other ways to reach me",
    settings: ["/en/settings", "Settings"],
    legal: [
      ["/en/privacy", "Privacy"],
      ["/en/accessibility", "Accessibility"],
      ["/en/about#commitment", "My commitment"],
    ],
    top: "Back to top ↑",
    rewind: "This site has a time machine: double-click the logo.",
    locale: "en_GB",
  },
};
const NAV_KEYS = [
  "work",
  "lab",
  "about",
  "resume",
  "packages",
  "contact",
  "faq",
];
const PROJECTS = ["Bendata", ...OTHERS.map((p) => p.name)];
const SLUGS = ["bendata", ...OTHERS.map((p) => p.slug)];
const home = (lang) => (lang === "it" ? "/" : "/en/");
const n2 = (i) => String(i + 1).padStart(2, "0");
/* one page numbering everywhere (Malaka 12-22): 00 privacy/accessibility, 01 home, 02 work ... 07 contact, 08 faq (12-24) */
const pn = (i) => String(i + 2).padStart(2, "0");

const Logo = ({ lang }) => (
  <a className="logo" href={home(lang)} aria-label="Malaka Gonawala, home">
    <img src="/mark-dark.svg" alt="" width="56" height="56" className="lg-d" />
    <img src="/mark-light.svg" alt="" width="56" height="56" className="lg-l" />
  </a>
);

const MenuIcon = () => (
  <span className="mn-bi" aria-hidden="true">
    <i />
    <i />
    <b />
  </span>
);

const Arrow = ({ d }) => (
  <span className="ar" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  </span>
);

const Contacts = ({ t, more = [], ...props }) => (
  <ul {...props}>
    {[[GH, "GitHub"], [LI, "LinkedIn"], ...more].map(([href, name]) => (
      <li key={name}>
        <a href={href} target="_blank" rel="noopener">
          {name} <Arrow d="M7 17 17 7M9 7h8v8" />
          <span className="sr">{t.newTab}</span>
        </a>
      </li>
    ))}
    <li>
      <a href={`mailto:${MAIL}`}>
        malaka@
        <wbr />
        malakagonawala.dev
      </a>
    </li>
  </ul>
);

/* "Contattami" buttons open the contact chat; picking a package there is optional */
function Hire({ t, here, ...props }) {
  return (
    <a {...props} href={t.contact} aria-current={here ? "page" : undefined} />
  );
}

function Header({ lang, page, alt, label }) {
  const t = T[lang];
  return (
    <header className="hd">
      <Logo lang={lang} />
      {label && (
        <p className="hd-w lbl" aria-hidden="true">
          <span>{label[0]}</span> {label[1]}
        </p>
      )}
      <div className="tools">
        <a className="tool sq" href={alt} lang={t.other} hrefLang={t.other}>
          <span aria-hidden="true">{t.other.toUpperCase()}</span>
          <span className="sr">{t.switchTo}</span>
        </a>
        <button
          className="tool sq"
          type="button"
          data-theme-toggle=""
          aria-label={t.theme}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="ic sm">
            <mask id="sm-k">
              <rect width="24" height="24" fill="#fff" />
              <circle className="sm-m" cx="20" cy="4" r="7" fill="#000" />
            </mask>
            <circle
              className="sm-c"
              cx="12"
              cy="12"
              r="5"
              fill="currentColor"
              mask="url(#sm-k)"
            />
            <g
              className="sm-r"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4" />
            </g>
          </svg>
        </button>
        <Hire t={t} here={page === "contact"} className="btn btn-p sq hire">
          <span className="hire-l">{t.hire}</span>
          <span className="hire-s">{t.write}</span>
        </Hire>
        <button
          className="mn-b sq"
          type="button"
          aria-haspopup="dialog"
          aria-controls="mn"
          aria-label="Menu"
        >
          <span className="mn-bl">Menu</span>
          <MenuIcon />
        </button>
      </div>
      <noscript>
        <style>{".mn-b,[data-theme-toggle],.ct3-bar{display:none}"}</style>
        <nav className="ns-nav" aria-label={t.main}>
          <ul>
            {t.nav.map(([href, name]) => (
              <li key={href}>
                <a href={href}>{name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </noscript>
    </header>
  );
}

function Menu({ lang, page, alt }) {
  const t = T[lang];
  return (
    <dialog className="mn" id="mn" aria-label="Menu">
      <div className="mn-in">
        <div className="mn-top">
          <Logo lang={lang} />
          <button className="mn-b mn-x sq" type="button" aria-label={t.close}>
            <span className="mn-bl">{t.close}</span>
            <MenuIcon />
          </button>
        </div>
        <nav className="mn-nav" aria-label={t.main}>
          <ul>
            {[...t.nav, [t.contact, t.contactName], t.faq].map(
              ([href, name], i) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={NAV_KEYS[i] === page ? "page" : undefined}
                  >
                    <span className="n">{pn(i)}</span>
                    <span className="mn-t">{name}</span>
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="mn-side">
          <a className="mn-lk" href={t.settings[0]}>
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 7h18M3 17h18" />
                <path d="M9 4v6M15 14v6" strokeWidth="3" />
              </svg>
              <span>{t.settings[1]}</span>
            </i>
            <span aria-hidden="true">→</span>
          </a>
          <p className="lbl">{t.work}</p>
          <ul className="mn-pj">
            {PROJECTS.map((name, i) => (
              <li key={name}>
                <a href={t.projects + SLUGS[i]}>
                  <span className="n">{n2(i)}</span>
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <Contacts t={t} className="mn-ct" />
          <p className="mn-act">
            <Hire t={t} className="btn btn-p sq">
              {t.hire}
            </Hire>
            <a
              className="btn btn-q sq"
              href={alt}
              lang={t.other}
              hrefLang={t.other}
            >
              {t.langName}
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}

function Footer({ lang, page, alt }) {
  const t = T[lang];
  return (
    <footer className="ft" aria-label={t.footer}>
      <div className="wrap ft-in">
        <Hire t={t} className="ft-cta">
          <span className="lbl">{t.write}</span>
          <span className="ft-line ch">
            {t.idea}
            <span className="nw">
              {t.together}
              <span className="ft-go">
                <span className="ft-disc" aria-hidden="true" />
                <Arrow d="M4 12h15m-6-6 6 6-6 6" />
              </span>
            </span>
          </span>
        </Hire>
        <div className="ft-grid">
          <ul className="ft-col">
            {[...t.nav, [t.contact, t.contactName], t.faq].map(
              ([href, name], i) => (
                <li key={href}>
                  <a href={href}>
                    <span className="n">{pn(i)}</span>
                    {name}
                  </a>
                </li>
              ),
            )}
          </ul>
          <Contacts
            t={t}
            more={[[IG, "Instagram"]]}
            className="ft-col"
            aria-label={t.reach}
          />
          <ul className="ft-col">
            {[t.settings, ...t.legal].map(([href, name]) => (
              <li key={href}>
                <a href={href}>{name}</a>
              </li>
            ))}
            <li>
              <a href={alt} lang={t.other}>
                {t.other.toUpperCase()} <span className="sr">{t.switchTo}</span>
              </a>
            </li>
          </ul>
          <div className="ft-col ft-end">
            <a className="btn btn-q sq" href="#top">
              {t.top}
            </a>
          </div>
        </div>
        <p className="ft-sig disp" aria-hidden="true">
          {["Malaka", "Gonawala"].map((w) => (
            <span className="sl" key={w}>
              {[1, 2, 3].map((i) => (
                <span className={"b b" + i} key={i}>
                  {w}
                </span>
              ))}
            </span>
          ))}
        </p>
        {REWIND && page === "home" && (
          <p className="lbl ft-c tm-hint">{t.rewind}</p>
        )}
        <p className="lbl ft-c">© 2027 Malaka Gonawala</p>
      </div>
    </footer>
  );
}

/* One full HTML document per route. `assets` are the bundle's CSS and JS from the client build. */
export default function Layout({ route, assets, children }) {
  const { lang, path, alt, title, desc, page, label, noindex } = route;
  const t = T[lang];
  const [it, en] = lang === "it" ? [path, alt] : [alt, path];
  return (
    <html lang={lang} data-theme="dark">
      <head>
        <meta charSet="utf-8" />
        {/* GitHub Pages serves only the root 404.html, so a missing /en/ page goes to the English one */}
        {path === "/404" && (
          <script
            dangerouslySetInnerHTML={{
              __html:
                'if(/^\\/en\\//.test(location.pathname))location.replace("/en/404")',
            }}
          />
        )}
        <title>{title}</title>
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Malaka Gonawala" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        {!noindex && <meta property="og:url" content={SITE + path} />}
        <meta property="og:image" content={`${SITE}/img/og-${lang}.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content={t.locale} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="claude:search" content={desc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={desc} />
        <meta name="color-scheme" content="dark light" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {page === "home" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Malaka Gonawala",
                url: SITE + path,
                jobTitle:
                  lang === "it"
                    ? "Sviluppatore front-end"
                    : "Front-end developer",
                image: SITE + "/img/portrait.jpg",
                sameAs: [GH, LI],
              }),
            }}
          />
        )}
        <link
          rel="preload"
          href="/fonts/f0.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="/fonts/f1.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        {["jb", "dn4", "dn5", "dn6"].map((f) => (
          <link
            key={f}
            rel="preload"
            href={`/fonts/${f}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin=""
          />
        ))}
        {noindex ? (
          <meta name="robots" content="noindex" />
        ) : (
          <>
            <link rel="canonical" href={SITE + path} />
            <link rel="alternate" hrefLang="it" href={SITE + it} />
            <link rel="alternate" hrefLang="en" href={SITE + en} />
            <link rel="alternate" hrefLang="x-default" href={SITE + it} />
          </>
        )}
        <script dangerouslySetInnerHTML={{ __html: HEAD_JS }} />
        {assets.css.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        {assets.preload.map((href) => (
          <link key={href} rel="modulepreload" href={href} />
        ))}
        <script type="module" src={assets.js} />
        {/* GoatCounter: cookieless visitor count (S18-approved), loaded on the live domain only */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'if(location.hostname=="malakagonawala.dev"){var s=document.createElement("script");s.async=1;s.src="https://gc.zgo.at/count.js";s.dataset.goatcounter="https://malakagonawala.goatcounter.com/count";document.head.append(s)}',
          }}
        />
      </head>
      <body data-page={page}>
        <a className="skip" href="#main">
          {t.skip}
        </a>
        <style dangerouslySetInnerHTML={{ __html: LOADER_CSS }} />
        <div className="lx" aria-hidden="true" />
        <script dangerouslySetInnerHTML={{ __html: LOADER_JS }} />
        <Header lang={lang} page={page} alt={alt} label={label} />
        <Menu lang={lang} page={page} alt={alt} />
        <div
          className="pt"
          aria-hidden="true"
          data-n={
            label?.[0] ??
            { home: "01", contact: pn(T[lang].nav.length) }[page] ??
            "00"
          }
        />
        <script dangerouslySetInnerHTML={{ __html: PT_JS }} />
        <canvas className="bgc" aria-hidden="true" />
        <div className="mc" popover="manual" aria-hidden="true">
          <span className="cur-r" />
          <span className="cur-d" />
          <span className="cur-t" />
        </div>
        <div className="sb" aria-hidden="true">
          <span className="sb-t" />
        </div>
        {children}
        <Footer lang={lang} page={page} alt={alt} />
      </body>
    </html>
  );
}
