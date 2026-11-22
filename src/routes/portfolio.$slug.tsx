import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, MessageCircle } from "lucide-react";
import { projects, projectStories, company } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.name} — Projectos Cachiluvia` : "Projecto — Cachiluvia Soluções";
    const url = `https://cachiluvia.com/portfolio/${p?.slug ?? ""}`;
    const img = p?.img ? (p.img.startsWith("https://") ? p.img : `https://cachiluvia.com${p.img}`) : undefined;
    return { meta: [
      { title }, { name: "description", content: p?.desc ?? "Projecto da Cachiluvia Soluções." },
      { property: "og:title", content: title }, { property: "og:description", content: p?.desc ?? "Projecto da Cachiluvia Soluções." },
      { property: "og:type", content: "article" }, { property: "og:url", content: url },
      ...(img ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      { name: "twitter:card", content: "summary_large_image" },
    ], links: [{ rel: "canonical", href: url }] };
  },
  notFoundComponent: () => <main className="project-case"><div className="projects-v2-wrap project-not-found"><h1>Este projecto não foi encontrado.</h1><Link to="/portfolio"><ArrowLeft size={17}/> Voltar aos projectos</Link></div></main>,
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project: p } = Route.useLoaderData();
  const story = projectStories[p.slug];
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  const demoHref = p.demoHref ?? `${company.whatsappHref}?text=${encodeURIComponent(`Olá Cachiluvia, gostaria de saber mais sobre o projecto ${p.name}.`)}`;
  return (
    <main className="project-case">
      <section className="project-case-hero" style={{background:p.brand.bg,color:p.brand.fg}}>
        <div className="projects-v2-wrap">
          <Link to="/portfolio" className="project-case-back"><ArrowLeft size={16}/> Todos os projectos</Link>
          <div className="project-case-hero-grid">
            <div className="project-case-copy"><p className="project-case-tag">{p.tag}</p><h1>{p.name}</h1><p className="project-case-promise">{story?.promise ?? p.desc}</p><p className="project-case-desc">{p.desc}</p>
              <div className="project-case-actions"><a href={demoHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Pedir informações <ArrowUpRight size={16}/></a>{p.liveUrl && <a className="project-case-live" href={p.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Visitar projecto</a>}</div>
              <div className="project-case-meta"><span>{p.year}</span><i/><span>{p.client}</span></div>
            </div>
            <div className="project-case-visual">{p.img ? <img src={p.img} alt={p.imageAlt ?? `Imagem de ${p.name}`}/> : <div className="project-case-no-image">{p.name}</div>}<span>{p.imageSourceUrl ? new URL(p.imageSourceUrl).host : "CACHILUVIA SOLUÇÕES"}</span></div>
          </div>
        </div>
      </section>

      <section className="project-case-overview"><div className="projects-v2-wrap project-case-overview-grid">
        <div><p className="projects-v2-kicker">01 / CONTEXTO</p><h2>O desafio que<br/><em>procuramos resolver.</em></h2><p>{p.problem ?? story?.approach ?? p.desc}</p>{story?.audience && <div className="project-case-audience"><b>PARA QUEM</b><span>{story.audience}</span></div>}</div>
        <div className="project-case-capabilities"><p className="projects-v2-kicker">CAPACIDADES DA SOLUÇÃO</p><h3>O que integra</h3><ul>{(p.benefits ?? []).map((item)=><li key={item}><Check size={16}/>{item}</li>)}</ul></div>
      </div></section>

      {story?.chapters?.length ? <section className="project-case-chapters"><div className="projects-v2-wrap"><div className="project-case-section-title"><p className="projects-v2-kicker">02 / POR DENTRO DO PROJECTO</p><h2>Como a solução<br/><em>está estruturada.</em></h2></div><div className="project-case-chapter-grid">{story.chapters.map((chapter,i)=><article key={chapter.title} className="project-case-chapter">
        {chapter.image && <a href={chapter.image.sourceUrl} target="_blank" rel="noreferrer" className="project-case-chapter-image"><img src={chapter.image.src} alt={chapter.image.caption} loading="lazy"/><span><ExternalLink size={14}/> Fonte do projecto</span></a>}
        <p>0{i+1} / {chapter.label}</p><h3>{chapter.title}</h3><span>{chapter.body}</span><ul>{chapter.points.map((point)=><li key={point}><Check size={14}/>{point}</li>)}</ul>
      </article>)}</div></div></section> : null}

      {story?.flow?.length ? <section className="project-case-flow"><div className="projects-v2-wrap"><p className="projects-v2-kicker">03 / FUNCIONAMENTO</p><h2>{story.flowTitle}</h2><div className="project-case-flow-grid">{story.flow.map((step,i)=><article key={step.title}><b>0{i+1}</b><h3>{step.title}</h3><p>{step.detail}</p></article>)}</div></div></section> : null}

      <section className="project-case-stack"><div className="projects-v2-wrap project-case-stack-inner"><div><p className="projects-v2-kicker">TECNOLOGIA E EXECUÇÃO</p><h2>Ferramentas por trás<br/><em>do projecto.</em></h2></div><div className="project-case-techs">{p.stack.map((tech)=><span key={tech}>{tech}</span>)}</div></div></section>

      <section className="project-case-others"><div className="projects-v2-wrap"><div className="project-case-section-title"><p className="projects-v2-kicker">CONTINUE A EXPLORAR</p><h2>Outros projectos.</h2></div><div className="project-case-other-grid">{others.map((other)=><Link key={other.slug} to="/portfolio/$slug" params={{slug:other.slug}}><span>{other.tag}</span><strong>{other.name}</strong><ArrowUpRight size={18}/></Link>)}</div></div></section>

      <section className="project-case-final"><div className="projects-v2-wrap project-case-final-inner"><div><p className="projects-v2-kicker">TEM UMA NECESSIDADE SEMELHANTE?</p><h2>Vamos conversar sobre <em>o seu projecto.</em></h2></div><a href={demoHref} target="_blank" rel="noreferrer">Falar com a Cachiluvia <ArrowUpRight size={18}/></a></div></section>
    </main>
  );
}
