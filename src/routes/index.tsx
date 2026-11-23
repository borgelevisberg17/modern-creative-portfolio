import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Copy } from "lucide-react";
import { company, landingServices, projects, services, technologies } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachiluvia Soluções — Engenharia de Software, IA e Marca em Angola" },
      { name: "description", content: "Desenvolvimento de software, automação com IA e presença digital em Angola — com equipa local e zero teatro corporativo." },
      { property: "og:title", content: "Cachiluvia Soluções — Engenharia de Software, IA e Marca em Angola" },
      { property: "og:description", content: "Software, automação com IA e presença digital em Angola." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/" }],
  }),
  component: Home,
});

const truths = [
  '"O vosso Excel já tem mais abas do que a empresa tem departamentos?"',
  '"O vosso website atual parece ter sido feito quando o 3G era novidade?"',
  '"Ainda imprimem relatórios só para confirmar o que já devia estar num ecrã?"',
  '"A equipa perde metade da manhã a copiar dados do WhatsApp para o sistema?"',
];

const problems = [
  { name: "Operação em papel", pain: "Registos dispersos atrasam relatórios e decisões da direcção.", fix: "Software sob medida", solution: 0 },
  { name: "Presença digital invisível", pain: "Um site genérico não mostra o valor real do que a empresa faz.", fix: "Websites & Marca", solution: 1 },
  { name: "Equipa presa no repetitivo", pain: "Horas perdidas a copiar dados que uma automação resolve em segundos.", fix: "IA & Automação", solution: 2 },
];

const solutions = landingServices.map((group, index) => ({
  roman: ["I.", "II.", "III.", "IV."][index],
  title: group.title,
  body: group.description,
  topic: ["Software & SaaS", "Websites & Marca", "IA & MVPs", "Gestão & Planos"][index],
  action: "Falar sobre " + group.title,
  items: services.filter((service) => group.ids.includes(service.id)),
}));

const caseStudies = [
  {
    slug: "sigav-casi-camacupa", name: "SIGAV · CASI Camacupa", category: "Setor Público",
    sector: "Setor Público · Camacupa, Bié",
    afterTitle: "Do arquivo em papel ao histórico pesquisável para a direcção.",
    afterCopy: "Cadastro de beneficiários vulneráveis, registo de apoios e relatórios imediatos com acesso restrito por perfil.",
    beforeTitle: "Registos de beneficiários e apoios mantidos em papel.",
    beforeCopy: "Sem histórico pesquisável nem consolidação automática, gerar relatórios para a direcção exigia horas de busca manual.",
    kpis: [["100% pesquisável", "Histórico completo de apoios"], ["Acesso por perfil", "Privacidade e relatórios directos"]],
    imageAlt: "Captura do sistema SIGAV — CASI Camacupa",
  },
  {
    slug: "kwanzafiscal", name: "KwanzaFiscal", category: "Finanças",
    sector: "Finanças & Fiscal · Angola",
    afterTitle: "Rotinas fiscais organizadas sem folhas soltas.",
    afterCopy: "Fluxo digital centralizado pensado para empresas angolanas reduzirem erros manuais no fecho mensal.",
    beforeTitle: "Folhas soltas e conferência manual todos os meses.",
    beforeCopy: "Cálculos dispersos aumentavam o risco de erros e consumiam tempo valioso no fecho financeiro.",
    kpis: [["Controlo central", "Dados fiscais num só lugar"], ["Menos erros", "Conferência mensal ágil"]],
    imageAlt: "Captura da plataforma KwanzaFiscal",
  },
  {
    slug: "vendora", name: "Vendora", category: "Automação & IA",
    sector: "Automação Comercial & IA · Angola",
    afterTitle: "Presença digital e vendas em ritmo contínuo com IA.",
    afterCopy: "Plataforma sob o domínio Cachiluvia que automatiza fluxos comerciais e mantém consistência diária sem esforço repetitivo.",
    beforeTitle: "Comunicação e vendas feitas no improviso.",
    beforeCopy: "Sem automação, o ritmo comercial abrandava sempre que a equipa ficava sobrecarregada no operacional.",
    kpis: [["Automação IA", "Menos trabalho manual"], ["Canais unidos", "Cadência comercial activa"]],
    imageAlt: "Captura da plataforma Vendora",
  },
  {
    slug: "aequitas", name: "Aequitas", category: "Finanças",
    sector: "Gestão & Operações · Angola",
    afterTitle: "Fluxos estruturados com rigor e rastreabilidade.",
    afterCopy: "Plataforma organizada com consulta imediata e dados validados para decisões seguras.",
    beforeTitle: "Informação crítica fragmentada entre vários ficheiros.",
    beforeCopy: "Dificuldade em acompanhar o estado real dos processos sem consultar várias pessoas.",
    kpis: [["Processos", "Padronizados"], ["Dados", "Validados"]],
    imageAlt: "Captura da plataforma Aequitas",
  },
  {
    slug: "ipcbook", name: "IPCbook", category: "Educação",
    sector: "Educação & Comunidade · Angola",
    afterTitle: "Recursos académicos centralizados e leves no telemóvel.",
    afterCopy: "Experiência web limpa e responsiva para aceder rapidamente a conteúdos e avisos.",
    beforeTitle: "Avisos e materiais dispersos em grupos e mensagens.",
    beforeCopy: "Estudantes e equipa perdiam tempo a procurar documentos actualizados em vários canais.",
    kpis: [["Conteúdos", "Centralizados"], ["Acesso", "Optimizado para telemóvel"]],
    imageAlt: "Captura da plataforma IPCbook",
  },
];

