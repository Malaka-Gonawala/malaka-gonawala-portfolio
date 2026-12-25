export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="nf3" aria-labelledby="h1">
        <div className="wrap nf3-in">
          <p className="lbl">Errore 404</p>{" "}
          <p className="gl disp nf3-g" aria-hidden="true" data-t="404">
            <span className="dg">4</span>
            <span className="dg o">0</span>
            <span className="dg">4</span>
          </p>{" "}
          <div className="nf3-t">
            <h1 id="h1" className="h2">
              Pagina non trovata.
            </h1>{" "}
            <p className="lede">
              Manca un pezzo: questa pagina non esiste, oppure è stata spostata.
            </p>{" "}
            <div className="ctas">
              <a className="btn btn-p btn-xl sq" href="/">
                {"Torna alla home "}
                <span className="ar" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
              <a className="btn btn-q btn-xl sq" href="/#lavori">
                Vedi i lavori
              </a>
              <a className="btn btn-q btn-xl sq" href="/contatti">
                Scrivimi
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
