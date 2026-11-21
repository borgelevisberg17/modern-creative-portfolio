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

const marketComparison = [
  {
    risk: "Orçamentos vagos que sofrem aumentos a meio do projecto.",
    ourFix: "Proposta fechada em Kwanzas com âmbito discriminado e preço fixado.",
  },
  {
    risk: "Meses de silêncio sem ver o software em funcionamento.",
    ourFix: "Acesso permanente ao ambiente de testes (staging) e demonstrações quinzenais.",
  },
  {
    risk: "Sistemas complexos abandonados sem formação nem suporte.",
    ourFix: "Formação prática gravada, manuais didácticos e suporte directo via WhatsApp.",
  },
  {
    risk: "Dependência forçada de fornecedores para tarefas simples.",
    ourFix: "Entrega total do código-fonte, bases de dados e documentação à sua empresa.",
  },
];

function ProcessPage() {
  return (
    <div className="bg-background text-foreground">
      {/* ─── Hero padronizado de Processo ─── */}
      <section className="internal-hero processo-hero" aria-labelledby="processo-title">
        <div className="internal-hero-inner mx-auto max-w-6xl px-5">
          {/* Coluna esquerda */}
          <div className="internal-hero-left">
            <p className="eyebrow-decorated">Processo &amp; Metodologia</p>
            <h1 id="processo-title" className="internal-hero-title">
              Como trabalhamos,
              <br />
              etapa a etapa.
              <br />
              <span className="internal-hero-title-accent">Estratégia e rigor.</span>
            </h1>
            <p className="internal-hero-desc">
              Da imersão no negócio à entrega assistida e acompanhamento contínuo. Reduzimos a incerteza com âmbito definido, pontos de validação ao longo do trabalho e investimento apresentado com transparência.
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

          {/* Coluna direita — Visual moderno sem bordas */}
          <div className="internal-hero-right" aria-hidden="true">
            <div className="relative w-full max-w-[420px] rounded-2xl bg-slate-900/50 p-5 shadow-xl backdrop-blur-md">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-950">
                <img
                  src="/process-images/figma-design-cachiluvia.png"
                  alt="Metodologia e engenharia de software da Cachiluvia Soluções"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs text-white">
                  <span className="font-semibold text-sky-300">Design de UI &amp; Engenharia</span>
                  <span className="font-mono text-white/80">01 → 06</span>
                </div>
              </div>

              <div className="mt-4 grid gap-2">
                <div className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-xs text-slate-200">
                  <span className="font-semibold">Preço Fechado em Kwanzas</span>
                  <span className="font-mono text-cyan-400 font-bold">100% Kz</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-xs text-slate-200">
                  <span className="font-semibold">Demonstrações em Staging</span>
                  <span className="font-mono text-cyan-400 font-bold">1-2 sem</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-xs text-slate-200">
                  <span className="font-semibold">Garantia Pós-Deploy</span>
                  <span className="font-mono text-cyan-400 font-bold">30-90 dias</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="internal-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="var(--background, #ffffff)" />
          </svg>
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

      {/* ─── Quadro de Proteção do Investimento (Clean & Direto) ─── */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="transparencia-title">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="transparencia-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Transparência em cada etapa
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Acordos claros, acompanhamento próximo e entregáveis definidos ajudam a manter o projecto sob controlo.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {marketComparison.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-50/80 p-5 shadow-2xs"
              >
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Risco comum:</span> {item.risk}
                  </p>
                </div>
                <div className="mt-3 flex items-start gap-2.5 pt-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <p className="text-xs font-bold text-slate-900">
                    <span className="text-emerald-700">Compromisso Cachiluvia:</span> {item.ourFix}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
