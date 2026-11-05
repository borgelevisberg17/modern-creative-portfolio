import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CtaBand } from "@/components/site/Sections";
import { ProcessVisual } from "@/components/site/ProcessVisual";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/")({
  head: () => ({
    meta: [
      { title: "Como trabalhamos — Processo | Cachilúvia Soluções" },
      { name: "description", content: "Do levantamento ao acompanhamento: as seis etapas, práticas de engenharia, design e DevOps com que a Cachilúvia constrói soluções." },
      { property: "og:title", content: "Como trabalhamos — Processo da Cachilúvia Soluções" },
      { property: "og:description", content: "Levantamento, planeamento, proposta, execução, entrega e acompanhamento — explicados passo a passo." },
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
      <section className="page-header-section">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="eyebrow-decorated">Processo</p>
          <h1 className="page-header-title mt-5">Como trabalhamos, do primeiro contacto à evolução contínua.</h1>
          <p className="page-header-desc mt-6">
            Seis etapas claras, com práticas de engenharia, design, arquitectura e DevOps. Sabe sempre em que ponto está o seu projecto e o que vem a seguir.
          </p>
          <nav className="process-jump mt-10" aria-label="Etapas do processo">
            {processSteps.map((s) => (
              <a key={s.id} href={`#${s.id}`}><span>{s.n}</span>{s.title}</a>
            ))}
          </nav>
        </div>
      </section>

      {processSteps.map((step, i) => (
        <section key={step.id} id={step.id} className={`process-section ${i % 2 ? "process-section-tinted" : ""}`}>
          <div className={`mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:py-24 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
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
              <Link to="/processo/$id" params={{ id: step.id }} className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                Saber mais sobre {step.title.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section className="cta-band">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center">
          <div>
            <h2 className="max-w-xl text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl">Pronto para começar o seu projecto?</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/80">Marque uma reunião de levantamento sem compromisso ou peça já um orçamento.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={company.calendlyHref} target="_blank" rel="noreferrer" className="cta-band-button">
              Contratar a Cachilúvia <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link to="/servicos" className="cta-band-button">Ver serviços e preços</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export { CtaBand };
