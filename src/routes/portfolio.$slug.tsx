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
    const title = p ? `${p.name} — Trabalhos | Cachiluvia` : "Trabalho — Cachiluvia Soluções";
    const url = `https://cachiluvia.com/portfolio/${p?.slug ?? ""}`;
    const img = p?.img ? (p.img.startsWith("https://") ? p.img : `https://cachiluvia.com${p.img}`) : undefined;
    return { meta: [
      { title }, { name: "description", content: p?.desc ?? "Trabalho desenvolvido pela Cachiluvia Soluções." },
      { property: "og:title", content: title }, { property: "og:description", content: p?.desc ?? "Trabalho desenvolvido pela Cachiluvia Soluções." },
      { property: "og:type", content: "article" }, { property: "og:url", content: url },
      ...(img ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      { name: "twitter:card", content: "summary_large_image" },
    ], links: [{ rel: "canonical", href: url }] };
  },
  notFoundComponent: () => <main className="work-detail"><div className="work-wrap work-not-found"><h1>Este trabalho não foi encontrado.</h1><Link to="/portfolio"><ArrowLeft size={17}/> Voltar aos trabalhos</Link></div></main>,
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project: p } = Route.useLoaderData();
  const story = projectStories[p.slug];
  const others = projects.filter((x) => x.slug !== p.slug);
  const demoHref = p.demoHref ?? `${company.whatsappHref}?text=${encodeURIComponent(`Olá Cachiluvia, gostaria de saber mais sobre ${p.name}.`)}`;
  return (
    <main className={`work-detail work-detail-${p.slug}`}>
      <section className="wd-hero" style={{background:p.brand.bg,color:p.brand.fg}}>
        <div className="work-wrap">
          <Link to="/portfolio" className="wd-back"><ArrowLeft size={16}/> Todos os trabalhos</Link>
          <div className="wd-hero-grid">
            <div className="wd-hero-copy"><p className="wd-tag">{p.tag}</p><h1>{p.name}</h1><p className="wd-promise">{story?.promise ?? p.desc}</p><p className="wd-desc">{p.desc}</p>
              <div className="wd-actions"><a href={demoHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Pedir informações <ArrowUpRight size={16}/></a>{p.liveUrl && <a className="wd-live" href={p.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Abrir projecto</a>}</div>
              <div className="wd-meta"><span>{p.year}</span><i/><span>{p.client}</span></div>
            </div>
            <div className="wd-hero-image">{p.img ? <img src={p.img} alt={p.imageAlt ?? `Imagem de ${p.name}`}/> : <div>{p.name}</div>}<span>TRABALHO CACHILUVIA <b>·</b> {p.year}</span></div>
          </div>
        </div>
      </section>

      <section className="wd-context"><div className="work-wrap wd-context-grid"><div><p className="work-eyebrow">01 / CONTEXTO</p><h2>O ponto de partida<br/><em>foi uma necessidade.</em></h2><p>{story?.approach ?? p.problem ?? p.desc}</p>{story?.audience && <div className="wd-audience"><b>PARA QUEM</b><span>{story.audience}</span></div>}</div><aside><p className="work-eyebrow">O DESAFIO</p><h3>{p.problem ?? "Transformar uma necessidade concreta numa experiência digital clara e funcional."}</h3><div className="wd-client"><small>TIPO DE TRABALHO</small><strong>{p.client}</strong><small>ANO</small><strong>{p.year}</strong></div></aside></div></section>

      {story?.chapters?.length ? <section className="wd-chapters"><div className="work-wrap"><div className="wd-section-title"><p className="work-eyebrow">02 / A SOLUÇÃO</p><h2>O trabalho por<br/><em>dentro.</em></h2><p>As áreas e funcionalidades que dão forma a esta solução.</p></div><div className="wd-chapter-list">{story.chapters.map((chapter,i)=><article key={chapter.title} className={`wd-chapter wd-chapter-${i+1}`}>
        <div className="wd-chapter-copy"><p>0{i+1} / {chapter.label}</p><h3>{chapter.title}</h3><span>{chapter.body}</span><ul>{chapter.points.map((point)=><li key={point}><Check size={15}/>{point}</li>)}</ul></div>
        {chapter.image && <a href={chapter.image.sourceUrl} target="_blank" rel="noreferrer" className="wd-chapter-image"><img src={chapter.image.src} alt={chapter.image.caption} loading="lazy"/><span><ExternalLink size={13}/> Ver fonte</span></a>}
      </article>)}</div></div></section> : null}

      {story?.flow?.length ? <section className="wd-flow"><div className="work-wrap"><p className="work-eyebrow">03 / COMO SE ORGANIZA</p><h2>{story.flowTitle}</h2><div className="wd-flow-grid">{story.flow.map((step,i)=><article key={step.title}><b>0{i+1}</b><h3>{step.title}</h3><p>{step.detail}</p>{i<story.flow.length-1 && <ArrowRight className="wd-flow-arrow" size={17}/>}</article>)}</div></div></section> : null}

      {story?.outcomes?.length ? <section className="wd-outcomes"><div className="work-wrap"><div className="wd-outcomes-head"><div><p className="work-eyebrow">04 / O QUE A SOLUÇÃO PROCURA ENTREGAR</p><h2>O valor está<br/><em>na utilização.</em></h2></div><p>Benefícios e capacidades descritos para este trabalho, sem acrescentar métricas ou resultados que não estejam confirmados.</p></div><div className="wd-outcomes-grid">{story.outcomes.map((item,i)=><article key={item.title}><b>0{i+1}</b><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></div></section> : null}

      <section className="wd-capabilities"><div className="work-wrap wd-capabilities-grid"><div><p className="work-eyebrow">TECNOLOGIA & EXECUÇÃO</p><h2>O que está<br/><em>por trás.</em></h2><p>Ferramentas e tecnologias registadas para este projecto.</p></div><div className="wd-tech">{p.stack.map((tech)=><span key={tech}>{tech}</span>)}</div></div></section>

      {p.liveUrl && <section className="wd-live-strip"><div className="work-wrap"><div><p className="work-eyebrow">EXPERIMENTE / CONSULTE</p><h2>Veja o projecto<br/><em>no seu contexto.</em></h2></div><a href={p.liveUrl} target="_blank" rel="noreferrer">Visitar projecto <ExternalLink size={17}/></a></div></section>}

      <section className="wd-related"><div className="work-wrap"><div className="wd-related-head"><div><p className="work-eyebrow">CONTINUE A EXPLORAR</p><h2>Mais trabalhos.</h2></div><Link to="/portfolio">Ver todos <ArrowUpRight size={16}/></Link></div><div className="wd-related-grid">{others.map((other)=><Link key={other.slug} to="/portfolio/$slug" params={{slug:other.slug}}><span>{other.tag}</span><strong>{other.name}</strong><ArrowUpRight size={18}/></Link>)}</div></div></section>
      <section className="wd-final"><div className="work-wrap"><div><p className="work-eyebrow">TEM UM DESAFIO SEMELHANTE?</p><h2>Vamos falar sobre<br/><em>o que precisa.</em></h2></div><a href={demoHref} target="_blank" rel="noreferrer">Falar com a Cachiluvia <ArrowUpRight size={18}/></a></div></section>
    </main>
  );
}
