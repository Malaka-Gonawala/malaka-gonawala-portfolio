import { CopyMail } from "../../components/CopyMail.jsx";
export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="wrap ctm" id="modulo" aria-labelledby="h1">
        <div className="ct3-me">
          <img
            className="ct3-ph"
            src="/img/portrait-640.webp"
            srcSet="/img/portrait-320.webp 320w, /img/portrait-640.webp 640w"
            sizes="(max-width: 53.75em) 80px, 352px"
            alt=""
            width="640"
            height="640"
          />{" "}
          <div>
            <h1 id="h1" className="disp page-t">
              Let’s talk. I’ll reply in person.
            </h1>
          </div>
          <p>
            Five quick questions at most. It is a guided form, not a live chat:
            I read every message myself and reply within 24 hours.
          </p>
          <p>
            Not sure what kind of site you need? No problem: tell me about your
            business and I'll help you choose.
          </p>{" "}
          <p className="cpm-r">
            <a className="tl" href="mailto:malaka@malakagonawala.dev">
              malaka@
              <wbr />
              malakagonawala.dev
            </a>
            <CopyMail lang="en" />
          </p>
        </div>{" "}
        <noscript>
          <style>{".ct3-app{display:none}"}</style>
        </noscript>
        <div className="ct3-app sq">
          <div className="ct3-top">
            <img
              className="ct3-av"
              src="/img/portrait-320.webp"
              srcSet="/img/portrait-320.webp 320w"
              sizes="44px"
              alt=""
              width="44"
              height="44"
            />
            <div>
              <p className="who-n">Malaka Gonawala</p>
              <p className="lbl">Usually replies within 24 hours</p>
            </div>
          </div>{" "}
          <form
            className="chat-f ct3-f"
            noValidate
            data-pk={
              '{"vetrina": ["Express showcase", "from €450", "two instalments · VAT not applied"], "completo": ["Complete business site", "from €900", "two instalments · VAT not applied"], "shopify": ["Shopify store redesign", "from €1,200", "two instalments · VAT not applied"], "accessibile": ["Accessibility & speed fix", "from €350", "up to 3 pages · VAT not applied"]}'
            }
            data-q={
              '{"pre": "Nice to meet you, {n}. ", "biz": {"vetrina": "For the Express showcase I need to get to know you: what is your business, and where do customers find you?", "completo": "Tell me about your business and the pages you have in mind: about, services, gallery, contacts…", "shopify": "What do you sell in your store, and what would you like to improve?", "accessibile": "What worries you about your current site? Have you noticed problems, or has someone pointed them out?", "altro": "Go ahead: what do you need?"}, "pre_m": "This is the request you prepared with the assistant. Would you like to add or correct anything?", "skip": "Skip", "pick": "Pick one of the replies above", "wr": "Write a message…", "again": "Start over", "send": "Send the message", "qr": "Quick replies", "end": "Thank you, {n}. I have everything I need: send the message whenever you’re ready and I’ll reply within 24 hours.", "site": {"shopify": "What is the address of your Shopify store?", "accessibile": "What is the address of the site to make accessible?", "altro": "Do you already have a website? If so, leave me the address, or skip this step."}, "mail": "Last thing: which email should I reply to?", "new": "Send me a new code", "edit": "Change email", "num": "6 digits", "code": "One step left: your message hasn\'t been sent yet. I\'ve emailed a 6-digit code to {m}: type it here within 15 minutes and your message reaches me. If you don\'t see the code, check your spam folder.", "code2": "I\'ve sent you a new code. The previous one no longer works."}'
            }
            data-msgs={
              '{"err1": "1 field needs fixing.", "errn": "{n} fields need fixing.", "e_name": "Write your name.", "e_msg": "Write a message.", "e_mail": "Enter a valid email.", "sending": "Sending…", "tick": "✓✓ Delivered", "sent": "Message sent. Thanks! I reply within 24 hours.", "fail": "I couldn\'t send your message. Try again, or email me at malaka@malakagonawala.dev.", "again": "Write another message", "no": "Not sent", "retry": "Try again", "out": "Message to Malaka", "e_code": "The code has 6 digits.", "bad": "That code isn\'t right, or it has expired. Check it again, or press \\"Send me a new code\\".", "week": "This message wasn\'t sent: I\'ve already had 3 from this address in the last 7 days. If there\'s more to say, email me at malaka@malakagonawala.dev."}'
            }
            action="/api/contact"
            method="post"
          >
            <input
              type="checkbox"
              name="botcheck"
              className="sr"
              style={{ display: "none" }}
              tabIndex="-1"
              autoComplete="off"
            />
            <p className="sumerr" role="alert" hidden />{" "}
            <p className="lbl ct3-day">
              Today
              <span className="ct3-time" />
            </p>{" "}
            <div className="ct3-s" data-s="hi">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <span
                      className="ct3-hi"
                      data-hi="Good morning|Good afternoon|Good evening"
                    >
                      Good evening
                    </span>
                    {", I’m Malaka. "}
                    <span
                      className="ct3-th"
                      data-t="Thank you for choosing the"
                    >
                      Thank you for getting in touch.
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-pk" hidden>
                <aside className="ct2-sum sq" aria-labelledby="sum-h">
                  <p className="lbl" id="sum-h">
                    Your package
                  </p>
                  <p className="ct2-n" />{" "}
                  <p className="ct2-p">
                    <span className="lbl" hidden>
                      Estimate
                    </span>
                    <span className="pk-eur disp" />
                  </p>
                  <ul className="ct2-l" />
                  <p className="lbl ct2-o" />{" "}
                  <p>
                    <a className="tl" href="/en/packages">
                      Change package
                      <span className="ar" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 12h15m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                    </a>
                  </p>
                </aside>
              </div>
            </div>{" "}
            <div className="ct3-s" data-s="name">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="name">Who am I speaking with?</label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength="100"
                  required
                  placeholder="First and last name"
                  aria-describedby="name-e"
                />
              </div>
              <p className="fe" id="name-e" hidden />
            </div>{" "}
            <div className="ct3-s" data-s="kind">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p id="kind-q" className="ct3-q">
                    What do you need?
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq">
                <fieldset aria-labelledby="kind-q">
                  <div className="chips">
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Express showcase"
                      />
                      <span>Express showcase</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Complete business site"
                      />
                      <span>Complete business site</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Shopify store redesign"
                      />
                      <span>Shopify store redesign</span>
                    </label>
                    <label className="chip-r sq">
                      <input
                        type="radio"
                        name="tipo"
                        defaultValue="Accessibility & speed fix"
                      />
                      <span>Accessibility & speed fix</span>
                    </label>
                    <label className="chip-r sq">
                      <input type="radio" name="tipo" defaultValue="Other" />
                      <span>Other</span>
                    </label>
                  </div>
                </fieldset>
              </div>{" "}
              <div className="ct2-none">
                <div className="ct3-r">
                  <img
                    className="ct3-av"
                    src="/img/portrait-320.webp"
                    srcSet="/img/portrait-320.webp 320w"
                    sizes="44px"
                    alt=""
                    width="40"
                    height="40"
                  />
                  <div className="bub in sq">
                    <p>
                      {
                        "Not sure yet what to pick? The packages show what each one includes and what it costs. "
                      }
                      <a className="tl" href="/en/packages">
                        See the packages
                        <span className="ar" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M4 12h15m-6-6 6 6-6 6" />
                          </svg>
                        </span>
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>{" "}
            <div className="ct3-s" data-s="biz">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="msg" className="ct3-q">
                      What does your business do, and who is it for?
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <textarea
                  maxLength="5000"
                  id="msg"
                  name="message"
                  rows="4"
                  required
                  placeholder="Write here…"
                  aria-describedby="msg-e"
                />
              </div>
              <p className="fe" id="msg-e" hidden />
            </div>{" "}
            <div className="ct3-s" data-s="site">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="site" className="ct3-q">
                      Do you already have a website? If so, leave me the
                      address.
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq ct3-in">
                <input
                  id="site"
                  name="sito"
                  type="text"
                  autoComplete="url"
                  maxLength="300"
                  placeholder="e.g. yoursite.com"
                />
              </div>
            </div>{" "}
            <div className="ct3-s" data-s="mail">
              <div className="ct3-r">
                <img
                  className="ct3-av"
                  src="/img/portrait-320.webp"
                  srcSet="/img/portrait-320.webp 320w"
                  sizes="44px"
                  alt=""
                  width="40"
                  height="40"
                />
                <div className="bub in sq">
                  <p>
                    <label htmlFor="mail" className="ct3-q">
                      Which email should I reply to?
                    </label>
                  </p>
                </div>
              </div>{" "}
              <div className="bub out sq">
                <input
                  id="mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength="200"
                  required
                  placeholder="name@example.com"
                  aria-describedby="mail-e"
                />
                <input id="code" name="code" type="hidden" />
              </div>
              <p className="fe" id="mail-e" hidden />{" "}
              <div className="send">
                <p className="lbl priv">
                  {
                    "I use your details only to reply and to prevent spam. Before sending, I email you a code to confirm. "
                  }
                  <a className="tl" href="/en/privacy">
                    Privacy
                    <span className="ar" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M4 12h15m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </p>
                <button className="btn btn-p btn-xl sq" type="submit">
                  {"Send "}
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>{" "}
            <div className="ct3-log" role="log" data-lenis-prevent="" />{" "}
            <div className="ct3-cmp">
              <div className="ct3-qr" role="group" aria-label="Quick replies" />
              <p className="ct3-pv lbl" hidden>
                {
                  "I use your details only to reply and to prevent spam. Before sending, I email you a code to confirm. "
                }
                <a className="tl" href="/en/privacy">
                  Privacy
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </p>
              <p className="fe" id="cmp-e" hidden />{" "}
              <div className="ct3-bar sq">
                <label className="sr" htmlFor="cmp">
                  Write a message…
                </label>
                <textarea
                  id="cmp"
                  rows="1"
                  disabled
                  aria-describedby="cmp-e"
                  placeholder="Write a message…"
                />
                <button
                  className="ct3-send btn btn-p sq"
                  type="button"
                  aria-label="Send"
                >
                  <span className="ar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>{" "}
            <div className="ct3-r ct3-typing" hidden>
              <img
                className="ct3-av"
                src="/img/portrait-320.webp"
                srcSet="/img/portrait-320.webp 320w"
                sizes="44px"
                alt=""
                width="40"
                height="40"
              />
              <p className="bub in sq" aria-label="Malaka is typing">
                <i />
                <i />
                <i />
              </p>
            </div>{" "}
            <p className="status" role="status" />
          </form>{" "}
          <div className="done" hidden tabIndex="-1">
            <p className="tick lbl">✓✓ Delivered</p>
            <p className="h3">Message sent. Thanks! I reply within 24 hours.</p>
            <button className="btn btn-q sq" type="button" data-again="">
              Write another message
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
