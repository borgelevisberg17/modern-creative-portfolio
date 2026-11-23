import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { company, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/processo/")({
  head: () => ({
    meta: [
      { title: "Processos de Trabalho — Cachiluvia Soluções" },
      { name: "description", content: "Conheça as seis etapas de trabalho da Cachiluvia: levantamento, planeamento, proposta, execução, entrega e acompanhamento." },
      { property: "og:title", content: "Processos de Trabalho — Cachiluvia Soluções" },
      { property: "og:description", content: "Como organizamos e conduzimos os projectos, da primeira conversa à entrega." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/processo" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/processo" }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <main className="process-v2 process-index-v4">
      <section className="pv-hero">
        <div className="pv-wrap">
          <p className="pv-kicker"><span /> COMO TRABALHAMOS <i /> DO PRIMEIRO CONTACTO À ENTREGA</p>
          <div className="pv-hero-grid">
            <div className="pv-hero-copy">
              <h1>Um bom resultado começa <em>com um bom processo.</em></h1>
              <p>Antes de começar, precisamos de perceber o que é necessário, quem vai usar a solução e o que o projecto deve resolver. A partir daí, definimos o trabalho em conjunto.</p>
              <a href="#percurso" className="pv-primary">Ver as etapas <ArrowDown size={16}/></a>
            </div>
            <figure className="pv-hero-figure">
              <img src="/process-images/04-execucao-cicd-github.jpg" alt="Ambiente de trabalho durante o desenvolvimento de um projecto"/>
              <figcaption><span>O TRABALHO, PASSO A PASSO</span><strong>Da ideia à solução em funcionamento.</strong></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="pv-steps pv-journey" id="percurso">
        <div className="pv-wrap">
          <header className="pv-journey-intro">
            <p className="pv-label">AS ETAPAS</p>
            <div>
              <h2>Como conduzimos <em>um projecto.</em></h2>
              <p>O percurso pode variar conforme o trabalho. Estas são as etapas que usamos para manter o projecto organizado e todos a par do que está a acontecer.</p>
            </div>
          </header>

          <div className="pv-journey-list">
            {processSteps.map((step,i)=>(
              <article className="pv-journey-step" id={`etapa-${step.id}`} key={step.id}>
                <div className="pv-journey-count">{step.n}</div>
                <Link to="/processo/$id" params={{id:step.id}} className="pv-journey-image">
                  <img src={step.image} alt={step.title} loading={i<2?"eager":"lazy"}/>
                </Link>
                <div className="pv-journey-content">
                  <div className="pv-journey-meta"><span>{step.badge}</span><small>{step.duration}</small></div>
                  <h3>{step.title}</h3>
                  <p className="pv-journey-tagline">{step.tagline}</p>
                  <p className="pv-journey-summary">{step.summary}</p>
                  <Link to="/processo/$id" params={{id:step.id}} className="pv-link">Ver esta etapa <ArrowUpRight size={15}/></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pv-collaboration">
        <div className="pv-wrap pv-collab-grid">
          <p className="pv-label">TRABALHAMOS EM CONJUNTO</p>
          <h2>O projecto é acompanhado <em>consigo.</em></h2>
          <div>
            <p>Partilhamos o progresso, mostramos o trabalho em curso e pedimos validação nos momentos importantes. Assim, as decisões não ficam para o fim.</p>
            <p>Se surgir uma alteração ao que foi combinado, conversamos sobre o impacto no prazo e no investimento antes de a integrar.</p>
          </div>
        </div>
      </section>

      <section className="pv-cta">
        <div className="pv-wrap pv-cta-grid">
          <div>
            <p className="pv-label">TEM UM PROJECTO EM MENTE?</p>
            <h2>Vamos conversar sobre <em>o que precisa.</em></h2>
            <p>Conte-nos o que pretende fazer. Ajudamos a perceber o trabalho necessário e os próximos passos.</p>
          </div>
          <div className="pv-cta-actions">
            <a href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar com a equipa</a>
            <a href={company.calendlyHref} target="_blank" rel="noreferrer">Agendar reunião <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>
    </main>
  );
}
