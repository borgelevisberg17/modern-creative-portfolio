import caseKwanzaOverview from "@/assets/case-kwanza-01-overview.jpg.asset.json";
import caseKwanzaModules from "@/assets/case-kwanza-02-modules.jpg.asset.json";
import caseIpcHero from "@/assets/case-ipcbook-01-hero.jpg.asset.json";
import caseIpcFeatures from "@/assets/case-ipcbook-02-features.jpg.asset.json";
import caseKutalaIntro from "@/assets/case-kutala-01-intro.jpg.asset.json";
import caseKutalaServices from "@/assets/case-kutala-02-services.jpg.asset.json";
import caseNandaBio from "@/assets/case-fernanda-01-bio.jpg.asset.json";
import caseNandaServices from "@/assets/case-fernanda-02-services.jpg.asset.json";
import shotKwanza from "@/assets/verified-kwanzafiscal.jpg.asset.json";
import shotAequitas from "@/assets/verified-aequitas.jpg.asset.json";
import shotCasi from "@/assets/verified-casicamacupa.jpg.asset.json";
import shotIpc from "@/assets/verified-ipcbook.jpg.asset.json";
import shotKutala from "@/assets/verified-kutala.jpg.asset.json";
import shotNanda from "@/assets/verified-nandadezincourt.jpg.asset.json";
import kwanza from "@/assets/project-kwanzafiscal.jpg";
import ipc from "@/assets/project-ipcbooks.jpg";
import escola from "@/assets/project-escola.jpg";
import hotel from "@/assets/project-hotel.jpg";
import retail from "@/assets/project-retail.jpg";
import training from "@/assets/training.jpg";
import infra from "@/assets/infra.jpg";

export const images = { kwanza, ipc, escola, hotel, retail, training, infra };

export const technologies = [
  "C# / .NET",
  ".NET MAUI",
  "Blazor",
  "TypeScript",
  "JavaScript",
  "Python",
  "Node.js",
  "Express.js",
  "Flask",
  "PHP",
  "React",
  "SQLite",
  "MySQL",
  "Firebase",
  "Supabase",
  "Git / GitHub",
  "Linux",
  "Docker",
  "Telegram API",
  "Discord API",
  "Gemini API",
  "OpenAI API",
];

export type Service = {
  id: string;
  n: string;
  title: string;
  short: string;
  items: string[];
  price: string;
  unit: string;
  category: "Tecnologia" | "Gestão" | "Pessoas & Marca";
};

