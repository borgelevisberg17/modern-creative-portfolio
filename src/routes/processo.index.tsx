import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, MessageCircle } from "lucide-react";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/")({
  head: () => ({
    meta: [
      { title: "Como Trabalhamos — Cachiluvia Soluções" },
      { name: "description", content: "Conheça as etapas de trabalho da Cachiluvia: do diagnóstico à entrega e acompanhamento da solução." },
      { property: "og:title", content: "Como Trabalhamos — Cachiluvia Soluções" },
      { property: "og:description", content: "Um processo claro, colaborativo e adaptado ao contexto de cada projecto." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/processo" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/processo" }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <main className="process-page">
      <section className="process-home-hero">
        <div className="process-home-wrap">
          <div className="process-home-copy">
            <p className="process-eyebrow"><span>Como trabalhamos</span><i /> Um processo partilhado</p>
            <h1>Clareza antes de construir. <em>Confiança</em> em cada etapa.</h1>
            <p className="process-home-lead">Cada projecto começa por compreender o que precisa de mudar. Depois, organizamos o caminho, construímos em conjunto e acompanhamos a solução no seu contexto real.</p>
            <a className="process-home-primary" href="#etapas">Explorar o processo <ArrowRight size={16}/></a>
            <div className="process-home-proof"><span>01 — 06</span><p>Seis etapas que dão estrutura ao trabalho, sem perder flexibilidade.</p></div>
          </div>
          <div className="process-home-visual">
            <img src="/process-images/04-execucao-cicd-github.jpg" alt="Equipa a acompanhar o desenvolvimento de uma solução digital" />
            <div className="process-home-visual-label"><span>DA IDEIA À OPERAÇÃO</span><strong>Um percurso, construído consigo.</strong></div>
            <div className="process-home-stamp">C<br/>S</div>
          </div>
        </div>
      </section>

      <section className="process-overview" aria-label="Visão geral das etapas">
        <div className="process-home-wrap">
          <div className="process-overview-head"><p className="process-eyebrow">O percurso</p><span>01 / 06 — 06 / 06</span></div>
          <div className="process-overview-track">
            {processSteps.map((step, i) => (
              <Link key={step.id} to="/processo/$id" params={{ id: step.id }} className="process-overview-item">
                <span>{step.n}</span><strong>{step.title}</strong><i>{i === processSteps.length - 1 ? "Continuidade" : "Seguinte"}</i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="process-steps-section" id="etapas">
        <div className="process-home-wrap">
          <header className="process-section-heading">
            <p className="process-eyebrow">As etapas</p>
            <div><h2>O trabalho tem uma sequência. <em>Não uma fórmula rígida.</em></h2><p>Ajustamos o nível de detalhe e a duração ao tipo de serviço, dimensão da equipa e complexidade do desafio.</p></div>
          </header>
          <div className="process-step-list">
            {processSteps.map((step, i) => (
              <article className={`process-step-card process-step-card-${i + 1}`} key={step.id}>
                <Link to="/processo/$id" params={{ id: step.id }} className="process-step-image">
                  <img src={step.image} alt={step.title} loading={i < 2 ? "eager" : "lazy"} />
                  <span>FASE {step.n}</span><b><ArrowUpRight size={20}/></b>
                </Link>
                <div className="process-step-content">
                  <div className="process-step-meta"><span>{step.badge}</span><span><Clock size={13}/>{step.duration}</span></div>
                  <h3>{step.title}</h3>
                  <p className="process-step-tagline">{step.tagline}</p>
                  <p className="process-step-summary">{step.summary}</p>
                  <ul>{step.deliverables.slice(0, 2).map((item) => <li key={item}>{item}</li>)}</ul>
                  <Link to="/processo/$id" params={{ id: step.id }} className="process-step-link">Conhecer esta etapa <ArrowRight size={15}/></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-collaboration">
        <div className="process-home-wrap process-collaboration-grid">
          <p className="process-eyebrow">Trabalho em conjunto</p>
          <h2>Não trabalhamos <em>à porta fechada.</em></h2>
          <div><p>O cliente participa nas decisões que afectam o resultado. Partilhamos o que está a ser feito, validamos os pontos importantes e registamos o que fica dentro do âmbito acordado.</p><p>O processo também protege o projecto: torna responsabilidades, prioridades e entregas mais claras para todos.</p></div>
        </div>
      </section>

      <section className="process-home-cta">
        <div className="process-home-wrap">
          <div><p className="process-eyebrow">O próximo passo</p><h2>Tem um desafio concreto? <em>Vamos compreendê-lo.</em></h2><p>Conte-nos o que pretende melhorar. A conversa inicial ajuda a perceber se e como podemos contribuir.</p></div>
          <div className="process-cta-actions">
            <a href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar com a equipa</a>
            <a href={company.calendlyHref} target="_blank" rel="noreferrer">Agendar reunião <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>
    </main>
  );
}
