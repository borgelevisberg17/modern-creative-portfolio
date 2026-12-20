import { useMemo, useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Copy } from "lucide-react";
import { company, landingServices, projects, services, technologies } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachiluvia Soluções — Engenharia de Software, IA e Marca em Angola" },
      { name: "description", content: "Desenvolvimento de software, automação com IA e presença digital para empresas e instituições em Angola, com acompanhamento próximo e foco na execução." },
      { property: "og:title", content: "Cachiluvia Soluções — Engenharia de Software, IA e Marca em Angola" },
      { property: "og:description", content: "Software, automação com IA e presença digital em Angola." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/" }],
  }),
  component: Home,
});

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

function KineticTruthWord({
  word,
  highlight,
  progress,
  start,
  end,
}: {
  word: string;
  highlight?: boolean;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={highlight ? "editorial-truth-word is-emphasis" : "editorial-truth-word"}
    >
      {word}
    </motion.span>
  );
}

const truthWords = [
  { text: "Compreendemos" },
  { text: "o" },
  { text: "seu" },
  { text: "negócio," },
  { text: "definimos", highlight: true },
  { text: "o" },
  { text: "caminho" },
  { text: "e" },
  { text: "criamos" },
  { text: "soluções", highlight: true },
  { text: "digitais" },
  { text: "que" },
  { text: "transformam" },
  { text: "desafios" },
  { text: "em" },
  { text: "resultados.", highlight: true },
];

