/* The old site's way back: today's date, fixed bottom right, and a double click on the logo. Built on its own into dist/v1/app/ (scripts/build.js). */
import { date, leave, rewind, settings, twice } from "./time.js";

const b = document.createElement("button");
b.type = "button";
b.className = "tm-back";
b.innerHTML = `${date} <span aria-hidden="true">→</span>`;
b.setAttribute("aria-label", `${date}, back to today's site`);
document.body.append(b);
const eggs = !settings().noegg;
b.addEventListener("click", () => (eggs ? rewind() : leave()));
if (eggs) twice(document.querySelector(".logo a"), 300);
