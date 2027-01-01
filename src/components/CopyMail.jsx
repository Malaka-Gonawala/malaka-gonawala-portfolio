/* Copy-email button (CE6, Malaka 12-24): icon with a tooltip on hover/focus, the words shown on touch; wired in site.js */
const S = { it: ["Copia l'email", "Copiato!"], en: ["Copy email", "Copied!"] };
export const CopyMail = ({ lang }) => {
  const [tip, ok] = S[lang];
  const t = (c) => (
    <span className={`cpm-t ${c}`} aria-hidden="true">
      <b>{tip}</b>
      <b>{ok}</b>
    </span>
  );
  return (
    <>
      <button type="button" className="cpm sq" aria-label={tip} data-ok={ok}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <g className="cpm-c">
            <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
            <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
          </g>
          <path className="cpm-k" d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
        </svg>
        {t("cpm-lab")}
        {t("cpm-tip sq")}
      </button>
      <span className="sr" role="status" aria-live="polite" />
    </>
  );
};
