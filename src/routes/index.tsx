import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Database, FileSpreadsheet, Headphones, Layers3, MessageCircle, MonitorSmartphone, Network, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";
import { company, landingServices, processSteps, projects, technologies } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachiluvia Soluções — Tecnologia, IA e Gestão em Angola" },
      { name: "description", content: "Software, automação, gestão e suporte técnico para empresas e instituições em Angola." },
      { property: "og:title", content: "Cachiluvia Soluções — Tecnologia, IA e Gestão em Angola" },
      { property: "og:description", content: "Transformamos desafios operacionais em soluções digitais e processos mais organizados." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/" },
      { property: "og:image", content: "https://cachiluvia.com/og-cover.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/" }],
  }),
  component: Home,
});

const problemExamples = [
  { icon: FileSpreadsheet, title: "Informação espalhada", detail: "Folhas de cálculo, cadernos e ficheiros sem uma fonte única de consulta." },
  { icon: MessageCircle, title: "Pedidos difíceis de acompanhar", detail: "Conversas e solicitações importantes perdem-se entre canais e pessoas." },
  { icon: Workflow, title: "Processos manuais", detail: "Tarefas repetidas ocupam tempo que podia ser dedicado ao trabalho principal." },
];
const pillars = [
  { id: "software", label: "Software & IA", title: "Ferramentas feitas à medida do trabalho real.", description: "Desenvolvemos aplicações, plataformas e automações para responder a necessidades concretas — da primeira ideia à evolução do produto.", services: ["Software e aplicações", "Plataformas SaaS", "IA e automação", "Websites e experiência digital", "Vibe coding e MVPs"], icon: Code2, color: "coral" },
  { id: "management", label: "Gestão & consultoria", title: "Mais clareza na operação e nas decisões.", description: "Apoiamos a organização de processos, a transformação digital e a estruturação de rotinas de gestão e acompanhamento.", services: ["Consultoria e transformação digital", "Gestão empresarial", "Organização financeira", "Mapeamento de processos"], icon: Layers3, color: "mango" },
  { id: "support", label: "Suporte & formação", title: "Tecnologia acompanhada por pessoas.", description: "Apoiamos equipamentos, redes e utilizadores, e capacitamos equipas para adoptarem ferramentas com confiança.", services: ["Redes e suporte técnico", "Assistência a equipamentos", "Cloud e alojamento", "Cibersegurança", "Formação profissional"], icon: Headphones, color: "mint" },
];
const chaosItems = [
  { tag: "VERSÕES DIFERENTES", title: "Relatórios em vários ficheiros", detail: "Qual é o documento actualizado? Quem tem a última versão?", icon: FileSpreadsheet, tone: "pink" },
  { tag: "INFORMAÇÃO DISPERSA", title: "Pedidos em várias conversas", detail: "O histórico está dividido entre mensagens, chamadas e notas.", icon: MessageCircle, tone: "yellow" },
  { tag: "ROTINAS MANUAIS", title: "Tarefas repetidas todos os dias", detail: "A equipa volta a executar passos que podiam ser simplificados.", icon: Workflow, tone: "lilac" },
  { tag: "POUCA VISIBILIDADE", title: "Decisões sem visão conjunta", detail: "Os dados existem, mas não estão organizados para apoiar a decisão.", icon: Database, tone: "blue" },
];
const orderItems = [
  { tag: "INFORMAÇÃO CENTRALIZADA", title: "Uma fonte de consulta organizada", detail: "Dados estruturados, acessíveis às pessoas certas.", icon: Database, tone: "mint" },
  { tag: "FLUXOS DEFINIDOS", title: "Pedidos com acompanhamento", detail: "Etapas claras e histórico de trabalho num só fluxo.", icon: Workflow, tone: "blue" },
  { tag: "MENOS REPETIÇÃO", title: "Rotinas apoiadas por tecnologia", detail: "Automação aplicada onde faz sentido para a operação.", icon: Zap, tone: "yellow" },
  { tag: "MAIS CONTROLO", title: "Informação útil para decidir", detail: "Ferramentas alinhadas com as necessidades da equipa.", icon: Layers3, tone: "coral" },
];

