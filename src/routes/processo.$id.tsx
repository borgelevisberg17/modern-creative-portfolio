import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  PackageCheck,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { company, processSteps } from "@/lib/site-data";
import { processIcons } from "@/components/site/ProcessVisual";

export const Route = createFileRoute("/processo/$id")({
  loader: ({ params }) => {
    const stepIndex = processSteps.findIndex((s) => s.id === params.id);
    if (stepIndex === -1) {
      throw notFound();
    }
    return { index: stepIndex };
  },
  head: ({ loaderData }) => {
    const step = processSteps[loaderData?.index ?? 0];
    if (!step) {
      return { meta: [{ title: "Etapa não encontrada — Cachiluvia Soluções" }] };
    }
    return {
      meta: [
        {
          title: `Etapa ${step.n}: ${step.title} — Processo Cachiluvia Soluções`,
        },
        {
          name: "description",
          content: `${step.title}: ${step.tagline}. Duração média de ${step.duration}. Metodologia ágil e transparente em Angola.`,
        },
        {
          property: "og:title",
          content: `Etapa ${step.n}: ${step.title} — Cachiluvia Soluções`,
        },
        {
          property: "og:description",
          content: `${step.summary} Entregáveis: ${step.deliverables.slice(0, 3).join(", ")}.`,
        },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://cachiluvia.com/processo/${step.id}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `https://cachiluvia.com/processo/${step.id}` }],
    };
  },
  component: ProcessDetailPage,
});

function ProcessDetailPage() {
  const { index } = Route.useLoaderData();
  const step = processSteps[index]!;
  const prev = processSteps[index - 1];
  const next = processSteps[index + 1];

  const StepIcon = processIcons[step.id] ?? Sparkles;

  const waMessage = encodeURIComponent(
    `Olá Cachiluvia, gostaria de saber mais sobre a etapa de ${step.title} (Etapa ${step.n}).`
  );

  return (
    <div className="process-detail-page bg-background text-foreground">
      {/* ─── Hero Visual & Executivo da Etapa ─── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5">
          {/* Breadcrumb de Retorno */}
          <Link
            to="/processo"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 transition-colors hover:text-blue-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar a todas as etapas
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Lado Esquerdo: Identificação Rápida e Direta */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 font-mono text-xs font-bold text-blue-800">
                  FASE {step.n} DE 06
                </span>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {step.badge}
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                {step.title}
              </h1>

              <p className="mt-2 text-lg font-semibold text-blue-700">
                {step.tagline}
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {step.description}
              </p>

              {/* Métricas Rápidas */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-100/70 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    Duração
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {step.duration}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100/70 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <PackageCheck className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    Entregáveis
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {step.deliverables.length} itens formais
                  </p>
                </div>

                <div className="col-span-2 rounded-xl bg-slate-100/70 p-3.5 shadow-2xs sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Garantia
                  </div>
                  <p className="mt-1 text-xs font-bold text-slate-900 line-clamp-1">
                    Sem custos ocultos
                  </p>
                </div>
              </div>

              {/* Ações Rápidas */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`${company.whatsappHref}?text=${waMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-blue-700 hover:shadow-sm"
                >
                  Tirar Dúvidas desta Etapa
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={company.calendlyHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-200/80"
                >
                  Agendar Reunião Técnica
                </a>
              </div>
            </div>

            {/* Lado Direito: Imagem Contextual Limpa */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-lg">
                <div className="aspect-[4/3] w-full">
                  <img
                    src={step.image}
                    alt={`Ambiente operacional da etapa de ${step.title}`}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <StepIcon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold tracking-wide">
                      {step.title} · Cachiluvia Soluções
                    </span>
                  </div>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[11px] font-bold backdrop-blur-sm">
                    {step.n}/06
                  </span>
                </div>
              </div>

              {step.highlight && (
                <div className="mt-4 rounded-xl bg-emerald-50/90 p-4 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    Compromisso de Rigor &amp; Transparência
                  </div>
                  <p className="mt-1 leading-relaxed text-emerald-800">
                    {step.highlight}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Secção 2: O Essencial — Como Funciona & Entregáveis (Lado a Lado) ─── */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Como Decorre a Etapa (Marcos) */}
            <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-8 lg:col-span-6 shadow-2xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Como decorre a etapa
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Sequência ágil de execução sem burocracias desnecessárias.
              </p>

              <ol className="mt-6 space-y-4">
                {step.timeline.map((item, idx) => (
                  <li key={item.phase} className="flex items-start gap-3.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white shadow-2xs">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {item.title}
                        {item.duration && (
                          <span className="ml-2 font-mono text-xs font-normal text-slate-400">
                            ({item.duration})
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* O Que Recebe (Entregáveis Formais) */}
            <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-8 lg:col-span-6 shadow-2xs flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  Entregáveis Formais
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Activos concretos entregues e validados no fecho desta fase.
                </p>

                <ul className="mt-6 space-y-3">
                  {step.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span className="text-sm font-medium text-slate-800">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Evidência Visual Secundária (se existir) */}
              {step.secondaryImage && (
                <div className="mt-6 overflow-hidden rounded-xl bg-slate-900 shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={step.secondaryImage.url}
                      alt={step.secondaryImage.caption}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="bg-slate-950 px-3.5 py-2">
                    <p className="text-[11px] font-medium text-slate-300">
                      {step.secondaryImage.caption}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Secção 3: Perguntas Frequentes (FAQ Concisa) ─── */}
      <section className="bg-slate-50/60 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5">
          <div className="text-center">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Perguntas Frequentes
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Esclarecimentos directos sobre prazos, custos e cooperação.
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            {step.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl bg-white p-4 shadow-2xs open:shadow-xs"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900">
                  <span>{faq.q}</span>
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-bold text-xs transition-transform group-open:rotate-45 group-open:bg-blue-100 group-open:text-blue-700">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 border-t border-slate-100 pt-2.5">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Secção 4: Navegação entre Etapas ─── */}
      <nav className="border-t border-slate-100 bg-white py-8" aria-label="Navegação entre etapas do processo">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 sm:flex-row sm:items-center">
          {prev ? (
            <Link
              to="/processo/$id"
              params={{ id: prev.id }}
              className="inline-flex items-center gap-2.5 rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Etapa Anterior: {prev.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              to="/processo/$id"
              params={{ id: next.id }}
              className="inline-flex items-center gap-2.5 rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <span>Próxima Etapa: {next.title}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-blue-700"
            >
              Iniciar Projecto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
