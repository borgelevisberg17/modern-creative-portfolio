import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/")({
  head: () => ({
    meta: [
      { title: "Processos de Trabalho — Cachiluvia Soluções" },
      { name: "description", content: "Conheça as seis etapas de trabalho da Cachiluvia: levantamento, planeamento, proposta, execução, entrega e acompanhamento." },
      { property: "og:title", content: "Processos de Trabalho — Cachiluvia Soluções" },
      { property: "og:description", content: "Um método claro, colaborativo e adaptado à realidade de cada projecto." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/processo" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/processo" }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <main className="process-v2 process-index-v3">
      <section className="pv-hero">
        <div className="pv-wrap">
          <p className="pv-kicker"><span /> MÉTODO DE TRABALHO <i /> DA PRIMEIRA CONVERSA À CONTINUIDADE</p>
          <div className="pv-hero-grid">
            <div className="pv-hero-copy">
              <h1>Um bom resultado começa <em>com um bom processo.</em></h1>
              <p>Antes de escolher ferramentas ou escrever código, procuramos compreender o contexto. Organizamos o trabalho em etapas claras, com decisões partilhadas e validações ao longo do caminho.</p>
              <a href="#percurso" className="pv-primary">Conhecer o percurso <ArrowDown size={16}/></a>
              <div className="pv-hero-note"><strong>01—06</strong><span>Seis etapas de referência, adaptadas ao âmbito e à realidade de cada projecto.</span></div>
            </div>
            <figure className="pv-hero-figure">
              <img src="/process-images/04-execucao-cicd-github.jpg" alt="Ambiente de trabalho técnico durante a execução de um projecto"/>
              <figcaption><span>PROCESSO CACHILUVIA</span><strong>Planeamento, construção e evolução.</strong></figcaption>
            </figure>
          </div>
          <div className="pv-principles" aria-label="Princípios de trabalho">
            <span><b>01</b> Clareza no âmbito</span><span><b>02</b> Colaboração real</span><span><b>03</b> Validação contínua</span><span><b>04</b> Entrega responsável</span>
          </div>
        </div>
      </section>

      <section className="pv-steps pv-journey" id="percurso">
        <div className="pv-wrap">
          <header className="pv-journey-intro">
            <p className="pv-label">O NOSSO PERCURSO · 01—06</p>
            <div><h2>Seis momentos.<br/><em>Um caminho partilhado.</em></h2><p>Nem todos os projectos exigem o mesmo esforço ou duração. Estas etapas dão uma estrutura comum ao trabalho; ajustamos actividades, profundidade e ritmo ao serviço contratado.</p></div>
          </header>

          <nav className="pv-journey-nav" aria-label="Navegar pelas etapas do processo">
            {processSteps.map(step=><a key={step.id} href={`#etapa-${step.id}`}><span>{step.n}</span><b>{step.title}</b><ArrowDown size={13}/></a>)}
          </nav>

          <div className="pv-journey-list">
            {processSteps.map((step,i)=>(
              <article className="pv-journey-step" id={`etapa-${step.id}`} key={step.id}>
                <div className="pv-journey-index"><span>{step.n}</span><i/></div>
                <Link to="/processo/$id" params={{id:step.id}} className="pv-journey-image"><img src={step.image} alt={step.title} loading={i<2?"eager":"lazy"}/><span>ETAPA {step.n}</span></Link>
                <div className="pv-journey-content">
                  <div className="pv-journey-meta"><span>{step.badge}</span><small>{step.duration}</small></div>
                  <h3>{step.title}</h3>
                  <p className="pv-journey-tagline">{step.tagline}</p>
                  <p className="pv-journey-summary">{step.summary}</p>
                  <div className="pv-journey-output"><span>O QUE FICA DESTA ETAPA</span><ul>{step.deliverables.slice(0,2).map(item=><li key={item}><Check size={14}/>{item}</li>)}</ul></div>
                  <Link to="/processo/$id" params={{id:step.id}} className="pv-link">Explorar esta etapa <ArrowRight size={15}/></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pv-collaboration">
        <div className="pv-wrap pv-collab-grid">
          <p className="pv-label">UMA RELAÇÃO DE TRABALHO TRANSPARENTE</p>
          <h2>O projecto não acontece <em>numa caixa fechada.</em></h2>
          <div><p>O cliente participa nas decisões que influenciam o resultado. Alinhamos prioridades, apresentamos pontos de validação e sinalizamos alterações de âmbito antes de avançar.</p><p>Esta colaboração ajuda a reduzir ambiguidades e mantém as expectativas, responsabilidades e entregas visíveis para todos.</p></div>
        </div>
      </section>

      <section className="pv-cta">
        <div className="pv-wrap pv-cta-grid">
          <div><p className="pv-label">VAMOS COMEÇAR PELO CONTEXTO</p><h2>Tem um desafio para resolver? <em>Vamos conversar.</em></h2><p>Partilhe o que pretende melhorar. A primeira conversa serve para compreender a necessidade e identificar um caminho possível.</p></div>
          <div className="pv-cta-actions"><a href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar com a equipa</a><a href={company.calendlyHref} target="_blank" rel="noreferrer">Agendar reunião <ArrowUpRight size={16}/></a></div>
        </div>
      </section>
    </main>
  );
}
