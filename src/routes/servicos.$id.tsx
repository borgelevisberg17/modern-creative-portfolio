import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, Clock, Info, Lightbulb, MessagesSquare } from "lucide-react";
import { CtaBand } from "@/components/site/Sections";
import { company, projects, serviceDetails, serviceGuides, serviceProjects, services } from "@/lib/site-data";

export const Route = createFileRoute("/servicos/$id")({
  loader: ({ params }) => {
    const service = services.find((s) => s.id === params.id);
    const detail = serviceDetails[params.id];
    const guide = serviceGuides[params.id];
    if (!service || !detail || !guide) throw notFound();
    return { service, detail, guide };
  },
  head: ({ loaderData, params }) => {
    const title = loaderData
      ? `${loaderData.service.title} — Como funciona | Cachiluvia Soluções`
      : "Serviço — Cachiluvia Soluções";
    const desc = loaderData
      ? `${loaderData.service.short} Etapas, entregáveis, prazos e ${loaderData.service.unit ? `preço a partir de ${loaderData.service.price} Kz` : loaderData.service.price.toLowerCase()}.`
      : "Detalhes do serviço.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `https://cachiluvia.com/servicos/${params.id}` },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: `https://cachiluvia.com/servicos/${params.id}` }],
    };
  },
  notFoundComponent: () => (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-3xl font-bold">Serviço não encontrado</h1>
      <Link to="/servicos" className="mt-6 inline-block font-semibold text-primary hover:underline">
        Ver todos os serviços
      </Link>
    </section>
  ),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service: s, detail: d, guide: g } = Route.useLoaderData();
  const msg = encodeURIComponent(`Olá, gostaria de pedir um orçamento para o serviço: ${s.title}.`);
  const others = services.filter((x) => x.category === s.category && x.id !== s.id).slice(0, 3);
  const related = (serviceProjects[s.id] ?? [])
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="service-detail-hero">
        <div className="service-detail-inner mx-auto max-w-6xl px-5">
          <div className="service-detail-copy">
            <Link to="/servicos" className="service-detail-back">
              <ArrowLeft className="h-4 w-4" /> Todos os serviços
            </Link>
            <p className="eyebrow-decorated mt-8">{s.category} · Serviço {s.n}</p>
            <h1 className="service-detail-title">{s.title}</h1>
            <p className="service-detail-description">{s.short}</p>
            <div className="service-detail-includes">
              {s.items.slice(0, 3).map((item) => (
                <span key={item}><Check className="h-4 w-4" />{item}</span>
              ))}
            </div>
          </div>
          <aside className="service-detail-quote">
            <span className="service-detail-quote-label">Investimento de referência</span>
            <p className="service-detail-price">{s.unit ? `${s.price} Kz` : s.price}</p>
            {s.unit && <p className="service-detail-unit">{s.unit}</p>}
            <div className="service-detail-time"><Clock className="h-4 w-4" /> Prazo indicativo: {d.timeline}</div>
            <p className="service-detail-note">O valor e o prazo finais dependem do âmbito e dos requisitos confirmados no levantamento.</p>
            <a href={`${company.whatsappHref}?text=${msg}`} target="_blank" rel="noreferrer" className="service-detail-action">
              Solicitar proposta <ArrowUpRight className="h-4 w-4" />
            </a>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="eyebrow-decorated">Em que consiste</p>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{g.explanation}</p>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Exemplo Ilustrativo
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Como um pedido destes pode evoluir na prática.
          </p>
        </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="service-card">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary"><MessagesSquare className="h-4 w-4" /> Situação</p>
              <p className="mt-3 text-sm text-muted-foreground">{g.example.situation}</p>
            </div>
            <div className="service-card">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary"><Lightbulb className="h-4 w-4" /> Solução possível</p>
              <p className="mt-3 text-sm text-muted-foreground">{g.example.solution}</p>
            </div>
            <div className="service-card">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary"><Check className="h-4 w-4" /> Entrega e validação</p>
              <p className="mt-3 text-sm text-muted-foreground">{g.example.handover}</p>
            </div>
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Exemplo ilustrativo para explicar o serviço; não é um caso de cliente nem uma promessa de resultado.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="eyebrow-decorated">Para quem é</p>
          <ul className="mt-6 grid gap-3">
            {d.idealFor.map((x) => (
              <li key={x} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow-decorated">O que inclui</p>
          <ul className="mt-6 grid gap-3">
            {s.items.map((x) => (
              <li key={x} className="flex gap-2 text-muted-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Como Funciona
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Passo a passo, do pedido inicial à entrega.
          </p>
        </div>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {d.steps.map(([t, desc], i) => (
              <li key={t} className="steps-item">
                <p className="steps-number">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-bold text-foreground">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Como Se Preparar
        </h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          O que ajuda a primeira reunião de levantamento a render.
        </p>
      </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {g.preparation.map((x) => (
            <li key={x} className="service-card flex gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{x}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="eyebrow-decorated">O que recebe</p>
          <ul className="mt-6 grid gap-3">
            {d.deliverables.map((x) => (
              <li key={x} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow-decorated">O que influencia o preço</p>
          <ul className="mt-6 grid gap-3">
            {d.priceFactors.map((x) => (
              <li key={x} className="flex gap-2 text-muted-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{x}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            O valor "a partir de" corresponde ao âmbito mais simples. A proposta final é enviada após a reunião de levantamento, sem compromisso.
          </p>
        </div>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="eyebrow-decorated">Âmbito e limites</p>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">{g.scope}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Perguntas Frequentes
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Esclarecimentos transparentes sobre este serviço.
          </p>
        </div>
        <div className="mt-8 grid gap-4">
          {g.faqs.map(([q, a]) => (
            <details key={q} className="service-card group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                {q}
                <span className="text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Projectos Relacionados
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Projectos e produtos relacionados com esta área de trabalho.
            </p>
          </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <article key={p.slug} className="service-card flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{p.tag}</p>
                  <h3 className="mt-2 text-lg font-bold text-foreground">{p.name}</h3>
                  {p.problem && (
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-foreground">O desafio</p>
                      <p className="mt-1 text-sm text-muted-foreground">{p.problem}</p>
                    </div>
                  )}
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-foreground">A solução</p>
                    <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                  {p.benefits && p.benefits.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-foreground">Capacidades relevantes</p>
                      <ul className="mt-2 grid gap-1.5">
                        {p.benefits.slice(0, 3).map((b) => (
                          <li key={b} className="flex gap-2 text-sm text-muted-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: p.slug }}
                    className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary hover:underline"
                  >
                    Ver o projecto <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="border-t bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <p className="eyebrow-decorated">Serviços relacionados</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {others.map((o) => (
                <Link key={o.id} to="/servicos/$id" params={{ id: o.id }} className="service-card block">
                  <h3 className="text-lg font-bold text-foreground">{o.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{o.short}</p>
                  <p className="mt-4 text-sm font-semibold text-primary">
                    {o.unit ? `A partir de ${o.price} Kz` : o.price} →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
