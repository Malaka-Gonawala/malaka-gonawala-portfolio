/* The packages as /pacchetti and the home cards show them (name, "a partire da" price, included line).
   Project pages and the AI assistant (src/chat.js) read them, and tests/packages-sync.cjs checks that the built /pacchetti and home pages still say the same. */
export const PACKAGES = {
  vetrina: {
    it: [
      "Sito vetrina express",
      "450\u00a0€",
      "1 pagina · testi inclusi · 2 revisioni · pronto in 5–7 giorni",
    ],
    en: [
      "Express showcase",
      "€450",
      "1 page · copywriting included · 2 rounds of changes · ready in 5–7 days",
    ],
  },
  completo: {
    it: [
      "Sito aziendale completo",
      "900\u00a0€",
      "Fino a 5 pagine · testi inclusi · 2 revisioni · pronto in 2 settimane",
    ],
    en: [
      "Complete business site",
      "€900",
      "Up to 5 pages · copywriting included · 2 rounds of changes · ready in 2 weeks",
    ],
  },
  shopify: {
    it: [
      "Restyling negozio Shopify",
      "1.200\u00a0€",
      "Negozio ricostruito per smartphone · 2 revisioni · pronto in 3–4 settimane",
    ],
    en: [
      "Shopify store redesign",
      "€1,200",
      "Mobile-first store rebuild · 2 rounds of changes · ready in 3–4 weeks",
    ],
  },
  accessibile: {
    it: [
      "Accessibilità e velocità",
      "350\u00a0€",
      "Fino a 3 pagine · correzioni per contrasto, tastiera e lettore di schermo · pronto in 5 giorni",
    ],
    en: [
      "Accessibility & speed fix",
      "€350",
      "Up to 3 pages · full contrast, keyboard and screen-reader fixes · ready in 5 days",
    ],
  },
};
