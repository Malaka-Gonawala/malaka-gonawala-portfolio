/* Every page of the site: URL, language, the other language's URL, head text and the page body. */
import it_home from "./pages/it/home.jsx";
import it_e404 from "./pages/it/404.jsx";
import it_accessibilita from "./pages/it/accessibilita.jsx";
import it_chi_sono from "./pages/it/chi-sono.jsx";
import it_contatti from "./pages/it/contatti.jsx";
import it_curriculum from "./pages/it/curriculum.jsx";
import it_lab from "./pages/it/lab.jsx";
import it_lavori_bendata from "./pages/it/lavori-bendata.jsx";
import it_pacchetti from "./pages/it/pacchetti.jsx";
import it_personalizza_shopify from "./pages/it/personalizza-shopify.jsx";
import it_privacy from "./pages/it/privacy.jsx";
import it_rendi_accessibile from "./pages/it/rendi-accessibile.jsx";
import en_home from "./pages/en/home.jsx";
import en_e404 from "./pages/en/404.jsx";
import en_about from "./pages/en/about.jsx";
import en_accessibility from "./pages/en/accessibility.jsx";
import en_contact from "./pages/en/contact.jsx";
import en_customise_shopify from "./pages/en/customise-shopify.jsx";
import en_lab from "./pages/en/lab.jsx";
import en_make_accessible from "./pages/en/make-accessible.jsx";
import en_packages from "./pages/en/packages.jsx";
import en_privacy from "./pages/en/privacy.jsx";
import en_resume from "./pages/en/resume.jsx";
import en_work_bendata from "./pages/en/work-bendata.jsx";
import { PROJECTS } from "./content/projects.js";

