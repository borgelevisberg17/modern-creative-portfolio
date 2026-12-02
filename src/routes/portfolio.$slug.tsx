import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, MessageCircle } from "lucide-react";
import { projects, projectStories, company } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const title = project ? `${project.name} — Projectos | Cachiluvia` : "Projecto — Cachiluvia Soluções";
    const url = `https://cachiluvia.com/portfolio/${project?.slug ?? ""}`;
    const image = project?.img ? `https://cachiluvia.com${project.img}` : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: project?.desc ?? "Projecto desenvolvido pela Cachiluvia Soluções." },
        { property: "og:title", content: title },
        { property: "og:description", content: project?.desc ?? "Projecto desenvolvido pela Cachiluvia Soluções." },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: () => <main className="portfolio-detail portfolio-not-found"><div className="portfolio-wrap"><h1>Este projecto não foi encontrado.</h1><Link to="/portfolio"><ArrowLeft size={16} /> Voltar aos projectos</Link></div></main>,
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const story = projectStories[project.slug];
  const related = projects.filter((item) => item.slug !== project.slug);
  const contactHref = project.demoHref ?? `${company.whatsappHref}?text=${encodeURIComponent(`Olá Cachiluvia, gostaria de saber mais sobre ${project.name}.`)}`;
  return (
    <main className="portfolio-detail">
      <section className="portfolio-detail-hero" style={{ "--project-bg": project.brand.bg, "--project-fg": project.brand.fg, "--project-accent": project.brand.accent } as React.CSSProperties}>
        <div className="portfolio-wrap">
          <Link to="/portfolio" className="portfolio-back"><ArrowLeft size={16} /> Todos os projectos</Link>
          <div className="portfolio-detail-hero-grid">
            <div className="portfolio-detail-copy">
              <p className="portfolio-eyebrow"><span /> {project.tag}</p>
              <h1>{project.name}</h1>
              <p className="portfolio-detail-promise">{story?.promise ?? project.desc}</p>
              <p className="portfolio-detail-description">{project.desc}</p>
              <div className="portfolio-detail-actions">
                <a href={contactHref} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Pedir informações <ArrowUpRight size={15} /></a>
                {project.liveUrl && <a className="portfolio-detail-live" href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Abrir projecto</a>}
              </div>
              <div className="portfolio-detail-meta">
                <span>
                  <small>{project.client === "Produto Cachiluvia" ? "Produto próprio" : "Feito para"}</small>
                  <strong>{project.client === "Produto Cachiluvia" ? "Cachiluvia Soluções" : project.client}</strong>
                </span>
                <i />
                <span><small>Ano</small><strong>{project.year}</strong></span>
              </div>
            </div>
            <figure className="portfolio-detail-visual">
              {project.img ? <img src={project.img} alt={project.imageAlt ?? `Imagem de ${project.name}`} /> : <div>{project.name}</div>}
              <figcaption><span>PROJECTO CACHILUVIA</span><span>{project.year}</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="portfolio-context">
        <div className="portfolio-wrap portfolio-context-grid">
          <div><p className="portfolio-eyebrow">01 / CONTEXTO</p><h2>O ponto de partida<br /><em>foi uma necessidade.</em></h2><p>{story?.approach ?? project.problem ?? project.desc}</p>{story?.audience && <div className="portfolio-audience"><small>PARA QUEM</small><span>{story.audience}</span></div>}</div>
          <aside><p className="portfolio-eyebrow">O DESAFIO</p><h3>{project.problem ?? "Transformar uma necessidade concreta numa experiência digital clara e funcional."}</h3><div className="portfolio-context-meta"><small>{project.client === "Produto Cachiluvia" ? "PRODUTO PRÓPRIO" : "FEITO PARA"}</small><strong>{project.client === "Produto Cachiluvia" ? "Cachiluvia Soluções" : project.client}</strong><small>ANO</small><strong>{project.year}</strong></div></aside>
        </div>
      </section>

      {story?.chapters?.length ? <section className="portfolio-chapters">
        <div className="portfolio-wrap">
          <div className="portfolio-section-head"><div><p className="portfolio-eyebrow">02 / A SOLUÇÃO</p><h2>O trabalho por<br /><em>dentro.</em></h2></div><p>Funcionalidades, decisões e áreas que dão forma à proposta apresentada para este projecto.</p></div>
          <div className="portfolio-chapter-list">{story.chapters.map((chapter, index) => <article className="portfolio-chapter" key={chapter.title}>
            <div className="portfolio-chapter-copy"><p>{String(index + 1).padStart(2, "0")} / {chapter.label}</p><h3>{chapter.title}</h3><span>{chapter.body}</span><ul>{chapter.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul></div>
            {chapter.image && <a className="portfolio-chapter-image" href={chapter.image.sourceUrl} target="_blank" rel="noreferrer"><img src={chapter.image.src} alt={chapter.image.caption} loading="lazy" /><span><ExternalLink size={13} /> Fonte visual</span></a>}
          </article>)}</div>
        </div>
      </section> : <section className="portfolio-chapters"><div className="portfolio-wrap portfolio-empty-story"><p className="portfolio-eyebrow">02 / A SOLUÇÃO</p><h2>Uma proposta construída<br /><em>para este contexto.</em></h2><p>As informações públicas disponíveis sobre este projecto são apresentadas nesta página sem presumir acesso a áreas privadas ou funcionalidades não documentadas.</p>{project.benefits?.length ? <ul>{project.benefits.map((benefit) => <li key={benefit}><Check size={15} />{benefit}</li>)}</ul> : null}</div></section>}

      {story?.flow?.length ? <section className="portfolio-flow"><div className="portfolio-wrap"><p className="portfolio-eyebrow">03 / COMO SE ORGANIZA</p><h2>{story.flowTitle}</h2><div className="portfolio-flow-grid">{story.flow.map((step, index) => <article key={step.title}><b>{String(index + 1).padStart(2, "0")}</b><h3>{step.title}</h3><p>{step.detail}</p>{index < story.flow.length - 1 && <ArrowRight className="portfolio-flow-arrow" size={17} />}</article>)}</div></div></section> : null}

      {story?.outcomes?.length ? <section className="portfolio-outcomes"><div className="portfolio-wrap"><div className="portfolio-section-head"><div><p className="portfolio-eyebrow">04 / VALOR DE UTILIZAÇÃO</p><h2>O valor está<br /><em>na utilização.</em></h2></div><p>Capacidades e benefícios descritos para este trabalho. Não acrescentamos métricas nem resultados que não estejam confirmados.</p></div><div className="portfolio-outcomes-grid">{story.outcomes.map((item, index) => <article key={item.title}><b>{String(index + 1).padStart(2, "0")}</b><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></div></section> : null}

      {project.slug === "mawete-arte" && <section className="portfolio-outcomes portfolio-client-review" aria-label="Testemunho do cliente">
        <div className="portfolio-wrap">
          <p className="portfolio-eyebrow">TESTEMUNHO DO CLIENTE</p>
          <div className="portfolio-section-head">
            <div><h2>Uma experiência<br /><em>partilhada.</em></h2></div>
            <p>Websites e soluções digitais</p>
          </div>
          <blockquote>
            <p>“Gostei do atendimento, foram excelentes em atendimento e super pacientes recomendo.”</p>
            <footer><strong>Mawete arte</strong><span>Cliente · Mawete-Arte</span><span aria-label="4 de 5 estrelas">★★★★☆ <small>4/5</small></span></footer>
          </blockquote>
        </div>
      </section>}

      <section className="portfolio-capabilities"><div className="portfolio-wrap portfolio-capabilities-grid"><div><p className="portfolio-eyebrow">TECNOLOGIA & EXECUÇÃO</p><h2>O que está<br /><em>por trás.</em></h2><p>Serviços e tecnologias associados ao projecto.</p></div><div><div className="portfolio-services">{project.services.map((service) => <span key={service}>{service}</span>)}</div><div className="portfolio-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div></div></div></section>

      {project.liveUrl && <section className="portfolio-live"><div className="portfolio-wrap"><div><p className="portfolio-eyebrow">CONSULTAR A FONTE PÚBLICA</p><h2>Veja o projecto<br /><em>no seu contexto.</em></h2></div><a href={project.liveUrl} target="_blank" rel="noreferrer">Visitar projecto <ExternalLink size={16} /></a></div></section>}

      <section className="portfolio-related"><div className="portfolio-wrap"><div className="portfolio-related-head"><div><p className="portfolio-eyebrow">CONTINUE A EXPLORAR</p><h2>Outros projectos.</h2></div><Link to="/portfolio">Ver todos <ArrowUpRight size={16} /></Link></div><div className="portfolio-related-grid">{related.slice(0, 3).map((item) => <Link key={item.slug} to="/portfolio/$slug" params={{ slug: item.slug }}><img src={item.img} alt="" loading="lazy" /><span>{item.tag}</span><strong>{item.name}</strong><ArrowUpRight size={17} /></Link>)}</div></div></section>
      <section className="portfolio-detail-final"><div className="portfolio-wrap"><div><p className="portfolio-eyebrow">TEM UM DESAFIO SEMELHANTE?</p><h2>Vamos falar sobre<br /><em>o que precisa.</em></h2></div><a href={contactHref} target="_blank" rel="noreferrer">Falar com a Cachiluvia <ArrowUpRight size={17} /></a></div></section>
    </main>
  );
}
