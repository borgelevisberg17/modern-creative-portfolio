const RIBBONS = [
  {
    index: "01",
    label: "ENGENHARIA DE SOFTWARE",
    sub: "SISTEMAS SOB MEDIDA EM PRODUÇÃO",
    tilt: -2.6,
    tone: "dark",
    align: "left",
  },
  {
    index: "02",
    label: "INTELIGÊNCIA ARTIFICIAL",
    sub: "AUTOMAÇÃO CONTÍNUA PARA EQUIPAS",
    tilt: 2.2,
    tone: "blue",
    align: "right",
  },
  {
    index: "03",
    label: "SISTEMAS CRÍTICOS",
    sub: "RASTREABILIDADE E CONTROLO REAL",
    tilt: -1.8,
    tone: "white",
    align: "left",
  },
  {
    index: "04",
    label: "MARCA & EXPERIÊNCIAS WEB",
    sub: "PRESENÇA DIGITAL À ALTURA DA EMPRESA",
    tilt: 2.5,
    tone: "dark",
    align: "right",
  },
] as const;

export function LiquidMarquee() {
  return (
    <section
      id="ritmo"
      data-scroll-band="true"
      data-theme="light"
      className="thread-ribbons-section"
      aria-label="Fitas de actuação ao longo da linha"
    >
      <div className="lusion-container">
        <div className="thread-ribbons-head" data-thread-reveal="true">
          <span>CACHILUVIA · DISCIPLINAS</span>
          <span>CAMACUPA · LUANDA · REMOTO</span>
        </div>

        <div className="thread-tapes-stack">
          {RIBBONS.map((ribbon) => (
            <div
              key={ribbon.index}
              className={`thread-tape-row is-${ribbon.align}`}
              data-thread-reveal="true"
            >
              <div
                className={`thread-tape-band is-${ribbon.tone}`}
                data-thread-ribbon="true"
                style={{ ["--tape-tilt" as string]: `${ribbon.tilt}deg` }}
              >
                <span className="thread-tape-grommet" aria-hidden="true" />
                <span className="thread-tape-stitch is-top" aria-hidden="true" />
                <span className="thread-tape-stitch is-bottom" aria-hidden="true" />

                <div className="thread-tape-inner">
                  <span className="thread-tape-num">{ribbon.index}</span>
                  <strong className="thread-tape-label">{ribbon.label}</strong>
                  <span className="thread-tape-sep" aria-hidden="true">·</span>
                  <span className="thread-tape-sub">{ribbon.sub}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
