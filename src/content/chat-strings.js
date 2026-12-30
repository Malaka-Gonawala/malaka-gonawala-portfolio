// AI assistant wording, IT and EN, in one place.
// Critic wording (plan/release2/copy/r2-copy-critic.md, 12-22) with the Italian check (r2-italian-check.md, S34) applied; chips S34 (review lab round 6).
// Marked * = not approved yet (chat window labels, EN chips).
export const CHAT = {
  it: {
    launcher: "Chiedi all'assistente",
    greeting:
      "Ciao! Sono l'assistente IA di Malaka. Posso dirti cosa fa, quanto costa un sito e come contattarlo. Cosa vuoi sapere?",
    placeholder: "Es. un sito per il mio bar?",
    decline:
      "Sono l'assistente IA di questo sito e posso rispondere solo a domande su Malaka, sui suoi lavori, sui suoi pacchetti e sui siti web in generale. Per tutto il resto, scrivigli a malaka@malakagonawala.dev.",
    limit:
      "Hai esaurito le domande disponibili per oggi. Torna domani o scrivi direttamente a malaka@malakagonawala.dev.",
    error:
      "Non è stato possibile rispondere. Riprova tra poco o scrivi a malaka@malakagonawala.dev.",
    note: "Risposte scritte da un'IA: possono contenere errori. Per una risposta sicura, scrivi a malaka@malakagonawala.dev.",
    title: "Assistente IA",
    close: "Chiudi", // *
    send: "Invia", // *
    chips: ["Cosa fa Malaka?", "Quanto costa un sito?", "Come lo contatto?"],
    chipsLabel: "Domande suggerite", // *
    go: (p) => `Apri la pagina «${p}»`,
    from: "a partire da",
    quote: "Apri la richiesta già compilata", // *
    ready:
      "Ecco la tua richiesta, già compilata. Controllala, aggiungi i tuoi contatti e inviala a Malaka.", // *
    rec: "Consigliato per te", // *
  },
  en: {
    launcher: "Ask the assistant",
    greeting:
      "Hi! I'm Malaka's AI assistant. I can tell you what he does, what a website costs and how to reach him. What would you like to know?",
    placeholder: "e.g. a site for my bar?",
    decline:
      "I'm this site's AI assistant, and I can only answer questions about Malaka, his work, his packages and websites in general. For anything else, email malaka@malakagonawala.dev.",
    limit:
      "You've used all of today's questions. Come back tomorrow, or email malaka@malakagonawala.dev.",
    error:
      "I couldn't answer that. Try again in a moment, or email malaka@malakagonawala.dev.",
    note: "Answers are written by AI and can be wrong. To be sure, email malaka@malakagonawala.dev.",
    title: "AI assistant",
    close: "Close", // *
    send: "Send", // *
    chips: [
      "What does Malaka do?",
      "How much is a website?",
      "How do I contact him?",
    ], // *
    chipsLabel: "Suggested questions", // *
    go: (p) => `Open the “${p}” page`,
    from: "from",
    quote: "Open your filled-in request", // *
    ready:
      "Here is your request, already filled in. Check it, add your contact details and send it to Malaka.", // *
    rec: "Recommended for you", // *
  },
};
