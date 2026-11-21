import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clock,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ShieldAlert,
  ShieldCheck,
  MessageSquare,
  Calendar,
} from "lucide-react";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/")({
  head: () => ({
    meta: [
      { title: "Processo de Trabalho — Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Metodologia ágil e transparente em 6 etapas: do levantamento e arquitectura à entrega assistida e acompanhamento contínuo em Angola.",
      },
      { property: "og:title", content: "Processo de Trabalho — Cachiluvia Soluções" },
      {
        property: "og:description",
        content:
          "Conheça o nosso ciclo de desenvolvimento de software, consultoria e soluções digitais.",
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
    <div className="bg-background text-foreground">
      <section className="process-intro-hero" aria-labelledby="processo-title">
        <div className="process-intro-inner">
          <div className="process-intro-copy">
            <p className="process-intro-kicker">Método de trabalho</p>
            <h1 id="processo-title">Do primeiro diálogo à <em>solução.</em></h1>
            <p>Um percurso construído em conjunto: começamos por compreender o contexto, definimos prioridades e avançamos com validação ao longo do trabalho.</p>
            <a href="#levantamento" className="process-intro-link">Conhecer as etapas <span>↓</span></a>
          </div>
          <div className="process-intro-map" aria-label="Percurso de trabalho em seis etapas">
            <div className="process-map-heading"><span>O percurso</span><strong>01 — 06</strong></div>
            <div className="process-map-track">
              {processSteps.map((step, i) => <a key={step.id} href={`#${step.id}`} className="process-map-step"><span>{step.n}</span><strong>{step.title}</strong><i>{i === processSteps.length - 1 ? "Entrega" : "Avançar"}</i></a>)}
            </div>
            <p className="process-map-note">A sequência e o detalhe de cada fase são ajustados ao âmbito de cada projecto.</p>
          </div>
        </div>
      </section>

      {/* ─── As 6 Etapas — Layout Limpo, Visual e Direto (Sem Excesso de Texto) ─── */}
      <div className="divide-y divide-slate-100 bg-white">
        {processSteps.map((step, i) => {
          const isOdd = i % 2 === 1;
          return (
            <section
              key={step.id}
              id={step.id}
              className={`scroll-mt-20 py-16 sm:py-20 ${isOdd ? "bg-slate-50/50" : "bg-white"}`}
              aria-labelledby={`heading-${step.id}`}
            >
              <div className="mx-auto max-w-6xl px-5">
                <div
                  className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
                    isOdd ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Visual da Etapa em Moldura Limpa sem bordas */}
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-2xl bg-slate-900 shadow-md">
                      <div className="relative aspect-[16/10] w-full">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="h-full w-full object-cover object-center"
                          loading={i < 2 ? "eager" : "lazy"}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute top-4 left-4 flex items-center gap-2">
                          <span className="rounded-full bg-slate-900/80 px-3 py-1 font-mono text-xs font-bold text-cyan-400 backdrop-blur-md">
                            FASE {step.n}
                          </span>
                          <span className="rounded-full bg-blue-600/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                            {step.badge}
                          </span>
                        </div>
                        <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-xs text-slate-200">
                          <span className="flex items-center gap-1.5 font-medium">
                            <Clock className="h-3.5 w-3.5 text-cyan-400" />
                            {step.duration}
                          </span>
                          <span className="font-mono text-white/70">
                            {step.n} / 06
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Informação Executiva e Direta */}
                  <div className="lg:col-span-6">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
                      Etapa {step.n} de 06
                    </span>
                    <h2
                      id={`heading-${step.id}`}
                      className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
                    >
                      {step.title}
                    </h2>
                    <p className="mt-2 text-base font-semibold text-blue-700">
                      {step.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {step.summary}
                    </p>

                    {/* Entregáveis Concretos */}
                    <div className="mt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        O que é entregue nesta fase:
                      </p>
                      <ul className="mt-3 space-y-2">
                        {step.deliverables.slice(0, 3).map((d) => (
                          <li
                            key={d}
                            className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 sm:text-sm"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex items-center gap-4">
                      <Link
                        to="/processo/$id"
                        params={{ id: step.id }}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-blue-700 hover:shadow-sm"
                      >
                        Ver Detalhes da Etapa
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ─── Faixa de Contacto Final ─── */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Vamos estruturar o próximo passo do seu projecto?
            </h2>
            <p className="mt-3 text-sm text-blue-50/90 sm:text-base">
              Partilhe o desafio com a nossa equipa. Vamos compreender o contexto e avaliar consigo o caminho mais adequado.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5 shrink-0">
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700 shadow-md transition-all hover:bg-blue-50 hover:shadow-lg"
            >
              <MessageSquare className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Conversar no WhatsApp
            </a>
            <a
              href={company.calendlyHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue-900/40 px-6 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur-sm transition-all hover:bg-blue-900/60"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Agendar Reunião
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
