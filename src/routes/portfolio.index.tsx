import { createFileRoute, Link } from "@tanstack/react-router";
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
  return <>
    <PageHeader eyebrow="Portfólio" title="Produtos e sistemas que simplificam o trabalho." desc="Da facturação à gestão escolar, desenvolvemos soluções para necessidades concretas." />
    <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
      {projects.map(p => <Link key={p.slug} to="/portfolio/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-xl border bg-card">
        <img src={p.img} alt={`Interface do ${p.name}`} loading="lazy" width={1440} height={1024} className="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
        <div className="p-6"><p className="text-xs font-semibold text-primary">{p.tag}</p><h2 className="mt-2 text-xl font-bold group-hover:text-primary">{p.name}</h2><p className="mt-2 text-sm text-muted-foreground">{p.desc}</p></div>
      </Link>)}
    </section>
    <section className="border-t bg-surface"><div className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-bold">Casos de sucesso</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">{cases.map(c => <article key={c.client} className="rounded-xl border bg-card p-6">
        <p className="text-xs font-semibold text-primary">{c.sector}</p><h3 className="mt-1 text-lg font-bold">{c.client}</h3>
        <p className="mt-4 text-sm"><span className="font-semibold">Desafio: </span><span className="text-muted-foreground">{c.challenge}</span></p>
        <p className="mt-2 text-sm"><span className="font-semibold">Solução: </span><span className="text-muted-foreground">{c.solution}</span></p>
        <div className="mt-5 flex gap-8 border-t pt-4">{c.metrics.map(([v, l]) => <div key={l}><p className="text-2xl font-extrabold text-primary">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>)}</div>
      </article>)}</div>
    </div></section>
    <CtaBand />
  </>;
}
