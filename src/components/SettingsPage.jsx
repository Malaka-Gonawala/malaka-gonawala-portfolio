/* Settings page (/impostazioni, /en/settings), look S4 "With preview" (Malaka 12-23).
   Copy: r2-copy-critic.md section 6 with the r2-italian-check.md fixes; theme option "Automatico" / "Auto".
   Buttons carry data-k (setting) and data-v (value); on/off rows are one switch with data-on/data-off; site.js reads and saves them, the head script applies them on every page. */
const S = {
  it: {
    h: "Impostazioni",
    intro:
      "Scegli come vedere il sito. Le scelte restano salvate nel tuo browser, su questo dispositivo.",
    prev: "Anteprima",
    prevP: "Scegli come vedere il sito.",
    prevL: ["/privacy", "Privacy"],
    prevB: ["/contatti", "Contattami"],
    reset: "Ripristina tutto",
    ask: "Vuoi riportare tutte le impostazioni a quelle iniziali? Anche la lingua tornerà quella del tuo browser.",
    yes: "Sì, ripristina",
    no: "Annulla",
    done: "Fatto: impostazioni ripristinate.",
    on: "Sì",
    off: "No",
    items: [
      [
        "theme",
        "Tema",
        "Sfondo scuro o chiaro. Puoi cambiarlo anche dall\u2019icona in alto.",
        [
          ["dark", "Scuro"],
          ["light", "Chiaro"],
          ["auto", "Automatico"],
        ],
      ],
      [
        "lang",
        "Lingua",
        "La lingua delle pagine. Viene ricordata con un piccolo cookie tecnico.",
        [
          ["it", "Italiano"],
          ["en", "English"],
        ],
      ],
      [
        "rm",
        "Riduci movimento",
        "Ferma le animazioni e lo scorrimento automatico.",
      ],
      [
        "z",
        "Dimensione del testo",
        "Ingrandisce tutto il testo del sito.",
        [
          ["0", "Normale"],
          ["1", "Grande"],
          ["2", "Più grande"],
        ],
      ],
      [
        "nocur",
        "Cursore personalizzato",
        "Il cursore rosso del sito. Disattivalo per usare quello normale.",
      ],
      [
        "hc",
        "Contrasto alto",
        "Più contrasto tra testo e sfondo, per leggere meglio.",
      ],
      [
        "ul",
        "Sottolinea i link",
        "Mostra una linea sotto ogni link, così li riconosci subito.",
      ],
      [
        "noegg",
        "Sorprese nascoste",
        "Piccoli messaggi e giochi nascosti nel sito.",
      ],
      [
        "noai",
        "Assistente IA",
        "Mostra o nasconde il pulsante per chiedere all\u2019assistente.",
        [
          ["0", "Mostra"],
          ["1", "Nascondi"],
        ],
      ],
    ],
  },
  en: {
    h: "Settings",
    intro:
      "Choose how the site looks for you. Your choices are saved in your browser, on this device.",
    prev: "Preview",
    prevP: "Choose how the site looks for you.",
    prevL: ["/en/privacy", "Privacy"],
    prevB: ["/en/contact", "Hire me"],
    reset: "Reset all",
    ask: "Put all settings back to how they started? The language will also go back to your browser's.",
    yes: "Yes, reset",
    no: "Cancel",
    done: "Done: settings reset.",
    on: "On",
    off: "Off",
    items: [
      [
        "theme",
        "Theme",
        "Dark or light background. You can also change it from the icon at the top.",
        [
          ["dark", "Dark"],
          ["light", "Light"],
          ["auto", "Auto"],
        ],
      ],
      [
        "lang",
        "Language",
        "The language of the pages. It's remembered with a small technical cookie.",
        [
          ["it", "Italiano"],
          ["en", "English"],
        ],
      ],
      ["rm", "Reduce motion", "Stops animations and automatic scrolling."],
      [
        "z",
        "Text size",
        "Makes all the text on the site bigger.",
        [
          ["0", "Normal"],
          ["1", "Large"],
          ["2", "Larger"],
        ],
      ],
      [
        "nocur",
        "Custom cursor",
        "The site's red cursor. Turn it off to use your normal one.",
      ],
      [
        "hc",
        "High contrast",
        "Sharper colours between text and background, for easier reading.",
      ],
      [
        "ul",
        "Underline links",
        "Shows a line under every link, so you spot them straight away.",
      ],
      [
        "noegg",
        "Hidden surprises",
        "Small hidden messages and tricks around the site.",
      ],
      [
        "noai",
        "AI assistant",
        "Shows or hides the button to ask the assistant.",
        [
          ["0", "Show"],
          ["1", "Hide"],
        ],
      ],
    ],
  },
};
// on/off switch values [on, off]: "no…" settings switch something off, so their "on" is value 0
const yesNo = (k) => (k.startsWith("no") ? ["0", "1"] : ["1", "0"]);

function Settings({ lang }) {
  const t = S[lang];
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap stg" aria-labelledby="h1">
        <div className="page-h">
          <h1 id="h1" className="disp page-t">
            {t.h}
          </h1>
          <p className="lede">{t.intro}</p>
        </div>
        <div className="stg-cols">
          <aside className="stg-pv sq" aria-label={t.prev}>
            <span className="stg-lb">{t.prev}</span>
            <div className="stg-fr sq">
              <div className="stg-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="stg-bd">
                <p>{t.prevP}</p>
                <p>
                  <a href={t.prevL[0]}>{t.prevL[1]}</a>
                </p>
                <a className="btn btn-p sq" href={t.prevB[0]}>
                  <span>{t.prevB[1]}</span>
                </a>
              </div>
            </div>
          </aside>
          <div>
            {t.items.map(([k, label, desc, opts]) => (
              <div className="stg-it" key={k}>
                <span>
                  <span className="stg-lb" id={`stg-${k}`}>
                    {label}
                  </span>
                  <span className="stg-ds">{desc}</span>
                </span>
                {opts ? (
                  <span
                    className="stg-sg"
                    role="group"
                    aria-labelledby={`stg-${k}`}
                  >
                    {opts.map(([v, name]) => (
                      <button
                        key={v}
                        className="sq"
                        type="button"
                        data-k={k}
                        data-v={v}
                        aria-pressed="false"
                      >
                        {name}
                      </button>
                    ))}
                  </span>
                ) : (
                  <button
                    className="stg-sw"
                    type="button"
                    role="switch"
                    aria-checked="false"
                    aria-labelledby={`stg-${k}`}
                    data-k={k}
                    data-on={yesNo(k)[0]}
                    data-off={yesNo(k)[1]}
                  >
                    <span className="sq">
                      <i>
                        <b className="stg-mk" aria-hidden="true" />
                        {t.off}
                      </i>
                      <i>
                        <b className="stg-mk" aria-hidden="true" />
                        {t.on}
                      </i>
                    </span>
                  </button>
                )}
              </div>
            ))}
            <div className="stg-rb">
              <button className="stg-rs sq" type="button" data-a="ask">
                {t.reset}
              </button>
              <div
                className="stg-cf sq"
                role="alertdialog"
                aria-labelledby="stg-ask"
                tabIndex="-1"
                hidden
              >
                <p id="stg-ask">{t.ask}</p>
                <span className="stg-sg">
                  <button className="sq" type="button" data-a="yes">
                    {t.yes}
                  </button>
                  <button className="sq" type="button" data-a="no">
                    {t.no}
                  </button>
                </span>
              </div>
              <p className="stg-st" role="status" data-done={t.done} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
export const SettingsIt = () => <Settings lang="it" />;
export const SettingsEn = () => <Settings lang="en" />;
