---
title: "My Portfolio Website"
subtitle: "Project Diary"
author: "Malaka Gonawala"
date: "Started 30 October 2026"
---

# Project Overview {.front}

## Goal

Build a brand-new personal portfolio website from scratch, replacing the old half-finished site. There is no hard deadline; the aim is to have something working within about two weeks of 30 October 2026.

## Owner

Malaka Gonawala (GitHub: Malaka-Gonawala)

## Repository and domain

- **Repository:** [github.com/Malaka-Gonawala/malaka-gonawala-portfolio](https://github.com/Malaka-Gonawala/malaka-gonawala-portfolio)
- **Domain:** malakagonawala.dev, hosted on GitHub Pages
- **Plan:** the new site is built on a fresh, empty branch of the same repo and swapped in as `main` when ready, so the live site keeps running meanwhile.

## Tech stack

| Area | Choice | Status |
|---|---|---|
| Framework | React with Vite, prerendered for SEO, English and Italian (`/it/`) | Decided |
| Styling | Tailwind CSS v4, design tokens as CSS variables | Decided |
| UI components | shadcn as a toolbox only (restyled), plus 21st.dev Magic and React Bits as sources | Decided |
| Animation | GSAP with cubic-bezier eases | Decided |
| Fonts | Melodrama (headings), Satoshi (body), JetBrains Mono (underside), self-hosted woff2 | Decided |
| Palette | Charcoal and stone front with gold buttons and forest links; dark-forest underside | Decided |
| Contact | Letter-style form on Web3Forms (free plan) plus a visible email | Decided |
| Email | malaka@malakagonawala.dev forwarded to Gmail with Namecheap | Set up around 24 November |
| Visitor counter | GoatCounter (cookieless, private stats) | Decided |
| Hosting | Static site on GitHub Pages via GitHub Actions, no backend at launch | Decided |
| Release 2 backend | Cloudflare Workers (free plan): AI assistant on Claude Haiku 5.5 (5 EUR/month cap), own visitor counter, admin page | Planned |

## Site map

Home (intro, featured work with all 5 projects, the "two sides" moment, work with me, skills, footer), project pages, Lab, About, Resume, Contact, Privacy, Accessibility statement, 404. Every page in English and Italian.

## Milestones

- Preview: around 17 November 2026
- Launch: Saturday 28 November 2026
- Release 2: by 19 December 2026

## Project phases

1. Tools (done 31 October)
2. Grill (done 31 October, brief approved)
3. Planning (done 1 November, plan approved)
4. Design and prototype
5. Content
6. Build in React
7. Polish
8. Launch
9. Maintain
10. Launch video (made with Motion and HyperFrames, for LinkedIn and Instagram)
11. Release 2 (AI site assistant, own backend, visitor count, admin page)

## Tools

- **Connected apps:** Figma, Google Drive, Gmail, Google Calendar, Claude Docs, GitHub
- **Skills (in the repo):** Impeccable, ui-ux-pro-max, apple-design, GSAP (8 skills), Graphify, Matt Pocock's skills, React skills (shadcn, react-best-practices, composition-patterns, web-design-guidelines, webapp-testing), project-conventions, motion-framer
- **Plugins and agents:** frontend-design, typescript-lsp, ui-reviewer subagent
- **Hooks and automation:** Prettier auto-format, deploy-file protection, GitHub Action that rebuilds the diary PDF
- **MCP servers (in the repo):** shadcn, 21st.dev Magic, context7
- **Cloud environment:** `TWENTY_FIRST_API_KEY` and `CONTEXT7_API_KEY` set; 21st.dev, reactbits.dev, ui.shadcn.com and context7.com in Allowed domains; setup script installs graphify and typescript-language-server

## Workflow rules

The full rules, approved by Malaka on 31 October 2026, are in `plan/rules.md` in the project files and in `docs/rules/` in the repo. They are grouped as Strict (only Malaka changes them), Necessary (broken only with a written reason) and Other.

Key strict rules: no site code until Malaka says go, never commit secrets, only Malaka merges pull requests, nothing leaves the project or gets deleted without Malaka's OK, preview every task before building it, and every choice comes with a recommendation.

# Daily Entries {.front}

<!-- ENTRIES: newest entry goes at the bottom. Each entry starts with "## <date>". -->

## Friday, 30 October 2026

**Project:** My Portfolio Website

**Summary:** Kick-off day. The old portfolio was graded and Malaka chose to start fresh, so the useful parts were archived and the repo was set up with design skills, plugins, MCP servers and component sources that every cloud session can use. No site code yet.

- **Reviewed:** graded the old portfolio repo (C+, about 6/10), listed its gaps (no mobile layout, lorem-ipsum projects, missing contact and footer, broken resume link, heavy images and fonts)
- **Decided:** rebuild from scratch, build in the old repo on a fresh branch and swap it in as main, React as the framework, work through GitHub from the cloud instead of the PC, no coding until Malaka says go, planner + executor setup for coding, brown and gold palette is only temporary
- **Archived:** fonts (Melodrama, Nunito), old palette tokens, About Me copy, skills list and skills section style, hero copy, project notes, links, portrait, ForTheRoot screenshot, favicon, old resume
- **Cleaned up:** project folder tidied, first Astro draft of the site removed (design notes kept for reference)
- **Installed skills:** Impeccable, ui-ux-pro-max, apple-design, GSAP (8 skills), Graphify, Matt Pocock's skills (GitHub Issues tracker, default triage labels, glossary and ADR docs)
- **Added MCP servers:** shadcn, 21st.dev Magic (with a proxy fix for the cloud)
- **Added components:** React Bits (218 TypeScript + Tailwind components) in a temporary `components.js/` folder, to merge into the real setup when the site is built in React
- **Merged pull requests:** #1 design skills and MCP config, #2 21st proxy fix, #3 React Bits folder, #4 Graphify, #5 Matt Pocock's skills
- **Configured the cloud:** 21st.dev API key, allowed domains 21st.dev and reactbits.dev, shadcn and 21st MCPs tested working
- **Troubleshot:** Remote Control on the PC failed to start several times, so local installs were dropped in favour of the repo
- **Wrote docs:** Claude Code automation recommendations, this project diary (repo copy opened as PR #6)

**Open items:** choose a new colour palette, re-export the resume PDF (it renders blank), choose which automation recommendations to add, add `uv tool install graphifyy` to the cloud setup script, give project details and links.

## Saturday, 31 October 2026

**Project:** My Portfolio Website

**Summary:** Tooling and planning day. Phase 1 (Tools) was finished and verified, Malaka was grilled on goals, audience, sections and reference sites, and the one-page brief was approved. The project plan (now 10 phases), the shared checklist and the project rules were set up. No site code yet.

- **Installed tools:** React skills (shadcn, react-best-practices, composition-patterns, web-design-guidelines, webapp-testing), frontend-design plugin, typescript-lsp plugin, context7 MCP, Prettier auto-format and deploy-file protection hooks, project-conventions skill, ui-reviewer subagent, GitHub Action that rebuilds the diary PDF
- **Configured the cloud:** setup script installs graphify and typescript-language-server, allowed domains ui.shadcn.com and context7.com, context7 API key, full environment check (17 skills, 3 plugins, 3 MCP servers)
- **Fixed:** browser testing points at the built-in Playwright, CLAUDE.md fallback for sessions where repo skills don't load
- **Cleaned up:** removed stray `a.txt` and `desktop.ini`, created the GitHub triage labels, archived the full v1 site to the project archive
- **Grilled Malaka:** 50 questions on goals, audience and sections, 55 reference sites collected, one-page brief approved
- **Decided:** no backend (static site on GitHub Pages), Vite instead of Next.js with prerendering, contact as a custom letter-style form plus a visible email, malaka@malakagonawala.dev forwarded to Gmail, old About Me copy scrapped, new Lab, Resume, Privacy and Accessibility statement pages, apple-design skill confirmed, nothing else to install, a cookieless visitor counter showing visitors right now and total visitors, with a private stats view for Malaka
- **Planned:** 9-phase plan approved, then a 10th phase added for a launch video (Motion and HyperFrames, for LinkedIn and Instagram), shared project checklist, project rules approved (strict, necessary, other) and copied into the repo
- **Updated the diary:** corrected the 30 October entry, front pages now say React + Vite with no backend
- **Merged pull requests:** #7 React skills, #8 typescript-lsp, #9 context7, #10 Playwright note, #11 diary fix, #12, #13, #15, #16, #22 and #23 project rules, #14 triage labels, #17 stray files, #18 hooks, #19 conventions skill and reviewer, #20 diary PDF action, #21 CLAUDE.md fallback

**Open items:** Phase 3 planning (site map, first-version scope, milestones), Tailwind, shadcn and GSAP yes/no, pick an email-forwarding service, pick a cookieless visitor-counter service, new colour palette, re-export the resume PDF, project details and links.

## Sunday, 1 November 2026

**Project:** My Portfolio Website

**Summary:** Planning and design day. Phase 3 (Planning) was finished and the plan was approved. Phase 4 (Design and prototype) chose the palette, fonts, layout, navigation and lead projects. A clickable HTML prototype went from version 1 to version 13. No site code yet.

- **Planned:** site map, first-version scope and milestones approved (preview around 17 November, launch Saturday 28 November, Release 2 by 19 December), Phase 3 plan approved, a new Phase 11 "Release 2" added (small serverless backend for an AI site assistant, a first-party visitor count and a login admin page)
- **Decided:** Tailwind CSS v4, shadcn as a toolbox only, Web3Forms for the contact form at launch, GoatCounter as the launch visitor counter, Namecheap email forwarding, Claude Haiku 5.5 for the Release 2 assistant with a 5 EUR/month cap, Cloudflare Workers free plan for the Release 2 backend, GSAP (with cubic-bezier eases everywhere) for animation, replacing the earlier Motion pick
- **Designed:** palette (charcoal and stone front with gold buttons and forest links, a dark-forest underside), fonts (Melodrama headings, Satoshi body, JetBrains Mono for the underside; Nunito dropped), layout (the name fills the first screen, then splits as the projects pass through, no pinning on phone), navigation (Flip to the underside plus the name with a "/ section" line, 60px on desktop and 20px on phone), lead projects (forvalue and ForTheRoot, or bendata-theme and forvalue if the client allows)
- **Built the prototype:** clickable HTML prototype, versions 1 to 13: the name is slashed in two and the first project pops up between the halves with a bounce, an x-ray lens shows the code underneath, the intro and the flip menu reveal the underside tile by tile, the Underneath section opens and closes with a growing circle, live screenshots inside browser and phone frames, Windows PowerShell lines on the underside
- **Installed skills:** motion-framer (later replaced by GSAP for animation)
- **Merged pull requests:** #24 diary, #25, #26 and #27 project rules, #28 motion-framer skill

**Open items:** approve the prototype (4.5), try flipping the whole site horizontally for the Underneath section, find a transition that works better than square tiles on tall or wide screens, set up Namecheap email forwarding (around 24 November), ask the bendata client for permission, real screenshots for holoservice and Shitos Barber, re-export the resume PDF.

## Monday, 2 November 2026

**Project:** My Portfolio Website

**Summary:** Prototype and transition day. Prototype B was dropped and prototype A was revised up to version 20. After two rounds of transition ideas didn't land, 151 portfolio sites were researched and three transition pairs were built and reviewed. Malaka likes the address bar and hex dump pair; the final pick is still open. No site code yet.

- **Dropped:** prototype B (the blackjack dealer), back to prototype A
- **Revised the prototype:** [prototype A](https://claude.ai/artifact/R4MynH6CFo4pMYwAaZPUMd) versions 17 to 20, smaller project card that grows with scroll, name to /Work transition, x-ray lens fix, site flip for the Underneath section, deck and index list for projects, Work with me redesigned as rows
- **Researched:** two rounds of transition options (round 1 felt like PowerPoint, round 2 felt boring), 151 portfolio sites studied, a critic reviewed every idea
- **Built transition pairs:** [Build + Collapse](https://claude.ai/artifact/JBkpFiAueQAc8JURm7Rn96) (Malaka loved it, archived), [Address bar + Hex dump](https://claude.ai/artifact/MXwfAYFPbhNkUaRzVdpTv4) (browser window stays pinned and retypes the address for each project with a load bar and blur-in), [Alt text + Accessibility tree](https://claude.ai/artifact/EFeoX6eAm9PFBFDApzUhWk), rejected tries archived (3D Skyline, Redacted/Firewall, Focus)
- **Decided:** prototype B scrapped, Malaka likes the hex dump Underneath and the address-bar flow for every project, rule S26 (only the owner thread edits the diary, the checklist or the rules)
- **Updated the diary:** front pages show the decided stack, site map, milestones and 11 phases, new web page version of the diary
- **Merged pull requests:** #30 rules sync (GSAP for site animation, S26), #31 diary sync

**Open items:** Malaka's final transition pick, then add it to prototype A, prototype approval (4.5), horizontal flip and tile transition ideas (4.8, 4.9), Namecheap email forwarding (around 24 November).

## Wednesday, 4 November 2026

**Project:** My Portfolio Website

**Summary:** Short design and rules day. The address-bar transition demo was reworked so only the two featured projects get the full treatment, and the rule for which model talks to Malaka changed. No site code yet.

- **Decided:** only forvalue and ForTheRoot get the full address-bar treatment (the URL types, Enter, the page blur-loads), then the bar types /work/other-projects and the rest load as one list (holoservice, Shitos Barber, Antigravity bike, Pretty Sri Lanka "where it all started", Experiments with 7 builds), project descriptions are placeholders for now
- **Revised the prototype:** [Address bar + Hex dump](https://claude.ai/artifact/MXwfAYFPbhNkUaRzVdpTv4) transition demo to version 3
- **Changed rules:** S16, threads talk to Malaka on Sonnet 5.5 medium by default and step up to Opus 5.5 medium for research, planning and design, the coordinator stays on Opus 5.5
- **Opened pull requests:** #33 rules sync for S16 (waiting for merge)

**Open items:** Malaka's final transition pick, then add it to [prototype A](https://claude.ai/artifact/R4MynH6CFo4pMYwAaZPUMd) (version 20), prototype approval (4.5), horizontal flip idea (4.8), project descriptions, Namecheap email forwarding (around 24 November).

## Thursday, 5 November 2026

**Project:** My Portfolio Website

**Summary:** Transition labs day. Labs were built for the menus, the offers section and the footer, each checked by a critic, and Malaka picked one option for each. Prototype A went to version 22 with all of them built in, and now waits for Malaka's review. No site code yet.

- **Built transition labs:** Lab A (browser style) and Lab B (terminal style) for menus, offers and footers, offers lab C in a separate thread, a critic reviewed each option
- **Decided:** tab-overview menu on wide screens (over 700px), PowerShell split-flap menu on phones, odometer for the offers section (after waterfall, git diff, screen reader and contrast check were rejected), [hex decode footer](https://claude.ai/artifact/6Ts5CgZjrMMwP5awP5TZbj) built from the real footer's pixels like the Underneath section (the first UTF-8 version was rejected and redone)
- **Revised the prototype:** [prototype A](https://claude.ai/artifact/R4MynH6CFo4pMYwAaZPUMd) versions 21 and 22, with the new menus, odometer offers and hex decode footer built in

**Open items:** Malaka's review of prototype A version 22, prototype approval (4.5), tablet widths not tested yet, horizontal flip idea (4.8), merge PR #33 (rules) and PR #34 (diary), Namecheap email forwarding (around 24 November).

## Friday, 6 November 2026

**Project:** My Portfolio Website

**Summary:** Loader, menu and projects day. Two more labs were built and you picked the loader, the menus and the other-projects layout, then all of them were built into prototype A, now at version 24. It waits for your approval. No site code yet.

- **Built labs:** [Lab D](https://claude.ai/artifact/BciPdcEQpmXLtqrz7Z6p5r) for the loader and menus, [Lab E](https://claude.ai/artifact/AdVQQdfLgXSE79UvDUTGae) for the other projects
- **Decided:** address-bar loader L5 (the address bar types the path, Enter, a gold line, the word flies back to the header, the page blur-loads), desktop tab-bar menu D2, phone line-feed menu M2 (cd site and cd .. commands, the visitor's local date and time), split pane E1 for the other projects (list on the left, fixed preview on the right, 250 ms hover rest, name colour changes instantly, hidden on phones), circle transitions dropped as off-style, cursor-following preview rejected as overstimulating
- **Revised the prototype:** [prototype A](https://claude.ai/artifact/R4MynH6CFo4pMYwAaZPUMd) version 23 (split pane built in) and version 24 (loader and both menus built in), tested on desktop and phone
- **Changed rules:** S16 enforced in every thread (Sonnet 5.5 medium by default, Opus 5.5 medium for complex work), S24 now only a one-line link to the checklist and rules, S27 read only the current checklist phase, S28 one-line plain compliance reports
- **Merged pull requests:** #34 diary (4 and 5 November), #33 and #35 rules sync

**Open items:** prototype approval (4.5), tablet widths and reduced motion not tested yet, horizontal flip idea (4.8), project descriptions, Namecheap email forwarding (around 24 November).

## Saturday, 7 November 2026

**Project:** My Portfolio Website

**Summary:** Prototype A was approved at version 27, which completes Phase 4, and Phase 5 (content) started with the hero approved. Two new rules were added. No site code yet.

- **Approved:** [prototype A](https://claude.ai/artifact/R4MynH6CFo4pMYwAaZPUMd) version 27 (4.5), scroll speed S3 (60%), Phase 4 complete (17 of 17 items)
- **Revised the prototype:** versions 25 to 27 (scroll speed, X-ray alignment, /top bug, loader offset, hero without load animation, menu colour, menu-to-loader harmony, reduced-motion fixes)
- **Tested:** tablet widths 768 to 1024px (no breakage, no tablet-specific design), reduced motion (4 problems found: Underneath background, intro colliding with the Flip, only forvalue reachable, address-bar typing)
- **Fixed:** the first batch of problems by 7 task threads, the reduced-motion batch by 4 fixer threads and approved by 1 independent tester
- **Dropped:** horizontal flip idea (4.8) and tile transition idea (4.9), About and Lab pages deferred to Phase 6
- **Started Phase 5 (content):** hero 5.1 approved in English ("Websites for restaurants, barbers and small shops, built sleek, modern and accessible to anyone."), Italian draft waits for Malaka's check, forvalue write-up 5.3 in progress (problem, solution and role approved, traceability claim researched), new items 5.11 (case study "How I built this with AI" for recruiters) and 8.5 (LinkedIn post of it)
- **Changed rules:** S29 (fixes are tested by a separate tester thread), S30 (prototype only the risky parts, stopping rule, two preview rounds at most)
- **Merged pull requests:** #36 diary (6 November), #39 and #40 rules sync

**Open items:** forvalue write-up (accessibility note, Figma ownership, stack), then the other projects' descriptions, Italian hero check, Namecheap email forwarding (around 24 November).

## Sunday, 8 November 2026

**Project:** My Portfolio Website

**Summary:** Phase 5 (content) day. All five project pages and all eight Lab entries were written and approved in English and Italian, and the About copy was started. No site code yet.

- **Approved copy:** project pages for forvalue, ForTheRoot, holoservice, Shitos Barber and Antigravity Bikes (5.3), Lab entries for Cavalleria, Russian Roulette, LeetSpeak, Manuale HTML, Random Color, Random Message, Morse and v1, all in English and Italian
- **Decided:** no code links on client work, no client prices or contact details, teammates never named, group work never shown as solo, ForValue and ForTheRoot dated to fourth and fifth year of high school, role lines say what AI did, timber paperwork claim worded as "mostly paper and split across regions" with no "most" and no percentages (after a research thread fact-checked it), Malaka confirmed the clients of holoservice and Shitos Barber are fine with being shown
- **Rule exception:** S20 (licensed assets only) allowed for the bike-page screenshots only (web photos, with a note, removable), logged with the rules thread
- **Started:** About copy (5.2)

**Open items:** About copy (5.2, in progress, Pretty Sri Lanka question waiting), Italian hero check, remaining Phase 5 items (5.4 to 5.7, 5.8, 5.9, 5.10, 5.11), Cavalleria README leftovers (cosmetic), Namecheap email forwarding (around 24 November).

## Monday, 9 November 2026

**Project:** My Portfolio Website

**Summary:** Phase 5 (content) day. The About and AI case study copy, the resume content, the portrait and 31 project screenshots were approved, and the Italian pass is well under way. No site code yet.

- **Approved copy:** About in English and Italian (5.2), "How I built this with AI" case study in English and Italian (5.11), links (5.5), resume content in English and Italian (5.6 stays open until the PDF renders)
- **Prepared images:** new portrait in web sizes with alt text (5.7), 31 project screenshots checked by a separate tester (5.4), a third-party sign blurred, demo email kept, Shitos Barber hero shot and the hero shot left out for privacy
- **Decided:** gallery layout with fixed-ratio frames and a card of phone over desktop, Security+ and bendata left out of About until Malaka commits and the client agrees, ForTheRoot level counts removed because they conflicted with the live site, second S20 exception (Pretty Sri Lanka photos on About) logged with the rules thread, AI section "For code" line to re-check at launch
- **Italian pass (5.9):** hero, ForValue, ForTheRoot, Holoservice, Shitos Barber, Antigravity Bikes and the Lab entries approved
- **Added checklist items:** 6.25 (build the resume page and PDF), 9.26 and 9.27 (diary 8 November and its PR #43)

**Open items:** Italian for About, AI section and resume, then a native-speaker proofread before launch, email setup (5.8) and bendata permission (5.10) waiting on Malaka, resume page and PDF (6.25), merge PR #43 (diary 8 November), Namecheap email forwarding (around 24 November).

## Tuesday, 10 November 2026

**Project:** My Portfolio Website

**Summary:** The Italian pass finished, so the copy for Phase 5 (content) is done except the contact email and the bendata permission, which Malaka saved for last. No site code yet.

- **Approved copy:** every Italian text checked and approved (5.9), including About, the AI section and the resume
- **Decided:** no native-speaker proofread of the Italian copy (added as 8.6 and dropped the same day), contact email (5.8) and bendata permission (5.10) saved for last
- **Waiting on Malaka:** whether to start Phase 6 (build in React) now or after those two items

**Open items:** contact email setup (5.8), bendata permission (5.10), resume PDF (5.6, closes with 6.25 in Phase 6), start of Phase 6, merge PR #43 (diary 8 and 9 November), Namecheap email forwarding (around 24 November).

## Wednesday, 11 November 2026

**Project:** My Portfolio Website

**Summary:** Phase 6 (build in React) started. The rebuild branch and a draft pull request were set up, the first code challenge passed, and the hero and the header with the Flip menu were built and are visible on a live preview.

- **Started Phase 6:** Malaka said go (6.1), rebuild branch with Vite, React 19, Tailwind v4 palette tokens, GSAP and self-hosted Melodrama, Satoshi and JetBrains Mono (6.2), planner thread with subagent executors by S15 tier (6.3 and 6.4), shadcn and the React Bits registry in the real components.json with the temporary components folder deleted (6.5), graphify graph committed (6.17)
- **Code challenges:** editor artifact built with Malaka (6.26), SocialLinks skipped, NavLabel (challenge 1) passed and Malaka's code used word for word, a skip does not use up a slot
- **Built:** hero (6.10) with the two-sided button "Open the projects | cd \work" (replacing the too-generic "See the work"), header with the Flip menu showing the name and section on one line on desktop, both on a [live build preview](https://claude.ai/artifact/2C1Q8P4suNCV8znWjSzwgH)
- **Previews:** new standing rule that previews are made by a separate thread, previews made for the hero, button, nav, projects (P1 and P2, then tighter S1 to S3), hero background (B1 to B5) and signature placements (B5a to B5c), Malaka sent a guide signature for the hero background (drawn on first load, partly hidden behind a device screen)
- **Changed workflow:** one rebuild branch with one draft pull request kept open as the launch swap, the old checklist thread retired and a new one took over
- **Opened pull requests:** #45 draft for the Phase 6 build (stays draft until launch). **Merged:** #43 diary (8 to 10 November)

**Open items:** Malaka's pick for the projects lead slide layout (S2 recommended), hero signature placement (B5b recommended) and the final site signature, Projects build (6.13), hero background build, then the other sections (6.11 About onward), code challenges (1 passed, 1 skipped, 20 to go), contact email setup (5.8), bendata permission (5.10), resume page and PDF (6.25), Namecheap email forwarding (around 24 November).

## Thursday, 12 November 2026

**Project:** My Portfolio Website

**Summary:** Build day with a hard correction. The Projects section was built and the scroll animations ported, then audits showed the build was far from the approved prototype and Malaka called it "a disaster". A design audit found 9 problems and Malaka picked a split "two sides" hero, which is built and now matches its mock. All work is on draft pull request #45.

- **Built:** hero signature background (Malaka's final signature path and animation, placement B5b variant A), Projects on Home with the S2-A lead slides, the E1 list and the real Phase 5 copy (6.13 done), the Pretty Sri Lanka and Experiments rows in Other projects, scroll animations ported (pinned work scene on wide screens with the typed address bar, blur transitions, header "/ Work", phone and reduced motion stay stacked)
- **Decided:** Other projects rows read "Where it all started: my first website." and "Experiments and early work →" (the Italian versions are Claude translations, not yet proofread), the split "two sides" hero (P1-1) replaces the B5b signature background, the name folds into the header, the hero device is back to ForValue
- **Audited:** a fidelity audit found Home at about 45% of the prototype and the whole site at about 20%, the fixes passed an independent tester (S29), a design audit found 9 problems
- **Changed rules:** new S32, threads look at their own work in Playwright before reporting (PR #47, waiting for merge), lesson that previews are static mocks so the real render must be compared with them

**Open items:** project slides fix, underside panel copy from Malaka, low-priority audit items, prerender (6.24), About, Skills, the scroll-detail card, the S31 code challenges, project pages, contact email setup (5.8), bendata permission (5.10), resume page and PDF (6.25), Namecheap email forwarding (around 24 November).

## Friday, 13 November 2026

**Project:** My Portfolio Website

**Summary:** A reset day for the build. The custom Phase 6 build was scrapped and prototype A at version 27 was ported into React as it is, and the model rules were rewritten by role. No new checklist items were ticked, dropped or added. All work stays on draft pull request #45.

- **Decided:** scrap the custom build and port the approved prototype A (v27) into React as it is, so the 12 November hero, signature, header and Projects work (including the split hero) is replaced, NavLabel is kept but unused, the Offers section still shows [brackets] where copy is missing, checklist items 6.10 and 6.13 stay ticked and now describe the port
- **Built:** the port of prototype A into React (commits on the rebuild branch), checked against the prototype with Playwright screenshots, [live build preview](https://claude.ai/artifact/2C1Q8P4suNCV8znWjSzwgH) version 11
- **Changed rules:** S15 and S16 rewritten by role (planner, executor and page tester threads run Opus 5.5 at medium effort, every other thread runs Sonnet 5.5 at high effort, the coordinator and the code challenger are named exceptions), this thread switched to Sonnet 5.5 high
- **Tooling:** code challenge editor gained Tailwind CSS support, Malaka asked for Tailwind CSS and TypeScript exercises as well

**Open items:** Home sections after the port (project slides, underside panel copy from Malaka, Offers copy), prerender (6.24), About, Skills, the scroll-detail card, the code challenges (S31), merge PR #47 (rules S32, models, S31) and PR #48 (diary 12 November), contact email setup (5.8), bendata permission (5.10), resume page and PDF (6.25), Namecheap email forwarding (around 24 November).

## Saturday, 14 November 2026

**Project:** My Portfolio Website

**Summary:** Inspiration day for the rebuilt site. Malaka asked for niche component inspirations, three were built into the site, and more picks from React Bits and shadcn were approved and previewed in place. The number of code challenges grew from 20 to 30. All work stays on draft pull request #45.

- **Found inspirations:** a thread searched 21st.dev without spending Magic calls and found 10 picks that passed a critic, then a React Bits and shadcn round found 9 and 9 more
- **Decided:** Malaka approved the 3 recommended 21st.dev picks (01 shutter flip, 03 departures board, 04 build log) placed all three with labels from his approved path text, approved the 6 recommended picks of the second round plus R10, R11, R12, S03 and S05, and in round 2 D01, A01, D09, A04, C07 and C11, code challenges grew to 30 (the 20 React ones plus 5 Tailwind CSS and 5 TypeScript, S31 changed)
- **Built:** the shutter flip on the Underneath title, a `git log --merges` build log beside the terminal (shows tooling pull requests until site pull requests merge), a "My path" split-flap board on the About page, and a reduced-motion fix (the Underneath terminal lines were invisible), [live build preview](https://claude.ai/artifact/2C1Q8P4suNCV8znWjSzwgH) version 12
- **Previewed:** 7 picks with slots on Home (R26, S10, R19 with S03, R12, R10, A01, C11) shown in the real site, the rest (R11, R17, S05, S26, S01, D01, D09, A04, C07) wait for their pages

**Open items:** Malaka's pick on the 7 in-place previews, Offers copy, underside panel copy, the dates on the path board, prerender (6.24), About and Skills pages, the code challenges, merge PR #47 (rules), contact email setup (5.8), bendata permission (5.10), resume page and PDF (6.25), Namecheap email forwarding (around 24 November).

## Sunday, 15 November 2026

**Project:** My Portfolio Website

**Summary:** Motion and layout day for the rebuilt site. Malaka asked for cursor effects and other motion, picked eight, and the Underneath section was reorganised into scroll beats with a layer stack that moves. Two more code challenges passed and the old Phase 4 files were cleaned up. All work stays on draft pull request #45.

- **Changed taste:** cursor-following effects are now wanted (the earlier "no cursor-following motion" is replaced), a motion round of 35 candidates was critic-checked and 11 passed (6.28)
- **Decided:** approved the fluid reveal on the Home hero (K01, the only cursor effect), keycap buttons, link underline, ruler scrubber (L03), bottom pill menu on phone (N04), gold hairline nav marker on desktop (N07), scrub field for the Lab (L02) and send stages (P03), not approved: measure crosshair, target brackets on project cards, morph loader, Underneath layout F (title, terminal, labelled layer stack and build log each come in as their own scroll beat, the build log opens from a `git log` line), stack motion F (layers lift one by one with their rows on scroll, hovering or tabbing to a row lifts its layer on desktop)
- **Built:** seven round-2 inspiration picks (two-door hero, C:\malaka> nav, tear ticket and questionnaire, undo toast, sticker peel, five-layer stack, Calm switch), after which Malaka had the doors and the sticker removed, the approved motion picks (fluid reveal, keycap buttons, link underline, phone pill menu, gold nav hairline, toast send stages, with the ruler scrubber and scrub field held until their pages exist), the Underneath scroll beats (title no longer cut off with Calm on or on phone), and the moving layer stack (off with touch, Calm and reduced motion, settles after fast scrolling), all checked in Playwright, [live build preview](https://claude.ai/artifact/2C1Q8P4suNCV8znWjSzwgH) versions 13 to 18
- **Fixed from Malaka's preview comments:** the shutter title plays once instead of resting shredded, the hero name no longer sticks mid-fold and snaps in the direction of scroll
- **Code challenges:** challenge 2 (ProjectCard) and challenge 3 (GitLog) passed, 3 of 30 passed and 1 skipped so far, challenge checks now happen once per build task
- **Cleaned up:** old Phase 4 files deleted (32 MB), the 16 old artifacts were not deleted because the prompt was denied
- **Merged pull requests:** #48 diary (12 and 13 November)

**Open items:** small label overlap on the layer stack while a lower layer is lifted (Malaka to say if it bothers), the held motion picks and the inspiration picks that wait for their pages, copy for Offers, the questions, "What protects it" and the MG mark, underside panel copy, the dates on the path board, Web3Forms wiring, prerender (6.24), About and Skills pages, the remaining 27 code challenges, deleting the 16 old artifacts (needs Malaka's approval), merge PR #47 (rules), contact email setup (5.8), bendata permission (5.10), resume page and PDF (6.25), Namecheap email forwarding (around 24 November).

## Monday, 16 November 2026

**Project:** My Portfolio Website

**Summary:** Fill-in and fix day for the rebuilt site. Every page now carries the approved Phase 5 copy, a second audit found 16 problems and its fixes passed a separate tester, and Malaka reshaped the Underneath section. All work stays on draft pull request #45.

- **Built:** every page filled with the approved Phase 5 copy (5 project pages with galleries and links, 8 Lab entries, the web resume, the About portrait, the AI section last on About), the Underneath overlap fixed, Antigravity and Cavalleria code links added, the Cavalleria Lab screenshot with a "photos belong to their owners" note under the S20 exception, [live build preview](https://claude.ai/artifact/2C1Q8P4suNCV8znWjSzwgH) versions 19 and 20
- **Audited:** a second audit found 16 problems, the fixes passed the S29 tester
- **Decided:** Malaka dropped the git log and the layer stack, and picked animated whoami commands (A1) with the scan cooling and the offers rising out of it (B2), so Underneath merges into the Offers section, to be built tomorrow
- **Researched:** a button round found 10 critic-passed niche buttons with a four-state preview grid, waiting on Malaka's picks (6.28)
- **Merged pull requests:** #50 diary (14 and 15 November)

**Open items:** the phone header is two lines tall, offer cards too narrow in Calm and reduced motion at 1280 wide, build of the whoami scan and Offers merge, Malaka's button picks, held motion picks and inspiration picks that wait for their pages, copy for Offers, the questions, "What protects it" and the MG mark, Web3Forms wiring, prerender (6.24), the remaining code challenges, merge PR #47 (rules), contact email setup (5.8), bendata permission (5.10), resume PDF (6.25), deleting the 16 old artifacts (needs Malaka's approval), Namecheap email forwarding (around 24 November).

## Tuesday, 17 November 2026

**Project:** My Portfolio Website

**Summary:** The Underneath and Offers rework was built, the second round of button designs was prepared, and the owner of officialbendata approved showing the site. No code was written for the bendata page, only the checklist was updated. All work stays on draft pull request #45.

- **Approved:** the owner of officialbendata gave Malaka the OK to put his site on the portfolio (5.10 ticked, which lifts "bendata stays off the site for now"), bendata-theme may now become a lead project with forvalue (Malaka to confirm)
- **Decided:** the bendata page carries a note on behalf of the owner's request and the work done, only the mobile version was graphically optimized, the desktop version got minor functionality and small graphical updates so it may show offset elements or broken layouts (new item 6.29, wording approved by Malaka first, no code until Malaka says so), Malaka rejected the first round of buttons except Q10 (dither gold stays the front primary)
- **Built:** the whoami and scan version of Underneath (A1 with B2): the git log, its build-time fetch and the layers were removed, the terminal types each command behind a gold caret, then the hex scan runs on, cools, and the offers rise out of it (light mode uses a wipe so it never goes grey-green), offer cards now full width in Calm and reduced motion at 1280 wide (the text used to spill out), checked in Playwright in light and dark, [live build preview](https://claude.ai/artifact/2C1Q8P4suNCV8znWjSzwgH) version 21
- **Researched:** a second round of 10 original, critic-passed button designs with four states each, recommended D01 scan flip, D03 letterpress and D09 scanline key, waiting on Malaka's pick (6.28)

**Open items:** Malaka's button pick, the two-line phone header, the bendata page note and build (ask Malaka before building), the v1 links at launch, resume PDF (6.25), copy for Offers, the questions and "What protects it", Web3Forms wiring, prerender (6.24), held motion and inspiration picks, the remaining code challenges, merge PR #47 (rules) and PR #51 (diary 16 November), contact email setup (5.8), deleting the 16 old artifacts (needs Malaka's approval), Namecheap email forwarding (around 24 November).

## Wednesday, 18 November 2026

**Project:** My Portfolio Website

**Summary:** Malaka scrapped the whole design, including Prototype A v27, the rebuild and the green palette, and sent the site back to Phase 4 in a new thread, "Redesign the whole site". Phase 3 plan, grill answers and Phase 5 content are kept. No build work happened, only design direction.

- **Decided:** all visuals restart at Phase 4, the Phase 3 plan, grill answers and Phase 5 content stay, the site must be SEO and CRO optimized in the end, all important content goes on the home page with details on separate pages
- **Rejected:** too much movement and scroll animation, the green palette (it looks environmentalist), the current navigation
- **Researched:** reference sites Malaka likes for structure and colour, webdevs.co.za (dark, orange-red, bold headings, pill buttons) and White Cat Studios (dark, gold, serif), used for inspiration only, not copied, first candidate sheet saved
- **Working rules:** one question at a time, previews of every option before Malaka chooses

**Open items:** new palette, navigation, fonts, hero and home layout, SEO and CRO plan, restarting the build on the new design, merge PR #51 (diary 16 and 17 November), contact email setup (5.8), Namecheap email forwarding (around 24 November).

## Thursday, 19 November 2026

**Project:** My Portfolio Website

**Summary:** The redesign was locked piece by piece in one day: palette, navigation, fonts, hero, home order, and the layouts for work, about, skills, resume and contact. Italian became the main language of the site. The SEO and CRO plan was drafted and old files were cleaned up. No build code was written, only previews and locks.

- **Decided:** palette Pitch Black #0A0000, Butter Cream #EBE0C7, brand red #B30000, accents Citrine #E8E03A on dark and Klein #2338C9 on light, footer dark in both modes, theme follows the system with a toggle, navigation R1 cell rail (left rail with numbered cells, language pill, theme toggle and a Hire me button, on phone a top bar plus bottom cells), fonts Bricolage Grotesque ExtraBold Condensed for headings, DM Sans for body and JetBrains Mono for numerals, hero L1 "big bleed" (large portrait circle bleeding off the right edge with a red crescent), home order hero, selected work, about, skills, resume summary, contact, work section P1 (device pair in panels that open on scroll, the one scroll animation left), About layout C, Skills S3 type wall, Resume R3 red split panel, Contact K2b (big email and an aligned form grid), Italian as the main language (Italian at /, English at /en/, Italian x-default)
- **Approved:** resume additions from LinkedIn, the InfiniteWorld (CAF) internship (June to August 2023), ENAC Canossa (2021 to 2023), Codecademy HTML and JavaScript certificates, a C, C++ and OOP skills line, Lyceum Wattala (Cambridge curriculum)
- **Researched:** SEO and CRO plan as a [Claude Doc](https://claude.ai/artifact/Dsvz1shCs2e35qKqPm56Qp) with four open decisions: a reply-time promise (recommended "I reply within 2 working days"), a Google Business Profile after the partita IVA, same or Italian slugs, title and description drafts
- **Cleaned up:** a second cleanup deleted about 85 MB of old files and 5 artifacts, the 16 earlier old artifacts were already gone, the idle thread "Review the build against the prototype" was resolved, dead artifact links were noted on checklist items 1.22, 4.10, 4.12, 4.14 and 4.16 (items stay ticked), old Phase 6 build folders deleted

**Open items:** the four SEO and CRO decisions, home page assembly with Italian first, Codecademy certificate links, copy for headings and buttons, restarting the build on the new design, merge PR #51 (diary 16 to 19 November), contact email setup (5.8), Namecheap email forwarding (around 24 November).

## Friday, 20 November 2026

**Project:** My Portfolio Website

**Summary:** Bendata became the main featured project and its page copy was approved. The SEO and CRO decisions were closed, the full home page was assembled and locked, and the project page layouts were designed. A separate thread started on a personal logo. No build code was written. Nothing was reported on 21, 22 and 23 November.

- **Decided:** Bendata is the main featured project and the first work panel, its page copy was approved in English and Italian (it says plainly that Malaka planned and directed the work and Claude Code wrote the code, with the real results of PageSpeed 67 to 82 and Lighthouse accessibility 92 to 97 and the mobile-only scope note), contact form promise "Rispondo entro 2-3 giorni lavorativi", Google Business Profile after the partita IVA is open (not part of launch), Italian page addresses (/chi-sono, /curriculum, /contatti, /lavori/forvalue, English under /en/), page titles and descriptions approved with Bendata included (/lavori/bendata), rail button "Contattami" instead of "Hire me" on Italian pages, home sections at least one full screen tall with no scroll snapping, footer one full screen and following the theme (Butter Cream in light mode, a rule at its top), home page v5 locked, project page layout a mix of X1 and X3 with at least five screenshots before any text and the device-pair image only on the project card
- **Researched:** a prompt for the Bendata chat to collect facts and screenshots, 11 Bendata screenshots saved with prices hidden, full home page assembly with all locked sections stacked, clash list found on the assembled page (Lab has a rail cell but no home section, footer invitation repeated Contact, four routes to the resume, red disc repeated), project page layouts X1 chapters, X2 sticky device column and X3 numbers first, merged layouts Y1 (screenshot grid) and Y2 (screenshot strip, recommended), waiting on Malaka's pick
- **Designed:** personal logo planning in a new thread, round 1 (A pure MG, B MG with one nod, C symbol first) where Malaka chose B and then asked for something more niche, round 2 (L1 Latin M with Sinhala ග, L2 moonstone G, L3 key-cut MG, recommended) after three critic rounds, waiting on Malaka's pick, the logo must work as a favicon and in one colour on contracts and receipts
- **Merged pull requests:** #51 diary (16 to 19 November)
- **Housekeeping:** the old previews thread hit its limit of attached images, so a new thread "Make redesign previews (part 2)" took over with the project page source copied to plan/redesign/project-page/source/

**Open items:** Malaka's pick between project page Y1 and Y2, logo pick, the approved Bendata pitch is four lines so a shorter line needs Malaka's approval, placeholders (footer invitation line, dummy P.IVA number, Accessibilità, Torna su and skip-link wording, hero and resume button labels, contact labels and options), the Lab page, About page, Resume page and the small pages (Contact, Privacy, Accessibility, 404) still to design, Codecademy certificate links, restarting the build on the new design, contact email setup (5.8), Namecheap email forwarding (around 24 November).

## Tuesday, 24 November 2026

**Project:** My Portfolio Website

**Summary:** Two more page designs were locked, the project page and the Lab page, and the About page moved from layouts to scroll timelines. The logo went through two more rounds with no pick recorded yet. No build code was written. Nothing was reported on 25 November.

- **Decided:** project page locked with the Y1 screenshot grid on desktop and the M1 swipe strip on phone (all eight shots in one row you swipe through), Lab page locked as a periodic table where each experiment is an element tile that turns into its project preview on hover or keyboard focus and opens an element card on click, with P-d on phone (three tiles across, a tap opens a bottom sheet), the idea of growing the preview into a full in-page view was tried and dropped, the card keeps its normal links, About page needs a timeline that moves forward as you scroll
- **Rejected:** the first Lab layouts (index list, specimen grid, terminal log) because the page is called Lab and should look like one, then the test-tube rack and lab notebook in favour of the periodic table, the About timelines K1 focus order, K2 squeegee window and K4 barber pole, logo directions B and C and the first pure-MG sketches
- **Designed:** project page phone alternatives M1 swipe strip, M2 stacked and M3 two per row, Lab round 2 (L4 periodic table, L5 test-tube rack, L6 lab notebook), five phone versions of the periodic table P-a to P-e, About page layouts A1 long story, A2 path ruler and A3 split spread, then two rounds of five scroll timelines each (K1 to K5, then K6 to K10) with critic loops until they were niche, K7 git log graph recommended (waiting on Malaka's pick), logo round 3 (M1 bridge and slit, M2 stacked, M3 roof tuck) and round 4 (ten abstract variants V1 to V10 in line art and negative space, including other letters and words, drawn on Opus 5.5 medium as Malaka asked, V7 lowercase mg recommended, waiting on Malaka's pick)
- **Merged pull requests:** #52 diary (20 November)
- **Housekeeping:** the finished threads "Run the React code challenges" and "Rebuild the site from the prototype" were resolved, the two logo threads were closed in the afternoon with no pick recorded

**Open items:** Malaka's pick for the About timeline and the logo, the Resume page, Contact, Privacy, Accessibility and 404 pages still to design, placeholders (footer invitation line, dummy P.IVA number, Accessibilità, Torna su and skip-link wording, hero and resume button labels, contact labels, Lab symbols and legend, new Lab and About wording), the approved Bendata pitch is four lines so a shorter line needs Malaka's approval, Codecademy certificate links, restarting the build on the new design, contact email setup (5.8), Namecheap email forwarding (around 24 November).

## Thursday, 26 November 2026

**Project:** My Portfolio Website

**Summary:** A design day. Malaka picked the About timeline and the Resume page got its first set of layouts, and the diary for 24 November went up as a pull request.

- **Decided:** About timeline K7 (git log graph), which locks the About page
- **Designed:** Resume page round 1 in three layouts: R-a, a printed A4 sheet with a sticky "Scarica il PDF" bar, R-b, rail-style cells lettered A to F, and R-c, a quiet timeline with a skills type wall (ranked R-a, R-c, R-b); the diploma is shown as "Previsto 2027" and the email as "non ancora attiva"
- **Housekeeping:** diary entry for 24 November written and opened as PR #53, checklist gained item 9.34 (merge PR #53), no checklist ticks

**Open items:** Malaka's pick for the Resume layout, Contact, Privacy, Accessibility and 404 pages still to design, merging PR #53, site email setup (5.8), restarting the build on the new design.

## Friday, 27 November 2026

**Project:** My Portfolio Website

**Summary:** The biggest design day so far. Every page of the redesign was locked, the logo set and the full prototype were approved, the launch moved to Christmas, and Malaka started a new round of custom UI elements before the build.

- **Decided:** Resume page Mix-1 (R-a's sheet plus a sticky lettered A to F side index) with A4 option A (cream sidebar), Contact page T-c (the chat, with its wording approved), Privacy and Accessibility layout b (numbered sections with a side index), the 404 (desktop from 768px is B-2 with B-3's sliced red 0, phone is B-3), the home page contact section without a second form (big email, GitHub and LinkedIn cells and a "Scrivimi un messaggio" button to the chat), launch moved from Saturday 28 November to Friday 25 December 2026, Release 2 to Friday 1 January 2027, kept from the element lab round 1 only scroll C, scrollbar C, selection C, toggles C and loader C (enters from the left, leaves to the right), and a standing approach for custom elements (references from sites and libraries, custom results, critic loops, three survivors per element)
- **Designed:** Resume layouts Mix-1 and Mix-2 with A4 options A and B, Contact rounds P-a to P-c, Q-a to Q-e (envelope, postcard, telegram, notebook, parcel label) and T-a to T-e (receipt, boarding pass, chat, technical drawing, take-a-number), Privacy and Accessibility layouts, 404 rounds a to c, B-1 to B-5, E-M1 and E-M2 and N-1 to N-3, the final logo set (dark, cream, one-colour black with PDF, white, optional glow, side rail versions, favicons, apple-touch and 512 icon, PNG exports, plus a transparent tab favicon whose letters switch with the browser theme and a sharper mitre fix for the 512 icon), the full redesign prototype of all locked pages in Italian and English with dark and light and the final logo (approved, then updated so the home page has no second form), element lab round 1 (14 elements, three options each) and round 2
- **Housekeeping:** skills copy fixed ("(InnoDB)" dropped, MariaDB and MySQL moved under "A scuola" with C and C++, Java reads "programmazione a oggetti, metodi, basi di networking", "In apprendimento" is only React and accessibilità) and the locked previews re-rendered, copy approved for the logo set, Privacy, Accessibility (motion line still draft), 404, contact form messages, footer line and photo-owner note, Codecademy links received, the build handoff written (plan/redesign/HANDOFF.md), the "part 2" redesign thread resolved and part 3 took over, checklist dates updated for 3.3, Phase 8 and Phase 11, no ticks

**Open items:** Malaka's picks for the rest of the element lab, project pages for the other five projects (only Bendata has one), the English chat lines are an unapproved translation, Lab "provisional" marks, the Phase 10 launch video needs a new plan, site email setup (5.8 and 3.13) and Namecheap forwarding, Accessibility motion line, restarting the build from the handoff on the new design.

## Saturday, 28 November 2026

**Project:** My Portfolio Website

**Summary:** Research and experiments on transitions and the cursor. Malaka chose the dark/light transition and the cursor system was added to the full prototype across all pages, with several fixes.

- **Decided:** dark/light transition "Crescent field, 3B Moon phases" (not built yet), nothing goes into the site until Malaka says go
- **Designed:** the Ink Spread Lab prototype and its research report (recommended Canvas 2D at quarter resolution run by GSAP, 0.9 s, a 150 ms fade under reduced motion), ink growing from the centre on the light/dark toggle (0.7 s), five page transitions Eclipse, Seam, Tear, Turn and Brush with critic loops (Eclipse recommended for page changes, not picked yet), element lab round 3 (ten elements, three options each, picks one element at a time starting with buttons), and the cursor system in the full prototype (a 36px inverting circle that snaps to links, buttons and fields, a thin text bar, a keyboard focus ring in yellow on dark and blue on light with an orbiting red arc, squircle corners, hidden on touch), fixed over versions 4 to 10: the original "Apri i progetti" button and "Vedi il curriculum" link put back, clicks go to the snapped element, photos and large cards get an outline ring, a real theme swap with a soft halo instead of colour inversion, the halo pinned to the element's edges, and the nav logo and circular buttons fixed
- **Housekeeping:** checklist had no changes, open pull requests as known are #53 (diary), #47 (S32 rules, 9.30) and draft #45 (Phase 6 build)

**Open items:** Malaka's choices on the ink (brand red or theme ink, sweep or drop, duration), the page transition and the button picks, building the theme switch, rest of the element lab, project pages for the other five projects, site email setup (5.8 and 3.13), the Phase 10 launch video plan, launch about 25 December and Release 2 about 1 January, merging PR #53 and the new diary pull request.

## Monday, 30 November 2026

**Project:** My Portfolio Website

**Summary:** A long polish day on the full prototype (versions 24 to 40). Malaka tightened the corner and padding rules, the About timeline was rebuilt as a growing line, and he asked for a big batch of new work to be ready by the next day. The old files were cleaned out, and the diary and two small pull requests were merged.

- **Decided:** corners inside cards follow one rule (inner = outer − 1.75 × padding) with four padding levels (0.375, 0.5, 1 and 1.5rem), device mockups keep round corners and everything else becomes a squircle, rem and em instead of px except for hairlines, the About timeline stays a straight line with the git branch kept, years on the timeline (Terza 2024/25, Quarta 2025/26, Oggi 2026/27), delete the old files and artifacts from the cleanup report except two threads, and five redesigns of each flagged element, welcome screens, scrollbars and a site audit, each checked by a critic on Opus 5.5 medium
- **Designed:** the resize cursor options (Rail recommended, Twin beads second, no pick yet), the menu hover tile so every item gets an equal, centred frame, the logo given the same tile, the same tile for every hover frame that was clipped (EN/IT switch, PDF switch, resume tabs, side index links, contact chips) with a critic round, a squircle sweep over every box that still had square corners, a report on nested corners with before and after sheets, and the About timeline rebuilt as a line that grows as you scroll (the first dot pops in, the pen bead stays centred, text stays until the next node, photos, tech tags, a merge label and a counter, the final HEAD line was dropped, all stages stay shown after the last one, even spacing between dots)
- **Merged pull requests:** #53 diary (24 and 26 to 28 November), #54 rules palette pointers (S6 and N9 now point to the redesign palette), #55 Lenis 1.3.29 added as a dependency on the rebuild branch (not used yet)
- **Housekeeping:** the project folder went from 875 MB to 135 MB and 33 old artifacts were deleted, four idle threads were resolved (custom UI elements, ink-spread research, redesign part 3, previews part 2), the Invia button was changed to a rounder corner level, the home page phone overflow was found by the audit, the full prototype went to v40, checklist item 9.34 ticked

**Open items:** the year for the Clienti stage, a decision on true pill ends for pill buttons, Malaka's picks for the resize cursor, the audit, the flagged element redesigns, welcome screens and scrollbars (all started that night), the page transition and the rest of the motion choices, project pages for the other five projects, site email setup (5.8 and 3.13), the Phase 10 launch video plan, launch about 25 December and Release 2 about 1 January, restarting the build from the handoff.

## Tuesday, 1 December 2026

**Project:** My Portfolio Website

**Summary:** Everything Malaka asked for the night before came back and was tested: the visual audit and its fixes, the new language, theme and resume index elements, the welcome screen, the loader exit and the scrollbar, and a motion lab with seven animations that passed the critic. The full prototype went from v41 to v50.

- **Decided:** the cursor waits 300 ms on a button or link before it morphs (180, 250 and 280 were tried first), fix every finding of the v37 audit (sentence case for the Privacy, Accessibilità and 404 titles, keep the chat bubbles, keep the white A4 page), the English Contact, Privacy, Accessibility and 404 pages get the full footer, elements: theme tile T2 (moon phases), resume index R5 (git line) and language switch S6 (a "→ EN" / "→ IT" arrow tile, a mix of S1 and S3), welcome screen W2 Moon phases, loader exit L6 "Rain in stop-motion" (a mix of L3 and L5, chosen after a tie), and the scrollbar goes back to the original S5 Moon progress from round 1
- **Designed:** the flagged-elements round (15 options, 9 passed the critic in two families), the visual audit v37 (18 findings plus five small ones on the re-audit of v41, all fixed in v41 to v49, then passed by an independent tester on 18 pages at 15 widths), the welcome screen and scrollbar lab, loader exit rounds I to L with critic loops (Malaka rejected circular reveals and asked for five completely different ink splashes, the final five were Flick, Brush sweep, Ink rain, Seam splash and Stop-motion splat), the site motion lab (14 animations, 7 survived two critic rounds: T1 Rail to title, T4 Quiet lift, R1 Line rise, R2 Hairline first, H2 Tile roll, H4 Arrow pass, S2 Rail progress), and the theme toggle icon fixed on Lab (v50)
- **Merged pull requests:** none
- **Housekeeping:** the welcome package (W2, L6, S5) was handed to the redesign planner for the prototype build, the tester threads and critic threads were resolved as they finished

**Open items:** Malaka's pick for the page transition (T1 Rail to title is recommended, T4 on phones, or none), his choices on the other motion lab animations, the welcome screen, exit and scrollbar still to be built into the prototype and tested, the Clienti year, true pill ends, project pages for the other five projects, site email setup (5.8 and 3.13), the Phase 10 launch video plan, launch about 25 December and Release 2 about 1 January, restarting the build from the handoff, PR #45 (draft build) and #47 (S32 rules).

## Wednesday, 2 December 2026

**Project:** My Portfolio Website

**Summary:** Audits and motion. Malaka asked for a full check of the home page against the other pages and built nearly all of it, picked the ink rain page transition, and the new motion lab reached its fourth set. The full prototype went from v52 to v60.

- **Decided:** build all 12 findings of the home page audit (the welcome plays only on the home page, the footer's "Hai un'idea?" block is hidden on home, home Curriculum cut to the red card with three one-line highlights and the full list stays on the Curriculum page, matching heading sizes and spacing, 404 links, Lab with one main heading), the home certificates line shortened to "3 certificati Codecademy (HTML, JavaScript, CSS)", the page transition P3 Ink rain (solid ink in the other theme's colour with a thin red lip, about 0.5 s, no ink for new-tab clicks, the PDF resume or reduced motion), clicking the logo goes to the top of the home page, the home photo runs full bleed to the screen edge (option B), the text selection uses the opposite theme's colours, the 404 uses React Bits GlitchText, and from now on every approval request comes with before and after previews
- **Designed:** fixes to the S5 moon scrollbar after its audit (a track click no longer opens a project, the moon is round, a brighter red on dark, the normal scrollbar returns in high contrast mode, the thumb now stays under the cursor to the end of the page), the Ink rain page transition built into every page (v59), a home page audit with 12 findings (v53) and a re-audit (v56) with three new ones (footer height, carousel ring, scrollbar line over the 404 "4"), motion lab sets 2 to 4 with critic rounds, text selection options (the critic cut solid red), and three 404 glitch setups (two always-on versions failed the critic for never stopping)
- **Merged pull requests:** none
- **Housekeeping:** the tester passed v55, v56, v59 and v60, a report priced all the project's threads at API list prices (about €1,126 since 30 October), the "Map where motion fits on the site" thread ran, several motion and flagged-element threads were resolved

**Open items:** Malaka's choices on the rest of the motion lab, the hero intro, the theme switch transition, merging PR #56 and #45, the Clienti year, true pill ends, project pages for the other five projects, site email setup (5.8 and 3.13), the Phase 10 launch video plan, launch about 25 December and Release 2 about 1 January, restarting the build from the handoff.

## Thursday, 3 December 2026

**Project:** My Portfolio Website

**Summary:** Malaka approved a long list of motion picks and sent the theme switch back for new ink splash patterns. The re-audit fixes are built as v61 and wait for his yes before they are published.

- **Decided:** the motion picks (G1, G3 and G5 from set 2, K2 from set 3, the About timeline with words at the tip, work devices that settle, results where "before becomes after", the home statement that sharpens word by word without pinning, the home path, and a chip on "sull'accessibilità" in the opposite theme's colours), the 404 glitch with the slices mode that runs for 1400 ms on load and on each click, the text selection in the opposite theme's colours, the hero intro is still open (M2 and M3 were rejected), the theme switch is not decided yet
- **Designed:** the theme switch as a slow ink seep from the toggle: venom-style versions (Malaka: "not really fitting, use ink splash style"), then a round of five ink splash seeps, then a round of five new splash patterns where the critic cut three, leaving X4 Brush flick (recommended) and X1 Crown splash with the red edge off by default, and the re-audit fixes built into v61 (equal footer height, carousel ring, no line ending in a skills slash, scrollbar line off the 404 "4", full bleed home photo)
- **Merged pull requests:** none
- **Housekeeping:** the motion picks were sent to the redesign planner for the prototype build, the loader exit critic thread and the audit tester thread are waiting for the next round

**Open items:** Malaka's pick between X4 Brush flick and X1 Crown for the theme switch, his yes to publish v61 and the tester on it, building the motion picks into the prototype with before and after previews, the hero intro, merging PR #56 (diary 30 November and 1 December) and #45, the Clienti year, true pill ends, project pages for the other five projects, site email setup (5.8 and 3.13), the Phase 10 launch video plan, launch about 25 December and Release 2 about 1 January, restarting the build from the handoff.

## Friday, 4 December 2026

**Project:** My Portfolio Website

**Summary:** Malaka picked the ink soak for the theme switch, and the audit fixes were built as v66. PR #56 was merged.

- **Decided:** the theme switch is S6 Soak through (ink soaking through the paper grain from the toggle, 1.5 s), replacing the Crescent field Moon phases switch, and its handoff went to the redesign planner
- **Designed:** four critic-passed ink options for the theme switch (S6 Soak through, S7 Along the grain, S2 Feathered bleed, S1 Wet bloom), and the audit fixes built as v66 (links on one line, no flash before animations, scripts hosted on the site, the S5 scrollbar hidden below 768 px, "Chi sono" on one line at 320 px, one Tab stop per project, a Bendata GSAP warning fixed)
- **Merged pull requests:** #56 (diary, 30 November to 3 December)
- **Housekeeping:** the whole-prototype audit thread ran, and the motion lab research thread and several critic threads were resolved

**Open items:** the tester on v66, the Soak through switch built into the prototype, the hero intro, merging PR #45, the Clienti year, true pill ends, project pages for the other five projects, site email setup (5.8 and 3.13), the Phase 10 launch video plan, launch about 25 December and Release 2 about 1 January.

## Sunday, 6 December 2026

**Project:** My Portfolio Website

**Summary:** A short check of what Cloudflare needs for Release 2. Nothing in the account was changed.

- **Decided:** none
- **Designed:** none
- **Merged pull requests:** none
- **Housekeeping:** the "Prepare Cloudflare for Release 2" thread listed what is needed (nothing was changed in the account)

**Open items:** the Cloudflare preparation, Malaka's picks on the scroll lab, the tester on v66, merging PR #45, launch about 25 December and Release 2 about 1 January.

## Monday, 7 December 2026

**Project:** My Portfolio Website

**Summary:** A big day. The old prototype got shorter link texts, and Malaka asked for a completely new redesign with total freedom. It went from v1 to v4 in one day, each version audited and corrected.

- **Decided:** shorter link texts (home GitHub "@Malaka-Gonawala", LinkedIn "in/malaka-gonawala", the certificate "CSS Transitions & Animations", built as v68), a whole new redesign artifact with total freedom (fonts and stack locked, the palette may change) built by one thread and audited by another, both on Opus 5.5 medium, two-factor sign-in on Cloudflare is done and the rest of the Cloudflare preparation waits for Release 2 week, and from his review of v1 and v2 (liked the hero, the new Lab, the top of About and "Guido un team di agenti IA"; disliked the unfixed menu and the site not filling the screen; wanted more animation, transitions, scroll effects and cursors)
- **Designed:** the redesign "Recto / Verso" v1 and v2 (18 pages, audit rounds clean), v3 (fixed menu, full width, custom cursor, ink transitions), and v4 from Malaka's 14 points (new menu, held project cards, project index, timeline, loader, page transition, text reveal, Lenis smooth scroll, custom scrollbar, sun and moon toggle, bigger logo, citrine and Klein accent colours, background options), a re-assessment of webdevs.co.za (19 reuse items, five first picks and a skip list), and a scroll lab of four new effects (RL, EF, NR, IU)
- **Merged pull requests:** none
- **Housekeeping:** the end to end test of v67 passed, four small link wrap fixes went to the planner, the v4 audit closed clean, a rate limit was hit briefly

**Open items:** Malaka's picks on the scroll lab, his feedback on v4, the Cloudflare preparation near Release 2, merging PR #45, launch about 25 December and Release 2 about 1 January.

## Tuesday, 8 December 2026

**Project:** My Portfolio Website

**Summary:** The redesign reached v5. Malaka picked the Contour background and the "Name drop" loader and tried the first easter eggs.

- **Decided:** from his list for v5 (fix the off-centre elements, the cursor on the top layer and morphing only after 0.1 s still, word by word reveal only on wrapped headings, multi-line headings revealed one line at a time, a new loader, a new page transition, cursor-reactive backgrounds, a redesigned work section), the Contour background (made less prominent with a translucent veil after "still too prominent"), loader C "Name drop" (polished: iris removed, the name stays put), and the easter eggs so far (the console message, tab away and "Sei qui", the stamp, the behaviour eggs)
- **Designed:** three backgrounds (Moons, Contour, Ink), counter loaders from 0 to 100 and five generic loaders (rejected), niche loaders after critic rounds (C Name drop, D Work deck, E Contour drain, F Station board, G Receipt), and four rounds of easter eggs
- **Merged pull requests:** none
- **Housekeeping:** the audit thread checked redesign v2 and v5 and closed clean

**Open items:** the "Menu" label, the easter egg choices, a stress test of v5, merging PR #45, launch about 25 December and Release 2 about 1 January.

## Wednesday, 9 December 2026

**Project:** My Portfolio Website

**Summary:** A full stress test of the redesign found 3 critical, 6 moderate and 14 minor issues, and the builder fixed them over several retests. Malaka settled the launch easter eggs.

- **Decided:** the About page opens with who Malaka is ("Sono Malaka Gonawala, sviluppatore front-end. Creo siti web per ristoranti, barbieri e piccoli negozi."), five easter eggs for launch (fast scroll note, copy email note, tab away, "Sei qui", the crescent stamp on double click), the sixth (a double click on the logo rewinds to the old site) kept for Release 2, links to other sites open in a new tab, school years written as "Terza superiore", "Quarta superiore" and "Quinta superiore" (3rd, 4th and 5th year high school in English), and pop-up notes are disliked
- **Designed:** the stress test (about 1,100 checks and a second full pass, report published), the fixes and three retests, a button "Scopri di più su di me" on the home About, project previews that stay on screen and no longer jump near the right edge, and page transitions that name the page they go to
- **Merged pull requests:** none
- **Housekeeping:** the easter eggs thread was resolved, and the tester closed the stress test after the third retest

**Open items:** the share image for link previews, the "Menu" label, merging PR #45, launch about 25 December and Release 2 about 1 January.

## Thursday, 10 December 2026

**Project:** My Portfolio Website

**Summary:** The packages got their own page and the last stress test items were fixed and retested.

- **Decided:** the service packages are shown on one page and each card opens the contact form with that package already filled in, and the remaining stress test items were approved for fixing
- **Designed:** a Pacchetti / Packages page (05 in the menu) with the contact page linking to it, and the leftover fixes (text spacing, the theme toggle queue, theme kept across pages, a menu without JavaScript, one font file, hover rules for pointer devices only, form limits and a spam trap, WebP images with phone sizes, share image tags)
- **Merged pull requests:** none
- **Housekeeping:** the full suite passed (280 runs, 0 failures), and the tester retested twice and closed the stress test

**Open items:** the share image, the "Menu" label, merging PR #45, launch about 25 December and Release 2 about 1 January.

## Friday, 11 December 2026

**Project:** My Portfolio Website

**Summary:** Prices and packages were agreed, and the share image was chosen. The build moved to a second builder thread.

- **Decided:** the three packages with their prices (Vetrina, Sito completo with a recommended pick, and Negozio Shopify), an optional yearly maintenance, final prices shown without VAT (regime forfettario), two revision rounds then paid, half paid up front and half before go-live, and the share image is E "Wall of work" with the email on it
- **Designed:** market research for the prices, three page transition options (Eclipse, Two sides, Turn), and share image options (portrait and work led versions, A to G)
- **Merged pull requests:** none
- **Housekeeping:** a second builder thread replaced the first one, which had hit its limit, and the tester reported and the builder fixed seven issues

**Open items:** the page transition pick, card previews for the packages, the "Menu" label, setting up the site email (5.8), merging PR #45, launch about 25 December and Release 2 about 1 January.

## Saturday, 12 December 2026

**Project:** My Portfolio Website

**Summary:** The page transition became sharp red strips, the contact flow became two steps, and the home page was trimmed and then reopened because it felt too static.

- **Decided:** the page transition is sharp solid red strips (rounded drips and two tone rejected), the Bendata screenshot strip uses the Moon cursor when dragged, the contact page is two steps ("Passo 1 di 2", packages first), the home logo does nothing on the home page, and the home gets 10 effects to choose from after Malaka said it was too static
- **Designed:** a custom red scrollbar with drag and glide on the Bendata strip, phone layout fixes (L1 to L4), a fix for the "Torna su" button, a trimmed home (about 8,700 px down to about 6,100 px), and 10 critic-passed home effects (12 built, 2 cut over 3 critic rounds) with desktop and phone images in both themes
- **Merged pull requests:** none
- **Housekeeping:** seven versions were published, the tester now clicks all 660 controls in every retest, and the home engagement thread and its critic thread ran

**Open items:** Malaka's picks on the 10 home effects, the larger email text fix, the "Menu" label, merging PR #45, launch about 25 December and Release 2 about 1 January.

## Monday, 14 December 2026

**Project:** My Portfolio Website

**Summary:** Malaka picked five home effects and three fixes, and they were built and previewed.

- **Decided:** five home effects (Bendata pinned build-up with the image expanding, Pretty Sri Lanka expanding on scroll, hero name letters that pop one at a time, a slim hero marquee, an inverted packages panel), a fix for the chat avatars (hidden), the page stepper reads "- 0 +", and the package card hover flicker
- **Designed:** the five effects in a lab and then in the redesign, a letter effect that lights up and fades like on Coolors, and a second critic round on 10 new scroll effects
- **Merged pull requests:** none
- **Housekeeping:** two older threads were resolved

**Open items:** Malaka's yes to publish the home effects, picks on the 10 new scroll effects, merging PR #45, launch about 25 December and Release 2 about 1 January.

## Tuesday, 15 December 2026

**Project:** My Portfolio Website

**Summary:** The home effects went live in the redesign, Malaka chose seven more scroll effects, and he said "go" to the production build.

- **Decided:** seven more scroll effects (06, 07, 09, 10, 11, 13, 15, with 08, 12 and 14 dropped), the packages intro "Prezzi chiari, niente sorprese." ("Clear prices, no surprises."), deposit lines on the package cards, a scroll cue "Scorri" beside the word, and to go to production
- **Designed:** the home effects 1 to 5 and fixes (hero buttons below the fold, aria labels, resize pin, hover bridge), then the new effects and the deposit lines, with the last tester pass all green, and a production handoff for the React build
- **Merged pull requests:** none
- **Housekeeping:** a thread "Build the production site for launch" (Opus 5.5 medium) started porting the redesign to React, and Malaka's own launch items were listed (the form key, email forwarding, the accountant on prices, the launch date)

**Open items:** the production build, a content audit, email forwarding for the site address, the contact form service, merging PR #45 and #47, launch about 25 December and Release 2 about 1 January.

## Wednesday, 16 December 2026

**Project:** My Portfolio Website

**Summary:** The production build is a draft pull request and passed its tests. The domain moved to Cloudflare, site email forwarding is live, and the launch plan changed to Cloudflare hosting.

- **Decided:** launch on 25 December 2026, the domain's DNS moves to Cloudflare, the launch site is hosted on Cloudflare (not GitHub Pages), the contact form goes through a Cloudflare Worker and Email Routing (no Web3Forms), the Motion line on Accessibility, the Bendata resume entry and the project screenshot captions, and after the launch a Gmail "Send mail as" for the site address and moving or renewing the domain before it expires
- **Designed:** the production build PR #57 (draft, tester passed all, 4 fixes, 336 checks, 0 failures), every screenshot fitted to its device frame, and a content audit of PR #57 (blockers: no form key, no email, a statistics tool claimed but missing, placeholders on Privacy, Accessibility and Lab, no /v1 page, five projects without pages)
- **Merged pull requests:** none
- **Housekeeping:** an analytics account was created and its snippet sent to the builder, DNS moved (nameservers on Cloudflare, GitHub address records and the www name), email forwarding to Malaka's inbox is live and tested, the www certificate is still missing and gets fixed at launch, and the launch steps are in LAUNCH-cloudflare.md

**Open items:** the Worker and its mail secret on launch day, confirming the address on the site (5.8), the missing pages and placeholders, the www certificate, merging PR #57, #45 and #47, Release 2 about 1 January.

## Thursday, 17 December 2026

**Project:** My Portfolio Website

**Summary:** Malaka picked the Index roll as the new page transition and asked for it to be slower and then polished. The old v1 site passed its tests for the launch.

- **Decided:** the page transition is B3 Index roll (a number rolls with the page name) on condition that the page behind it stops shifting, it should be slow enough to read the page name (about 1.4 s), the polished version was approved ("ok send to be published"), and equal-width digits for every number on the site were requested
- **Designed:** a lab of 10 critic-passed page transitions, the Index roll fixed (the home ticker no longer moves behind it and the cover is solid before the swap), then slower with a larger page name, then polished (custom easing, blur only on the moving digit, number fades in, name letters rise, thicker red rule), two equal-width digit options with before and after previews, and the Index roll built into the launch site as PR #60
- **Merged pull requests:** none
- **Housekeeping:** the old v1 site (PR #59) passed the tester, and the tester found one number jump on arrival in PR #60 that was fixed and retested across 538 page pairs

**Open items:** Malaka's merge of PR #59 and #60, the digit pick, the footer name redesign, merging PR #57 and the launch on 25 December, Release 2.

## Friday, 18 December 2026

**Project:** My Portfolio Website

**Summary:** A day of launch-site polish. The footer name was redesigned, all images moved to AVIF, the site got a browser-language redirect, and three pull requests were merged into the launch branch.

- **Decided:** equal-width digits using the font's own tabular digits (the 1 gets a foot), the footer name "Sliced, 2 lines" with a bigger size and better readability (the first set of eight options was called generic, so five new ones were made), all site images as AVIF with WebP as the fallback, graph files removed from the open pull requests so they stop conflicting, a first visit in the visitor's browser language (Italian browsers get Italian, others English, a language chosen with the button always wins, search engines are not redirected), a minimise movement toggle near the theme toggle, and anime.js is waiting for Malaka's answer on whether it replaces GSAP
- **Designed:** the phone speed fixes (page weight about 443 KiB down to about 296 KiB, Lighthouse about 100 on phone and desktop), the sliced footer built as PR #63, the digits built as PR #61, the browser-language redirect as PR #64 with a draft privacy sentence for its cookie, three looks for the reduce motion toggle (a Trail tile, a labelled chip and an Arc tile), and previews for better project page calls to action and three new home blocks (a trust line, "Come funziona" and a FAQ)
- **Merged pull requests:** #59 (the old v1 site at /v1/), #62 (phone speed and AVIF images), #63 (footer signature)
- **Housekeeping:** the tester passed #61, #62, #63 and #64, the merge conflicts on #60 and #61 were cleared, the speed report taken on Malaka's browser scored low mostly because of an extension, and the lighthouse thread was resolved

**Open items:** Malaka's merge of #60, #61 and #64, the privacy sentence for the language cookie, the reduce motion toggle pick, anime.js, the project page and home content picks, merging PR #57 and the launch on 25 December, Release 2.

## Saturday, 19 December 2026

**Project:** My Portfolio Website

**Summary:** The launch site is live for testing on a Cloudflare address, the contact form was tested end to end, and four pull requests were merged. Sending mail from the site address and the Google Business Profile were started and paused.

- **Decided:** the reduce motion control should be understood the first time (a labelled "Riduci movimento" chip on desktop, a compact version or a settings page on phone, the pick is still open), the free outside mail relay (Brevo) for sending as the site address with its four DNS records approved and the existing SPF record left alone, contact form mail now comes from the site address instead of a "sito@" one, the deploy hook is deleted, the Cloudflare address stays public until launch and is turned off after it, on launch day the production branch is switched to main before PR #57 is merged, and the Google Business Profile waits until the partita IVA exists (Service business is the only possible type)
- **Designed:** the launch branch built and deployed on Cloudflare Workers (the five page checks passed), the contact form working end to end with the private address stored as an encrypted secret and the test mail arriving, three placements for the reduce motion control, and seven copy and paste prompts for Claude in Chrome in plan/launch (merge small pull requests, connect Workers Builds, the mail secret, the launch merge, domains, turning off the extra address, the registrar transfer)
- **Merged pull requests:** #60 (Index roll), #61 (equal-width digits), #64 (browser language), #65 (contact mail from the site address)
- **Housekeeping:** a Brevo account was created by Malaka and its domain added in manual mode, a thread "Set up my business account" was opened and paused, Workers logs are optional and still off

**Open items:** the reduce motion placement pick, anime.js, the privacy sentence for the language cookie, the Brevo DNS records and Gmail "Send mail as" test, project page calls to action and home content picks, merging PR #57 on launch day (production branch to main first), Release 2, the domain transfer after launch, the Google Business Profile after the partita IVA, launch about 25 December and Release 2 about 1 January.
