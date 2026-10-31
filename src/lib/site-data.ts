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