export const services: Service[] = [
  {
    id: "software",
    n: "01",
    category: "Tecnologia",
    title: "Software & Aplicações",
    short: "Aplicações web, mobile, sistemas empresariais e APIs feitos à medida.",
    items: [
      "Aplicações web e sistemas empresariais",
      "Apps Android / iOS",
      "APIs, backend e integrações",
      "Gestão de stock, vendas e facturação",
      "Modernização de sistemas existentes",
    ],
    price: "8 500",
    unit: "por projecto",
  },
  {
    id: "saas",
    n: "02",
    category: "Tecnologia",
    title: "Plataformas SaaS",
    short: "Produtos por subscrição com multi-empresa, pagamentos e painéis.",
    items: [
      "Arquitectura multi-tenant",
      "Autenticação e permissões",
      "Subscrições e pagamentos",
      "Painéis administrativos",
      "Escalabilidade cloud",
    ],
    price: "18 000",
    unit: "por projecto",
  },
  {
    id: "web",
    n: "03",
    category: "Tecnologia",
    title: "Websites & Landing Pages",
    short: "Websites institucionais rápidos, animados e optimizados para conversão.",
    items: [
      "Websites institucionais e portais",
      "Landing pages de campanha",
      "SEO técnico e performance",
      "Integração com CRM e formulários",
      "Painel para editar conteúdos",
    ],
    price: "1 800",
    unit: "por projecto",
  },
  {
    id: "design",
    n: "04",
    category: "Pessoas & Marca",
    title: "UI/UX & Design Digital",
    short: "Interfaces intuitivas, protótipos e design systems consistentes.",
    items: [
      "Design de interfaces",
      "Prototipagem interactiva",
      "Design systems",
      "Animações e microinteracções",
      "Usabilidade e acessibilidade",
    ],
    price: "2 900",
    unit: "por projecto",
  },
  {
    id: "ia",
    n: "05",
    category: "Tecnologia",
    title: "IA, Automação & Dados",
    short: "Assistentes inteligentes, automação de processos e dashboards.",
    items: [
      "Integração de modelos de IA",
      "Assistentes digitais e chatbots",
      "Automação de fluxos e notificações",
      "Tratamento e análise de dados",
      "Painéis de indicadores (BI)",
    ],
    price: "4 500",
    unit: "por projecto",
  },
  {
    id: "vibe",
    n: "06",
    category: "Tecnologia",
    title: "Vibe Coding & MVPs com IA",
    short: "Da ideia ao produto funcional em semanas, com IA e revisão técnica.",
    items: [
      "MVPs e protótipos funcionais",
      "Lovable, Cursor, GitHub Copilot",
      "Refactorização de código gerado por IA",
      "Testes, deploy e publicação",
      "Formação prática em Vibe Coding",
    ],
    price: "2 500",
    unit: "por MVP",
  },
  {
    id: "cloud",
    n: "07",
    category: "Tecnologia",
    title: "Cloud & Alojamento",
    short: "Publicação, domínios, bases de dados e monitorização contínua.",
    items: [
      "Deploy em ambientes cloud",
      "Domínios, DNS e e-mail",
      "Bases de dados geridas",
      "Monitorização e backups",
      "CI/CD e gestão de versões",
    ],
    price: "290",
    unit: "por mês",
  },
  {
    id: "seguranca",
    n: "08",
    category: "Tecnologia",
    title: "Cibersegurança",
    short: "Auditorias autorizadas, controlo de acessos e continuidade.",
    items: [
      "Avaliação de segurança",
      "Revisão de permissões",
      "Autenticação forte (MFA)",
      "Backups e recuperação",
      "Formação de sensibilização",
    ],
    price: "3 500",
    unit: "por auditoria",
  },
  {
    id: "infra",
    n: "09",
    category: "Tecnologia",
    title: "Redes & Suporte Técnico",
    short: "Instalação, redes locais, manutenção e helpdesk dedicado.",
    items: [
      "Instalação de equipamentos",
      "Redes locais e Wi‑Fi",
      "Routers, impressoras e periféricos",
      "Manutenção preventiva",
      "Helpdesk ao utilizador",
    ],
    price: "450",
    unit: "por mês",
  },
  {
    id: "consultoria",
    n: "10",
    category: "Gestão",
    title: "Consultoria & Transformação Digital",
    short: "Diagnóstico tecnológico e roadmap de digitalização.",
    items: [
      "Diagnóstico de necessidades",
      "Selecção de sistemas",
      "Planeamento de projectos",
      "Digitalização de processos",
      "Adopção de novas tecnologias",
    ],
    price: "120",
    unit: "por hora",
  },
  {
    id: "gestao",
    n: "11",
    category: "Gestão",
    title: "Gestão Empresarial",
    short: "Processos, planos de negócio e organização para crescer.",
    items: [
      "Estruturação de processos",
      "Planos de negócio",
      "Procedimentos e fluxos",
      "Relatórios de gestão",
      "Produtividade e eficiência",
    ],
    price: "1 200",
    unit: "por mês",
  },
  {
    id: "financas",
    n: "12",
    category: "Gestão",
    title: "Contabilidade & Finanças",
    short: "Tesouraria, fluxo de caixa e relatórios para decidir melhor.",
    items: [
      "Organização financeira",
      "Fluxo de caixa e tesouraria",
      "Contas a pagar e receber",
      "Orçamentos e mapas",
      "Controlo interno",
    ],
    price: "650",
    unit: "por mês",
  },
  {
    id: "formacao",
    n: "13",
    category: "Pessoas & Marca",
    title: "Formação Profissional",
    short: "Capacitação em programação, redes, IA e ferramentas digitais.",
    items: [
      "Programação e desenvolvimento web",
      "Redes e manutenção",
      "Bases de dados",
      "Segurança informática",
      "IA e automação para equipas",
    ],
    price: "390",
    unit: "por participante",
  },
  {
    id: "marketing",
    n: "14",
    category: "Pessoas & Marca",
    title: "Marca & Presença Digital",
    short: "Identidade visual, logótipos e conteúdos que comunicam valor.",
    items: [
      "Identidade visual e logótipo",
      "Materiais gráficos",
      "Apresentações empresariais",
      "Conteúdos para redes",
      "Posicionamento de marca",
    ],
    price: "2 200",
    unit: "por projecto",
  },
  {
    id: "assistencia",
    n: "15",
    category: "Tecnologia",
    title: "Assistência Técnica",
    short: "Diagnóstico e reparação de equipamentos e sistemas.",
    items: [
      "Diagnóstico de avarias",
      "Instalação de software",
      "Optimização de sistemas",
      "Recuperação de funcionamento",
      "Apoio ao utilizador",
    ],
    price: "45",
    unit: "por hora",
  },
  {
    id: "comercio",
    n: "16",
    category: "Gestão",
    title: "Comércio & Equipamentos",
    short: "Fornecimento de computadores, periféricos e material de escritório.",
    items: [
      "Computadores e portáteis",
      "Impressoras e consumíveis",
      "Componentes tecnológicos",
      "Licenças de software",
      "Material de escritório",
    ],
    price: "Sob cotação",
    unit: "",
  },
];

