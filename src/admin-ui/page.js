/* Builds dist/admin.html (run by scripts/build.js). Nothing on the public site links here, and the Worker serves it only through Cloudflare Access.
   Labels and hints: r2-copy-critic.md section 4 ("Add-project fields"). */
import { readFile } from "node:fs/promises";

const fld = (name, label, hint, o = {}) =>
  `<label class="f-g"><span class="f-l"${o.n ? ` data-l="${label}"` : ""}>${label}</span>${hint ? `<span class="f-h">${hint}</span>` : ""}${
    o.ta
      ? `<textarea class="f-i sq" name="${name}" data-max="${o.max}"${o.opt ? " data-opt" : ""}></textarea>`
      : `<input class="f-i sq" name="${name}" data-max="${o.max}"${o.opt ? " data-opt" : ""}${o.url ? ' data-url inputmode="url" placeholder="https://"' : ""}>`
  }</label>`;
const lang = (
  L,
  hidden,
) => `<div data-pane="lang" data-id="${L}" data-lang="${L}"${hidden ? " hidden" : ""}>
<div class="g g2">${fld("kick", "Etichetta", "Sopra il titolo, es. Progetto per un cliente (max 80)", { max: 80 })}${fld("pitch", "Frase di presentazione", "Cosa è e per chi, in una o due frasi (max 300)", { max: 300, ta: 1 })}</div>
<div data-chaps></div><button class="add sq" type="button" data-add="chap">+ Aggiungi un punto</button>
<div class="g g2">${fld("stack", "Tecnologie", "Max 500", { max: 500 })}${fld("a11y", "Nota sull'accessibilità", "Facoltativa", { max: 1500, opt: 1 })}${fld("codeNote", "Nota sul codice", "Facoltativa", { max: 1500, opt: 1 })}${fld("credit", "Testo dei crediti", "Facoltativo, es. Design di", { max: 1500, opt: 1 })}</div>
${fld("note", "Nota", "Facoltativa, es. Le foto appartengono ai rispettivi proprietari", { max: 1500, opt: 1 })}</div>`;

// the period choice above each page of numbers; page speed has no "Da sempre" (Cloudflare gives it for 30 days)
const rng = (all) =>
  `<div class="a-rng" role="group" aria-label="Periodo"><button class="a-tab sq" type="button" data-days="7" aria-pressed="false">7 giorni</button><button class="a-tab sq" type="button" data-days="30" aria-pressed="true">30 giorni</button>${all ? `<button class="a-tab sq" type="button" data-days="all" aria-pressed="false">Da sempre</button>` : ""}</div>`;

