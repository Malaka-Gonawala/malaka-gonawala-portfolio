import ADDED from "./added.json" with { type: "json" };
import ORDER from "./order.json" with { type: "json" };

/* Project pages other than Bendata. Copy approved by Malaka 2026-11-08 (plan/phase5/*-page.md), links 2026-11-09 (links.md).
   shots: [file, width, height, IT label, EN label]; phone shots first, like the Bendata page. */
export const SIZE = {
  "forvalue-d1": [1280, 800],
  "forvalue-d2": [1280, 800],
  "forvalue-d3": [1280, 800],
  "forvalue-p1": [780, 1688],
  "forvalue-p2": [780, 1688],
  "fortheroot-d1": [1280, 800],
  "fortheroot-d2": [1280, 800],
  "fortheroot-d3": [1280, 800],
  "fortheroot-p1": [780, 1688],
  "fortheroot-p2": [780, 1688],
  "holo-d1": [1280, 800],
  "holo-d2": [1280, 800],
  "holo-d3": [1280, 800],
  "holo-p1": [780, 1688],
  "holo-p2": [780, 1688],
  "shitos-d1": [1280, 800],
  "shitos-d2": [1280, 800],
  "shitos-p1": [780, 1688],
  "shitos-p2": [780, 1688],
  "antigravity-d1": [1280, 800],
  "antigravity-d2": [1280, 800],
  "antigravity-d3": [1280, 800],
  "antigravity-p1": [780, 1688],
  "antigravity-p2": [780, 1688],
};

const CAV = "https://malaka-gonawala.github.io/Cavalleria_su_due_ruote/";

