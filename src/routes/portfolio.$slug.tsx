import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProductCard, BrowserFrame, brandVars } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { ProjectContact, ProjectFlow, StoryChapters } from "@/components/site/ProjectStory";
import { projects, projectStories, company } from "@/lib/site-data";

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
  const story = projectStories[p.slug];
  const others = projects.filter(x => x.slug !== p.slug).slice(0, 2);
  const demoHref = p.demoHref ?? `${company.whatsappHref}?text=${encodeURIComponent(`Olá, gostaria de saber mais sobre o projecto ${p.name}.`)}`;
  if (!story) return null;

  return <article className="case-study" style={brandVars(p)}>
    <section className="case-hero">
      <div className="case-inner">
        <Button asChild variant="ghost" className="case-back"><Link to="/portfolio"><ArrowLeft /> Portfólio</Link></Button>
        <p className="case-kicker mt-8">{p.tag}</p>
        <h1>{p.name}</h1>
        <p className="case-promise">{story.promise}</p>
        <p className="case-hero-description">{p.desc}</p>
        <div className="case-hero-actions">
          <Button asChild size="lg" className="case-brand-button"><a href={demoHref} target="_blank" rel="noreferrer">Pedir demonstração <ArrowUpRight /></a></Button>
          {p.liveUrl && <Button asChild variant="ghost" size="lg" className="case-live-button"><a href={p.liveUrl} target="_blank" rel="noreferrer">Visitar site <ArrowUpRight /></a></Button>}
        </div>
        <div className="case-hero-media">
          {p.img ? <BrowserFrame project={p} eager /> : <ProjectFlow project={p} story={story} />}
        </div>
      </div>
    </section>

    <nav className="case-nav" aria-label="Secções do projecto"><div className="case-inner">
      <a href="#contexto">Visão geral</a><a href="#solucao">A solução</a><a href="#experiencia">A experiência</a><a href="#valor">Valor</a><a href="#demonstracao">Vamos conversar <ArrowUpRight aria-hidden="true" /></a>
    </div></nav>

    <section id="contexto" className="case-overview"><div className="case-inner">
      <dl className="case-facts">
        <div><dt>Projecto</dt><dd>{p.client}</dd></div>
        <div><dt>Para quem</dt><dd>{story.audience}</dd></div>
        <div><dt>O nosso trabalho</dt><dd>{p.services.join(" · ")}</dd></div>
      </dl>
      <div className="case-editorial-grid">
        <div><p className="case-kicker">O desafio</p><h2>{p.problem}</h2></div>
        <div><p className="case-kicker">A abordagem</p><p className="case-body">{story.approach}</p></div>
      </div>
    </div></section>

    <StoryChapters story={story} />

    <section id="experiencia" className="case-experience"><div className="case-inner">
      <p className="case-kicker">A experiência</p><h2>{story.flowTitle}</h2>
      <ProjectFlow story={story} project={p} />
    </div></section>

    <section id="valor" className="case-value"><div className="case-inner">
      <p className="case-kicker">O valor da solução</p><h2>{story.promise}</h2>
      <div className="case-outcomes">{story.outcomes.map((item, i) => <div key={item.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.detail}</p></div>)}</div>
    </div></section>

    <ProjectContact project={p} href={demoHref} />
    <section className="case-related"><div className="case-inner">
      <p className="case-kicker">Continue a explorar</p><h2>Outros projectos da Cachilúvia.</h2>
      <div className="work-grid mt-10">{others.map(o => <ProductCard key={o.slug} project={o} />)}</div>
    </div></section>
  </article>;
}
