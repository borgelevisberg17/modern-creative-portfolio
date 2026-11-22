import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Check, MessageCircle } from "lucide-react";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/$id")({
  loader: ({ params }) => {
    const index = processSteps.findIndex((step) => step.id === params.id);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const step = processSteps[loaderData?.index ?? 0];
    if (!step) return { meta: [{ title: "Etapa não encontrada — Cachiluvia Soluções" }] };
    return {
      meta: [
        { title: `${step.n} — ${step.title} | Como Trabalhamos — Cachiluvia` },
        { name: "description", content: `${step.title}: ${step.tagline}. Conheça as actividades, responsabilidades e entregáveis desta etapa.` },
        { property: "og:title", content: `${step.title} — Cachiluvia Soluções` },
        { property: "og:description", content: step.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://cachiluvia.com/processo/${step.id}` },
      ],
      links: [{ rel: "canonical", href: `https://cachiluvia.com/processo/${step.id}` }],
    };
  },
  component: ProcessDetailPage,
});

function ProcessDetailPage() {
  const { index } = Route.useLoaderData();
  const step = processSteps[index]!;
  const previous = processSteps[index - 1];
  const next = processSteps[index + 1];

  return (
    <main className={`process-detail process-detail-${step.id}`}>
      <section className="process-detail-hero">
        <div className="process-detail-wrap">
          <Link to="/processo" className="process-detail-back"><ArrowLeft size={15}/> Todas as etapas</Link>
          <div className="process-detail-hero-grid">
            <div className="process-detail-copy">
              <p className="process-eyebrow"><span>Etapa {step.n} de 06</span><i/> {step.badge}</p>
              <h1>{step.title}<span>.</span></h1>
              <p className="process-detail-tagline">{step.tagline}</p>
              <p className="process-detail-description">{step.description}</p>
              <div className="process-detail-duration"><Clock size={16}/><span>Duração indicativa</span><strong>{step.duration}</strong></div>
            </div>
            <figure className="process-detail-image"><img src={step.image} alt={step.title}/><figcaption><span>ETAPA {step.n} / 06</span><strong>{step.title}</strong></figcaption></figure>
          </div>
        </div>
      </section>

      <section className="process-detail-context">
        <div className="process-detail-wrap process-context-grid">
          <div><p className="process-eyebrow">O propósito desta fase</p><h2>O que procuramos <em>resolver.</em></h2><p>{step.summary}</p><p>{step.highlight}</p></div>
          <aside><span>RESPONSABILIDADES</span><div><b>Cachiluvia</b><p>{step.ourRole}</p></div><div><b>Cliente</b><p>{step.clientRole}</p></div></aside>
        </div>
      </section>

      <section className="process-detail-timeline">
        <div className="process-detail-wrap">
          <header className="process-detail-heading"><p className="process-eyebrow">Como acontece</p><h2>O trabalho, <em>por dentro.</em></h2><p>Os principais momentos desta fase, da preparação à validação.</p></header>
          <ol className="process-timeline-list">
            {step.timeline.map((item, i) => <li key={item.phase}><span className="process-timeline-number">{item.phase}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div>{item.duration && <small>{item.duration}</small>}</li>)}
          </ol>
        </div>
      </section>

      <section className="process-detail-deliverables">
        <div className="process-detail-wrap process-deliverables-grid">
          <div><p className="process-eyebrow">Resultado desta fase</p><h2>O que fica <em>definido ou entregue.</em></h2><p>Os elementos abaixo representam os entregáveis descritos para esta etapa. O conteúdo final é confirmado no âmbito de cada projecto.</p></div>
          <ul>{step.deliverables.map((item) => <li key={item}><Check size={17}/><span>{item}</span></li>)}</ul>
        </div>
        {step.secondaryImage && <div className="process-detail-wrap process-secondary-visual"><img src={step.secondaryImage.url} alt={step.secondaryImage.caption}/><p>{step.secondaryImage.caption}</p></div>}
      </section>

      <section className="process-detail-practices">
        <div className="process-detail-wrap">
          <header className="process-detail-heading"><p className="process-eyebrow">A nossa abordagem</p><h2>Critérios que orientam <em>as decisões.</em></h2></header>
          <div className="process-practice-grid">{step.practices.map((practice, i) => <article key={practice.title}><span>0{i + 1}</span><h3>{practice.title}</h3><p>{practice.detail}</p></article>)}</div>
          <div className="process-tools"><span>FERRAMENTAS E MEIOS</span><div>{step.tools.map((tool) => <b key={tool}>{tool}</b>)}</div></div>
        </div>
      </section>

      <section className="process-detail-faq">
        <div className="process-detail-wrap">
          <header className="process-detail-heading"><p className="process-eyebrow">Dúvidas frequentes</p><h2>Antes de <em>avançarmos.</em></h2></header>
          <div className="process-faq-list">{step.faqs.map((faq) => <details key={faq.q}><summary>{faq.q}<span>+</span></summary><p>{faq.a}</p></details>)}</div>
        </div>
      </section>

      <nav className="process-detail-pagination" aria-label="Navegação entre etapas">
        <div className="process-detail-wrap">
          {previous ? <Link to="/processo/$id" params={{ id: previous.id }}><small>ETAPA ANTERIOR</small><strong><ArrowLeft size={16}/>{previous.title}</strong></Link> : <span/>}
          {next ? <Link to="/processo/$id" params={{ id: next.id }}><small>PRÓXIMA ETAPA</small><strong>{next.title}<ArrowRight size={16}/></strong></Link> : <Link to="/contacto"><small>SEGUINTE</small><strong>Falar connosco<ArrowUpRight size={16}/></strong></Link>}
        </div>
      </nav>

      <section className="process-detail-cta"><div className="process-detail-wrap"><div><p className="process-eyebrow">Vamos conversar</p><h2>Quer aplicar este processo <em>ao seu projecto?</em></h2><p>Explique-nos o que precisa. A equipa ajuda a definir um ponto de partida realista.</p></div><a href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Conversar sobre o projecto <ArrowUpRight size={16}/></a></div></section>
    </main>
  );
}
