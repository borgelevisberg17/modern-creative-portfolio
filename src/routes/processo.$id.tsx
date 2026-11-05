import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  HelpCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wrench,
} from "lucide-react";
import { ProcessVisual } from "@/components/site/ProcessVisual";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/$id")({
  loader: ({ params }) => {
    const index = processSteps.findIndex((s) => s.id === params.id);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData, params }) => {
    const step = loaderData ? processSteps[loaderData.index] : undefined;
    const title = step
      ? `${step.title} (${step.n}/06) — Como Funciona | Cachilúvia Soluções`
      : "Etapa do processo | Cachilúvia Soluções";
    const desc = step
      ? `${step.tagline}. ${step.description.slice(0, 130)}…`
      : "Processo de trabalho estruturado da Cachilúvia Soluções em Angola.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://cachiluvia.com/processo/${params.id}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `https://cachiluvia.com/processo/${params.id}` }],
    };
  },
  component: StepDetailPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-5 py-24 text-center">
      <h1 className="text-3xl font-bold">Etapa não encontrada</h1>
      <p className="mt-3 text-muted-foreground">A etapa solicitada não existe ou foi actualizada.</p>
      <Link to="/processo" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline">
        <ArrowLeft className="h-4 w-4" /> Ver todas as etapas do processo
      </Link>
    </div>
  ),
});

