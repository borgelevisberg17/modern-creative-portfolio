import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ProductCard, BrowserFrame, brandVars } from "@/components/site/ProductCard";
import { CtaBand } from "@/components/site/Sections";
import { projects, company } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find(p => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.name} — Portfólio Cachilúvia Soluções` : "Projecto — Cachilúvia Soluções";
    const url = `https://cachiluvia.com/portfolio/${p?.slug ?? ""}`;
    const img = p?.img
      ? (p.img.startsWith("https://") ? p.img : `https://cachiluvia.com${p.img}`)
      : undefined;
    return { meta: [
      { title }, { name: "description", content: p?.desc ?? "Projecto da Cachilúvia Soluções." },
      { property: "og:title", content: title }, { property: "og:description", content: p?.desc ?? "Projecto da Cachilúvia Soluções." },
      { property: "og:type", content: "article" }, { property: "og:url", content: url },
      ...(img ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []), { name: "twitter:card", content: "summary_large_image" },
    ], links: [{ rel: "canonical", href: url }] };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="text-3xl font-bold">Projecto não encontrado</h1>
      <Link to="/portfolio" className="mt-4 inline-block text-primary">Ver portfólio</Link>
    </div>
  ),
  component: Project,
});

function Project() {
  const { project: p } = Route.useLoaderData();
  const others = projects.filter(x => x.slug !== p.slug).slice(0, 2);
  const demoHref = p.demoHref ?? `${company.whatsappHref}?text=${encodeURIComponent(`Olá, gostaria de saber mais sobre o projecto ${p.name}.`)}`;

  return <>
    {/* ─── 1. Apresentação com cores da marca ─── */}
    <section className="product-hero" style={brandVars(p)}>
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:pt-14">
        <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-medium product-hero-muted hover:opacity-100">
          <ArrowLeft className="h-4 w-4" /> Portfólio
        </Link>
        <p className="mt-10 text-xs font-semibold uppercase tracking-widest product-hero-muted">{p.tag}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl" style={{ letterSpacing: "-0.05em" }}>{p.name}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed product-hero-muted">{p.desc}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.services.map(s => <span key={s} className="product-hero-chip">{s}</span>)}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noreferrer" className="product-hero-cta">
              Visitar site <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <a href={demoHref} target="_blank" rel="noreferrer" className="product-hero-cta product-hero-cta-ghost">
            Pedir demonstração
          </a>
        </div>
        <div className="mt-12 sm:mt-16">
          <BrowserFrame project={p} eager />
        </div>
      </div>
    </section>

    {/* ─── 2. Ficha e desafio ─── */}
    <section className="mx-auto max-w-6xl px-5 py-16">
      <dl className="product-facts border-b pb-10">
        <div><dt>Cliente</dt><dd>{p.client}</dd></div>
        <div><dt>Ano</dt><dd>{p.year}</dd></div>
        <div><dt>Serviços</dt><dd>{p.services.join(", ")}</dd></div>
        <div><dt>Tecnologia</dt><dd>{p.stack.join(", ")}</dd></div>
      </dl>
      {p.problem && (
        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_2fr]">
          <p className="eyebrow-decorated">O desafio</p>
          <p className="text-2xl font-semibold leading-snug">{p.problem}</p>
        </div>
      )}
    </section>

    {/* ─── 3. Funcionalidades e benefícios ─── */}
    {p.benefits && p.benefits.length > 0 && (
      <section className="border-y bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="eyebrow-decorated">Funcionalidades</p>
          <h2 className="mt-5 text-2xl font-bold leading-tight">O que este produto permite fazer.</h2>
          <div className="mt-10 project-features-grid">
            {p.benefits.map((b) => (
              <div key={b} className="project-feature-item">
                <CheckCircle2 className="project-feature-icon" aria-hidden="true" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    )}

    {/* ─── 5. CTA demonstração ─── */}
    <section className="px-5 pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="project-demo-cta">
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "rgb(255 255 255 / 65%)" }}>
            Interessado?
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-white leading-tight">
            Quer ver uma demonstração?
          </h2>
          <p className="mt-4 max-w-md mx-auto text-base" style={{ color: "rgb(255 255 255 / 75%)" }}>
            Fale connosco e marcamos uma sessão para apresentar o {p.name} em detalhe.
          </p>
          <a
            href={demoHref}
            target="_blank"
            rel="noreferrer"
            className="project-demo-cta-button"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
              <path d="M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.437-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.896a9.825 9.825 0 0 1 2.893 6.995c-.002 5.45-4.437 9.887-9.889 9.887m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89a11.83 11.83 0 0 0 1.58 5.945L.05 24l6.304-1.654a11.882 11.882 0 0 0 5.69 1.449h.005c6.554 0 11.89-5.335 11.893-11.89a11.821 11.821 0 0 0-3.478-8.417Z" />
            </svg>
            Pedir demonstração via WhatsApp
          </a>
        </div>
      </div>
    </section>

    {/* ─── 6. Outros projectos ─── */}
    {others.length > 0 && (
      <section className="border-t bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="eyebrow-decorated">Portfólio</p>
          <h2 className="mt-5 text-2xl font-bold">Outros projectos.</h2>
          <div className="mt-8 work-grid">
            {others.map(o => <ProductCard key={o.slug} project={o} />)}
          </div>
        </div>
      </section>
    )}

    <CtaBand />
  </>;
}
