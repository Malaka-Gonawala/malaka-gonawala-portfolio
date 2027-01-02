/* "Come funziona": the steps and the notes under them, shown on /pacchetti and on the home page (Release 2), so both always say the same */
export const STEPS = {
  it: [
    "Scegli un pacchetto e scrivimi",
    "Rispondo entro 24 ore",
    "Videochiamata per capire cosa ti serve",
    "Contratto e acconto del 50%, poi inizio",
    "Link di anteprima online entro 48–72 ore: vedi subito il sito prendere forma",
    "Pubblicazione, saldo e consegna completa di dominio, codice e accessi",
  ],
  en: [
    "Pick a package and write to me",
    "I reply within 24 hours",
    "Video call to work out what you need",
    "Contract and 50% deposit, then I start",
    "Live preview link in 48–72 hours, so you see real progress right away",
    "Site online, balance paid, and full handover: domain, code and logins",
  ],
};
/* a note is a string, or [bold start, rest] */
export const NOTES = {
  it: [
    [
      "Piani di manutenzione, facoltativi:",
      " li disdici quando vuoi. Dominio e hosting restano a tuo carico.",
    ],
    [
      "Piano Base, 39 € al mese:",
      " monitoraggio automatico, aggiornamenti di sicurezza, backup e 1 modifica di testi o prezzi al mese.",
    ],
    [
      "Piano Crescita, 79 € al mese:",
      " tutto il Piano Base, ma con un massimo di 3 modifiche al mese, più controllo mensile di velocità e accessibilità e supporto rapido su WhatsApp.",
    ],
    "Dopo le due revisioni incluse, le modifiche extra costano 40 € l'ora.",
    "Pagine in più o altre personalizzazioni? Ne parliamo insieme dopo la tua richiesta.",
  ],
  en: [
    [
      "Care plans, optional:",
      " cancel anytime. Domain and hosting stay with you.",
    ],
    [
      "Essential Care, €39 a month:",
      " uptime monitoring, security updates, backups and 1 content or price update a month.",
    ],
    [
      "Growth Care, €79 a month:",
      " everything in Essential, plus up to 3 content updates a month, monthly speed and accessibility checks, and priority WhatsApp support.",
    ],
    "After the two included rounds, extra changes cost €40 an hour.",
    "Extra pages or other changes? We talk them through after your request.",
  ],
};
export const Steps = ({ lang, className }) => (
  <ol className={className}>
    {STEPS[lang].map((s, i) => (
      <li key={i}>
        <span className="lbl">{String(i + 1).padStart(2, "0")}</span>
        {s}
      </li>
    ))}
  </ol>
);
export const Notes = ({ lang, n = 5 }) => (
  <ul className="pk-add">
    {NOTES[lang].slice(0, n).map((a, i) => (
      <li key={i}>
        {Array.isArray(a) ? (
          <>
            <b>{a[0]}</b>
            {a[1]}
          </>
        ) : (
          a
        )}
      </li>
    ))}
  </ul>
);
