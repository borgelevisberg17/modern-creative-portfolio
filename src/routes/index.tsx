import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, FileSpreadsheet, FolderOpen, MessageCircle, MoveHorizontal, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";
import { company, projects, technologies } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Cachiluvia Soluções — Software, IA e Gestão em Angola" },
    { name: "description", content: "Software sob medida, automação com IA e sistemas de gestão para empresas e instituições em Angola." },
    { property: "og:title", content: "Cachiluvia Soluções — Software, IA e Gestão em Angola" },
    { property: "og:description", content: "Tecnologia, IA e gestão sem drama." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://cachiluvia.com/" },
  ], links: [{ rel: "canonical", href: "https://cachiluvia.com/" }] }),
  component: Home,
});

const chaos = [
  { tag: "ERRO #REF!", title: "Vendas_Final_v7.xlsx", desc: "Alguém apagou a fórmula da coluna D na terça-feira.", tone: "coral", icon: FileSpreadsheet },
  { tag: "47 ÁUDIOS", title: "Pedidos perdidos no WhatsApp", desc: "\"Chefe, o comprovativo está lá em cima no grupo...\"", tone: "mango", icon: MessageCircle },
  { tag: "SEM HISTÓRICO", title: "Pasta de papel desaparecida", desc: "Relatório da direção adiado até encontrarem o caderno.", tone: "rose", icon: FolderOpen },
  { tag: "MANUAL", title: "Copiar e colar até às 22h", desc: "Equipa talentosa presa em tarefas que uma IA faz em 3s.", tone: "lilac", icon: Workflow },
];
const organised = [
  { tag: "DADOS CENTRALIZADOS", title: "Informação num só lugar", desc: "Registos organizados e acessíveis a quem precisa.", tone: "mint", icon: FileSpreadsheet },
  { tag: "PEDIDOS ACOMPANHADOS", title: "Histórico sempre disponível", desc: "Cada pedido tem contexto, estado e responsável.", tone: "blue", icon: MessageCircle },
  { tag: "PROCESSOS DIGITAIS", title: "Menos tarefas repetidas", desc: "Fluxos automatizados onde a tecnologia acrescenta valor.", tone: "mango", icon: Zap },
  { tag: "CONTROLO OPERACIONAL", title: "Decisões com informação", desc: "Uma visão mais clara do que acontece na operação.", tone: "mint", icon: Workflow },
];
const symptoms = [
  { title: "A Planilha Mutante", desc: "Começou simples em 2019. Hoje tem 19 abas, ninguém sabe qual é a versão certa e só o João sabe porque é que a célula Z42 dá erro.", action: "Clique para exterminar" },
  { title: "Arqueologia em Papel", desc: "Quando a direção pede um relatório do trimestre passado, metade da equipa transforma-se em detetive à procura de fichas e recibos.", action: "Clique para digitalizar" },
  { title: "Robôs Humanos", desc: "Pessoas brilhantes a passar horas a copiar dados de um sistema para outro e a responder às mesmas perguntas todos os dias.", action: "Clique para automatizar" },
];
const pillars = [
  { label: "1. Software & IA sob Medida", kicker: "Engenharia + Velocidade com IA", title: "Software que trabalha como a sua empresa pensa.", desc: "Desenvolvemos plataformas web, apps mobile, SaaS e automações inteligentes (incluindo Vibe Coding e MVPs rápidos com IA) para lançar em semanas aquilo que antes levava meses.", items: ["Software & Aplicações à medida", "Plataformas SaaS e Websites de alta conversão", "UI/UX & Design Digital focado no utilizador", "IA, Automação & Dados para cortar tarefas repetitivas", "Vibe Coding & MVPs rápidos com IA"], fire: "Software ou App sob Medida" },
  { label: "2. Gestão & Consultoria Digital", kicker: "Clareza Financeira & Operacional", title: "Organize a casa antes de acelerar o crescimento.", desc: "Ajudamos gestores e equipas em Angola a estruturar processos, finanças e presença digital para que cada decisão seja baseada em números claros e não em palpites.", items: ["Consultoria & Transformação Digital prática", "Gestão Empresarial orientada a resultados", "Contabilidade & Finanças organizadas", "Marca & Presença Digital com identidade forte"], fire: "Gestão, Processos & Consultoria" },
  { label: "3. Blindagem, Cloud & Formação", kicker: "Proteção, Infraestrutura & Equipa Preparada", title: "Sistemas seguros e equipa confiante para os usar.", desc: "De nada serve ter tecnologia de ponta se a rede cai ou a equipa não domina as ferramentas. Cuidamos da cloud, da cibersegurança e da formação profissional.", items: ["Cloud & Alojamento estável", "Cibersegurança e controlo de acessos por perfil", "Redes, Suporte & Assistência Técnica local", "Formação Profissional prática (presencial e online)"], fire: "Cibersegurança, Cloud ou Formação" },
];
const stack = [
  ["C# / .NET","backend"],[".NET MAUI","backend"],["Blazor","frontend"],["TypeScript","frontend"],["JavaScript","frontend"],["Python","backend"],["Node.js","backend"],["Express.js","backend"],["Flask","backend"],["PHP","backend"],["React","frontend"],["SQLite","frontend"],["MySQL","frontend"],["Firebase","frontend"],["Supabase","frontend"],["Git / GitHub","ai"],["Linux","ai"],["Docker","ai"],["Telegram API","ai"],["Discord API","ai"],["Gemini API","ai"],["OpenAI API","ai"]
] as const;
const cases = {
  sigav: { name: "SIGAV — CASI Camacupa (Bié)", subtitle: "Sistema Integrado de Gestão e Assistência ao Vulnerável", after: ["Cadastro e acompanhamento de vulneráveis e famílias", "Livro diário digital de atendimentos, denúncias e visitas", "Gestão de entrega de apoios sociais e bens", "Mapas estatísticos e relatórios em PDF e Word"], impact: "Dados organizados · Acesso seguro · Decisões em segundos", before: "Retrabalho manual · Zero histórico centralizado", slug: "sigav-casi-camacupa" },
  kwanzafiscal: { name: "KwanzaFiscal", subtitle: "Facturação e gestão empresarial para o mercado angolano", after: ["Documentos e séries de facturação", "POS e operações de venda", "Gestão de artigos e stock", "Compras, tesouraria e relatórios"], impact: "Facturação e operações de gestão num só produto", before: "Operações distribuídas por ferramentas diferentes", slug: "kwanzafiscal" },
  vendora: { name: "Vendora", subtitle: "Vendas com agentes de inteligência artificial", after: ["Agentes especializados em marketing e vendas", "Facebook, Instagram, WhatsApp e site", "Clientes e encomendas numa base partilhada", "Regras, permissões e métricas de vendas"], impact: "Canais ligados a uma operação comercial", before: "Mensagens, clientes e encomendas dispersos", slug: "vendora" },
};
const steps = [
  { time: "30 min", title: "Conversa sem gravata", desc: "Você mostra onde dói hoje (a planilha, o papel, o processo lento). Nós fazemos o diagnóstico claro e dizemos exatamente o que vale a pena construir.", tip: "Não precisa de ter um documento técnico pronto — basta explicar o problema no seu dia a dia." },
  { time: "Rápido", title: "Protótipo vivo na mão", desc: "Nada de desaparecer 6 meses e voltar com surpresas. Você testa protótipos clicáveis e entregas contínuas com a nossa equipa desde o início.", tip: "Validamos a solução consigo antes de avançar para a implementação completa." },
  { time: "Local", title: "Lançamento + Suporte real", desc: "Colocamos em produção, formamos a sua equipa e ficamos por perto em Angola para garantir que o sistema cresce consigo.", tip: "Acompanhamento próximo, com equipa local em Camacupa & Luanda." },
];

