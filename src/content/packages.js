/* The packages as /pacchetti and the home cards show them (name, "a partire da" price, included line).
   Project pages and the AI assistant (src/chat.js) read them, and tests/packages-sync.cjs checks that the built /pacchetti and home pages still say the same. */
export const PACKAGES = {
  vetrina: {
    it: [
      "Sito vetrina",
      "400\u00a0€",
      "1 pagina · 2 revisioni · pronto in 2–3 settimane",
    ],
    en: [
      "Showcase site",
      "€400",
      "1 page · 2 rounds of changes · ready in 2–3 weeks",
    ],
  },
  completo: {
    it: [
      "Sito completo",
      "800\u00a0€",
      "Fino a 5 pagine · 2 revisioni · pronto in 1–1,5 mesi",
    ],
    en: [
      "Full website",
      "€800",
      "Up to 5 pages · 2 rounds of changes · ready in 1–1.5 months",
    ],
  },
  shopify: {
    it: [
      "Negozio Shopify",
      "1.000\u00a0€",
      "Il tuo negozio ridisegnato · 2 revisioni · pronto in 2–2,5 mesi",
    ],
    en: [
      "Shopify store",
      "€1,000",
      "Your store redesigned · 2 rounds of changes · ready in 2–2.5 months",
    ],
  },
  accessibile: {
    it: [
      "Rendi accessibile il tuo sito",
      "300\u00a0€",
      "Fino a 3 pagine · controllo e correzioni · tempi in base ai problemi da correggere",
    ],
    en: [
      "Make your site accessible",
      "€300",
      "Up to 3 pages · check and fixes · timing depends on the problems",
    ],
  },
};