function StepDetailPage() {
  const { index } = Route.useLoaderData();
  const step = processSteps[index]!;
  const prev = processSteps[index - 1];
  const next = processSteps[index + 1];

  const waMessage = encodeURIComponent(
    `Olá Cachilúvia, gostaria de saber mais sobre a etapa de ${step.title} (Etapa ${step.n}) para o meu projecto.`
  );

  return (
    <>
      {/* ─── Hero Normalizado com Design System ─── */}
      <section className="internal-hero processo-detail-hero" aria-labelledby="step-title">
        <div className="internal-hero-inner mx-auto max-w-6xl px-5">
          <div className="internal-hero-left">
            {/* Breadcrumb e Seletor Rápido de Etapas */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/processo"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Todo o processo
              </Link>
              <span className="text-xs text-white/40">/</span>
              <span className="text-xs font-medium text-white/80">
                Etapa {step.n} de 06
              </span>
            </div>

            {/* Tira de Navegação Rápida entre as 6 Etapas */}
            <div className="process-jump mt-4" aria-label="Navegar entre etapas">
              {processSteps.map((s) => {
                const isActive = s.id === step.id;
                return (
                  <Link
                    key={s.id}
                    to="/processo/$id"
                    params={{ id: s.id }}
                    aria-current={isActive ? "page" : undefined}
                    className={isActive ? "process-jump-active" : undefined}
                  >
                    <span>{s.n}</span>
                    {s.title}
                  </Link>
                );
              })}
            </div>

            <p className="eyebrow-decorated mt-6">
              Etapa {step.n} de 06 · {step.tagline}
            </p>

            <h1 id="step-title" className="internal-hero-title">
              {step.title}
              <br />
              <span className="internal-hero-title-accent">como funciona na prática.</span>
            </h1>

            <p className="internal-hero-desc">{step.description}</p>

            {/* Pílulas de Metadados Principais */}
            <div className="mt-8 flex flex-wrap gap-3 text-xs sm:text-sm">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white backdrop-blur-sm">
                <Clock className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span><strong>Duração estimada:</strong> {step.duration}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white backdrop-blur-sm">
                <PackageCheck className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span><strong>{step.deliverables.length} entregáveis</strong> verificáveis</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Rigor técnico &amp; transparência</span>
              </div>
            </div>
          </div>

          {/* Coluna Direita — Ilustração Composta da Etapa */}
          <div className="internal-hero-right flex justify-center lg:justify-end" aria-hidden="true">
            <div className="process-visual-hero-wrapper">
              <ProcessVisual step={step} />
            </div>
          </div>
        </div>

        {/* Onda de Transição para o Conteúdo */}
        <div className="internal-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="var(--color-surface, #f8fafc)" />
          </svg>
        </div>
      </section>

      {/* ─── Secção 1: Passo a Passo Operacional (Timeline) ─── */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow-decorated">Fluxo Operacional</p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                O passo a passo da etapa de {step.title.toLowerCase()}
              </h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Do primeiro contacto à conclusão desta fase: conheça a ordem de actividades e como a nossa equipa avança em colaboração consigo.
              </p>
            </div>
            <div className="shrink-0 text-sm font-semibold text-primary">
              Etapa {step.n} · 4 fases de execução
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {step.timeline.map((item) => (
              <div key={item.phase} className="process-phase-card">
                <div className="flex items-center justify-between">
                  <span className="process-phase-number">Fase {item.phase}</span>
                  {item.duration && (
                    <span className="process-phase-duration">{item.duration}</span>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Secção 2: Matriz de Responsabilidades & Rigor ─── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="eyebrow-decorated">Colaboração &amp; Rigor</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
          Quem faz o quê nesta etapa
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Transparência e clareza de papéis desde o primeiro dia: sem zonas cinzentas, sem surpresas e com expectativas alinhadas.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Coluna 1: O Papel da Cachilúvia Soluções */}
          <div className="process-role-card process-role-card-our">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">A nossa responsabilidade</p>
                <h3 className="text-xl font-bold">O que a Cachilúvia assegura</h3>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {step.ourRole}
            </p>

            <div className="mt-6 border-t border-border pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Práticas e rigor aplicados nesta etapa:
              </h4>
              <ul className="mt-4 grid gap-3.5">
                {step.practices.map((practice) => (
                  <li key={practice.title} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <strong className="font-semibold text-foreground">{practice.title}: </strong>
                      <span className="text-muted-foreground">{practice.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Coluna 2: O Papel do Cliente */}
          <div className="process-role-card process-role-card-client">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                <UserCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">O seu envolvimento</p>
                <h3 className="text-xl font-bold">O papel da sua empresa</h3>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {step.clientRole}
            </p>

            <div className="mt-6 border-t border-border pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Actividades práticas desta fase:
              </h4>
              <ul className="mt-4 grid gap-3">
                {step.activities.map((act) => (
                  <li key={act} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destaque / Garantia da Etapa */}
            <div className="process-highlight-banner mt-6">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-300" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                    Compromisso Cachilúvia
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-foreground">
                    {step.highlight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Secção 3: Entregáveis Tangíveis & Ferramentas ─── */}
      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow-decorated">Resultados Concretos</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            O que fica nas suas mãos e ferramentas utilizadas
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Cada etapa produz resultados auditáveis e materiais tangíveis para a sua empresa.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {/* 2 Colunas para Entregáveis */}
            <div className="process-role-card lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">Entregáveis verificáveis</p>
                  <h3 className="text-lg font-bold">O que recebe formalmente no fim desta etapa</h3>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {step.deliverables.map((item, idx) => (
                  <div key={item} className="process-deliverable-item">
                    <span className="process-deliverable-index">{String(idx + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-semibold text-foreground">{item}</p>
                      <p className="mt-1 text-xs text-muted-foreground">Documentado e partilhado para aprovação formal.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 1 Coluna para Ferramentas e Tecnologias */}
            <div className="process-role-card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">Stack &amp; Canais</p>
                  <h3 className="text-lg font-bold">Ferramentas usadas</h3>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {step.tools.map((t) => (
                  <span key={t} className="process-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                <p>
                  <strong>Sem custos de licenças para si:</strong> todas as plataformas colaborativas são providenciadas e geridas pela Cachilúvia. A sua equipa só precisa de acesso a um navegador web ou telemóvel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Secção 4: Perguntas Frequentes desta Etapa ─── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="eyebrow-decorated">Esclarecimentos</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
          Perguntas frequentes sobre a etapa de {step.title.toLowerCase()}
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Dúvidas habituais de empresários e directores antes de iniciar esta etapa do processo.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {step.faqs.map((faq) => (
            <article key={faq.q} className="process-faq-card">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <h3 className="font-semibold text-foreground leading-snug">{faq.q}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Secção 5: Navegação Elegante Entre Etapas ─── */}
      <section className="border-t border-border bg-surface/50 py-12">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Progressão da metodologia (Etapa {step.n} de 06)
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                to="/processo/$id"
                params={{ id: prev.id }}
                className="process-nav-step-card process-nav-step-card-prev"
              >
                <ArrowLeft className="h-5 w-5 text-primary" aria-hidden="true" />
                <div className="text-left">
                  <span className="block text-xs font-semibold text-muted-foreground">
                    Etapa anterior
                  </span>
                  <span className="text-base font-bold text-foreground">
                    {prev.n} · {prev.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                to="/processo/$id"
                params={{ id: next.id }}
                className="process-nav-step-card process-nav-step-card-next"
              >
                <div className="text-right">
                  <span className="block text-xs font-semibold text-muted-foreground">
                    Próxima etapa
                  </span>
                  <span className="text-base font-bold text-foreground">
                    {next.n} · {next.title}
                  </span>
                </div>
                <ArrowRight className="h-5 w-5 text-primary" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/contacto"
                className="process-nav-step-card process-nav-step-card-next"
              >
                <div className="text-right">
                  <span className="block text-xs font-semibold text-muted-foreground">
                    Conclusão da metodologia
                  </span>
                  <span className="text-base font-bold text-foreground">
                    Começar o seu projecto connosco
                  </span>
                </div>
                <ArrowRight className="h-5 w-5 text-primary" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ─── Secção 6: Faixa de Contacto Contextualizada ─── */}
      <section className="cta-band">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-200">
              Pronto para avançar?
            </p>
            <h2 className="mt-2 max-w-xl text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl">
              Vamos começar pela etapa de {step.title.toLowerCase()}?
            </h2>
            <p className="mt-3 max-w-xl text-primary-foreground/80">
              Fale directamente com a nossa equipa para agendar a primeira conversa ou pedir uma avaliação preliminar sem custos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`${company.whatsappHref}?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="cta-band-button"
            >
              Falar pelo WhatsApp <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={company.calendlyHref}
              target="_blank"
              rel="noreferrer"
              className="cta-band-button"
            >
              Agendar reunião
            </a>
            <Link to="/contacto" className="cta-band-button">
              Formulário de contacto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