export default [
  {
    path: "/",
    lang: "it",
    alt: "/en/",
    page: "home",
    title: "Malaka Gonawala · Sviluppatore front-end",
    desc: "Siti web per ristoranti, barbieri e piccoli negozi, eleganti, moderni e accessibili a tutti.",
    Page: it_home,
  },
  {
    path: "/404",
    lang: "it",
    alt: "/en/404",
    page: "e404",
    title: "Pagina non trovata · Malaka Gonawala",
    desc: "Manca un pezzo: questa pagina non esiste, oppure è stata spostata.",
    noindex: true,
    Page: it_e404,
  },
  {
    path: "/accessibilita",
    lang: "it",
    alt: "/en/accessibility",
    page: "a11y",
    title: "Accessibilità · Malaka Gonawala",
    desc: "Voglio che questo sito si possa usare da tutti. Qui dico cosa ho controllato e cosa no.",
    Page: it_accessibilita,
  },
  {
    path: "/chi-sono",
    lang: "it",
    alt: "/en/about",
    page: "about",
    title: "Chi sono · Malaka Gonawala",
    desc: "Sono Malaka Gonawala, sviluppatore front-end. Creo siti web per ristoranti, barbieri e piccoli negozi.",
    label: ["03", "Chi sono"],
    Page: it_chi_sono,
  },
  {
    path: "/contatti",
    lang: "it",
    alt: "/en/contact",
    page: "contact",
    title: "Contatti · Malaka Gonawala",
    desc: "Hai un progetto? Scrivimi. Rispondo entro 2-3 giorni lavorativi",
    Page: it_contatti,
  },
  {
    path: "/curriculum",
    lang: "it",
    alt: "/en/resume",
    page: "resume",
    title: "Curriculum · Malaka Gonawala",
    desc: "Siti web per ristoranti, barbieri e piccoli negozi, eleganti, moderni e accessibili a tutti.",
    label: ["04", "Curriculum"],
    Page: it_curriculum,
  },
  {
    path: "/lab",
    lang: "it",
    alt: "/en/lab",
    page: "lab",
    title: "Lab · Malaka Gonawala",
    desc: "Progetti scolastici, piccoli esperimenti e il mio primo sito.",
    label: ["02", "Lab"],
    Page: it_lab,
  },
  {
    path: "/lavori/bendata",
    lang: "it",
    alt: "/en/work/bendata",
    page: "work",
    title: "Bendata · Malaka Gonawala",
    desc: "Redesign e ricostruzione, pensati prima di tutto per il telefono, del negozio Shopify di Bendata, brand streetwear premium di Milano, per chi acquista drop limitati dallo smartphone.",
    label: ["01", "Lavori"],
    Page: it_lavori_bendata,
  },
  {
    path: "/pacchetti",
    lang: "it",
    alt: "/en/packages",
    page: "packages",
    title: "Pacchetti · Malaka Gonawala",
    desc: "Prezzi chiari, niente sorprese. Scegli quello che ti somiglia di più: poi ci parliamo.",
    label: ["05", "Pacchetti"],
    Page: it_pacchetti,
  },
  {
    path: "/personalizza-shopify",
    lang: "it",
    alt: "/en/customise-shopify",
    page: "shop",
    title: "Negozio Shopify · Malaka Gonawala",
    desc: "Parti dal tema su misura e aggiungi quello che ti serve: la stima si aggiorna mentre scegli. Confermo il prezzo dopo aver visto il tuo negozio.",
    Page: it_personalizza_shopify,
  },
  {
    path: "/privacy",
    lang: "it",
    alt: "/en/privacy",
    page: "privacy",
    title: "Privacy · Malaka Gonawala",
    desc: "Qui spiego in modo semplice quali dati raccoglie questo sito e perché.",
    Page: it_privacy,
  },
  {
    path: "/rendi-accessibile",
    lang: "it",
    alt: "/en/make-accessible",
    page: "acc",
    title: "Rendere accessibile il mio sito · Malaka Gonawala",
    desc: "Spunta le cose che ti servono: la stima si aggiorna mentre scegli. Il prezzo definitivo lo confermo dopo aver visto il tuo sito.",
    Page: it_rendi_accessibile,
  },
  {
    path: "/en/",
    lang: "en",
    alt: "/",
    page: "home",
    title: "Malaka Gonawala · Front-end developer",
    desc: "Websites for restaurants, barbers and small shops, built sleek, modern and accessible to anyone.",
    Page: en_home,
  },
  {
    path: "/en/404",
    lang: "en",
    alt: "/404",
    page: "e404",
    title: "Page not found · Malaka Gonawala",
    desc: "A piece is missing: this page doesn't exist, or it has moved.",
    noindex: true,
    Page: en_e404,
  },
  {
    path: "/en/about",
    lang: "en",
    alt: "/chi-sono",
    page: "about",
    title: "About · Malaka Gonawala",
    desc: "I'm Malaka Gonawala, a front-end developer. I build websites for restaurants, barbers and small shops.",
    label: ["03", "About"],
    Page: en_about,
  },
  {
    path: "/en/accessibility",
    lang: "en",
    alt: "/accessibilita",
    page: "a11y",
    title: "Accessibility · Malaka Gonawala",
    desc: "I want everyone to be able to use this site. Here I say what I checked and what I haven't.",
    Page: en_accessibility,
  },
  {
    path: "/en/contact",
    lang: "en",
    alt: "/contatti",
    page: "contact",
    title: "Contact · Malaka Gonawala",
    desc: "Got a project? Write to me. I reply within 2-3 working days",
    Page: en_contact,
  },
  {
    path: "/en/customise-shopify",
    lang: "en",
    alt: "/personalizza-shopify",
    page: "shop",
    title: "Shopify store · Malaka Gonawala",
    desc: "Start from the custom theme and add what you need: the estimate updates as you choose. I confirm the price after I’ve seen your store.",
    Page: en_customise_shopify,
  },
  {
    path: "/en/lab",
    lang: "en",
    alt: "/lab",
    page: "lab",
    title: "Lab · Malaka Gonawala",
    desc: "School projects, small experiments and my first site.",
    label: ["02", "Lab"],
    Page: en_lab,
  },
  {
    path: "/en/make-accessible",
    lang: "en",
    alt: "/rendi-accessibile",
    page: "acc",
    title: "Make my site accessible · Malaka Gonawala",
    desc: "Tick what you need: the estimate updates as you choose. I confirm the final price after I’ve seen your site.",
    Page: en_make_accessible,
  },
  {
    path: "/en/packages",
    lang: "en",
    alt: "/pacchetti",
    page: "packages",
    title: "Packages · Malaka Gonawala",
    desc: "Clear prices, no surprises. Pick the one that fits you best, then we talk.",
    label: ["05", "Packages"],
    Page: en_packages,
  },
  {
    path: "/en/privacy",
    lang: "en",
    alt: "/privacy",
    page: "privacy",
    title: "Privacy · Malaka Gonawala",
    desc: "Here I explain simply what data this site collects and why.",
    Page: en_privacy,
  },
  {
    path: "/en/resume",
    lang: "en",
    alt: "/curriculum",
    page: "resume",
    title: "Resume · Malaka Gonawala",
    desc: "Websites for restaurants, barbers and small shops, built sleek, modern and accessible to anyone.",
    label: ["04", "Resume"],
    Page: en_resume,
  },
  {
    path: "/en/work/bendata",
    lang: "en",
    alt: "/lavori/bendata",
    page: "work",
    title: "Bendata · Malaka Gonawala",
    desc: "A mobile-first redesign and rebuild of the Shopify store for Bendata, a premium streetwear brand from Milan, built for shoppers who buy limited clothing drops on their phones.",
    label: ["01", "Work"],
    Page: en_work_bendata,
  },
  /* the other project pages, in the Bendata layout (components/ProjectPage.jsx) */
  ...PROJECTS.flatMap((p) =>
    ["it", "en"].map((lang) => {
      const [here, there] =
        lang === "it" ? ["/lavori/", "/en/work/"] : ["/en/work/", "/lavori/"];
      return {
        path: here + p.slug,
        lang,
        alt: there + p.slug,
        page: "work",
        title: `${p.name} · Malaka Gonawala`,
        desc: p[lang].pitch,
        label: ["01", lang === "it" ? "Lavori" : "Work"],
        project: p.slug,
      };
    }),
  ),
];