export const PROJECTS = [
  {
    slug: "shitos-barber",
    pkg: "vetrina",
    name: "Shitos Barber",
    shots: [
      ["shitos-p1", "Listino", "Prices"],
      ["shitos-p2", "Galleria", "Gallery"],
      ["shitos-d1", "Listino", "Prices"],
      ["shitos-d2", "Galleria", "Gallery"],
    ],
    live: "https://shitosbarber.netlify.app",
    it: {
      kick: "Progetto per un cliente",
      pitch:
        "I clienti vedono prezzi e foto, trovano le due sedi sulla mappa e scrivono su WhatsApp: un sito di una sola pagina per una barberia di Milano.",
      chaps: [
        ["Contesto", "Progetto per un cliente, in italiano."],
        [
          "Il mio ruolo",
          "Il mio primo progetto per un cliente. Il cliente mi ha mandato la sua pagina Instagram, i prezzi e i contenuti. Ho creato la palette colori studiando i video della sua pagina, ho inserito nel sito alcuni video presi dalla sua pagina e ho diretto Google Antigravity (uno strumento di programmazione con IA) per costruire il sito in una sola pagina.",
        ],
        [
          "Cosa c'è nella pagina",
          "Una breve schermata di caricamento con il logo, il listino prezzi, una galleria fotografica con visualizzatore, la mappa delle due sedi, gli orari e un link a WhatsApp.",
        ],
      ],
      stack:
        "HTML, CSS e JavaScript, senza framework. Mappa interattiva con Leaflet e OpenStreetMap. Ospitato su Netlify.",
    },
    en: {
      kick: "Client project",
      pitch:
        "Customers see prices and photos, find both shops on the map and write on WhatsApp: a one-page website for a barbershop in Milan.",
      chaps: [
        ["Context", "Client project, in Italian."],
        [
          "My role",
          "My first client project. The client sent me his Instagram page, prices and content. I built the colour palette by studying the videos on his page, put videos from it into the site, and directed Google Antigravity (an AI coding tool) to build the one-page site.",
        ],
        [
          "What's on the page",
          "A short logo loader, the price list, a photo gallery with a viewer, a map of both shops, opening hours and a WhatsApp link.",
        ],
      ],
      stack:
        "HTML, CSS and JavaScript, no framework. Interactive map with Leaflet and OpenStreetMap. Hosted on Netlify.",
    },
  },
  {
    slug: "holo-service",
    pkg: "vetrina",
    name: "Holo Service",
    shots: [
      ["holo-p1", "Home", "Home"],
      ["holo-p2", "Servizi", "Services"],
      ["holo-d1", "Home", "Home"],
      ["holo-d2", "Chi siamo", "About us"],
      ["holo-d3", "Servizi", "Services"],
    ],
    live: "https://holoservice.it",
    it: {
      kick: "Progetto per un cliente",
      pitch:
        "Chi cerca un'impresa di pulizie vede i servizi e chiede un preventivo dal sito: la richiesta arriva direttamente al titolare via email. Un sito di una sola pagina per un'azienda milanese di pulizie e reception.",
      chaps: [
        [
          "Contesto",
          "Progetto per un cliente, in italiano. Holo Service offre pulizie e disinfezione, oltre a servizi di portierato e reception.",
        ],
        [
          "Il mio ruolo",
          "Il mio secondo progetto per un cliente. Il cliente mi ha dato un design già pronto e io l'ho trasformato in un sito funzionante dirigendo Google Antigravity (uno strumento di programmazione con IA) e verificando il risultato, compreso il modulo di contatto che invia i messaggi direttamente alla sua email.",
        ],
        [
          "Modulo di contatto",
          "Il modulo, basato su FormSubmit, invia i messaggi direttamente all'email del cliente: l'ho configurato e testato insieme a lui.",
        ],
      ],
      stack:
        "HTML, CSS e JavaScript, senza framework. Modulo di contatto tramite FormSubmit.",
    },
    en: {
      kick: "Client project",
      pitch:
        "People looking for a cleaning company see the services and ask for a quote on the site: the request goes straight to the owner's email. A one-page website for a Milan cleaning and reception company.",
      chaps: [
        [
          "Context",
          "Client project, in Italian. Holo Service offers cleaning and disinfection, plus concierge and reception services.",
        ],
        [
          "My role",
          "My second client project. The client gave me a finished design, and I turned it into a working website by directing Google Antigravity (an AI coding tool) and checking the result, including the contact form that sends messages straight to their email.",
        ],
        [
          "Contact form",
          "Messages go straight to the client's email (FormSubmit), set up and tested with the client.",
        ],
      ],
      stack:
        "HTML, CSS and JavaScript, no framework. Contact form through FormSubmit.",
    },
  },
  {
    slug: "forvalue",
    pkg: "completo",
    name: "ForValue",
    shots: [
      ["forvalue-p1", "Accesso", "Login"],
      ["forvalue-p2", "Storia del lotto", "Batch history"],
      ["forvalue-d1", "Proprietario del bosco", "Forest owner"],
      ["forvalue-d2", "Storia del lotto", "Batch history"],
      ["forvalue-d3", "Mercato", "Marketplace"],
    ],
    live: "https://malaka-gonawala.github.io/forvalue/",
    code: "https://github.com/Malaka-Gonawala/forvalue",
    it: {
      kick: "Progetto scolastico di quinta",
      pitch:
        "Una demo funzionante della filiera del legno, dal bosco all'acquirente: ogni lotto ha un codice QR con tutta la sua storia.",
      chaps: [
        [
          "Contesto",
          "Progetto scolastico di quinta superiore per Gestione Progetto e Organizzazione d'Impresa (GPOI).",
        ],
        [
          "Il mio ruolo",
          "Ho pianificato e diretto ForValue (schermate, ruoli, scelte di design), l'ho realizzato con l'IA e ho testato e verificato personalmente ogni parte. Progetto scolastico, svolto in coppia.",
        ],
        [
          "Problema e soluzione",
          "In Italia la documentazione del legname è ancora per lo più cartacea e divisa tra le regioni: è difficile dimostrare dove è stato tagliato il legno. ForValue dà a ogni lotto un QR con tutta la sua storia, dal bosco all'acquirente. Le segherie possono anche vendere sottoprodotti come cippato e segatura sulla stessa piattaforma, tracciati fino al lotto d'origine.",
        ],
        [
          "Come funziona",
          "Tre ruoli, ognuno con il suo menu. Il proprietario del bosco registra un lotto e riceve un QR. La segheria vende tavole e sottoprodotti. L'acquirente ordina e il viaggio del camion si vede su una mappa fino alla consegna. Chiunque può scansionare il QR e vedere la storia del lotto, senza accedere. Funziona su telefono e computer, in italiano e in inglese. Non ha un backend: è una demo e i dati restano nel tuo browser.",
        ],
      ],
      a11y: "L'intero sito si usa da tastiera e mostra un contorno di focus ben visibile. I testi hanno un contrasto leggibile, ogni campo dei moduli ha un'etichetta e le immagini hanno il testo alternativo. Verificato secondo le WCAG 2.2 AA con axe-core e a mano: axe su tutte le 25 pagine in formato telefono e desktop, più prove con la tastiera, un test a 320 px e controlli del contrasto.",
      stack:
        "HTML, CSS e JavaScript, senza framework. I dati restano nel browser (localStorage). Ospitato su GitHub Pages.",
      codeNote: "(sola visualizzazione, tutti i diritti riservati)",
    },
    en: {
      kick: "Fifth-year school project",
      pitch:
        "A working demo of a wood supply chain, from forest to buyer, where every batch carries a QR code with its full history.",
      chaps: [
        [
          "Context",
          "Fifth-year high school project for Project Management and Business Organization (GPOI).",
        ],
        [
          "My role",
          "I planned and directed ForValue (screens, roles, design choices), built it with AI, and tested and checked every part myself. School project, done as a pair.",
        ],
        [
          "Problem and solution",
          "In Italy, a log's paperwork is still mostly on paper and split across regions, which makes it hard to prove where wood was cut. ForValue gives every batch a QR code with its full history, from forest to buyer. Sawmills can also sell byproducts like wood chips and sawdust on the same platform, traced back to the batch they came from.",
        ],
        [
          "How it works",
          "Three roles, each with its own menu. The forest owner registers a batch and gets a QR code. The sawmill sells boards and byproducts. The buyer orders, and the truck's trip shows on a map until delivery. Anyone can scan the QR and see the batch history, no login needed. It works on phone and laptop, in Italian and English. It has no back end: this is a demo, and the data stays in your browser.",
        ],
      ],
      a11y: "The whole site works with the keyboard and shows a clear focus outline. Text has readable contrast, every form field has a label, and images have alt text. Checked against WCAG 2.2 AA with axe-core and by hand: axe ran on all 25 pages at phone and desktop sizes, plus keyboard walks, a 320 px test and contrast checks.",
      stack:
        "HTML, CSS and JavaScript, no framework. Data is saved in the browser (localStorage). Hosted on GitHub Pages.",
      codeNote: "(view only, all rights reserved)",
    },
  },
  {
    slug: "fortheroot",
    name: "ForTheRoot",
    shots: [
      ["fortheroot-p1", "Home", "Home"],
      ["fortheroot-p2", "Giochi", "Games"],
      ["fortheroot-d1", "Home", "Home"],
      ["fortheroot-d2", "Giochi", "Games"],
      ["fortheroot-d3", "Crittografia", "Cryptography"],
    ],
    live: "https://h9go.github.io/ForTheRoot/",
    code: "https://github.com/h9go/ForTheRoot",
    credit: ["Hugo Batoon", "https://github.com/h9go"],
    it: {
      kick: "Progetto scolastico di quarta",
      pitch:
        "Un sito web che insegna le basi della cybersicurezza con tre minigiochi.",
      chaps: [
        [
          "Contesto",
          "Progetto scolastico di quarta superiore per Sistemi e Reti. Il compito era una presentazione PowerPoint; noi abbiamo realizzato un sito web.",
        ],
        [
          "Il mio ruolo",
          "Ho ideato le meccaniche dei giochi e costruito il sito, in gran parte scritto a mano in meno di due giorni. Hugo ha fornito i contenuti, la palette colori e il design generale. Ho usato ChatGPT per correggere il codice; ChatGPT ha anche generato il livello di reverse engineering, di cui ho scelto io la password.",
        ],
        [
          "Obiettivo",
          "Introdurre i principianti ai fondamenti della cybersicurezza con brevi spiegazioni e minigiochi.",
        ],
        [
          "I giochi",
          "Crittografia: segui le istruzioni e decifra la password. Reverse engineering: leggi il JavaScript e osserva la console per scoprirla. Sicurezza web: usa gli strumenti per sviluppatori del browser per trovare i punti deboli della pagina. Il sito è in italiano.",
        ],
      ],
      credit: "Realizzato con",
      stack: "HTML, CSS e JavaScript. Ospitato su GitHub Pages.",
      codeNote: "(sola visualizzazione, tutti i diritti riservati)",
    },
    en: {
      kick: "Fourth-year school project",
      pitch:
        "A website that teaches the basics of cybersecurity through three playable mini-games.",
      chaps: [
        [
          "Context",
          "Fourth-year high school project for Systems and Networks (Sistemi e Reti). The assignment was a PowerPoint; we built a website instead.",
        ],
        [
          "My role",
          "I designed the game mechanics and built the site, mostly hand-coded in under two days. Hugo provided the content, colour palette and overall design. I used ChatGPT to debug code, and it generated the reverse-engineering level, where I set the password.",
        ],
        [
          "Goal",
          "Introduce beginners to the fundamentals of cybersecurity through short explanations and mini-games.",
        ],
        [
          "The games",
          "Cryptography: follow the instructions and decode the password. Reverse engineering: read the JavaScript and watch the console to crack it. Web security: use the browser's DevTools to find the weak spots in the page. The site itself is in Italian.",
        ],
      ],
      credit: "Made with",
      stack: "HTML, CSS and JavaScript. Hosted on GitHub Pages.",
      codeNote: "(view only, all rights reserved)",
    },
  },
  {
    slug: "antigravity-bikes",
    pkg: "completo",
    name: "Antigravity Bikes",
    shots: [
      ["antigravity-p1", "Home", "Home"],
      ["antigravity-p2", "Dettaglio moto", "Bike detail"],
      ["antigravity-d1", "Home", "Home"],
      ["antigravity-d2", "Catalogo", "Catalog"],
      ["antigravity-d3", "Dettaglio moto", "Bike detail"],
    ],
    live: "https://malaka-gonawala.github.io/Antigravity-bike-web/",
    code: "https://github.com/Malaka-Gonawala/Antigravity-bike-web",
    it: {
      kick: "Progetto concept",
      pitch:
        "Un sito dimostrativo per una concessionaria di moto, con catalogo dei modelli, prenotazione di test drive, un portale simulato per le candidature di lavoro e un profilo utente.",
      chaps: [
        [
          "Contesto",
          [
            "Un progetto concept, non una concessionaria reale. Il mio primo test di Google Antigravity, costruito con i materiali rimasti dal mio progetto scolastico ",
            [CAV, "Cavalleria su due ruote"],
            ". È diventato un sito dimostrativo completo.",
          ],
        ],
        [
          "Il mio ruolo",
          "Ho lasciato che Antigravity costruisse la prima versione da solo per scoprirne i limiti. Poi l'ho guidato ad aggiungere funzioni: accesso simulato, un portale per le candidature di lavoro e un profilo utente.",
        ],
        [
          "Funzioni",
          "Catalogo di moto Ducati, Honda, Kawasaki, KTM, Suzuki e Yamaha, con confronto. Portale delle candidature di lavoro, in cui lo stato della domanda passa da «in attesa» ad «accettata» o «rifiutata» dopo un ritardo realistico. Pagina del profilo per gestire test drive e candidature, con dettagli che si aprono al passaggio del mouse e la possibilità di annullare. Menu mobile animato e ritorno automatico in cima alla pagina.",
        ],
      ],
      stack:
        "React e Vite, icone Lucide, CSS3 (glassmorphism, layout flex e grid, animazioni), React Context per lo stato, dati salvati nel browser (localStorage).",
      note: "Progetto concept. Le foto delle moto appartengono ai rispettivi proprietari.",
    },
    en: {
      kick: "Concept project",
      pitch:
        "A motorbike dealership demo website with a model catalog, test-drive booking, a simulated job portal and a user profile.",
      chaps: [
        [
          "Context",
          [
            "A concept project, not a real dealership. My first test of Google Antigravity, built from leftover assets from my school project ",
            [CAV, "Cavalleria su due ruote"],
            ". It grew into a full demo website.",
          ],
        ],
        [
          "My role",
          "I let Antigravity build the first version on its own to see its limits. Then I directed it to add features: simulated login, a job-application portal and a user profile. The bike photos come from the web and belong to their owners.",
        ],
        [
          "Features",
          "Catalog of bikes from Ducati, Honda, Kawasaki, KTM, Suzuki and Yamaha, with a compare option. Job portal where an application moves from pending to accepted or rejected after a realistic delay. Profile page to manage test drives and job applications, with details that expand on hover and cancellations. Animated mobile menu and scroll-to-top navigation.",
        ],
      ],
      stack:
        "React and Vite, Lucide icons, CSS3 (glassmorphism, flex and grid layouts, animations), React Context for state, data saved in the browser (localStorage).",
      note: "Concept project. Bike photos belong to their owners.",
    },
  },
  /* projects added from /admin (Release 2): same shape, shots carry [file, IT, EN, width, height], images are webp only */
  ...ADDED,
];
for (const p of ADDED)
  for (const [f, , , w, h] of p.shots) SIZE[f] = [w, h, "webp"];