function Home() {
  const truthRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: truthProgress } = useScroll({
    target: truthRef,
    offset: ["start 0.85", "end 0.45"],
  });
  const [activeProblem, setActiveProblem] = useState(-1);
  const [techOpen, setTechOpen] = useState(false);
  const [filter, setFilter] = useState("Todos");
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
    const topics = ["Software & SaaS", "Websites & Marca", "IA & MVPs", "Gestão & Planos"];
    setTopic(topics[index] ?? topics[0]);
    document.getElementById("solucoes")?.scrollIntoView({ behavior: "smooth" });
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
      <section className="editorial-hero editorial-hero--signature" id="topo" data-site-hero>
        <div className="editorial-container editorial-hero-grid">
          <div className="editorial-hero-copy">
            <h1>Transformamos desafios em <em>soluções digitais.</em></h1>
          </div>
          <figure className="editorial-hero-portrait">
            <span className="editorial-hero-monogram" aria-hidden="true">C</span>
            <img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="CEO da Cachiluvia Soluções" width={1024} height={1280} />
            <a className="editorial-hero-project-link" href="/portfolio">
              <span>PROJECTOS</span>
              <strong>Conheça o nosso trabalho</strong>
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </figure>
        </div>
      </section>

      <section ref={truthRef} className="editorial-truth-section" aria-labelledby="editorial-truth-title">
        <div className="editorial-container editorial-truth-panel">
          <p className="editorial-kicker">Como trabalhamos</p>
          <p className="editorial-truth-quote" id="editorial-truth-title">
            {truthWords.map((item, index) => {
              if (reduceMotion) {
                return (
                  <span key={index} className={item.highlight ? "editorial-truth-word is-emphasis" : "editorial-truth-word"}>
                    {item.text}
                  </span>
                );
              }
              const total = truthWords.length;
              const wordStart = index / total;
              const wordEnd = Math.min(1, wordStart + 1.8 / total);
              return (
                <KineticTruthWord
                  key={index}
                  word={item.text}
                  highlight={item.highlight}
                  progress={truthProgress}
                  start={wordStart}
                  end={wordEnd}
                />
              );
            })}
          </p>
        </div>
      </section>

      <section className="editorial-section" id="problema">
        <div className="editorial-container editorial-problem-layout">
          <div className="editorial-section-head">
            <p className="editorial-kicker">01 / Diagnóstico</p>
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
                <span className="editorial-problem-index">0{index + 1}</span>
                <span className="editorial-problem-name">{problem.name}</span>
                <span className="editorial-problem-pain">{problem.pain}</span>
                <span className="editorial-problem-fix">→ {problem.fix}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section editorial-solutions" id="solucoes">
        <div className="editorial-container editorial-solutions-layout">
          <div className="editorial-section-head">
            <p className="editorial-kicker">02 / O que fazemos</p>
            <h2 className="editorial-title">Quatro áreas de actuação. Um trabalho orientado ao contexto.</h2>
            <p className="editorial-note">Conheça as nossas áreas de trabalho. Cada proposta é preparada depois de compreendermos os requisitos e prioridades do projecto.</p>
          </div>
          <div className="editorial-service-showcase">
            {solutions.map((solution, index) => (
              <article className={"editorial-service-feature editorial-service-feature--" + (index + 1)} key={solution.roman}>
                <Link to="/servicos" className="editorial-service-visual" aria-label={"Explorar " + solution.title}>
                  <span className="editorial-service-number">{solution.roman} / 0{index + 1}</span>
                  <span className={"editorial-service-art editorial-service-art--" + (index + 1)} aria-hidden="true">
                    <span className="editorial-service-art-orbit" />
                    <span className="editorial-service-art-core">{["01", "02", "03", "04"][index]}</span>
                    <span className="editorial-service-art-line editorial-service-art-line--a" />
                    <span className="editorial-service-art-line editorial-service-art-line--b" />
                    <span className="editorial-service-art-caption">{["ENGINEERING", "DIGITAL CRAFT", "INTELLIGENCE", "OPERATIONS"][index]}</span>
                  </span>
                  <span className="editorial-service-visual-title">{solution.title}</span>
                  <span className="editorial-service-explore">Explorar área <ArrowUpRight size={18} /></span>
                </Link>
                <div className="editorial-service-feature-copy">
                  <p>{solution.body}</p>
                  <div className="editorial-service-feature-links">
                    {solution.items.map((service) => (
                      <Link key={service.id} to="/servicos/$id" params={{ id: service.id }}>{service.title}<ArrowUpRight size={14} /></Link>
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
        <div className="editorial-container editorial-projects-layout">
          <div className="editorial-section-head">
            <p className="editorial-kicker">03 / Trabalho seleccionado</p>
            <h2 className="editorial-title">Projectos e soluções desenvolvidas.</h2>
            <p className="editorial-note">Conheça alguns trabalhos e produtos desenvolvidos pela equipa, com o respectivo contexto e âmbito.</p>
          </div>
          <div className="editorial-filters" role="group" aria-label="Filtrar projectos">
            {["Todos", "Setor Público", "Finanças", "Automação & IA", "Educação"].map((category) => (
              <button type="button" key={category} className={"editorial-filter" + (filter === category ? " is-active" : "")} onClick={() => setFilter(category)}>
                {category === "Todos" ? "Todos (5)" : category}
              </button>
            ))}
          </div>
          <div className="editorial-project-gallery">
            {visibleCases.map((item, index) => {
              const project = projectFor(item.slug);
              return (
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: item.slug }}
                  className={"editorial-project-tile editorial-project-tile--" + (index + 1)}
                  key={item.slug}
                  aria-label={"Ver projecto " + item.name}
                >
                  <div className="editorial-project-image">
                    <img src={project?.img ?? "/og-cover.jpg"} alt={project?.imageAlt ?? item.imageAlt} loading="lazy" />
                    <span className="editorial-project-index">0{index + 1} <i>—</i> {item.sector}</span>
                    <span className="editorial-project-open"><ArrowUpRight size={22} /></span>
                  </div>
                  <div className="editorial-project-caption">
                    <div><span>{project?.tag ?? item.category}</span><h3>{item.name}</h3></div>
                    <p>{item.afterTitle}</p>
                    <span className="editorial-project-year">{project?.year ?? "Projecto"}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="editorial-section editorial-contact" id="contacto">
        <div className="editorial-container editorial-contact-grid">
          <div>
            <p className="editorial-kicker">04 / Próximo passo</p>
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