function Home() {
  const [orderMode, setOrderMode] = useState(false);
  const [resolved, setResolved] = useState<number[]>([]);
  const [pillar, setPillar] = useState(0);
  const [stackOpen, setStackOpen] = useState(false);
  const [stackCat, setStackCat] = useState("all");
  const [activeCase, setActiveCase] = useState<keyof typeof cases>("sigav");
  const [compare, setCompare] = useState(50);
  const [step, setStep] = useState(0);
  const [fire, setFire] = useState("Software ou App sob Medida");
  const [urgency, setUrgency] = useState("Urgente (esta semana!)");
  const [clientName, setClientName] = useState("");
  const active = pillars[pillar];
  const selectedCase = cases[activeCase];
  const caseProject = projects.find((p) => p.slug === selectedCase.slug);
  const filteredStack = useMemo(() => stack.filter((item) => stackCat === "all" || item[1] === stackCat), [stackCat]);
  const message = encodeURIComponent("Olá, equipa Cachiluvia! Gostaria de conversar sobre: " + fire + ".\nUrgência: " + urgency + (clientName.trim() ? "\nNome: " + clientName.trim() : "") + "\nPodemos agendar uma conversa?");
  const contactHref = company.whatsappHref.includes("?") ? company.whatsappHref + "&text=" + message : company.whatsappHref + "?text=" + message;

  return <main className="ref-home">
    <section className="ref-hero" id="hero">
      <div className="ref-wrap ref-hero-grid">
        <div className="ref-hero-copy">
          <p className="ref-kicker"><span /> TECNOLOGIA, IA & GESTÃO EM ANGOLA · ZERO CORPORATIVÊS</p>
          <h1>A sua empresa cresceu. A planilha de <em>2019 não.</em></h1>
          <p className="ref-lead">Criamos <strong>software sob medida</strong>, <strong>automações com IA</strong> e sistemas de gestão para trocar papelada, retrabalho e dor de cabeça por controlo real — com equipa local em Angola e bom humor no processo.</p>
          <div className="ref-actions"><a className="ref-btn ref-btn-coral" href="#acao">Quero organizar isto <ArrowUpRight size={18}/></a><a className="ref-btn ref-btn-white" href="#projetos">Ver casos reais <ArrowDownRight size={18}/></a></div>
          <p className="ref-hand">Teste o interruptor ao lado e veja o que fazemos em 2 segundos →</p>
          <div className="ref-ceo-note"><img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="Directora executiva da Cachiluvia Soluções" /><span><b>Cachiluvia Soluções</b><small>Gestão & Serviços, Lda. · Angola</small></span></div>
        </div>
        <div className="ref-hero-demo">
          <div className="ref-demo-head"><span className={orderMode ? "ref-status is-good" : "ref-status"}><i/> Estado atual: {orderMode ? "Modo Cachiluvia Ativo" : "Caos Operacional"}</span><span>DEMONSTRAÇÃO INTERACTIVA</span></div>
          <button className="ref-toggle" type="button" role="switch" aria-checked={orderMode} onClick={() => setOrderMode(v => !v)}><span>{orderMode ? "Voltar ao Caos" : "Ativar Modo Cachiluvia"}</span><span className={"ref-toggle-track" + (orderMode ? " is-on" : "")}><i/></span></button>
          <div className={"ref-demo-cards" + (orderMode ? " is-order" : "")}>{(orderMode ? organised : chaos).map((item, i) => { const Icon = item.icon; return <article className={"ref-demo-card tone-" + item.tone} key={item.title}><div><span>{item.tag}</span><Icon size={19}/></div><h3>{item.title}</h3><p>{item.desc}</p><small>0{i+1}</small></article>; })}</div>
          <div className={"ref-demo-banner" + (orderMode ? " is-good" : "")}><span>{orderMode ? "Paz operacional restaurada · Tudo alinhado em tempo real" : "Stress da equipa: 98% · Tempo perdido em remendos"}</span><button type="button" onClick={() => setOrderMode(v => !v)}>{orderMode ? "Simular caos de novo" : "Arrumar agora!"} <ArrowUpRight size={15}/></button></div>
        </div>
      </div>
      <div className="ref-hero-foot ref-wrap"><span>SOFTWARE · IA · GESTÃO</span><span>CAMACUPA & LUANDA, ANGOLA</span></div>
    </section>

    <section className="ref-section ref-problem" id="o-caos">
      <div className="ref-wrap">
        <div className="ref-heading"><div><p className="ref-act">ATO 1 · A CHAMADA DO PROBLEMA</p><h2>Se algum destes sintomas mora no seu escritório, precisamos de conversar.</h2></div><div className="ref-counter"><b>{resolved.length} / 3</b><span>diagnósticos assinalados</span><i><span style={{width: (resolved.length/3*100)+"%"}}/></i></div></div>
        <p className="ref-sub">Clique nos cartões para carimbar.</p>
        <div className="ref-symptoms">{symptoms.map((item,i) => { const done=resolved.includes(i); return <button type="button" key={item.title} onClick={() => setResolved(v => done ? v.filter(x=>x!==i) : [...v,i])} className={"ref-symptom" + (done ? " is-done" : "")}><span className="ref-symptom-num">0{i+1} / SINTOMA</span><span className="ref-stamp">{done ? "RESOLVIDO!" : " "} </span><h3>{item.title}</h3><p>{item.desc}</p><b>{done ? "Carimbado! Clique para desfazer" : item.action} <ArrowUpRight size={15}/></b></button>; })}</div>
        {resolved.length===3 && <div className="ref-complete"><Sparkles size={20}/><p>Diagnóstico concluído: a sua equipa merece férias do retrabalho! Vamos transformar esses 3 carimbos em software real.</p><a href="#acao">Pedir proposta rápida <ArrowRight size={16}/></a></div>}
      </div>
    </section>

    <section className="ref-solutions" id="solucoes">
      <div className="ref-wrap">
        <p className="ref-act">ATO 2 · A SOLUÇÃO SEM COMPLICAÇÃO</p>
        <div className="ref-heading ref-heading-dark"><h2>Três formas de devolver horas à sua equipa (e sanidade à direção).</h2><p>Em vez de lhe atirar 16 serviços confusos à cara, organizámos tudo o que fazemos em três frentes diretas — do código sob medida à formação da sua equipa.</p></div>
        <div className="ref-pillar-layout"><div className="ref-pillar-tabs" role="tablist" aria-label="Áreas de actuação">{pillars.map((p,i)=><button key={p.label} role="tab" aria-selected={pillar===i} onClick={()=>setPillar(i)} className={pillar===i?"is-active":""}><span>0{i+1}</span>{p.label}<ArrowUpRight size={17}/></button>)}</div>
          <div className="ref-pillar-panel" role="tabpanel"><p className="ref-pillar-kicker">{active.kicker}</p><h3>{active.title}</h3><p>{active.desc}</p><ul>{active.items.map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul><button className="ref-btn ref-btn-coral" onClick={()=>{setFire(active.fire);document.getElementById("acao")?.scrollIntoView({behavior:"smooth"});}}>Quero isto no meu negócio <ArrowDownRight size={17}/></button></div></div>
        <div className="ref-stack"><button type="button" className="ref-stack-toggle" aria-expanded={stackOpen} onClick={()=>setStackOpen(v=>!v)}><span><b><Code2 size={18}/> Abrir o capô técnico (para CTOs e curiosos de código)</b><small>As 22 tecnologias reais da nossa oficina — escondidas para não assustar ninguém no topo.</small></span><ChevronDown className={stackOpen?"is-open":""}/></button>
          {stackOpen && <div className="ref-stack-body"><div className="ref-stack-filters">{[["all","Todas (22)"],["backend","Backend & Mobile"],["frontend","Web & Bases de Dados"],["ai","IA, Bots & DevOps"]].map(([id,label])=><button type="button" key={id} className={stackCat===id?"is-active":""} onClick={()=>setStackCat(id)}>{label}</button>)}</div><div className="ref-stack-pills">{filteredStack.map(([name])=><span key={name}>{name}</span>)}</div></div>}
        </div>
      </div>
    </section>

    <section className="ref-section ref-projects" id="projetos">
      <div className="ref-wrap"><p className="ref-act">PROVA REAL EM ANGOLA</p><div className="ref-heading"><h2>Arraste o comparador e veja o Antes e Depois dos nossos projetos.</h2><p>Projectos e produtos com contexto, finalidade e utilização reais.</p></div>
        <div className="ref-case-tabs">{(Object.keys(cases) as Array<keyof typeof cases>).map(k=><button type="button" key={k} className={activeCase===k?"is-active":""} onClick={()=>{setActiveCase(k);setCompare(50);}}>{k==="sigav"?"SIGAV — CASI Camacupa":k==="kwanzafiscal"?"KwanzaFiscal":"Vendora"}</button>)}</div>
        <div className="ref-case-intro"><div><h3>{selectedCase.name}</h3><p>{selectedCase.subtitle}</p></div>{caseProject && <Link to="/portfolio/$slug" params={{slug:caseProject.slug}}>Ver projecto <ArrowUpRight size={16}/></Link>}</div>
        <div className="ref-case-panel">
          <div className="ref-case-details"><div className="ref-after"><span>DEPOIS · COM A CACHILUVIA</span><b>Solução em funcionamento</b><ul>{selectedCase.after.map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul><p>{selectedCase.impact}</p></div><div className="ref-before"><span>ANTES · O DESAFIO</span><b>O problema real enfrentado</b><p>{selectedCase.before}</p></div></div>
          <div className="ref-compare" style={{"--compare":compare+"%"} as React.CSSProperties}><div className="ref-compare-after"><img src={caseProject?.img ?? "/project-images/sigav-casi-camacupa.jpg"} alt={caseProject?.imageAlt ?? selectedCase.name}/><span>DEPOIS</span></div><div className="ref-compare-before"><div className="ref-before-art"><FileSpreadsheet size={42}/><b>PROCESSOS MANUAIS</b><small>Informação dispersa · Registos em papel</small></div><span>ANTES</span></div><div className="ref-compare-line"><i><MoveHorizontal size={17}/></i></div><input aria-label="Comparar Antes e Depois do projecto" type="range" min="5" max="95" value={compare} onChange={e=>setCompare(Number(e.target.value))}/></div>
          <div className="ref-compare-labels"><span>ANTES</span><span>Arraste a barra para comparar</span><span>DEPOIS</span></div>
        </div>
        <div className="ref-more-projects"><span>TAMBÉM NO PORTFÓLIO</span>{["Aequitas","IPCbook"].map((name)=><Link key={name} to="/portfolio">{name} <ArrowUpRight size={14}/></Link>)}<Link to="/portfolio">Ver todos os projectos <ArrowRight size={15}/></Link></div>
        <a href="#acao" className="ref-next-case">Quero construir o próximo caso de sucesso <ArrowUpRight size={18}/></a>
      </div>
    </section>

    <section className="ref-process" id="como-funciona">
      <div className="ref-wrap"><p className="ref-act">SEM POWERPOINTS DE 80 SLIDES</p><div className="ref-heading"><h2>Do caos ao sistema no ar em 3 passos sem burocracia.</h2><p>Um processo directo, com participação do cliente em cada etapa.</p></div>
        <div className="ref-steps">{steps.map((s,i)=><button type="button" key={s.title} onClick={()=>setStep(i)} className={"ref-step" + (step===i?" is-active":"")}><span className="ref-step-top"><b>0{i+1}</b><small>{s.time}</small></span><h3>{s.title}</h3><p>{s.desc}</p><span className="ref-step-open">{step===i?"SELECCIONADO":"VER DETALHE"} <ArrowUpRight size={14}/></span></button>)}</div>
        <div className="ref-step-tip"><Sparkles size={18}/><span>{steps[step].tip}</span></div>
      </div>
    </section>

    <section className="ref-action" id="acao">
      <div className="ref-wrap ref-action-grid"><div className="ref-action-copy"><p className="ref-act">ATO 3 · A ACÇÃO (EM 2 CLIQUES)</p><h2>Chega de remendos. Qual é o incêndio de hoje?</h2><p>Escolha o desafio e o ritmo abaixo. Geramos já o resumo pronto para agendar a conversa com a Cachiluvia — sem formulários intermináveis.</p><div className="ref-action-local"><img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="Equipa de liderança da Cachiluvia"/><span>Resposta humana, não robótica:<b> equipa local em Camacupa & Luanda, Angola.</b></span></div></div>
        <form className="ref-action-form" onSubmit={e=>{e.preventDefault();window.open(contactHref,"_blank","noopener,noreferrer");}}>
          <label>1. O que quer resolver primeiro?</label><div className="ref-choice-grid">{["Software ou App sob Medida","Automação & IA para a Equipa","Gestão, Processos & Consultoria","Cibersegurança, Cloud ou Formação"].map(x=><button type="button" key={x} className={fire===x?"is-active":""} onClick={()=>setFire(x)}>{x}</button>)}</div>
          <label>2. Qual é o nível de urgência?</label><div className="ref-urgency">{["Urgente (esta semana!)","Este mês","Só a explorar ideias"].map(x=><button type="button" key={x} className={urgency===x?"is-active":""} onClick={()=>setUrgency(x)}>{x}</button>)}</div>
          <label htmlFor="ref-client-name">3. Seu nome ou empresa (opcional)</label><input id="ref-client-name" value={clientName} onChange={e=>setClientName(e.target.value)} placeholder="Ex.: Ana · Empresa XYZ em Luanda"/>
          <button className="ref-submit" type="submit">Marcar conversa agora <ArrowUpRight size={19}/></button>
          <small>Ao continuar, será aberta uma conversa no WhatsApp com o resumo das escolhas.</small>
        </form>
      </div>
    </section>
  </main>;
}