export async function adminPage(cssLinks) {
  const [css, chart, js, pj] = await Promise.all(
    ["admin.css", "plot.js", "admin.js", "projects.js"].map((f) =>
      readFile(new URL(f, import.meta.url), "utf8"),
    ),
  );
  return `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Pannello · Malaka Gonawala</title>
<script>try{var t=localStorage.getItem('mg-theme')}catch(_){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')</script>
${cssLinks.map((h) => `<link rel="stylesheet" href="${h}">`).join("")}<style>${css}</style></head>
<body class="adm">
<header class="a-top"><img class="a-mk mk-d" src="/mark-dark.svg" alt=""><img class="a-mk mk-l" src="/mark-light.svg" alt=""><h1>Pannello</h1><a class="a-out sq" href="/cdn-cgi/access/logout">Esci</a>
<div class="a-tabs" role="tablist" aria-label="Menu" data-tabs="main"><button class="a-tab sq" type="button" role="tab" data-tab="stats" aria-selected="true">Statistiche</button><button class="a-tab sq" type="button" role="tab" data-tab="chat" aria-selected="false">Assistente</button><button class="a-tab sq" type="button" role="tab" data-tab="speed" aria-selected="false">Velocità</button><button class="a-tab sq" type="button" role="tab" data-tab="proj" aria-selected="false">Progetti</button></div></header>
<main>
<section class="a-wrap a-st" data-pane="main" data-id="stats" aria-label="Statistiche">${rng(1)}<div id="stats" aria-live="polite"></div></section>
<section class="a-wrap a-st" data-pane="main" data-id="chat" aria-label="Assistente" hidden>${rng(1)}<div id="chat" aria-live="polite"></div></section>
<section class="a-wrap a-st" data-pane="main" data-id="speed" aria-label="Velocità" hidden>${rng()}<div id="speed" aria-live="polite"></div></section>
<section class="a-wrap" id="proj" data-pane="main" data-id="proj" aria-label="Progetti" hidden>
<div class="pj-h"><div><p>La home mostra i progetti nei gruppi e nell'ordine che salvi qui. L'ordine decide anche quale progetto compare come «Prossimo progetto» in fondo alle pagine dei progetti.</p><p>Il nome del primo gruppo è anche il titolo della sezione progetti nella home. Bendata ha il riquadro grande solo se è il primo progetto. I gruppi vuoti non si vedono sul sito.</p></div><button class="btn-a p sq" type="button" data-go="add">Aggiungi progetto</button></div>
<p class="crd sq a-msg" id="pj-msg" hidden></p><div class="pj-gs"></div>
<div class="pj-bar"><div class="pj-st" role="status"></div><div class="a-act"><button class="btn-a sq" type="button" data-reset disabled>Annulla modifiche</button><button class="btn-a p sq" type="button" data-save disabled>Salva modifiche</button></div></div>
<p class="a-sr" id="pj-live" aria-live="polite"></p>
</section>
<form class="a-wrap" id="add" data-pane="main" data-id="add" hidden novalidate>
<button class="btn-a sq" type="button" data-go="proj">Torna ai progetti</button>
<div class="f-sec"><h2>Pagina</h2><div class="g g2">${fld("slug", "Indirizzo della pagina", "Solo lettere minuscole, numeri e trattini, max 40. Es. shitos-barber", { max: 40 })}${fld("name", "Nome del progetto", "Come appare nella lista", { max: 40 })}<div class="f-g" id="grp"><label class="f-l" for="grp-s">Gruppo</label><select class="f-i sq" id="grp-s" name="group" data-max="40"></select><div class="pj-nn" hidden><label class="f-l" for="grp-n">Nome del gruppo</label><input class="f-i sq" id="grp-n" maxlength="40" autocomplete="off" aria-describedby="grp-e"><label class="f-l" for="grp-en">Nome in inglese</label><input class="f-i sq" id="grp-en" lang="en" maxlength="40" autocomplete="off" aria-describedby="grp-e"><p class="pj-err" id="grp-e" role="alert"></p><div class="row"><button class="btn-a p sq" type="button" data-mk>Crea gruppo</button><button class="btn-a sq" type="button" data-cn>Annulla</button></div></div></div>${fld("live", "Link al sito", "Deve iniziare con https://", { max: 300, url: 1 })}${fld("code", "Link al codice", "Facoltativo", { max: 300, url: 1, opt: 1 })}</div>
<div class="f-g"><span class="f-l">Crediti</span><span class="f-h">Facoltativo: nome e link (https://)</span><div class="g g2"><div class="f-g"><span class="f-l a-sr">Crediti</span><input class="f-i sq" name="crn" data-max="80" data-opt aria-label="Crediti: nome"></div><div class="f-g"><span class="f-l a-sr">Crediti</span><input class="f-i sq" name="cru" data-max="300" data-opt data-url inputmode="url" placeholder="https://" aria-label="Crediti: link"></div></div></div></div>
<div class="crd sq f-sec"><h2>Testi</h2><span class="f-h">Compila entrambe le lingue</span>
<div class="f-lang" role="tablist" data-tabs="lang"><button class="a-tab sq" type="button" role="tab" data-tab="it" aria-selected="true">Italiano</button><button class="a-tab sq" type="button" role="tab" data-tab="en" aria-selected="false">Inglese</button></div>
${lang("it")}${lang("en", 1)}</div>
<div class="f-sec"><h2>Schermate</h2><span class="f-h">Schermate (da 1 a 10). Almeno una desktop: la prima desktop diventa la copertina. File WebP fino a 600 KB</span>
<div id="shots"></div><button class="add sq" type="button" data-add="shot">+ Aggiungi una schermata</button></div>
<p class="ok sq" id="add-msg" role="status" hidden></p>
<div class="a-act"><button class="btn-a p sq" type="submit">Pubblica</button></div>
</form>
</main>
<template id="t-chap"><div class="blk">${fld("ch", "Titolo del punto {n}", "Es. Contesto, Il mio ruolo (max 80)", { max: 80, n: 1 })}${fld("cb", "Testo del punto {n}", "Max 3000 caratteri. Da 1 a 8 punti", { max: 3000, ta: 1, n: 1 })}</div></template>
<template id="t-shot"><div class="blk crd sq g g2"><div class="f-g"><span class="f-l">Tipo di schermata</span><div class="f-lang"><button class="a-tab sq" type="button" data-kind="d" aria-pressed="true">Desktop</button><button class="a-tab sq" type="button" data-kind="p" aria-pressed="false">Telefono</button></div></div><label class="f-g"><span class="f-l">File</span><input class="f-i sq" type="file" accept="image/webp"></label>${fld("sit", "Didascalia (IT)", "Max 80", { max: 80 })}${fld("sen", "Didascalia (EN)", "Max 80", { max: 80 })}${fld("ait", "Testo alternativo (IT)", "Cosa si vede nell'immagine, per chi non può vederla (max 200 caratteri)", { max: 200 })}${fld("aen", "Testo alternativo (EN)", "Max 200 caratteri", { max: 200 })}</div></template>
<script>${chart}${js}</script>
<script>${pj}</script>
</body></html>
`;
}
