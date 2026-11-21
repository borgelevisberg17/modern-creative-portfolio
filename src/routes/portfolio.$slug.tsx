import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { brandVars } from "@/components/site/ProductCard";
import { projects, projectStories, company } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p
      ? `${p.name} — Portfólio Cachiluvia Soluções`
      : "Projecto — Cachiluvia Soluções";
    const url = `https://cachiluvia.com/portfolio/${p?.slug ?? ""}`;
    const img = p?.img
      ? p.img.startsWith("https://")
        ? p.img
        : `https://cachiluvia.com${p.img}`
      : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: p?.desc ?? "Projecto da Cachiluvia Soluções." },
        { property: "og:title", content: title },
        { property: "og:description", content: p?.desc ?? "Projecto da Cachiluvia Soluções." },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        ...(img
          ? [
              { property: "og:image", content: img },
              { name: "twitter:image", content: img },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-5 py-24 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Projecto não encontrado</h1>
      <p className="mt-3 text-slate-600">O projecto que procura não existe ou foi actualizado.</p>
      <Link
        to="/portfolio"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar ao Portfólio
      </Link>
    </div>
  ),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project: p } = Route.useLoaderData();
  const story = projectStories[p.slug];
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 2);

  const demoHref =
    p.demoHref ??
    `${company.whatsappHref}?text=${encodeURIComponent(
      `Olá Cachiluvia, gostaria de saber mais sobre o projecto ${p.name}.`
    )}`;

  const host = p.imageSourceUrl ? new URL(p.imageSourceUrl).host : null;

  return (
    <div className="project-detail-page bg-background text-foreground" style={brandVars(p)}>
      {/* ─── Hero do Projecto (Visual, Limpo e sem Bordas) ─── */}
      <section className="relative overflow-hidden project-detail-hero py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-5">
          {/* Breadcrumb de topo */}
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar ao Portfólio
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Lado Esquerdo: Identificação e Resumo Executivo */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="project-detail-tag rounded-full px-3 py-1 font-mono text-xs font-bold">
                  {p.tag}
                </span>
                <span className="text-xs text-slate-400">
                  {p.year} · {p.client}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {p.name}
              </h1>

              <p className="mt-3 text-lg font-medium text-slate-200 sm:text-xl">
                {story?.promise ?? p.desc}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {p.desc}
              </p>

              {/* Stack de Tecnologias */}
              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    className="project-detail-tech rounded-lg px-3 py-1 text-xs font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Botões de Ação */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={demoHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-blue-500 hover:shadow-lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedir Demonstração
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Visitar Site Oficial
                  </a>
                )}
              </div>
            </div>

            {/* Lado Direito: Captura de Ecrã Real em Moldura Limpa sem Bordas */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden project-detail-image-frame rounded-2xl shadow-xl">
                {p.img ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                    <img
                      src={p.img}
                      alt={p.imageAlt ?? `Captura real de ${p.name}`}
                      className="h-full w-full object-cover object-top"
                    />
                    {host && (
                      <div className="absolute bottom-3 left-3 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-mono text-slate-300 backdrop-blur-md">
                        {host}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center p-6 text-center text-slate-400">
                    <Sparkles className="h-8 w-8 text-cyan-400" />
                    <p className="mt-2 text-sm font-semibold text-white">{p.name}</p>
                    <p className="text-xs text-slate-400">Captura em homologação</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Visão Geral Executiva (2 Colunas Limpas) ─── */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Coluna 1: O Desafio & Capacidades */}
            <div className="project-detail-panel rounded-2xl p-6 sm:p-8 lg:col-span-6 shadow-2xs">
              <span className="font-mono text-xs font-bold uppercase tracking-wider project-detail-kicker">
                Contexto &amp; Desafio
              </span>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                O Problema Operacional
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {p.problem ?? story?.approach ?? p.desc}
              </p>

              {p.benefits && p.benefits.length > 0 && (
                <div className="mt-6 border-t border-slate-200/50 pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Capacidades &amp; Entregas Principais:
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {p.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-xs font-semibold text-slate-800 sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Coluna 2: Arquitectura & Serviços Prestados */}
            <div className="rounded-2xl bg-slate-50/80 p-6 sm:p-8 lg:col-span-6 shadow-2xs flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
                  Arquitectura &amp; Solução
                </span>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  A Abordagem da Cachiluvia
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {story?.approach ??
                    "Desenvolvemos esta solução com base em requisitos específicos de negócio, modularidade de sistemas e estabilidade operacional."}
                </p>

                {/* Serviços Prestados */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Serviços Prestados:
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {p.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Fluxo Funcional Directo */}
                {story?.flow && story.flow.length > 0 && (
                  <div className="mt-6 border-t border-slate-200/50 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Fluxo Funcional:
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {story.flow.map((step, idx) => (
                        <div key={step.title} className="rounded-xl bg-white p-3.5 shadow-2xs">
                          <span className="font-mono text-[10px] font-bold text-blue-600">
                            0{idx + 1}
                          </span>
                          <p className="mt-1 text-xs font-bold text-slate-900">{step.title}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">{step.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-slate-200/50 pt-5 flex items-center justify-between">
                <span className="text-xs text-slate-500">Desenvolvido por Cachiluvia Soluções</span>
                <a
                  href={demoHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  Falar sobre esta solução <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Módulos & Evidências Reais (se existirem capítulos) ─── */}
      {story?.chapters && story.chapters.length > 0 && (
        <section className="bg-slate-50/60 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
                Estrutura &amp; Funcionalidades
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Módulos e Evidências da Solução
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Interfaces e funcionalidades comprovadas nas fontes oficiais do projecto.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {story.chapters.map((chapter) => (
                <div
                  key={chapter.title}
                  className="flex flex-col justify-between overflow-hidden project-detail-chapter rounded-2xl bg-white p-6 shadow-2xs transition-all hover:shadow-xs"
                >
                  <div>
                    {chapter.image && (
                      <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-slate-900">
                        <img
                          src={chapter.image.src}
                          alt={chapter.image.caption}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
                      {chapter.label}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {chapter.body}
                    </p>
                    {chapter.points && (
                      <ul className="mt-4 space-y-1.5">
                        {chapter.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {chapter.image?.sourceUrl && (
                    <div className="mt-6 pt-3 border-t border-slate-100">
                      <a
                        href={chapter.image.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Ver página de origem
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Valor & Resultados Práticos (Cards estilo benchmark sem bordas) ─── */}
      {story?.outcomes && story.outcomes.length > 0 && (
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
                Valor e possibilidades
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Valor Operacional Entregue
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {story.outcomes.map((item, i) => (
                <div
                  key={item.title}
                  className="project-detail-outcome rounded-2xl p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-xs"
                >
                  <span className="font-mono text-xs font-bold text-blue-600">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-slate-900 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Outros Projectos da Cachiluvia ─── */}
      <section className="bg-slate-50/60 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
                Portfólio Cachiluvia
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Outros Projectos em Destaque
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-800"
            >
              Ver todo o portfólio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                to="/portfolio/$slug"
                params={{ slug: other.slug }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-xs"
              >
                <div>
                  {other.img && (
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-900 mb-4">
                      <img
                        src={other.img}
                        alt={other.name}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <span className="font-mono text-xs font-bold text-blue-600">{other.tag}</span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-blue-600">
                    {other.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 line-clamp-2">{other.desc}</p>
                </div>
                <div className="mt-4 pt-3 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Explorar projecto</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Faixa de Contacto Final Directa ─── */}
      <section className="relative overflow-hidden project-detail-cta py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Gostaria de uma solução assim para a sua empresa?
            </h2>
            <p className="mt-3 text-sm text-blue-50/90 sm:text-base">
              Converse directamente connosco sobre os seus objectivos operacionais. Apresentamos uma proposta à medida e sem compromisso.
            </p>
          </div>

          <a
            href={demoHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 project-detail-cta-button rounded-full bg-white px-6 py-3 text-sm font-bold shadow-md transition-all hover:shadow-lg shrink-0"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" />
            Falar no WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
