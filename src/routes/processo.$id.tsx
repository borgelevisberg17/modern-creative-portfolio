import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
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
        { title: `${step.n} — ${step.title} | Processos — Cachiluvia` },
        { name: "description", content: `${step.title}: ${step.tagline}. Objectivos, actividades, responsabilidades e entregáveis.` },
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
    <main className="process-v2 pv-detail">
      <section className="pvd-hero">
        <div className="pv-wrap">
          <Link to="/processo" className="pvd-back"><ArrowLeft size={15}/> Todos os processos</Link>
          <div className="pvd-hero-grid">
            <div className="pvd-copy">
              <p className="pv-label">ETAPA {step.n} DE 06 <i/> {step.badge}</p>
              <h1>{step.title}<em>.</em></h1>
              <p className="pvd-tagline">{step.tagline}</p>
              <p className="pvd-description">{step.description}</p>
              <div className="pvd-duration"><span>DURAÇÃO INDICATIVA</span><strong>{step.duration}</strong></div>
            </div>
            <figure className="pvd-image"><img src={step.image} alt={step.title}/><figcaption><span>FASE {step.n} / 06</span><strong>{step.title}</strong></figcaption></figure>
          </div>
          <nav className="pvd-progress" aria-label="Etapas do processo">
            {processSteps.map((item,i)=><Link key={item.id} to="/processo/$id" params={{id:item.id}} data-active={i===index} aria-label={`Etapa ${item.n}: ${item.title}`}><span>{item.n}</span></Link>)}
          </nav>
        </div>
      </section>

      <section className="pvd-context">
        <div className="pv-wrap pvd-context-grid">
          <div><p className="pv-label">OBJECTIVO DA ETAPA</p><h2>O que procuramos <em>alcançar.</em></h2><p>{step.summary}</p><p>{step.highlight}</p></div>
          <aside><span>RESPONSABILIDADES PARTILHADAS</span><div><b>Cachiluvia</b><p>{step.ourRole}</p></div><div><b>Cliente</b><p>{step.clientRole}</p></div></aside>
        </div>
      </section>

      <section className="pvd-timeline">
        <div className="pv-wrap">
          <header className="pvd-heading"><p className="pv-label">ACTIVIDADES E MARCOS</p><h2>Como acontece <em>na prática.</em></h2><p>Os principais momentos desta fase. A sequência exacta é ajustada ao âmbito acordado.</p></header>
          <ol>{step.timeline.map((item,i)=><li key={item.phase}><span>{item.phase}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div>{item.duration&&<small>{item.duration}</small>}</li>)}</ol>
        </div>
      </section>

      <section className="pvd-deliverables">
        <div className="pv-wrap pvd-deliverables-grid">
          <div><p className="pv-label">RESULTADOS DA FASE</p><h2>O que fica <em>definido ou entregue.</em></h2><p>Os elementos são confirmados no âmbito de cada projecto. Nem todos se aplicam da mesma forma a todos os serviços.</p></div>
          <ul>{step.deliverables.map(item=><li key={item}><Check size={17}/><span>{item}</span></li>)}</ul>
        </div>
        {step.secondaryImage&&<figure className="pv-wrap pvd-secondary"><img src={step.secondaryImage.url} alt={step.secondaryImage.caption}/><figcaption>{step.secondaryImage.caption}</figcaption></figure>}
      </section>

      <section className="pvd-practices">
        <div className="pv-wrap">
          <header className="pvd-heading"><p className="pv-label">CRITÉRIOS DE EXECUÇÃO</p><h2>O que orienta <em>as decisões.</em></h2></header>
          <div className="pvd-practice-grid">{step.practices.map((item,i)=><article key={item.title}><span>0{i+1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
          <div className="pvd-tools"><span>FERRAMENTAS E MEIOS</span><div>{step.tools.map(tool=><b key={tool}>{tool}</b>)}</div></div>
        </div>
      </section>

      <section className="pvd-faq">
        <div className="pv-wrap pvd-faq-grid">
          <header><p className="pv-label">PERGUNTAS FREQUENTES</p><h2>O que importa <em>saber.</em></h2></header>
          <div>{step.faqs.map(faq=><details key={faq.q}><summary>{faq.q}<span>+</span></summary><p>{faq.a}</p></details>)}</div>
        </div>
      </section>

      <nav className="pvd-pagination" aria-label="Navegação entre etapas"><div className="pv-wrap">
        {previous?<Link to="/processo/$id" params={{id:previous.id}}><small>ETAPA ANTERIOR</small><strong><ArrowLeft size={16}/>{previous.title}</strong></Link>:<span/>}
        {next?<Link to="/processo/$id" params={{id:next.id}}><small>PRÓXIMA ETAPA</small><strong>{next.title}<ArrowRight size={16}/></strong></Link>:<Link to="/contacto"><small>SEGUINTE</small><strong>Falar connosco<ArrowUpRight size={16}/></strong></Link>}
      </div></nav>

      <section className="pvd-cta"><div className="pv-wrap"><div><p className="pv-label">O PRÓXIMO PASSO</p><h2>Quer aplicar este método <em>ao seu projecto?</em></h2><p>Conte-nos o que precisa. A equipa ajuda a identificar o ponto de partida adequado.</p></div><a href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Conversar com a equipa <ArrowUpRight size={16}/></a></div></section>
    </main>
  );
}