export const plans = [
  {
    name: "Start",
    price: "990",
    desc: "Para empreendedores e pequenos negócios a dar o primeiro passo digital.",
    features: [
      "Website ou landing page",
      "Alojamento e domínio incluídos",
      "Suporte técnico 8h/mês",
      "1 formação para a equipa",
      "Relatório mensal",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    price: "2 900",
    desc: "Para PMEs que querem automatizar, organizar e escalar operações.",
    features: [
      "Sistema de gestão à medida",
      "Automação de processos com IA",
      "Suporte prioritário 24h/mês",
      "Cloud gerida e backups",
      "Consultoria de gestão mensal",
      "Dashboard de indicadores",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Personalizado",
    desc: "Para instituições e grupos com necessidades complexas e SLA dedicado.",
    features: [
      "Equipa dedicada",
      "SLA 99,9% e suporte 24/7",
      "Auditorias de segurança",
      "Integrações ERP/legado",
      "Formação contínua",
      "Gestor de conta",
    ],
    highlight: false,
  },
];

export type Project = {
  slug: string;
  name: string;
  tag: string;
  client: string;
  year: string;
  img?: string;
  /** Public page visually verified against this screenshot; absent when unverified. */
  imageSourceUrl?: string;
  /** Brand colours of the product, used for its showcase panel. */
  brand: { bg: string; fg: string; accent: string };
  desc: string;
  stack: string[];
  services: string[];
  problem?: string;
  benefits?: string[];
  liveUrl?: string;
  demoHref?: string;
};

const wa = (t: string) => `https://wa.me/244936370703?text=${encodeURIComponent(t)}`;

export const projects: Project[] = [
  {
    slug: "kwanzafiscal",
    name: "KwanzaFiscal",
    tag: "Produto próprio · SaaS de facturação",
    client: "Produto Cachilúvia",
    year: "2026",
    img: shotKwanza.url,
    imageSourceUrl: "https://kwanzafiscal.com",
    brand: { bg: "#0b1f4d", fg: "#ffffff", accent: "#60b4ff" },
    desc: "Facturação, POS, stock, tesouraria e relatórios ligados numa única plataforma feita para a realidade fiscal das empresas angolanas.",
    stack: ["React", "Node", "PostgreSQL", "Cloud"],
    services: ["Produto SaaS", "UX/UI", "Desenvolvimento"],
    problem: "Empresas a gerir vendas, facturas e caixa em ferramentas soltas, sem visão consolidada nem conformidade AGT.",
    benefits: ["Facturação certificada e AGT", "POS de balcão e sala", "Stock e tesouraria em tempo real", "Multi-empresa", "Relatórios exportáveis"],
    liveUrl: "https://kwanzafiscal.com",
    demoHref: wa("Olá, gostaria de ver uma demonstração do KwanzaFiscal."),
  },
  {
    slug: "vendora",
    name: "Vendora",
    tag: "Produto próprio · Vendas com IA",
    client: "Produto Cachilúvia",
    year: "2026",
    brand: { bg: "#1f2a26", fg: "#f4efe6", accent: "#e8743b" },
    desc: "Sistema de venda com agentes de IA que coordenam marketing, vendas e análise em Facebook, Instagram, WhatsApp e site, sobre uma base de dados partilhada.",
    stack: ["IA", "Agentes", "WhatsApp API", "PostgreSQL"],
    services: ["Inteligência artificial", "Produto SaaS", "UX/UI"],
    problem: "Pequenos negócios a vender em vários canais ao mesmo tempo, sem tempo para responder, publicar e acompanhar encomendas.",
    benefits: ["Orquestrador de IA com agentes especializados", "Canais ligados: Facebook, Instagram, WhatsApp e site", "Encomendas e clientes numa base única", "Regras e permissões controladas", "Métricas de vendas em tempo real"],
    demoHref: wa("Olá, gostaria de ver uma demonstração do Vendora."),
  },
  {
    slug: "aequitas",
    name: "Aequitas",
    tag: "Produto próprio · Gestão financeira",
    client: "Produto Cachilúvia",
    year: "2026",
    img: shotAequitas.url,
    imageSourceUrl: "https://aequitas.cachiluvia.com",
    brand: { bg: "#14110d", fg: "#ffffff", accent: "#e0a54a" },
    desc: "Controlo financeiro, tesouraria e contabilidade com funcionamento offline e multi-moeda — uma posição clara para cada decisão.",
    stack: ["PWA", "Offline-first", "Multi-moeda"],
    services: ["Produto SaaS", "UX/UI", "Desenvolvimento"],
    problem: "Gestores sem uma visão fiável da posição financeira, sobretudo quando a internet falha.",
    benefits: ["Tesouraria e contabilidade integradas", "100% funcional offline", "Multi-moeda (AKZ, USD, EUR)", "Planos ilimitados de contas", "Relatórios para decisão"],
    liveUrl: "https://aequitas.cachiluvia.com",
    demoHref: wa("Olá, gostaria de saber mais sobre o Aequitas."),
  },
  {
    slug: "sigav-casi-camacupa",
    name: "SIGAV — CASI Camacupa",
    tag: "Sector público · Acção social",
    client: "Centro de Acção Social Integrado de Camacupa",
    year: "2025",
    img: shotCasi.url,
    imageSourceUrl: "https://casicamacupa.vercel.app",
    brand: { bg: "#f3ede4", fg: "#2a1d12", accent: "#ea6a1a" },
    desc: "Sistema Integrado de Gestão e Assistência ao Vulnerável para o CASI de Camacupa, no Bié: registo de beneficiários, apoios e relatórios.",
    stack: ["React", "Vercel", "Base de dados"],
    services: ["Sistema à medida", "UX/UI", "Formação"],
    problem: "Registos de beneficiários e apoios em papel, sem histórico nem relatórios para a direcção.",
    benefits: ["Cadastro de beneficiários vulneráveis", "Registo de apoios e atendimentos", "Acesso restrito por perfil", "Relatórios para a administração", "Histórico pesquisável"],
    liveUrl: "https://casicamacupa.vercel.app",
    demoHref: wa("Olá, gostaria de saber mais sobre o SIGAV."),
  },
  {
    slug: "ipcbook",
    name: "IPCbook",
    tag: "Educação · App de biblioteca",
    client: "Instituto Politécnico",
    year: "2025",
    img: shotIpc.url,
    imageSourceUrl: "https://ipcbook-landing-page.vercel.app",
    brand: { bg: "#23222e", fg: "#ffffff", accent: "#f47b20" },
    desc: "App moderna de biblioteca escolar: os estudantes encontram, reservam e gerem livros de forma simples, no telemóvel.",
    stack: ["Mobile", "PWA", "Sync"],
    services: ["App móvel", "Landing page", "UX/UI"],
    problem: "Biblioteca gerida à mão, sem catálogo digital nem controlo de empréstimos.",
    benefits: ["Catálogo com +5000 livros", "Reserva pelo telemóvel", "Funciona offline", "Histórico de empréstimos", "Avaliação 4.9/5 dos utilizadores"],
    liveUrl: "https://ipcbook-landing-page.vercel.app",
    demoHref: wa("Olá, gostaria de ver uma demonstração do IPCbook."),
  },
  {
    slug: "kutala",
    name: "Kutala Business Corporation",
    tag: "Identidade digital · Website",
    client: "Kutala Business Corporation",
    year: "2026",
    img: shotKutala.url,
    imageSourceUrl: "https://kutala.netlify.app",
    brand: { bg: "#13284d", fg: "#ffffff", accent: "#e3b23c" },
    desc: "Design e website do ecossistema empresarial Kutala: serviços, moda, catálogo e encomendas numa presença digital moderna.",
    stack: ["Web design", "Netlify", "WhatsApp"],
    services: ["Design", "Website", "Branding"],
    problem: "Grupo com várias áreas de negócio sem uma presença digital que as apresentasse de forma unificada.",
    benefits: ["Identidade visual premium", "Catálogo e encomendas", "Contacto directo por WhatsApp", "Totalmente responsivo", "Secções por área de negócio"],
    liveUrl: "https://kutala.netlify.app",
    demoHref: wa("Olá, gostaria de um website como o da Kutala."),
  },
  {
    slug: "fernanda-dezincourt",
    name: "Fernanda Dezincourt",
    tag: "Marca pessoal · Website",
    client: "Fernanda Dezincourt, professora",
    year: "2025",
    img: shotNanda.url,
    imageSourceUrl: "https://nandadezincourt.netlify.app",
    brand: { bg: "#2f5a3c", fg: "#ffffff", accent: "#f2c230" },
    desc: "Website de marca pessoal para uma professora de português para estrangeiros, com agendamento de aulas e CV.",
    stack: ["Web design", "Netlify"],
    services: ["Website", "Marca pessoal", "UX/UI"],
    problem: "Profissional independente sem um canal próprio para mostrar experiência e captar alunos.",
    benefits: ["Agendamento de aulas por WhatsApp", "Download do CV", "Secções de formação e experiência", "Design elegante e responsivo"],
    liveUrl: "https://nandadezincourt.netlify.app",
    demoHref: wa("Olá, gostaria de um website de marca pessoal."),
  },
];

export const cases = [
  {
    client: "Rede de lojas de retalho",
    sector: "Comércio",
    challenge: "Stock gerido em folhas de cálculo e roturas frequentes.",
    solution: "Sistema POS + inventário centralizado com alertas automáticos.",
    metrics: [
      ["-38%", "roturas de stock"],
      ["3x", "rapidez no fecho de caixa"],
    ],
  },
  {
    client: "Colégio privado",
    sector: "Educação",
    challenge: "Cobranças de propinas manuais e atrasos de informação.",
    solution: "Plataforma escolar com pagamentos, notificações e portal do encarregado.",
    metrics: [
      ["+27%", "cobranças em dia"],
      ["-60%", "tempo administrativo"],
    ],
  },
  {
    client: "PME de serviços",
    sector: "Gestão",
    challenge: "Falta de visibilidade sobre fluxo de caixa e tesouraria.",
    solution: "KwanzaFiscal + consultoria financeira mensal e dashboards.",
    metrics: [
      ["100%", "facturação digital"],
      ["15 dias", "para implementação"],
    ],
  },
];

export const steps = [
  ["Levantamento", "Compreendemos o contexto, desafios e resultados pretendidos."],
  ["Planeamento", "Definimos âmbito, recursos, prioridades e etapas."],
  ["Proposta", "Apresentamos a solução técnica e de negócio alinhada."],
  ["Execução", "Desenvolvemos com comunicação contínua e entregas parciais."],
  ["Entrega", "Testamos, corrigimos e entregamos o previsto."],
  ["Acompanhamento", "Suporte, manutenção, actualizações e evolução."],
];

export const values = [
  ["Integridade", "Responsabilidade, transparência e ética profissional."],
  ["Inovação", "Tecnologias e métodos que respondem aos desafios actuais."],
  ["Qualidade", "Excelência na execução de cada serviço."],
  ["Compromisso", "Foco nos objectivos definidos com o cliente."],
  ["Profissionalismo", "Competência técnica, organização e rigor."],
  ["Parceria", "Relações duradouras com clientes e parceiros."],
  ["Desenvolvimento", "Capacitação e modernização do tecido empresarial."],
];

export const sectors = [
  "Micro, pequenas e médias empresas",
  "Empreendedores e independentes",
  "Instituições públicas e privadas",
  "Escolas e universidades",
  "Comércio e serviços",
  "Hotelaria e imobiliário",
  "Organizações em modernização",
  "Particulares",
];

export const company = {
  name: "Cachilúvia Soluções",
  email: "suporte@cachiluvia.com",
  phone: "936 370 703",
  phoneHref: "tel:+244936370703",
  whatsappHref: "https://wa.me/244936370703",
  calendlyHref: "https://calendly.com/borgelevisberg",
  location: "Camacupa, Bié — Angola",
  address: "Rua Nacional 250, enfrente do CASI, Camacupa",
  hours: "Seg–Sex, 8h30–17h30",
  description:
    "Somos uma empresa angolana de tecnologia, gestão e serviços. Apoiamos empresas e instituições na criação de soluções digitais, na organização do negócio e na capacitação das suas equipas.",
};

export const landingServices = [
  {
    title: "Tecnologia e soluções digitais",
    description:
      "Criamos websites, aplicações e sistemas para simplificar o trabalho da sua empresa.",
    ids: ["software", "saas", "web", "design", "ia", "vibe"],
  },
  {
    title: "Suporte e equipamentos",
    description: "Cuidamos dos equipamentos, das redes e da segurança dos seus sistemas.",
    ids: ["cloud", "seguranca", "infra", "assistencia", "comercio"],
  },
  {
    title: "Gestão e consultoria",
    description:
      "Ajudamos a organizar processos, acompanhar as finanças e tomar decisões com mais clareza.",
    ids: ["consultoria", "gestao", "financas"],
  },
  {
    title: "Formação e comunicação",
    description:
      "Capacitamos a sua equipa e trabalhamos a identidade e a presença digital da sua marca.",
    ids: ["formacao", "marketing"],
  },
];

export type ProjectChapter = {
  label: string;
  title: string;
  body: string;
  points: string[];
  image?: { src: string; sourceUrl: string; caption: string };
};
export type ProjectStory = {
  promise: string;
  audience: string;
  approach: string;
  chapters: ProjectChapter[];
  flowTitle: string;
  flow: { title: string; detail: string }[];
  outcomes: { title: string; detail: string }[];
};

/** Editorial case studies describe capabilities, not unverified research or results. */
export const projectStories: Record<string, ProjectStory> = {
  kwanzafiscal: {
    promise: "Da venda à decisão, uma operação ligada.",
    audience: "Comércio, restauração e empresas de serviços em Angola.",
    approach: "A proposta do KwanzaFiscal é reunir as tarefas que acompanham uma venda: emitir documentos, acompanhar os artigos e conhecer a posição de caixa. Em vez de apresentar módulos isolados, o produto coloca a operação comercial no centro da experiência.",
    chapters: [
      { label: "Operação comercial", title: "Uma venda não termina no recibo.", image: { src: caseKwanzaOverview.url, sourceUrl: "https://kwanzafiscal.com", caption: "Apresentação pública do KwanzaFiscal e pré-visualização da operação comercial." }, body: "Facturação e ponto de venda fazem parte do mesmo trabalho. A ligação com stock e tesouraria permite acompanhar o que foi vendido e o que essa venda representa para o negócio, sem perder o contexto entre tarefas.", points: ["Facturação e POS", "Gestão de artigos e stock", "Acompanhamento de tesouraria"] },
      { label: "Visibilidade", title: "Ver o negócio para além do balcão.", image: { src: caseKwanzaModules.url, sourceUrl: "https://kwanzafiscal.com", caption: "Módulos apresentados no website: facturação, POS, stock e tesouraria." }, body: "Relatórios e gestão multi-empresa apoiam quem precisa de acompanhar diferentes operações. A informação deixa de estar limitada ao momento da venda e passa a servir a leitura do negócio.", points: ["Visão por empresa", "Relatórios exportáveis", "Dados comerciais reunidos"] },
      { label: "Contexto local", title: "Uma presença pensada para empresas angolanas.", body: "A apresentação do produto liga a linguagem comercial às necessidades de facturação em Angola. Uma demonstração permite avaliar os documentos, configurações e requisitos fiscais aplicáveis à actividade de cada empresa.", points: ["Facturação para o mercado angolano", "Apresentação clara dos módulos", "Avaliação dos requisitos em demonstração"] },
    ],
    flowTitle: "O percurso de uma operação comercial.",
    flow: [{ title: "Venda", detail: "Artigos e atendimento no POS." }, { title: "Documento", detail: "Registo e emissão de facturação." }, { title: "Operação", detail: "Stock e movimentos de tesouraria." }, { title: "Decisão", detail: "Relatórios para acompanhar o negócio." }],
    outcomes: [{ title: "Menos informação dispersa", detail: "Facturação, stock e tesouraria no mesmo contexto." }, { title: "Operação acompanhada", detail: "Do atendimento à leitura dos relatórios." }, { title: "Adequação ao negócio", detail: "Módulos a avaliar com a realidade de cada empresa." }],
  },
  vendora: {
    promise: "Vários canais. Uma operação de vendas.",
    audience: "Negócios que vendem pelo Facebook, Instagram, WhatsApp e website.",
    approach: "O Vendora propõe uma operação coordenada por IA, em vez de tarefas desligadas em cada canal. Um orquestrador distribui o trabalho por agentes especializados, com regras e permissões a delimitar as acções.",
    chapters: [
      { label: "Coordenação", title: "Um orquestrador, três especialidades.", body: "Marketing, vendas e análise têm responsabilidades diferentes. O desenho do Vendora separa essas especialidades e liga-as através de um orquestrador, para que a operação partilhe contexto sem confundir quem faz o quê.", points: ["Agente de marketing", "Agente de vendas", "Agente de análise"] },
      { label: "Canais", title: "A conversa muda de canal. O contexto não deve desaparecer.", body: "Facebook, Instagram, WhatsApp e website fazem parte da mesma proposta comercial. Uma base partilhada de clientes e encomendas sustenta o acompanhamento entre canais.", points: ["Contexto comercial partilhado", "Clientes e encomendas reunidos", "Coordenação entre canais"] },
      { label: "Controlo", title: "Automação com limites definidos.", body: "A autonomia dos agentes precisa de estar enquadrada por regras. O painel administrativo, as permissões e os indicadores fazem parte da proposta para acompanhar a actividade, em vez de entregar a operação a uma caixa negra.", points: ["Regras para as acções", "Permissões controladas", "Indicadores para acompanhamento"] },
    ],
    flowTitle: "A estrutura funcional do Vendora.",
    flow: [{ title: "Painel administrativo", detail: "Define regras e permissões." }, { title: "Orquestrador de IA", detail: "Coordena marketing, vendas e análise." }, { title: "Canais comerciais", detail: "Facebook, Instagram, WhatsApp e site." }, { title: "Base partilhada", detail: "Mantém clientes e encomendas no mesmo contexto." }],
    outcomes: [{ title: "Coordenação", detail: "Especialistas de IA com responsabilidades distintas." }, { title: "Continuidade", detail: "Uma base de informação para vários canais." }, { title: "Supervisão", detail: "Regras e permissões no centro da automação." }],
  },
  aequitas: {
    promise: "Clareza financeira, mesmo sem ligação.",
    audience: "Gestores que acompanham tesouraria e contabilidade em diferentes moedas.",
    approach: "O Aequitas reúne controlo financeiro, tesouraria e contabilidade numa proposta orientada à continuidade. O funcionamento offline e o suporte multi-moeda respondem a dois obstáculos concretos: ligação instável e operações em moedas diferentes.",
    chapters: [
      { label: "Continuidade", title: "A ligação à internet não deve ditar o ritmo do trabalho.", body: "A abordagem offline-first coloca a continuidade no centro do produto. O objectivo é permitir que o acompanhamento financeiro continue a fazer sentido quando a conectividade deixa de ser fiável.", points: ["Funcionamento offline", "Experiência PWA", "Continuidade do acompanhamento financeiro"] },
      { label: "Organização", title: "Contas e moedas, sem perder a visão de conjunto.", body: "O suporte a AKZ, USD e EUR e a organização por planos de contas permitem enquadrar movimentos em realidades financeiras distintas. A experiência procura manter a leitura compreensível para quem decide.", points: ["Suporte multi-moeda", "Organização por planos de contas", "Tesouraria e contabilidade"] },
      { label: "Decisão", title: "Uma posição financeira que se consegue ler.", body: "Registar movimentos é apenas uma parte do trabalho. A proposta liga a organização financeira a relatórios que ajudam a compreender a posição do negócio e a preparar decisões com mais contexto.", points: ["Controlo financeiro", "Relatórios para decisão", "Leitura da posição de tesouraria"] },
    ],
    flowTitle: "Da organização financeira à leitura do negócio.",
    flow: [{ title: "Organizar", detail: "Contas e moedas do negócio." }, { title: "Registar", detail: "Movimentos financeiros e de tesouraria." }, { title: "Acompanhar", detail: "Continuidade também offline." }, { title: "Interpretar", detail: "Relatórios para apoiar decisões." }],
    outcomes: [{ title: "Continuidade", detail: "Uma proposta que não depende sempre de ligação." }, { title: "Contexto multi-moeda", detail: "AKZ, USD e EUR na organização financeira." }, { title: "Informação legível", detail: "Tesouraria e contabilidade para apoiar a gestão." }],
  },
  "sigav-casi-camacupa": {
    promise: "Cada atendimento faz parte de uma história.",
    audience: "Equipas de acção social do CASI de Camacupa, no Bié.",
    approach: "O SIGAV organiza informação sobre beneficiários, atendimentos e apoios num contexto institucional. A prioridade é dar continuidade aos registos, respeitando o acesso restrito à informação de pessoas em situação de vulnerabilidade.",
    chapters: [
      { label: "Beneficiários", title: "Um registo que acompanha a pessoa.", body: "O cadastro e o histórico pesquisável permitem enquadrar cada atendimento na informação já existente. A proposta substitui a dispersão de registos por um acompanhamento organizado.", points: ["Cadastro de beneficiários", "Histórico pesquisável", "Contexto para os atendimentos"] },
      { label: "Acompanhamento", title: "Ligar os apoios ao atendimento que os originou.", body: "Registar apoios e atendimentos ajuda a conservar a memória do trabalho realizado. Para a equipa, essa organização oferece um contexto comum para acompanhar situações ao longo do tempo.", points: ["Registo de atendimentos", "Acompanhamento de apoios", "Continuidade da informação"] },
      { label: "Responsabilidade", title: "Informação institucional com acesso restrito.", body: "A página pública dá acesso à entrada do sistema, não aos registos dos beneficiários. A gestão por perfil e os relatórios para a administração enquadram o uso da informação no trabalho da instituição.", points: ["Acesso por perfil", "Relatórios para a administração", "Registos de beneficiários não expostos publicamente"] },
    ],
    flowTitle: "O percurso do acompanhamento social.",
    flow: [{ title: "Cadastro", detail: "Organização da informação do beneficiário." }, { title: "Atendimento", detail: "Registo da situação acompanhada." }, { title: "Apoio", detail: "Memória das intervenções realizadas." }, { title: "Relatório", detail: "Informação para a administração." }],
    outcomes: [{ title: "Memória institucional", detail: "Histórico organizado por beneficiário." }, { title: "Acompanhamento", detail: "Atendimentos e apoios no mesmo contexto." }, { title: "Acesso responsável", detail: "Informação enquadrada por perfis de utilização." }],
  },
  ipcbook: {
    promise: "A biblioteca mais próxima dos estudantes.",
    audience: "Estudantes e equipas de bibliotecas escolares.",
    approach: "O IPCbook aproxima o catálogo da rotina dos estudantes. Encontrar um livro, reservá-lo e acompanhar os empréstimos passam a fazer parte de uma experiência digital acessível pelo telemóvel.",
    chapters: [
      { label: "Descoberta", title: "O primeiro passo é encontrar o livro certo.", image: { src: caseIpcHero.url, sourceUrl: "https://ipcbook-landing-page.vercel.app", caption: "Apresentação pública do IPCbook com a pré-visualização móvel do produto." }, body: "Um catálogo digital permite explorar a biblioteca antes de chegar ao balcão. A apresentação do IPCbook coloca a descoberta dos livros no centro da proposta, com uma linguagem próxima do contexto escolar.", points: ["Catálogo digital", "Descoberta pelo telemóvel", "Biblioteca escolar acessível"] },
      { label: "Reserva", title: "Da pesquisa ao próximo empréstimo.", image: { src: caseIpcFeatures.url, sourceUrl: "https://ipcbook-landing-page.vercel.app", caption: "Recursos anunciados pelo IPCbook: pesquisa, QR e acompanhamento da biblioteca." }, body: "A reserva pelo telemóvel encurta o percurso entre encontrar um título e planear a sua utilização. O histórico de empréstimos mantém esse percurso ligado à actividade do estudante.", points: ["Reserva de livros", "Histórico de empréstimos", "Experiência orientada ao estudante"] },
      { label: "Acesso", title: "Uma experiência que acompanha a rotina escolar.", body: "A proposta mobile e o funcionamento offline ajudam a aproximar a biblioteca de contextos com conectividade irregular. A página de apresentação permite conhecer a experiência antes de pedir uma demonstração.", points: ["Experiência móvel", "Funcionamento offline", "Apresentação pública do produto"] },
    ],
    flowTitle: "Do catálogo à leitura.",
    flow: [{ title: "Explorar", detail: "Encontrar títulos no catálogo." }, { title: "Reservar", detail: "Escolher o próximo livro no telemóvel." }, { title: "Consultar", detail: "Acompanhar os empréstimos." }, { title: "Ler", detail: "Trazer a biblioteca para a rotina escolar." }],
    outcomes: [{ title: "Proximidade", detail: "Catálogo disponível para os estudantes." }, { title: "Percurso simples", detail: "Pesquisa e reserva na mesma experiência." }, { title: "Continuidade", detail: "Histórico para acompanhar os empréstimos." }],
  },
  kutala: {
    promise: "Várias áreas de negócio. Uma identidade.",
    audience: "Clientes e parceiros da Kutala Business Corporation.",
    approach: "O website da Kutala apresenta um ecossistema empresarial sem fragmentar a marca. Serviços, moda e catálogo convivem numa presença digital que liga a descoberta da empresa ao contacto comercial.",
    chapters: [
      { label: "Identidade", title: "Apresentar o grupo antes de apresentar a oferta.", image: { src: caseKutalaIntro.url, sourceUrl: "https://kutala.netlify.app", caption: "Apresentação institucional da Kutala no seu website." }, body: "Uma linguagem visual consistente ajuda a reconhecer a Kutala entre diferentes áreas de actividade. A organização da página cria uma leitura comum para serviços e produtos, sem tratar cada área como uma empresa desligada.", points: ["Identidade visual consistente", "Áreas de negócio organizadas", "Apresentação institucional"] },
      { label: "Oferta", title: "Dar espaço ao que o cliente procura.", image: { src: caseKutalaServices.url, sourceUrl: "https://kutala.netlify.app", caption: "Áreas de actividade e serviços apresentados pela Kutala." }, body: "As secções por área de negócio e o catálogo permitem explorar a oferta com contexto. A pessoa pode conhecer a empresa e depois aproximar-se do serviço ou produto que lhe interessa.", points: ["Secções por área", "Catálogo de produtos", "Percurso de descoberta da oferta"] },
      { label: "Contacto", title: "Da descoberta à conversa comercial.", body: "O contacto por WhatsApp liga o website ao canal de atendimento. A proposta mantém o caminho para encomendas e pedidos visível, também na consulta pelo telemóvel.", points: ["Contacto directo por WhatsApp", "Encomendas e pedidos", "Consulta em diferentes ecrãs"] },
    ],
    flowTitle: "Um percurso comercial sem fragmentar a marca.",
    flow: [{ title: "Conhecer", detail: "Identidade e apresentação do grupo." }, { title: "Explorar", detail: "Áreas de negócio e serviços." }, { title: "Escolher", detail: "Catálogo e oferta comercial." }, { title: "Conversar", detail: "Contacto e pedidos por WhatsApp." }],
    outcomes: [{ title: "Coerência", detail: "Uma marca para diferentes áreas de actividade." }, { title: "Oferta legível", detail: "Serviços e catálogo com espaço próprio." }, { title: "Contacto próximo", detail: "Um percurso directo para o atendimento." }],
  },
  "fernanda-dezincourt": {
    promise: "A experiência de uma professora, com voz própria.",
    audience: "Pessoas que procuram aprender português como língua estrangeira.",
    approach: "O website de Fernanda Dezincourt combina marca pessoal, percurso profissional e contacto. A experiência ajuda o potencial aluno a conhecer a professora antes de iniciar a conversa sobre as aulas.",
    chapters: [
      { label: "Marca pessoal", title: "Conhecer a pessoa antes de marcar a aula.", body: "A apresentação dá protagonismo à professora e à sua actividade. Em vez de uma oferta impessoal, o website cria um contexto para reconhecer quem vai acompanhar a aprendizagem.", points: ["Apresentação da professora", "Ensino de português para estrangeiros", "Identidade pessoal consistente"] },
      { label: "Credibilidade", title: "Um percurso profissional que pode ser consultado.", image: { src: caseNandaBio.url, sourceUrl: "https://nandadezincourt.netlify.app", caption: "Apresentação da professora e do seu percurso profissional." }, body: "As secções de formação e experiência e a possibilidade de consultar o CV dão contexto à escolha. A informação profissional apoia a confiança sem depender apenas de uma chamada comercial.", points: ["Formação e experiência", "CV para consulta", "Contexto profissional acessível"] },
      { label: "Aulas", title: "Transformar interesse numa conversa.", image: { src: caseNandaServices.url, sourceUrl: "https://nandadezincourt.netlify.app", caption: "Oferta de aulas e ligação ao agendamento no website de Fernanda Dezincourt." }, body: "O agendamento por WhatsApp aproxima o potencial aluno do contacto directo. O website mantém a apresentação e a acção ligadas, com uma experiência adequada à consulta pelo telemóvel.", points: ["Contacto directo", "Agendamento por WhatsApp", "Consulta em diferentes ecrãs"] },
    ],
    flowTitle: "Da primeira visita ao contacto para uma aula.",
    flow: [{ title: "Conhecer", detail: "Apresentação pessoal e actividade." }, { title: "Explorar", detail: "Formação e experiência profissional." }, { title: "Consultar", detail: "Mais contexto através do CV." }, { title: "Contactar", detail: "Conversar sobre aulas pelo WhatsApp." }],
    outcomes: [{ title: "Presença própria", detail: "Um espaço digital para a marca pessoal." }, { title: "Confiança com contexto", detail: "Percurso profissional antes do contacto." }, { title: "Acção directa", detail: "Uma ligação clara ao agendamento." }],
  },
};