/* Bendata has its own hand-written page; this is what other pages show about it */
export const BENDATA = {
  slug: "bendata",
  name: "Bendata",
  it: {
    kick: "Progetto per un cliente",
    pitch:
      "Ho ridisegnato e ricostruito il negozio Shopify di Bendata, brand streetwear premium di Milano, pensandolo prima di tutto per chi compra i drop limitati dallo smartphone.",
  },
  en: {
    kick: "Client project",
    pitch:
      "A mobile-first redesign and rebuild of the Shopify store for Bendata, a premium streetwear brand from Milan, built for shoppers who buy limited clothing drops on their phones.",
  },
};

/* Project order, set by Malaka in /admin: order.json is a list of groups ({ name, en, slugs }; name = Italian).
   It drives the home page and, read as one list across the groups, "Next project"; a project missing from it goes last in the last group. */
const ALL = [BENDATA, ...PROJECTS],
  FLAT = ORDER.flatMap((g) => g.slugs);
/* English names of the launch groups, saved before /admin had a field for them */
const EN = {
  "Lavori selezionati": "Selected work",
  "Altri lavori per clienti": "More client work",
  "Scuola ed esperimenti": "School and experiments",
};
export const groupEn = (g) => g.en || EN[g.name] || "";
export const HOME = ORDER.map((g, i) => ({
  it: g.name,
  en: groupEn(g) || g.name,
  projects: [
    ...g.slugs.map((s) => ALL.find((p) => p.slug === s)).filter(Boolean),
    ...(i === ORDER.length - 1
      ? ALL.filter((p) => !FLAT.includes(p.slug))
      : []),
  ],
})).filter((g) => g.projects.length); // an empty group stays in /admin only
const ORDERED = HOME.flatMap((g) => g.projects);
export const nextOf = (slug) =>
  ORDERED[(ORDERED.findIndex((p) => p.slug === slug) + 1) % ORDERED.length];