function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current, context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const particles = Array.from({ length: mobile ? 34 : 68 }, () => ({
      x: Math.random(), y: Math.random(), radius: Math.random() * 1.35 + 1.05,
      vx: (Math.random() - .5) * .00019, vy: (Math.random() - .5) * .00016,
      alpha: Math.random() * .28 + .38, phase: Math.random() * Math.PI * 2,
      depth: Math.random() * .55 + .45,
    }));
    let width = 0, height = 0, animation = 0, frame = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
    };
    const draw = () => {
      context.clearRect(0, 0, width, height);
      const points = particles.map(p => ({ x:p.x*width, y:p.y*height, radius:p.radius*p.depth, alpha:p.alpha*p.depth, phase:p.phase }));
      const edges: Array<{a: typeof points[number]; b: typeof points[number]; distance:number}> = [];
      for (let i=0;i<points.length;i++) for (let j=i+1;j<points.length;j++) {
        const a=points[i], b=points[j], distance=Math.hypot(a.x-b.x,a.y-b.y);
        if (distance < (mobile?112:158)) {
          edges.push({a,b,distance});
          context.beginPath(); context.moveTo(a.x,a.y); context.lineTo(b.x,b.y);
          context.strokeStyle=`rgba(27,59,245,${(1-distance/(mobile?112:158))*.22})`;
          context.lineWidth=.65; context.stroke();
        }
      }
      if (!reduced) edges.forEach((edge,index) => {
        if(index%9!==0)return;
        const progress=(frame*.0022+index*.173)%1;
        const x=edge.a.x+(edge.b.x-edge.a.x)*progress, y=edge.a.y+(edge.b.y-edge.a.y)*progress;
        context.beginPath(); context.arc(x,y,1.8,0,Math.PI*2);
        context.fillStyle="rgba(27,59,245,.78)"; context.fill();
      });
      points.forEach((point,index) => {
        const pulse=reduced?0:(Math.sin(frame*.025+point.phase)+1)*.5;
        if(index%7===0){
          context.beginPath(); context.arc(point.x,point.y,point.radius+2.8+pulse*2.8,0,Math.PI*2);
          context.strokeStyle=`rgba(27,59,245,${.12+pulse*.10})`; context.lineWidth=.7; context.stroke();
        }
        context.beginPath(); context.arc(point.x,point.y,point.radius+pulse*.55,0,Math.PI*2);
        context.fillStyle=`rgba(27,59,245,${point.alpha+pulse*.16})`; context.fill();
      });
    };
    const tick=()=> {
      frame++;
      particles.forEach(p=>{
        p.x+=p.vx*p.depth; p.y+=p.vy*p.depth;
        if(p.x<-.015||p.x>1.015)p.vx*=-1;
        if(p.y<-.015||p.y>1.015)p.vy*=-1;
        p.x=Math.max(0,Math.min(1,p.x)); p.y=Math.max(0,Math.min(1,p.y));
      });
      draw(); animation=window.requestAnimationFrame(tick);
    };
    resize();
    if(!reduced)animation=window.requestAnimationFrame(tick);
    const observer=new ResizeObserver(resize); observer.observe(canvas);
    return ()=>{window.cancelAnimationFrame(animation);observer.disconnect();};
  },[]);
  return <canvas ref={canvasRef} className="editorial-hero-particles" aria-hidden="true" />;
}
function Home() {
  const [truthIndex, setTruthIndex] = useState(0);
  const [activeProblem, setActiveProblem] = useState(-1);
  const [openSolution, setOpenSolution] = useState(0);
  const [techOpen, setTechOpen] = useState(false);
  const [filter, setFilter] = useState("Todos");
  const [caseModes, setCaseModes] = useState<Record<string, "depois" | "antes">>({});
  const [topic, setTopic] = useState("Software & SaaS");
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [challenge, setChallenge] = useState("");
  const [toast, setToast] = useState("");

  const visibleCases = useMemo(
    () => caseStudies.filter((item) => filter === "Todos" || item.category === filter),
    [filter],
  );

  const projectFor = (slug: string) => projects.find((project) => project.slug === slug);
  const chooseSolution = (index: number) => {
    setOpenSolution(index);
    document.getElementById("solucoes")?.scrollIntoView({ behavior: "smooth" });
  };
  const setCaseMode = (slug: string, mode: "depois" | "antes") => {
    setCaseModes((current) => ({ ...current, [slug]: mode }));
  };
  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText("+244 936 370 703");
      setToast("Número copiado.");
    } catch {
      setToast("Não foi possível copiar automaticamente. Use o número +244 936 370 703.");
    }
    window.setTimeout(() => setToast(""), 2600);
  };
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = [
      "Olá, equipa Cachiluvia Soluções.",
      "",
      "Nome: " + name.trim(),
      organisation.trim() ? "Empresa/Instituição: " + organisation.trim() : "",
      "Tema: " + topic,
      "",
      "Desafio:",
      challenge.trim(),
      "",
      "Gostaria de agendar uma conversa de 30 minutos.",
    ].filter(Boolean).join("\n");
    window.open(company.whatsappHref + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="editorial-home">
      <section className="editorial-hero editorial-hero-particle-stage" id="topo">
        <HeroParticles />
        <div className="editorial-container editorial-hero-grid">
          <div className="editorial-hero-copy">
            <p className="editorial-kicker">Tecnologia · Gestão · Serviços</p>
            <h1>Fazemos software e marcas que <em>ninguém fecha</em> em três segundos.</h1>
            <p className="editorial-lead">Desenvolvimento de software, automação com IA e presença digital em Angola — com equipa local e zero teatro corporativo.</p>
            <a className="editorial-cta" href="#contacto">Marcar conversa de 30 min <ArrowUpRight size={17} /></a>
          </div>
          <figure className="editorial-hero-portrait">
            <img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="CEO da Cachiluvia Soluções" width={1024} height={1280} />
            <figcaption><span>Liderança</span><strong>Cachiluvia Soluções</strong><small>Gestão & Serviços, Lda.</small></figcaption>
          </figure>
        </div>
      </section>

      <section className="editorial-truth-section" aria-labelledby="editorial-truth-title">
        <div className="editorial-container editorial-truth-panel">
          <div>
            <p className="editorial-kicker">Verdade de escritório</p>
            <h2 id="editorial-truth-title">Há sinais de que a operação já precisa de outro nível.</h2>
          </div>
          <button className="editorial-truth" type="button" onClick={() => setTruthIndex((value) => (value + 1) % truths.length)}>
            <p className="editorial-truth-quote">{truths[truthIndex]}</p>
            <span className="editorial-truth-hint">Clique para ver outro sintoma →</span>
          </button>
        </div>
      </section>

      <section className="editorial-section" id="problema">
        <div className="editorial-container">
          <div className="editorial-section-head">
            <h2 className="editorial-title">O que costuma travar quem já cresceu.</h2>
            <p className="editorial-note">Passe o rato (ou toque) em cada linha para ver onde entramos.</p>
          </div>
          <div className="editorial-problem-list">
            {problems.map((problem, index) => (
              <button
                key={problem.name}
                type="button"
                className={"editorial-problem-row" + (activeProblem === index ? " is-active" : "")}
                onMouseEnter={() => setActiveProblem(index)}
                onFocus={() => setActiveProblem(index)}
                onClick={() => chooseSolution(problem.solution)}
              >
                <span className="editorial-problem-name">{problem.name}</span>
                <span className="editorial-problem-pain">{problem.pain}</span>
                <span className="editorial-problem-fix">→ {problem.fix}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section editorial-solutions" id="solucoes">
        <div className="editorial-container">
          <div className="editorial-section-head">
            <h2 className="editorial-title">Quatro frentes, preços transparentes em Kz.</h2>
            <p className="editorial-note">Preços publicados no catálogo da Cachiluvia. O orçamento final depende do âmbito de cada projecto.</p>
          </div>
          <div className="editorial-solution-list">
            {solutions.map((solution, index) => (
              <article className={"editorial-solution" + (openSolution === index ? " is-open" : "")} key={solution.roman}>
                <button
                  type="button"
                  className="editorial-solution-trigger"
                  aria-expanded={openSolution === index}
                  onClick={() => setOpenSolution((current) => current === index ? -1 : index)}
                >
                  <span className="editorial-roman">{solution.roman}</span>
                  <span className="editorial-solution-name">{solution.title}</span>
                  <span className="editorial-solution-price">{solution.price}</span>
                  <span className="editorial-solution-plus">+</span>
                </button>
                <div className="editorial-solution-body">
                  <p>{solution.body}</p>
                  <div className="editorial-price-list">
                    {solution.items.map((service) => (
                      <div className="editorial-price-row" key={service.id}>
                        <span>{service.title}</span>
                        <strong>{service.unit ? "A partir de " + service.price + " Kz" : service.price}</strong>
                        {service.unit && <small>{service.unit}</small>}
                      </div>
                    ))}
                  </div>
                  <button type="button" className="editorial-solution-link" onClick={() => { setTopic(solution.topic); document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" }); }}>
                    {solution.action} →
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="editorial-tech">
            <button type="button" className="editorial-tech-toggle" aria-expanded={techOpen} onClick={() => setTechOpen((value) => !value)}>
              <span>Ver stack tecnológica utilizada ({technologies.length} tecnologias)</span>
              <ChevronDown size={18} />
            </button>
            {techOpen && <div className="editorial-tech-pills">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}
          </div>
        </div>
      </section>

      <section className="editorial-section editorial-projects" id="projetos">
        <div className="editorial-container">
          <div className="editorial-section-head">
            <h2 className="editorial-title">Casos de sucesso em produção.</h2>
            <p className="editorial-note">Sistemas reais desenvolvidos em Angola — alterne entre Antes e Depois ou abra o estudo completo.</p>
          </div>
          <div className="editorial-filters" role="group" aria-label="Filtrar projectos">
            {["Todos", "Setor Público", "Finanças", "Automação & IA"].map((category) => (
              <button type="button" key={category} className={"editorial-filter" + (filter === category ? " is-active" : "")} onClick={() => setFilter(category)}>
                {category === "Todos" ? "Todos (5)" : category}
              </button>
            ))}
          </div>
          {visibleCases.filter((item) => ["sigav-casi-camacupa", "kwanzafiscal", "vendora"].includes(item.slug)).map((item, index) => {
            const project = projectFor(item.slug);
            const mode = caseModes[item.slug] ?? "depois";
            const title = mode === "antes" ? item.beforeTitle : item.afterTitle;
            const description = mode === "antes" ? item.beforeCopy : item.afterCopy;
            return (
              <article className={"editorial-case" + (index % 2 ? " is-reverse" : "")} key={item.slug}>
                <Link to="/portfolio/$slug" params={{ slug: item.slug }} className="editorial-case-media" aria-label={"Abrir estudo de " + item.name}>
                  <img src={project?.img ?? "/og-cover.jpg"} alt={project?.imageAlt ?? item.imageAlt} />
                  <span className="editorial-case-badge">{item.name}</span>
                </Link>
                <div className="editorial-case-info">
                  <div className="editorial-case-meta">
                    <span className="editorial-case-sector">{item.sector}</span>
                    <div className="editorial-case-switch" role="group" aria-label={"Comparar antes e depois de " + item.name}>
                      <button type="button" className={mode === "depois" ? "is-active" : ""} onClick={() => setCaseMode(item.slug, "depois")}>Depois</button>
                      <button type="button" className={mode === "antes" ? "is-active" : ""} onClick={() => setCaseMode(item.slug, "antes")}>Antes</button>
                    </div>
                  </div>
                  {project?.client && <p className="editorial-case-client">{project.client === "Produto Cachiluvia" ? "Produto próprio · Cachiluvia Soluções" : `Feito para · ${project.client}`}</p>}
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="editorial-case-kpis">
                    {item.kpis.map(([metric, label]) => <div className="editorial-case-kpi" key={metric}><strong>{metric}</strong><span>{label}</span></div>)}
                  </div>
                  <div className="editorial-case-actions">
                    <Link to="/portfolio/$slug" params={{ slug: item.slug }} className="editorial-text-link">Ler estudo completo →</Link>
                    {project?.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="editorial-text-link">Visitar projecto ↗</a>}
                  </div>
                </div>
              </article>
            );
          })}
          {visibleCases.filter((item) => ["aequitas", "ipcbook"].includes(item.slug)).length > 0 && (
            <div className="editorial-more-cases">
              <p className="editorial-more-label">Outros sistemas entregues</p>
              {visibleCases.filter((item) => ["aequitas", "ipcbook"].includes(item.slug)).map((item) => {
                const project = projectFor(item.slug);
                return (
                <Link to="/portfolio/$slug" params={{ slug: item.slug }} className="editorial-more-row" key={item.slug}>
                  <span className="editorial-more-name">{item.name}</span>
                  <span className="editorial-more-summary">{project?.client ? `${project.client === "Produto Cachiluvia" ? "Produto próprio · Cachiluvia Soluções" : `Feito para · ${project.client}`} — ${item.afterCopy}` : item.afterCopy}</span>
                  <span className="editorial-more-cta">Ver caso →</span>
                </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="editorial-section editorial-contact" id="contacto">
        <div className="editorial-container editorial-contact-grid">
          <div>
            <h2 className="editorial-title">Uma conversa de 30 minutos. Sem PowerPoints infinitos.</h2>
            <p className="editorial-note">Conte-nos o que quer construir ou organizar. Respondemos com clareza sobre prazo, âmbito e orçamento.</p>
            <div className="editorial-direct-line">
              <span>Linha directa · Angola</span>
              <strong>+244 936 370 703</strong>
              <button type="button" className="editorial-copy" onClick={copyPhone}><Copy size={13} /> Copiar número para WhatsApp</button>
            </div>
          </div>
          <form className="editorial-form" onSubmit={submitContact}>
            <div className="editorial-field-row">
              <div className="editorial-field"><label htmlFor="editorial-name">O seu nome *</label><input id="editorial-name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Nome e apelido" /></div>
              <div className="editorial-field"><label htmlFor="editorial-org">Empresa ou Instituição</label><input id="editorial-org" value={organisation} onChange={(event) => setOrganisation(event.target.value)} placeholder="Nome da organização" /></div>
            </div>
            <div className="editorial-field">
              <label>Sobre o que quer falar?</label>
              <div className="editorial-topic-chips">
                {["Software & SaaS", "Websites & Marca", "IA & MVPs", "Gestão & Planos"].map((value) => (
                  <button type="button" key={value} className={"editorial-topic-chip" + (topic === value ? " is-active" : "")} onClick={() => setTopic(value)}>{value}</button>
                ))}
              </div>
            </div>
            <div className="editorial-field"><label htmlFor="editorial-challenge">Qual é o desafio? *</label><textarea id="editorial-challenge" required value={challenge} onChange={(event) => setChallenge(event.target.value)} placeholder="Conte-nos brevemente o que precisa de resolver..." /></div>
            <button className="editorial-submit" type="submit">Enviar pedido de conversa <ArrowUpRight size={17} /></button>
          </form>
        </div>
      </section>
      {toast && <div className="editorial-toast" role="status">{toast}</div>}
    </main>
  );
}
