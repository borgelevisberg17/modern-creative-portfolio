import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/Sections";
import { projects, cases } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({ meta: [
    { title: "Portfólio e casos de sucesso — Cachilúvia Soluções" },
    { name: "description", content: "Produtos próprios, sistemas desenvolvidos e casos de sucesso da Cachilúvia Soluções." },
    { property: "og:title", content: "Portfólio — Cachilúvia Soluções" },
    { property: "og:description", content: "KwanzaFiscal, IPCBooks, gestão escolar, reservas e POS — veja o nosso trabalho." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});

function Portfolio() {
  const [featured, ...rest] = projects;
  return <>
    <PageHeader eyebrow="Portfólio" title="Produtos e sistemas que simplificam o trabalho." desc="Da facturação à gestão escolar, desenvolvemos soluções para necessidades concretas." />

    <section className="mx-auto max-w-6xl px-5 py-16">
      {/* Projecto principal em destaque */}
      <Link
        to="/portfolio/$slug"
        params={{ slug: featured.slug }}
        className="portfolio-featured-card group"
      >
        <img
          src={featured.img}
          alt={`Interface do ${featured.name}`}
          loading="lazy"
          width={1440}
          height={1024}
        />
        <div className="portfolio-featured-overlay">
          <p className="portfolio-card-tag">{featured.tag}</p>
          <h2 className="portfolio-featured-title">{featured.name}</h2>
          <p className="portfolio-featured-desc">{featured.desc}</p>
          <span className="portfolio-featured-link">
            Ver projecto <ArrowUpRight aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Restantes em grid 2 colunas */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map(p => (
          <Link
            key={p.slug}
            to="/portfolio/$slug"
            params={{ slug: p.slug }}
            className="portfolio-card group overflow-hidden rounded-xl border bg-card"
          >
            <div className="portfolio-card-image-wrap">
              <img
                src={p.img}
                alt={`Interface do ${p.name}`}
                loading="lazy"
                width={1440}
                height={1024}
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-primary">{p.tag}</p>
              <h2 className="mt-2 text-xl font-bold leading-tight group-hover:text-primary transition-colors">{p.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map(s => (
                  <span key={s} className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{s}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>

    <section className="border-t bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="eyebrow-decorated">Resultados reais</p>
        <h2 className="mt-5 text-3xl font-bold leading-tight">Casos de sucesso.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cases.map(c => (
            <article key={c.client} className="case-card">
              <p className="text-xs font-semibold text-primary uppercase tracking-wide">{c.sector}</p>
              <h3 className="mt-1 text-lg font-bold text-foreground">{c.client}</h3>
              <p className="mt-4 text-sm">
                <span className="font-semibold">Desafio: </span>
                <span className="text-muted-foreground">{c.challenge}</span>
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Solução: </span>
                <span className="text-muted-foreground">{c.solution}</span>
              </p>
              <div className="mt-5 flex gap-8 border-t pt-4">
                {c.metrics.map(([v, l]) => (
                  <div key={l}>
                    <p className="case-metric-value">{v}</p>
                    <p className="text-xs text-muted-foreground">{l}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <CtaBand />
  </>;
}
