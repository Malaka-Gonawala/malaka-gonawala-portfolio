/* "Come funziona": the steps and the notes under them, shown on /pacchetti and on the home page (Release 2), so both always say the same */
export const STEPS = {
  it: [
    "Scegli un pacchetto e scrivimi",
    "Rispondo entro 24 ore",
    "Videochiamata per capire cosa ti serve",
    "Contratto e acconto del 50%, poi inizio",
    "Una videochiamata a settimana sui progressi",
    "Sito online, saldo e consegna di tutto: dominio, codice e accessi",
  ],
  en: [
    "Pick a package and write to me",
    "I reply within 24 hours",
    "Video call to work out what you need",
    "Contract and 50% deposit, then I start",
    "A weekly video call on progress",
    "Site online, balance paid, and everything handed over: domain, code and logins",
  ],
};
/* a note is a string, or [bold start, rest] */
export const NOTES = {
  it: [
    [
      "Manutenzione, facoltativa:",
      " 100 € all'anno. Aggiornamenti, controlli e una piccola modifica ai contenuti al mese. Dominio e hosting restano a tuo carico.",
    ],
    "Dopo le due revisioni incluse, le modifiche costano 30 € l'ora.",
    "Pagine in più o altre personalizzazioni? Ne parliamo insieme dopo la tua richiesta.",
  ],
  en: [
    [
      "Maintenance, optional:",
      " €100 a year. Updates, checks and one small content change a month. Domain and hosting stay with you.",
    ],
    "After the two included rounds, changes cost €30 an hour.",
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
export const Notes = ({ lang, n = 3 }) => (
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
