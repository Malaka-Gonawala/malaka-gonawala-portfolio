import { REWIND } from "../../components/Layout.jsx";

export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap page-h about-h" aria-labelledby="h1">
        <h1 id="h1" className="disp page-t">
          About
        </h1>{" "}
        <figure className="ab-p">
          <img
            src="/img/portrait.jpg"
            srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w, /img/portrait.webp 720w"
            sizes="(max-width: 53.75em) 100vw, 50vw"
            alt="Malaka Gonawala"
            width="720"
            height="720"
          />
        </figure>{" "}
        <p className="stmt big">
          I'm Malaka Gonawala, a website developer. I build websites for
          restaurants, barbers and small shops.
        </p>{" "}
        <p className="lede ab-more">
          {
            'I\'m in my fifth year at Istituto Tecnico e Liceo "Enrico Mattei", studying computer science. Bad UX irritates me, so I build websites that are easy for everyone to use. The answer is '
          }
          <span className="he">accessibility</span>
          {
            ": an accessible site works for everyone, including people who use only a keyboard or a screen reader (a program that reads the page aloud)."
          }
        </p>
      </section>{" "}
      <section className="wrap ab-cl" aria-labelledby="cl-h">
        <div className="sec3">
          <h2 id="cl-h" className="h2 ch">
            Client work
          </h2>
        </div>{" "}
        <p className="lede">
          Alongside school I build websites for real businesses: a streetwear
          shop, a cleaning and reception company and a barbershop in Milan.
        </p>
        <ul className="ab-cl-l">
          <li>
            <a className="tl" href="/en/work/bendata">
              Bendata
            </a>
            {" · Shopify streetwear store"}
          </li>
          <li>
            <a className="tl" href="/en/work/holo-service">
              Holo Service
            </a>
            {" · cleaning and reception company"}
          </li>
          <li>
            <a className="tl" href="/en/work/shitos-barber">
              Shitos Barber
            </a>
            {" · barbershop in Milan"}
          </li>
        </ul>
      </section>{" "}
      <section
        id="commitment"
        className="wrap aiteam ethic"
        aria-labelledby="et-h"
      >
        <div className="sec-h rl">
          <h2 id="et-h" className="h2 ai-t">
            My commitment
          </h2>
          <p className="lede">These are the rules I follow in my work.</p>
        </div>{" "}
        <ol className="ai-grid">
          <li className="ai sq">
            <span className="lbl">01</span>
            <h3 className="h3">Privacy</h3>
            <p>
              {
                "I follow the GDPR (EU Regulation 2016/679). I collect only the data I need, tell you why, and delete it when you ask. No ads, no tracking cookies, no selling of data."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">02</span>
            <h3 className="h3">Italian and EU law</h3>
            <p>
              {
                "I commit to following the Italian and EU laws that apply to my work, from data protection to cookie rules. If I am not sure about a rule, I say so and check it."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">03</span>
            <h3 className="h3">Accessibility</h3>
            <p>
              {
                "I design websites so that everyone can use them, with WCAG 2.2 level AA as the benchmark."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">04</span>
            <h3 className="h3">Honesty about AI</h3>
            <p>
              {
                "I use AI to build. I plan, direct and check the result. If you are talking to an AI assistant, you will know."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">05</span>
            <h3 className="h3">{"Other people's work"}</h3>
            <p>
              {
                "I use fonts, images and code within their licences. Group work is presented as group work."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">06</span>
            <h3 className="h3">Confidentiality</h3>
            <p>
              {
                "What you trust me with stays between us. I publish a client project only with their permission."
              }
            </p>
          </li>
          <li className="ai sq">
            <span className="lbl">07</span>
            <h3 className="h3">Plain terms</h3>
            <p>
              {
                "Prices and conditions are written down before I start. I do not promise results I cannot guarantee."
              }
            </p>
          </li>
        </ol>
      </section>{" "}
      <section className="git3" aria-labelledby="pl-h">
        <div className="wrap sec3">
          <h2 id="pl-h" className="h2 ch">
            My path
          </h2>
        </div>{" "}
        <ol className="wrap gl3">
          <span className="gl3-line" aria-hidden="true">
            <i />
          </span>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>3fa91c2</code>
                <span className="st">Done</span>
              </p>{" "}
              <h3 className="gn-h disp">Pretty Sri Lanka</h3>
              <p className="gn-sub lbl">Where it all started</p>
              <p>
                It started around the end of 2020 with Pretty Sri Lanka, a
                course exercise and the first website I ever put online.
              </p>
              <figure className="gn-i sq" data-cursor="view">
                <img
                  src="/img/psl-d.jpg"
                  srcSet="/img/psl-d-320.webp 320w, /img/psl-d-640.webp 640w, /img/psl-d.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  loading="lazy"
                  width="1200"
                  height="750"
                />
              </figure>
              <p>
                <a
                  target="_blank"
                  rel="noopener"
                  className="tl"
                  href="https://prettysrilanka.netlify.app/"
                >
                  Pretty Sri Lanka
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                  <span className="sr">{" (opens in a new tab)"}</span>
                </a>
              </p>
              <p className="note">
                Photos belong to their owners. I'll remove them on request.
              </p>
            </div>
          </li>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>8d04be7</code>
                <span className="st">Done</span>
              </p>{" "}
              <h3 className="gn-h disp">3rd year high school</h3>
              <p>Russian Roulette in Java and the HTML/CSS/JS manual.</p>
            </div>
          </li>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>c5e7a10</code>
                <span className="st">Done</span>
              </p>{" "}
              <h3 className="gn-h disp">4th year high school</h3>
              <p>
                My first portfolio site, Cavalleria su due ruote, ForTheRoot,
                Antigravity Bikes.
              </p>
            </div>
          </li>
          <li className="gn">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>1b92f3d</code>
                <span className="st">Done</span>
              </p>{" "}
              <h3 className="gn-h disp">Clients</h3>
              <p>
                Alongside school I've built websites for clients, including a
                cleaning and reception company and a barbershop in Milan.
              </p>
              <figure className="gn-i sq" data-cursor="view">
                <img
                  src="/img/bendata-d.jpg"
                  srcSet="/img/bendata-d-320.webp 320w, /img/bendata-d-640.webp 640w, /img/bendata-d.webp 1280w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  loading="lazy"
                  width="1280"
                  height="800"
                />
              </figure>
              <p>
                <a className="tl" href="/en/work/bendata">
                  Bendata
                </a>
                {" · Client project · Sep–Oct 2026"}
              </p>
            </div>
          </li>
          <li className="gn cur">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>e60a4cc</code>
                <span className="st">Current</span>
              </p>{" "}
              <h3 className="gn-h disp">5th year high school</h3>
              <p className="gn-sub lbl">Now</p>
              <p>
                Today I'm in my fifth year at Istituto Tecnico e Liceo "Enrico
                Mattei", studying computer science. ForValue, client websites,
                this site.
              </p>
            </div>
          </li>
          <li className="gn plan">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>Goal</code>
                <span className="st">Planned</span>
              </p>
              <h3 className="gn-h disp">UNIMI</h3>
              <p>Study security and AI at UNIMI.</p>
            </div>
          </li>
          <li className="gn plan">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>Goal</code>
                <span className="st">Planned</span>
              </p>
              <h3 className="gn-h disp">CCNA</h3>
              <p>Earn the Cisco CCNA certification.</p>
            </div>
          </li>
          <li className="gn plan">
            <span className="gn-b" aria-hidden="true" />
            <div className="gn-c">
              <p className="gn-m lbl">
                <code>Goal</code>
                <span className="st">Planned</span>
              </p>
              <h3 className="gn-h disp">Full-stack</h3>
              <p>
                Become a full-stack developer who specialises in web security
                and accessibility, and an agentic engineer (building with AI
                agents).
              </p>
            </div>
          </li>
        </ol>{" "}
        <p className="wrap lbl gl3-f">
          {
            "The last three steps are goals for the future: I haven't reached them yet."
          }
        </p>
        {REWIND && (
          <p className="wrap lbl gl3-f tm-hint">
            Want to go back in time? Double-click the logo.
          </p>
        )}
      </section>{" "}
      <section className="wrap aiteam" aria-labelledby="ai-h">
        <details className="ai-more">
          <summary>
            <h2 id="ai-h" className="h2 ai-t">
              How I use AI
            </h2>
            <span className="pk-pm" aria-hidden="true" />
          </summary>
          <p className="lede">
            I use AI for drafts, research and code, not to replace my own
            judgement. I follow every project myself, from the start to going
            live: I check the code, test the result and approve every change
            before delivery.
          </p>
          <ol className="ai-grid">
            <li className="ai sq">
              <span className="lbl">01</span>
              <h3 className="h3">The setup</h3>
              <p>
                I talk to the main project chat, and it opens a thread for each
                goal. Each goal thread splits its goal into smaller tasks and
                hands them to new, smaller threads by difficulty: a group of
                small tasks can share one thread, while one huge task gets a
                thread of its own. Three threads own the shared files: one keeps
                the checklist, one keeps the diary, one keeps the rulebook, and
                nobody else may edit them. In a few days that meant about 30
                threads.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">02</span>
              <h3 className="h3">The rules</h3>
              <p>
                A written rulebook of over 50 rules, with a Judge thread that
                every other thread reports to and that flags rule breaks. The
                strict rules only I can change. The AI never invents content,
                never merges its own work (I merge every pull request), and
                never adds a paid service without my OK. Anything it breaks is
                reported with a reason.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">03</span>
              <h3 className="h3">Matching the model to the job</h3>
              <p>
                Replies and small edits go to a small, fast model; research,
                planning, design and review step up to the most capable one,
                then back down.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">04</span>
              <h3 className="h3">Quality checks</h3>
              <p>
                Before I see any work, a “critic” AI reviews the design until it
                finds no more serious flaws. Every fix is tested by a “tester”
                AI other than the one that wrote it: if something fails, it goes
                back until it works. When there is a choice to make, the AI
                gives me two to five options and tells me which one it
                recommends.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">05</span>
              <h3 className="h3">Memory</h3>
              <p>
                A project memory, a diary and a checklist keep the state, so a
                fresh AI session can pick up where the last one stopped.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">06</span>
              <h3 className="h3">For code</h3>
              <p>
                A planner talks to me; executors build and report back to the
                planner in two lines.
              </p>
            </li>
            <li className="ai sq">
              <span className="lbl">07</span>
              <h3 className="h3">My part</h3>
              <p>
                I set the goals and the rules, answer the questions, choose
                between options, approve every piece of copy word for word, and
                merge the work. The AI drafts, researches and builds.
              </p>
            </li>
          </ol>
        </details>
      </section>
    </main>
  );
}
