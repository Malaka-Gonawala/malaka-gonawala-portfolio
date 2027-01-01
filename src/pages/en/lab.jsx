export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap lab" aria-labelledby="h1">
        <div className="page-h">
          <p className="lbl rl">08 entries</p>{" "}
          <h1 id="h1" className="disp page-t">
            Lab
          </h1>{" "}
          <p className="lede">
            School projects, small experiments and my first site.
          </p>
        </div>{" "}
        <div className="table">
          <div className="pv sq" aria-hidden="true">
            <div className="pv-i" />
            <ul className="pv-rest">
              <li className="sq" data-card="c1" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/cav.jpg"
                  srcSet="/img/cav-320.webp 320w, /img/cav-640.webp 640w, /img/cav.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c3" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/leet.jpg"
                  srcSet="/img/leet-320.webp 320w, /img/leet-640.webp 640w, /img/leet.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c4" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/man.jpg"
                  srcSet="/img/man-320.webp 320w, /img/man-640.webp 640w, /img/man.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c5" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/col.jpg"
                  srcSet="/img/col-320.webp 320w, /img/col-640.webp 640w, /img/col.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c6" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/msg.jpg"
                  srcSet="/img/msg-320.webp 320w, /img/msg-640.webp 640w, /img/msg.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
              <li className="sq" data-card="c8" data-cursor="view">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/v1.jpg"
                  srcSet="/img/v1-320.webp 320w, /img/v1-640.webp 640w, /img/v1.webp 1200w"
                  sizes="auto, (max-width: 53.75em) 100vw, 50vw"
                  alt=""
                  width="1200"
                  height="750"
                />
              </li>
            </ul>
            <div className="pv-t">
              <p className="lbl">
                Hover a project for its preview, click to open its card.
              </p>
              <ul className="legend">
                <li className="lg-web">
                  <i />
                  Website
                </li>
                <li className="lg-java">
                  <i />
                  Java · terminal
                </li>
              </ul>
            </div>
          </div>{" "}
          <p className="lbl ph-only hint-p">
            Tap a project for its preview and card.
          </p>{" "}
          <ol className="els">
            <li className="el el-web" style={{ "--i": "1" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c1"
                data-img="cav.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">01</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Cr</span>
                <span className="el-name">Cavalleria su due ruote</span>
                <span className="el-o">School · 4th year · group of 4</span>
              </button>
            </li>
            <li className="el el-java" style={{ "--i": "2" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c2"
                data-img=""
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">02</span>
                <span className="el-f lbl">Java</span>{" "}
                <span className="el-s">Rr</span>
                <span className="el-name">Russian Roulette</span>
                <span className="el-o">School · 3rd year · solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "3" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c3"
                data-img="leet.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">03</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Ls</span>
                <span className="el-name">LeetSpeak Encoder/Decoder</span>
                <span className="el-o">Solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "4" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c4"
                data-img="man.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">04</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Mh</span>
                <span className="el-name">Manuale HTML CSS JS</span>
                <span className="el-o">School · 3rd year · solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "5" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c5"
                data-img="col.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">05</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Rc</span>
                <span className="el-name">Random Color Generator</span>
                <span className="el-o">Solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "6" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c6"
                data-img="msg.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">06</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">Rm</span>
                <span className="el-name">Random Message Generator</span>
                <span className="el-o">Course</span>
              </button>
            </li>
            <li className="el el-java" style={{ "--i": "7" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c7"
                data-img=""
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">07</span>
                <span className="el-f lbl">Java</span>{" "}
                <span className="el-s">Mt</span>
                <span className="el-name">Morse Translator</span>
                <span className="el-o">Solo</span>
              </button>
            </li>
            <li className="el el-web" style={{ "--i": "8" }}>
              <button
                type="button"
                className="el-b sq"
                data-card="c8"
                data-img="v1.jpg"
                aria-haspopup="dialog"
              >
                <span className="el-n lbl">08</span>
                <span className="el-f lbl">Web</span>{" "}
                <span className="el-s">V1</span>
                <span className="el-name">v1, hand-coded</span>
                <span className="el-o">My first portfolio · 4th year</span>
              </button>
            </li>
          </ol>
        </div>
        <div className="origin">
          <a
            className="origin-i sq"
            data-cursor="view"
            href="https://prettysrilanka.netlify.app/"
            target="_blank"
            rel="noopener"
            aria-label="Pretty Sri Lanka (opens in a new tab)"
          >
            <img
              src="/img/psl-d.jpg"
              srcSet="/img/psl-d-320.webp 320w, /img/psl-d-640.webp 640w, /img/psl-d.webp 1200w"
              sizes="auto, (max-width: 53.75em) 100vw, 50vw"
              alt=""
              loading="lazy"
              width="1200"
              height="750"
            />
          </a>{" "}
          <div className="origin-t">
            <p className="lbl">Pretty Sri Lanka</p>
            <p className="origin-h">Where it all started: my first website.</p>
            <p className="note">
              Photos belong to their owners. I'll remove them on request.
            </p>
          </div>
        </div>
      </section>{" "}
      <dialog className="card sq" id="c1" aria-labelledby="c1-h">
        <div className="card-top">
          <span className="lbl">01 · Website</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/cav.jpg"
            srcSet="/img/cav-320.webp 320w, /img/cav-640.webp 640w, /img/cav.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>
        <p className="note">
          Photos belong to their owners. I'll remove them on request.
        </p>{" "}
        <h2 id="c1-h" className="h3">
          <span className="card-s">Cr</span>
          {" Cavalleria su due ruote"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Website</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>School · 4th year · group of 4</dd>
          </div>
        </dl>{" "}
        <p>
          An Italian motorbike dealership demo with a model catalog and a
          simulated test-drive booking.
        </p>
        <p>
          Fourth-year school project for TPSIT (Technology and Design of IT and
          Telecommunications Systems), done in a group of four. I designed and
          built the whole website, hand-coded with some AI-generated snippets,
          using HTML, CSS, JavaScript and Bootstrap. My teammates found the
          images and gathered the information. Later I removed the team page at
          my teammates' request.
        </p>
        <ul className="tags">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>Bootstrap</li>
          <li>Ionicons</li>
        </ul>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Cavalleria_su_due_ruote/"
          >
            {"Open the live site "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Cavalleria_su_due_ruote"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c2" aria-labelledby="c2-h">
        <div className="card-top">
          <span className="lbl">02 · Java · terminal</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <div className="card-sym sq" aria-hidden="true">
          Rr
        </div>{" "}
        <h2 id="c2-h" className="h3">
          <span className="card-s">Rr</span>
          {" Russian Roulette"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Java · terminal</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>School · 3rd year · solo</dd>
          </div>
        </dl>{" "}
        <p>
          A terminal game in Java, made as a third-year solo school project
          while I was learning the language, inspired by Squid Game season 2.
          You play rock-paper-scissors against the computer, and whoever loses a
          round takes a shot, until one of you loses. It has three modes: normal
          (one loaded slot), reverse (one empty slot) and progressive (the
          chamber isn't shuffled). Almost entirely written by me.
        </p>
        <ul className="tags">
          <li>Java</li>
          <li>terminal</li>
        </ul>
        <h3 className="lbl">Modes</h3>
        <ul className="dash">
          <li>normal · one loaded slot</li>
          <li>reverse · one empty slot</li>
          <li>progressive · the chamber isn't shuffled</li>
        </ul>{" "}
        <div className="card-a">
          <span className="lbl">No live version</span>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/russian_roulette"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c3" aria-labelledby="c3-h">
        <div className="card-top">
          <span className="lbl">03 · Website</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/leet.jpg"
            srcSet="/img/leet-320.webp 320w, /img/leet-640.webp 640w, /img/leet.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c3-h" className="h3">
          <span className="card-s">Ls</span>
          {" LeetSpeak Encoder/Decoder"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Website</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>Solo</dd>
          </div>
        </dl>{" "}
        <p>
          A website that turns text into leetspeak and back, with a copy button.
          Solo project, almost entirely hand-coded.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/LeetSpeak/"
          >
            {"Open the live site "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/LeetSpeak"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c4" aria-labelledby="c4-h">
        <div className="card-top">
          <span className="lbl">04 · Website</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/man.jpg"
            srcSet="/img/man-320.webp 320w, /img/man-640.webp 640w, /img/man.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c4-h" className="h3">
          <span className="card-s">Mh</span>
          {" Manuale HTML CSS JS"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Website</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>School · 3rd year · solo</dd>
          </div>
        </dl>{" "}
        <p>
          A manual of HTML, CSS and JavaScript with code examples, written in
          Italian (paragraphs, headings, lists, tables, buttons). Third-year
          solo school project, entirely hand-coded.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Manuale_html/"
          >
            {"Open the live site "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Manuale_html"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c5" aria-labelledby="c5-h">
        <div className="card-top">
          <span className="lbl">05 · Website</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/col.jpg"
            srcSet="/img/col-320.webp 320w, /img/col-640.webp 640w, /img/col.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c5-h" className="h3">
          <span className="card-s">Rc</span>
          {" Random Color Generator"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Website</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>Solo</dd>
          </div>
        </dl>{" "}
        <p>
          Click a button to generate a colour, then copy it. Solo project,
          hand-coded.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Random-Color/"
          >
            {"Open the live site "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Random-Color"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c6" aria-labelledby="c6-h">
        <div className="card-top">
          <span className="lbl">06 · Website</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/msg.jpg"
            srcSet="/img/msg-320.webp 320w, /img/msg-640.webp 640w, /img/msg.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c6-h" className="h3">
          <span className="card-s">Rm</span>
          {" Random Message Generator"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Website</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>Course</dd>
          </div>
        </dl>{" "}
        <p>
          Generates a motivational message, an anime quote or an IT joke. Made
          for a course I was taking, entirely hand-coded; I used AI only to
          write the messages.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="https://malaka-gonawala.github.io/Random_Massage_Generator/"
          >
            {"Open the live site "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/Random_Massage_Generator"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c7" aria-labelledby="c7-h">
        <div className="card-top">
          <span className="lbl">07 · Java · terminal</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <div className="card-sym sq" aria-hidden="true">
          Mt
        </div>{" "}
        <h2 id="c7-h" className="h3">
          <span className="card-s">Mt</span>
          {" Morse Translator"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Java · terminal</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>Solo</dd>
          </div>
        </dl>{" "}
        <p>
          A Java terminal program that encodes text into Morse code and decodes
          it back. Solo project, entirely hand-coded.
        </p>
        <ul className="tags">
          <li>Java</li>
          <li>terminal</li>
        </ul>
        <h3 className="lbl">Does</h3>
        <ul className="dash">
          <li>text → Morse code</li>
          <li>Morse code → text</li>
        </ul>{" "}
        <div className="card-a">
          <span className="lbl">No live version</span>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/traduttore_morse"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
      <dialog className="card sq" id="c8" aria-labelledby="c8-h">
        <div className="card-top">
          <span className="lbl">08 · Website</span>
          <button type="button" className="tool sq" data-close="">
            Close
          </button>
        </div>{" "}
        <figure className="card-i sq" data-cursor="view">
          <img
            src="/img/v1.jpg"
            srcSet="/img/v1-320.webp 320w, /img/v1-640.webp 640w, /img/v1.webp 1200w"
            sizes="auto, (max-width: 53.75em) 100vw, 50vw"
            alt=""
            loading="lazy"
            width="1200"
            height="750"
          />
        </figure>{" "}
        <h2 id="c8-h" className="h3">
          <span className="card-s">V1</span>
          {" v1, hand-coded"}
        </h2>{" "}
        <dl className="card-dl">
          <div>
            <dt className="lbl">Type</dt>
            <dd>Website</dd>
          </div>
          <div>
            <dt className="lbl">Context</dt>
            <dd>My first portfolio · 4th year</dd>
          </div>
        </dl>{" "}
        <p>
          My first portfolio website, made in fourth year for myself. Almost
          entirely hand-coded, with some AI help.
        </p>{" "}
        <div className="card-a">
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-p sq"
            href="/v1/"
          >
            {"Open the live site "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
          <a
            target="_blank"
            rel="noopener"
            className="btn btn-q sq"
            href="https://github.com/Malaka-Gonawala/malaka-gonawala-portfolio"
          >
            {"View code "}
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr">{" (opens in a new tab)"}</span>
          </a>
        </div>
      </dialog>
    </main>
  );
}