function Home() {
  const [orderMode, setOrderMode] = useState(false);
  const [activePillar, setActivePillar] = useState(0);
  const [selectedProblems, setSelectedProblems] = useState<string[]>([]);
  const [need, setNeed] = useState("Software e soluções digitais");
  const [urgency, setUrgency] = useState("A avaliar");
  const [name, setName] = useState("");
  const active = pillars[activePillar];
  const featuredProjects = projects.filter((project) => ["kwanzafiscal", "vendora", "aequitas", "sigav-casi-camacupa"].includes(project.slug));
  const selectedProblemText = selectedProblems.length
    ? problemExamples.filter((item) => selectedProblems.includes(item.title)).map((item) => item.title).join(", ")
    : "Ainda estou a identificar o desafio";
  const whatsappMessage = encodeURIComponent("Olá, equipa Cachiluvia! Gostaria de conversar sobre: " + need + ".\nDesafio: " + selectedProblemText + ".\nPrazo: " + urgency + (name.trim() ? "\nNome: " + name.trim() : "") + "\nPodemos agendar uma conversa?");
  const cards = orderMode ? orderItems : chaosItems;

  return (
    <main className="neo-home">
      <section className="neo-hero" aria-labelledby="neo-hero-title">
        <div className="neo-hero-grid" aria-hidden="true" />
        <div className="neo-wrap neo-hero-layout">
          <div className="neo-hero-copy">
            <p className="neo-eyebrow"><span className="neo-eyebrow-dot" /> TECNOLOGIA · IA · GESTÃO · ANGOLA</p>
            <h1 id="neo-hero-title">A sua empresa merece <span>menos confusão</span> e mais controlo.</h1>
            <p className="neo-lead">Criamos software, automatizamos tarefas e ajudamos organizações a trabalhar melhor. Tecnologia e gestão pensadas para a realidade de cada negócio.</p>
            <div className="neo-actions">
              <a className="neo-button neo-button-coral" href="#diagnostico">Vamos organizar isto <ArrowUpRight size={19} /></a>
              <a className="neo-button neo-button-light" href="#projectos">Conhecer projectos <ArrowDown size={17} /></a>
            </div>
            <p className="neo-hand-note">Problemas reais. Soluções com propósito. <span>↘</span></p>
          </div>
          <div className="neo-hero-visual">
            <div className="neo-photo-frame">
              <div className="neo-photo-topline"><span>POR TRÁS DAS SOLUÇÕES</span><span>CS / AO</span></div>
              <img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="Directora executiva da Cachiluvia Soluções" width={1024} height={1280} fetchPriority="high" />
              <div className="neo-photo-caption"><span className="neo-caption-mark" /><span><strong>Cachiluvia Soluções</strong><small>Gestão &amp; Serviços, Lda.</small></span></div>
            </div>
            <div className="neo-float-note neo-float-one"><span className="neo-float-icon"><Code2 size={18} /></span><span><strong>Software próprio</strong><small>Ideias que ganham forma</small></span></div>
            <div className="neo-float-note neo-float-two"><span className="neo-float-icon"><Workflow size={18} /></span><span><strong>Operações organizadas</strong><small>Processos com mais clareza</small></span></div>
            <span className="neo-hero-sticker">FEITO EM<br />ANGOLA <Sparkles size={17} /></span>
          </div>
        </div>
        <div className="neo-hero-bottom neo-wrap"><span>UMA EQUIPA · VÁRIAS COMPETÊNCIAS</span><span>CAMACUPA, BIÉ — ANGOLA</span></div>
      </section>

      <section className="neo-chaos-section" id="problema" aria-labelledby="neo-chaos-title">
        <div className="neo-wrap">
          <div className="neo-section-heading neo-chaos-heading">
            <div><p className="neo-hand-label">Vamos falar do que atrasa o trabalho</p><h2 id="neo-chaos-title">O caos não precisa de fazer parte da rotina.</h2></div>
            <p>Quando a informação se espalha e os processos dependem demasiado de tarefas manuais, a equipa perde tempo e visibilidade. Reconhece alguma destas situações?</p>
          </div>
          <div className="neo-chaos-grid">
            {problemExamples.map((item, index) => {
              const Icon = item.icon;
              const selected = selectedProblems.includes(item.title);
              return <button type="button" key={item.title} className={"neo-problem-card neo-problem-" + (index + 1) + (selected ? " is-selected" : "")} onClick={() => setSelectedProblems((current) => selected ? current.filter((value) => value !== item.title) : [...current, item.title])} aria-pressed={selected}>
                <span className="neo-problem-top"><span>0{index + 1} / SITUAÇÃO</span><Icon size={23} /></span>
                <strong>{item.title}</strong><p>{item.detail}</p>
                <span className="neo-problem-action">{selected ? <><Check size={15} /> Identificado</> : <>Isto acontece aqui? <ArrowUpRight size={15} /></>}</span>
              </button>;
            })}
          </div>
          <div className="neo-problem-feedback"><span>{selectedProblems.length ? selectedProblems.length + " situação(ões) identificada(s)" : "Seleccione as situações que reconhece na sua organização."}</span><a href="#diagnostico">Transformar em plano de acção <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section className="neo-switch-section" aria-labelledby="neo-switch-title">
        <div className="neo-wrap neo-switch-layout">
          <div className="neo-switch-copy">
            <p className="neo-eyebrow"><span className="neo-eyebrow-dot" /> DA COMPLEXIDADE À CLAREZA</p>
            <h2 id="neo-switch-title">A diferença está em <span>como o trabalho se organiza.</span></h2>
            <p>Não existe uma ferramenta que resolva tudo. O primeiro passo é perceber o que está a dificultar a operação e desenhar uma resposta adequada.</p>
            <button type="button" className="neo-switch-control" role="switch" aria-checked={orderMode} onClick={() => setOrderMode((value) => !value)}>
              <span>{orderMode ? "Ver situações do dia-a-dia" : "Ver uma operação mais organizada"}</span><span className={"neo-switch-track" + (orderMode ? " is-on" : "")}><i /></span>
            </button>
            <p className="neo-switch-disclaimer">Demonstração conceptual: exemplos ilustrativos, não resultados ou métricas de clientes.</p>
          </div>
          <div className={"neo-stage neo-stage-" + (orderMode ? "order" : "chaos")}>
            <div className="neo-stage-head"><span><i />{orderMode ? "CENÁRIO ORGANIZADO" : "SITUAÇÕES A RESOLVER"}</span><span>EXEMPLO ILUSTRATIVO</span></div>
            <div className="neo-stage-cards">
              {cards.map((item, index) => {
                const Icon = item.icon;
                return <article key={item.title} className={"neo-stage-card tone-" + item.tone}><div className="neo-stage-card-top"><span>{item.tag}</span><Icon size={19} /></div><h3>{item.title}</h3><p>{item.detail}</p><span className="neo-stage-index">0{index + 1}</span></article>;
              })}
            </div>
            <div className="neo-stage-footer"><span>{orderMode ? "O desenho da solução começa pelo contexto." : "Cada organização tem desafios diferentes."}</span><span>{orderMode ? "CLAREZA ↗" : "PONTO DE PARTIDA ↗"}</span></div>
          </div>
        </div>
      </section>

      <section className="neo-solutions-section" id="solucoes" aria-labelledby="neo-solutions-title">
        <div className="neo-wrap">
          <div className="neo-section-heading"><div><p className="neo-hand-label">O que podemos fazer em conjunto</p><h2 id="neo-solutions-title">Uma resposta integrada para o seu negócio.</h2></div><p>Da tecnologia à gestão, reunimos competências que podem ser combinadas conforme a necessidade de cada projecto.</p></div>
          <div className="neo-solutions-layout">
            <div className="neo-pillar-tabs" role="tablist" aria-label="Áreas de actuação">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return <button type="button" key={pillar.id} role="tab" aria-selected={activePillar === index} className={"neo-pillar-tab" + (activePillar === index ? " is-active" : "")} onClick={() => setActivePillar(index)}><span className="neo-tab-icon"><Icon size={20} /></span><span><small>0{index + 1}</small><strong>{pillar.label}</strong></span><ArrowUpRight size={18} /></button>;
              })}
              <Link to="/servicos" className="neo-all-services">Ver catálogo de serviços <ArrowRight size={16} /></Link>
            </div>
            <div className={"neo-pillar-detail pillar-" + active.color} role="tabpanel">
              <div className="neo-pillar-detail-top"><span>ÁREA DE ACTUAÇÃO</span><span>0{activePillar + 1} / 03</span></div>
              <h3>{active.title}</h3><p>{active.description}</p>
              <ul>{active.services.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
              <Link to="/servicos" className="neo-pillar-link">Explorar esta área <ArrowUpRight size={18} /></Link>
              <span className="neo-pillar-watermark">0{activePillar + 1}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="neo-projects-section" id="projectos" aria-labelledby="neo-projects-title">
        <div className="neo-wrap">
          <div className="neo-section-heading neo-projects-heading"><div><p className="neo-hand-label">Trabalho que já tem nome</p><h2 id="neo-projects-title">Produtos e projectos reais.</h2></div><p>Conheça algumas soluções desenvolvidas ou trabalhadas pela Cachiluvia para responder a desafios concretos.</p></div>
          <div className="neo-projects-grid">
            {featuredProjects.map((project, index) => <Link key={project.slug} to="/portfolio/$slug" params={{ slug: project.slug }} className={"neo-project-card neo-project-" + (index + 1)}>
              <div className="neo-project-image"><img src={project.img} alt={project.imageAlt ?? "Imagem do projecto " + project.name} loading="lazy" /><span className="neo-project-open"><ArrowUpRight size={20} /></span><span className="neo-project-count">0{index + 1}</span></div>
              <div className="neo-project-copy"><div className="neo-project-meta"><span>{project.tag}</span><span>{project.year}</span></div><h3>{project.name}</h3><p>{project.desc}</p><span className="neo-project-link">Conhecer projecto <ArrowRight size={15} /></span></div>
            </Link>)}
          </div>
          <div className="neo-projects-foot"><span>PRODUTOS PRÓPRIOS E PROJECTOS INSTITUCIONAIS</span><Link to="/portfolio">Ver todos os projectos <ArrowUpRight size={17} /></Link></div>
        </div>
      </section>

      <section className="neo-process-section" id="processo" aria-labelledby="neo-process-title">
        <div className="neo-wrap neo-process-layout">
          <div className="neo-process-intro"><p className="neo-eyebrow"><span className="neo-eyebrow-dot" /> COMO TRABALHAMOS</p><h2 id="neo-process-title">Primeiro compreendemos. Depois construímos.</h2><p>O processo é ajustado ao âmbito de cada trabalho. Mantemos o diálogo com o cliente e procuramos que cada decisão tenha uma razão clara.</p><Link to="/processo" className="neo-process-link">Conhecer o processo completo <ArrowUpRight size={17} /></Link><span className="neo-process-doodle">um passo de cada vez ↗</span></div>
          <div className="neo-process-list">{processSteps.slice(0, 4).map((step, index) => <Link key={step.id} to="/processo/$id" params={{ id: step.id }} className="neo-process-row"><span className="neo-process-number">0{index + 1}</span><span className="neo-process-content"><strong>{step.title}</strong><small>{step.summary}</small></span><ArrowUpRight size={19} /></Link>)}</div>
        </div>
      </section>

      <section className="neo-capacity-section" aria-labelledby="neo-capacity-title">
        <div className="neo-wrap">
          <div className="neo-section-heading"><div><p className="neo-hand-label">Conhecimento aplicado</p><h2 id="neo-capacity-title">As ferramentas são meios. O problema é o ponto de partida.</h2></div><p>Trabalhamos com tecnologias actuais e escolhemos a abordagem conforme os requisitos, a equipa e o contexto de utilização.</p></div>
          <div className="neo-capacity-grid">
            <div className="neo-capacity-feature"><span className="neo-capacity-icon"><MonitorSmartphone size={25} /></span><h3>Produtos digitais</h3><p>Aplicações web e mobile, plataformas SaaS, integrações e APIs.</p></div>
            <div className="neo-capacity-feature"><span className="neo-capacity-icon"><Network size={25} /></span><h3>Infraestrutura e suporte</h3><p>Cloud, redes, alojamento, manutenção e apoio técnico.</p></div>
            <div className="neo-capacity-feature"><span className="neo-capacity-icon"><ShieldCheck size={25} /></span><h3>Segurança e continuidade</h3><p>Boas práticas de acesso, protecção de dados e recuperação.</p></div>
          </div>
          <div className="neo-tech-band"><span>TECNOLOGIAS COM QUE TRABALHAMOS</span><div>{technologies.slice(0, 14).map((technology) => <span key={technology}>{technology}</span>)}</div></div>
        </div>
      </section>

      <section className="neo-diagnostic-section" id="diagnostico" aria-labelledby="neo-diagnostic-title">
        <div className="neo-wrap neo-diagnostic-layout">
          <div className="neo-diagnostic-copy"><p className="neo-hand-label">Comecemos por uma conversa</p><h2 id="neo-diagnostic-title">Qual é o desafio que precisa de resolver?</h2><p>Partilhe o ponto de partida. A nossa equipa poderá perceber melhor o contexto e combinar consigo o próximo passo.</p><div className="neo-diagnostic-contact"><span><MessageCircle size={17} /> Atendimento directo</span><span>{company.location}</span></div></div>
          <div className="neo-diagnostic-form">
            <label htmlFor="neo-need">Em que área precisa de apoio?</label>
            <div className="neo-select-wrap"><select id="neo-need" value={need} onChange={(event) => setNeed(event.target.value)}><option>Software e soluções digitais</option><option>Inteligência artificial e automação</option><option>Gestão e consultoria</option><option>Suporte técnico e equipamentos</option><option>Formação profissional</option><option>Outro desafio</option></select><ArrowDown size={16} /></div>
            <label htmlFor="neo-urgency">Quando pretende avançar?</label>
            <div className="neo-select-wrap"><select id="neo-urgency" value={urgency} onChange={(event) => setUrgency(event.target.value)}><option>A avaliar</option><option>O mais breve possível</option><option>Nas próximas semanas</option><option>Nos próximos meses</option></select><ArrowDown size={16} /></div>
            <label htmlFor="neo-name">Nome ou organização <small>(opcional)</small></label>
            <input id="neo-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Como podemos tratar?" />
            <a className="neo-button neo-button-blue neo-submit" href={"https://wa.me/244936370703?text=" + whatsappMessage} target="_blank" rel="noreferrer">Enviar pedido pelo WhatsApp <ArrowUpRight size={18} /></a>
            <p className="neo-form-note">A mensagem será preparada com as opções acima. Só será enviada quando confirmar no WhatsApp.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
