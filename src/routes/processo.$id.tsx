import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock, User, Wrench } from "lucide-react";
import { CtaBand } from "@/components/site/Sections";
import { ProcessVisual } from "@/components/site/ProcessVisual";
import { processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/$id")({
  loader: ({ params }) => {
    const index = processSteps.findIndex((s) => s.id === params.id);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData, params }) => {
    const step = loaderData ? processSteps[loaderData.index] : undefined;
    const title = step ? `${step.title} — Processo | Cachilúvia Soluções` : "Etapa do processo | Cachilúvia Soluções";
    const desc = step ? `${step.summary} ${step.description.slice(0, 110)}…` : "Etapa do processo de trabalho da Cachilúvia Soluções.";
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
  component: StepPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="text-3xl font-bold">Etapa não encontrada</h1>
      <Link to="/processo" className="mt-4 inline-block text-primary underline">Ver o processo</Link>
    </div>
  ),
});

function StepPage() {
  const { index } = Route.useLoaderData();
  const step = processSteps[index];
  const prev = processSteps[index - 1];
  const next = processSteps[index + 1];

  return (
    <>
      <section className="page-header-section">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <Link to="/processo" hash={step.id} className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todo o processo
            </Link>
            <p className="eyebrow-decorated mt-6">Etapa {step.n} de 06</p>
            <h1 className="page-header-title mt-4">{step.title}</h1>
            <p className="page-header-desc mt-5">{step.description}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-primary" aria-hidden="true" />{step.duration}</span>
            </div>
          </div>
          <ProcessVisual step={step} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <p className="eyebrow-decorated">Práticas</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Como fazemos esta etapa</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {step.practices.map((p, i) => (
            <article key={p.title} className="process-practice">
              <span className="process-practice-n">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section-tinted">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Passo a passo</h2>
          <ol className="process-timeline mt-10">
            {step.activities.map((a, i) => (
              <li key={a}><span>{i + 1}</span><p>{a}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:py-20 lg:grid-cols-3">
        <div className="process-practice">
          <h3 className="flex items-center gap-2 font-bold"><Check className="h-5 w-5 text-primary" aria-hidden="true" /> O que recebe</h3>
          <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
            {step.deliverables.map((d) => <li key={d}>• {d}</li>)}
          </ul>
        </div>
        <div className="process-practice">
          <h3 className="flex items-center gap-2 font-bold"><Wrench className="h-5 w-5 text-primary" aria-hidden="true" /> Ferramentas</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {step.tools.map((t) => <span key={t} className="process-chip">{t}</span>)}
          </div>
        </div>
        <div className="process-practice">
          <h3 className="flex items-center gap-2 font-bold"><User className="h-5 w-5 text-primary" aria-hidden="true" /> O seu papel</h3>
          <p className="mt-4 text-sm text-muted-foreground">{step.clientRole}</p>
        </div>
      </section>

      <nav className="mx-auto flex max-w-6xl justify-between gap-4 px-5 pb-16" aria-label="Navegação entre etapas">
        {prev ? (
          <Link to="/processo/$id" params={{ id: prev.id }} className="inline-flex items-center gap-2 font-semibold text-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {prev.n} {prev.title}
          </Link>
        ) : <span />}
        {next ? (
          <Link to="/processo/$id" params={{ id: next.id }} className="inline-flex items-center gap-2 font-semibold text-primary">
            {next.n} {next.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <Link to="/contacto" className="inline-flex items-center gap-2 font-semibold text-primary">
            Começar projecto <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </nav>

      <CtaBand title="Vamos começar pelo levantamento do seu projecto?" />
    </>
  );
}
