import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ProcessVisual } from "@/components/site/ProcessVisual";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/")({
  head: () => ({
    meta: [
      { title: "Como trabalhamos — Processo | Cachilúvia Soluções" },
      {
        name: "description",
        content:
          "Do levantamento ao acompanhamento: as seis etapas, práticas de engenharia, design e DevOps com que a Cachilúvia constrói soluções.",
      },
      { property: "og:title", content: "Como trabalhamos — Processo da Cachilúvia Soluções" },
      {
        property: "og:description",
        content:
          "Levantamento, planeamento, proposta, execução, entrega e acompanhamento — explicados passo a passo.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/processo" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/processo" }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      {/* ─── Hero padronizado de Processo ─── */}
      <section className="internal-hero processo-hero" aria-labelledby="processo-title">
        <div className="internal-hero-inner mx-auto max-w-6xl px-5">
          {/* Coluna esquerda */}
          <div className="internal-hero-left">
            <p className="eyebrow-decorated">Processo &amp; Metodologia</p>
            <h1 id="processo-title" className="internal-hero-title">
              Como trabalhamos,
              <br />
              <span className="internal-hero-title-accent">etapa a etapa.</span>
            </h1>
            <p className="internal-hero-desc">
              Da concepção à entrega com rigor técnico e transparência.
            </p>

            <nav className="process-jump" aria-label="Etapas do processo">
              {processSteps.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  <span>{s.n}</span>
                  {s.title}
                </a>
              ))}
            </nav>

            <a
              href="#levantamento"
              className="internal-hero-scroll-hint"
              aria-label="Explorar etapas do processo"
            >
              <ChevronDown aria-hidden="true" />
              <span>Explorar etapas do processo</span>
            </a>
          </div>

          {/* Coluna direita — Composição gráfica SVG de Processo / Pipeline */}
          <div className="internal-hero-right" aria-hidden="true">
            <svg
              viewBox="0 0 480 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="internal-hero-svg"
            >
              {/* Linha de pipeline conectora contínua */}
              <path
                d="M110 90 L240 60 L370 120 L270 230 L130 250 L240 340 L380 320"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.4"
              />
              {/* Pistas de conexão de dados */}
              <path d="M70 180 H410" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
              <path d="M140 40 V380" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="3 3" opacity="0.2" />
              <path d="M340 40 V380" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="3 3" opacity="0.2" />

              {/* Módulo 01 & 02: Levantamento & Planeamento */}
              <g transform="translate(40, 45)">
                <rect width="180" height="92" rx="12" fill="#0f2a5e" stroke="#1e40af" strokeWidth="1.5" />
                <rect x="12" y="14" width="32" height="32" rx="8" fill="#124eb6" />
                <circle cx="28" cy="30" r="6" stroke="#38bdf8" strokeWidth="2" fill="none" />
                <line x1="33" y1="35" x2="38" y2="40" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                <rect x="52" y="18" width="88" height="10" rx="3" fill="#ffffff" opacity="0.95" />
                <rect x="52" y="34" width="60" height="7" rx="2" fill="#93c5fd" opacity="0.6" />
                <rect x="12" y="58" width="156" height="18" rx="4" fill="#1e3a8a" opacity="0.5" />
                <text x="20" y="71" fill="#7dd3fc" fontSize="10" fontFamily="monospace" fontWeight="600">
                  01-02 · ESCOPO &amp; PLANO
                </text>
              </g>

              {/* Módulo Central Destaque 03 & 04: Execução & Sprints */}
              <g transform="translate(190, 150)">
                <rect x="6" y="6" width="220" height="118" rx="14" fill="#000000" opacity="0.3" />
                <rect width="220" height="118" rx="14" fill="#124eb6" stroke="#38bdf8" strokeWidth="2" />
                <rect x="14" y="14" width="36" height="36" rx="8" fill="#0284c7" />
                <text
                  x="32"
                  y="38"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fontSize="16"
                >
                  &lt;/&gt;
                </text>
                <rect x="58" y="18" width="115" height="11" rx="3" fill="#ffffff" opacity="0.95" />
                <rect x="58" y="35" width="80" height="8" rx="2" fill="#bae6fd" opacity="0.8" />

                {/* Barra de progresso sprint */}
                <rect x="14" y="62" width="192" height="14" rx="4" fill="#0369a1" opacity="0.6" />
                <rect x="14" y="62" width="138" height="14" rx="4" fill="#38bdf8" opacity="0.85" />
                <text x="22" y="73" fill="#0f2a5e" fontSize="9" fontFamily="system-ui, sans-serif" fontWeight="bold">
                  SPRINTS &amp; CI/CD
                </text>

                {/* Tag de validação */}
                <rect x="14" y="86" width="192" height="18" rx="4" fill="#0f2a5e" opacity="0.5" />
                <circle cx="24" cy="95" r="4" fill="#4ade80" />
                <text x="34" y="98" fill="#e0f2fe" fontSize="10" fontFamily="system-ui, sans-serif" fontWeight="500">
                  Testes automatizados · QA
                </text>
              </g>

              {/* Módulo 05 & 06: Entrega & Acompanhamento */}
              <g transform="translate(45, 275)">
                <rect width="195" height="92" rx="12" fill="#0f2a5e" stroke="#1e40af" strokeWidth="1.5" />
                <rect x="12" y="14" width="32" height="32" rx="8" fill="#0284c7" />
                <path
                  d="M22 30 L27 35 L36 24"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="52" y="18" width="95" height="10" rx="3" fill="#ffffff" opacity="0.95" />
                <rect x="52" y="34" width="70" height="7" rx="2" fill="#93c5fd" opacity="0.6" />
                <rect x="12" y="58" width="171" height="18" rx="4" fill="#1e3a8a" opacity="0.5" />
                <text x="20" y="71" fill="#7dd3fc" fontSize="10" fontFamily="monospace" fontWeight="600">
                  05-06 · DEPLOY &amp; SLA
                </text>
              </g>

              {/* Checkpoints circulares numerados */}
              <g transform="translate(195, 80)">
                <circle cx="12" cy="12" r="14" fill="#0f2a5e" stroke="#38bdf8" strokeWidth="2" />
                <text
                  x="12"
                  y="16"
                  textAnchor="middle"
                  fill="#38bdf8"
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  03
                </text>
              </g>
              <g transform="translate(385, 280)">
                <circle cx="12" cy="12" r="14" fill="#124eb6" stroke="#4ade80" strokeWidth="2" />
                <text
                  x="12"
                  y="16"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  06
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Onda de transição para o primeiro passo */}
        <div className="internal-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="var(--background, #ffffff)" />
          </svg>
        </div>
      </section>

      {/* ─── Etapas do Processo ─── */}
      {processSteps.map((step, i) => (
        <section
          key={step.id}
          id={step.id}
          className={`process-section ${i % 2 ? "process-section-tinted" : ""}`}
        >
          <div
            className={`mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:py-24 lg:grid-cols-2 ${
              i % 2 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <ProcessVisual step={step} />
            <div>
              <p className="eyebrow-decorated">Etapa {step.n}</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{step.title}</h2>
              <p className="mt-3 text-lg font-medium text-foreground">{step.summary}</p>
              <p className="mt-4 text-muted-foreground">{step.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {step.practices.map((p) => (
                  <li key={p.title} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="font-semibold">{p.title}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/processo/$id"
                params={{ id: step.id }}
                className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                Saber mais sobre {step.title.toLowerCase()}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* ─── Faixa de Contacto Final ─── */}
      <section className="cta-band">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center">
          <div>
            <h2 className="max-w-xl text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl">
              Pronto para começar o seu projecto?
            </h2>
            <p className="mt-3 max-w-xl text-primary-foreground/80">
              Marque uma reunião de levantamento sem compromisso ou peça já um orçamento.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={company.calendlyHref}
              target="_blank"
              rel="noreferrer"
              className="cta-band-button"
            >
              Contratar a Cachilúvia <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link to="/servicos" className="cta-band-button">
              Ver serviços e preços
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
