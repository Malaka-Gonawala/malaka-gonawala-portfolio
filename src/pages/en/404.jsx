export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="nf3" aria-labelledby="h1">
        <div className="wrap nf3-in">
          <p className="lbl">Error 404</p>{" "}
          <p className="gl disp nf3-g" aria-hidden="true" data-t="404">
            <span className="dg">4</span>
            <span className="dg o">0</span>
            <span className="dg">4</span>
          </p>{" "}
          <div className="nf3-t">
            <h1 id="h1" className="h2">
              Page not found.
            </h1>{" "}
            <p className="lede">
              A piece is missing: this page doesn't exist, or it has moved.
            </p>{" "}
            <div className="ctas">
              <a className="btn btn-p btn-xl sq" href="/en/">
                {"Back to home "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
              <a className="btn btn-q btn-xl sq" href="/en/#lavori">
                See the work
              </a>
              <a className="btn btn-q btn-xl sq" href="/en/contact">
                Write to me
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
