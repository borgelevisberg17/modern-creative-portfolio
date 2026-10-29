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
  img: string;
  desc: string;
  stack: string[];
  problem?: string;
  benefits?: string[];
  demoHref?: string;
};

export const projects: Project[] = [
  {
    slug: "kwanzafiscal",
    name: "KwanzaFiscal",
    tag: "Produto próprio · SaaS",
    img: kwanza,
    desc: "Plataforma de gestão empresarial com facturação, vendas, tesouraria e fluxo de caixa pensada para o contexto angolano.",
    stack: ["React", "Node", "PostgreSQL", "Cloud"],
    problem: "Gestão empresarial feita em folhas de cálculo, sem visibilidade financeira nem controlo de tesouraria.",
    benefits: [
      "Facturação digital integrada",
      "Controlo de tesouraria em tempo real",
      "Dashboard de indicadores financeiros",
      "Suporte multi-empresa",
      "Relatórios automáticos exportáveis",
    ],
    demoHref: "https://wa.me/244936370703?text=Ol%C3%A1%2C+gostaria+de+ver+uma+demonstra%C3%A7%C3%A3o+do+KwanzaFiscal.",
  },
  {
    slug: "ipcbooks",
    name: "IPCBooks",
    tag: "Produto próprio · Offline-first",
    img: ipc,
    desc: "Sistema de gestão de biblioteca com armazenamento local e funcionamento offline para livros e utilizadores.",
    stack: ["PWA", "IndexedDB", "Sync"],
    problem: "Gestão de biblioteca 100% manual, sem sistema, sem histórico fiável de empréstimos.",
    benefits: [
      "Catálogo digital de livros e recursos",
      "Pesquisa rápida por título, autor ou categoria",
      "Funcionamento offline sem dependência de internet",
      "Histórico completo de empréstimos",
      "Relatórios de utilização da biblioteca",
    ],
    demoHref: "https://wa.me/244936370703?text=Ol%C3%A1%2C+gostaria+de+ver+uma+demonstra%C3%A7%C3%A3o+do+IPCBooks.",
  },
  {
    slug: "escola",
    name: "Gestão Escolar",
    tag: "Educação",
    img: escola,
    desc: "Registo de estudantes, pagamentos de propinas, gestão académica e calendário para instituições de ensino.",
    stack: ["Web", "Mobile", "Pagamentos"],
    problem: "Cobranças de propinas manuais, registos em papel e falta de comunicação com encarregados.",
    benefits: [
      "Registo e gestão de estudantes",
      "Cobranças de propinas automatizadas",
      "Portal do encarregado de educação",
      "Calendário académico integrado",
      "Relatórios financeiros e académicos",
    ],
    demoHref: "https://wa.me/244936370703?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+o+Sistema+de+Gest%C3%A3o+Escolar.",
  },
  {
    slug: "hotel",
    name: "Reservas & Alojamento",
    tag: "Hotelaria e imobiliário",
    img: hotel,
    desc: "Gestão de reservas, quartos, imóveis, arrendamentos, clientes e pagamentos num único painel.",
    stack: ["SaaS", "Calendário", "Relatórios"],
    problem: "Reservas geridas por telefone e caderno, sem visibilidade sobre disponibilidade ou pagamentos.",
    benefits: [
      "Painel de reservas e disponibilidade em tempo real",
      "Gestão de quartos, imóveis e arrendamentos",
      "Histórico de clientes e pagamentos",
      "Calendário visual integrado",
      "Relatórios de ocupação e receita",
    ],
    demoHref: "https://wa.me/244936370703?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+o+sistema+de+Reservas+e+Alojamento.",
  },
  {
    slug: "retail",
    name: "POS & Stock",
    tag: "Comércio",
    img: retail,
    desc: "Ponto de venda, gestão de stock, clientes e fornecedores para lojas e retalho.",
    stack: ["POS", "Inventário", "Facturação"],
    problem: "Vendas registadas manualmente, stock sem controlo e roturas frequentes.",
    benefits: [
      "Ponto de venda rápido e intuitivo",
      "Controlo de stock com alertas automáticos",
      "Gestão de clientes e fornecedores",
      "Facturação e emissão de recibos",
      "Relatórios de vendas e inventário",
    ],
    demoHref: "https://wa.me/244936370703?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+o+sistema+POS+%26+Stock.",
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
