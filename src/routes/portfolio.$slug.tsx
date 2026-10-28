import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CtaBand } from "@/components/site/Sections";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find(p => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.name} — Portfólio Cachilúvia Soluções` : "Projecto — Cachilúvia Soluções";
    return { meta: [
      { title }, { name: "description", content: p?.desc ?? "Projecto da Cachilúvia Soluções." },
      { property: "og:title", content: title }, { property: "og:description", content: p?.desc ?? "Projecto da Cachilúvia Soluções." },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  notFoundComponent: () => <div className="mx-auto max-w-6xl px-5 py-24"><h1 className="text-3xl font-bold">Projecto não encontrado</h1><Link to="/portfolio" className="mt-4 inline-block text-primary">Ver portfólio</Link></div>,
  component: Project,
});

function Project() {
  const { project: p } = Route.useLoaderData();
  const others = projects.filter(x => x.slug !== p.slug).slice(0, 2);
  return <>
    <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <Link to="/portfolio" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" />Portfólio</Link>
      <p className="mt-8 text-sm font-semibold text-primary">{p.tag}</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">{p.name}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{p.desc}</p>
      <div className="mt-6 flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className="rounded-full border px-3 py-1 text-xs font-medium">{s}</span>)}</div>
      <img src={p.img} alt={`Interface do ${p.name}`} width={1440} height={1024} className="mt-12 aspect-[16/9] w-full rounded-xl border object-cover" />
    </section>
    <section className="border-t bg-surface"><div className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-2xl font-bold">Outros projectos</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">{others.map(o => <Link key={o.slug} to="/portfolio/$slug" params={{ slug: o.slug }} className="group overflow-hidden rounded-xl border bg-card">
        <img src={o.img} alt="" loading="lazy" width={1440} height={1024} className="aspect-[2/1] w-full object-cover" />
        <div className="p-5"><h3 className="font-bold group-hover:text-primary">{o.name}</h3></div></Link>)}</div>
    </div></section>
    <CtaBand />
  </>;
}
