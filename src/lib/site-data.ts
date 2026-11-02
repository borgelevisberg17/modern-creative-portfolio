const projectImage = (name: string) => `/project-images/${name}`;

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
    price: "1 500 000",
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
    price: "4 500 000",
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
    price: "180 000",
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
    price: "350 000",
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
    price: "900 000",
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
    price: "450 000",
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
    price: "25 000",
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
    price: "600 000",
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
    price: "85 000",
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
    price: "25 000",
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
    price: "250 000",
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
    price: "120 000",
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
    price: "45 000",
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
    price: "250 000",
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
    price: "10 000",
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
    price: "95 000",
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
    price: "450 000",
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
  /** Official public page or source for the local project preview. */
  imageSourceUrl?: string;
  /** Accessible description of the actual local screenshot or photograph. */
  imageAlt?: string;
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
    img: projectImage("kwanzafiscal.jpg"),
    imageSourceUrl: "https://kwanzafiscal.com/",
    imageAlt: "Captura da página oficial do KwanzaFiscal.",
    brand: { bg: "#0b1f4d", fg: "#ffffff", accent: "#60b4ff" },
    desc: "Plataforma modular de facturação e gestão empresarial; o site apresenta módulos de POS, stock, tesouraria e relatórios para o mercado angolano.",
    stack: ["React", "Node", "PostgreSQL", "Cloud"],
    services: ["Produto SaaS", "UX/UI", "Desenvolvimento"],
    problem: "A proposta reúne facturação e operações de gestão que podem estar distribuídas por ferramentas diferentes.",
    benefits: ["Documentos e séries de facturação", "POS e operações de venda", "Gestão de artigos e stock", "Módulos de compras e tesouraria", "SAF-T (AO); validação ou homologação externa não presumida"],
    liveUrl: "https://kwanzafiscal.com",
    demoHref: wa("Olá, gostaria de ver uma demonstração do KwanzaFiscal."),
  },
  {
    slug: "vendora",
    name: "Vendora",
    tag: "Produto próprio · Vendas com IA",
    client: "Produto Cachilúvia",
    year: "2026",
    img: projectImage("vendora.jpg"),
    imageAlt: "Captura local existente da página do Vendora, preservada no projecto.",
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
    img: projectImage("aequitas.jpg"),
    imageSourceUrl: "https://aequitas.cachiluvia.com/auth",
    imageAlt: "Captura da página pública de autenticação do Aequitas.",
    brand: { bg: "#14110d", fg: "#ffffff", accent: "#e0a54a" },
    desc: "Produto de gestão financeira, tesouraria e contabilidade; o site anuncia funcionamento offline e suporte multi-moeda.",
    stack: ["PWA", "Offline-first", "Multi-moeda"],
    services: ["Produto SaaS", "UX/UI", "Desenvolvimento"],
    problem: "A página pública posiciona o Aequitas para gestão financeira, tesouraria e contabilidade; o painel operacional requer autenticação.",
    benefits: ["Controlo financeiro e tesouraria", "Funcionamento offline anunciado", "Suporte multi-moeda anunciado", "Planos ilimitados anunciados", "Painel interno não verificável publicamente"],
    liveUrl: "https://aequitas.cachiluvia.com",
    demoHref: wa("Olá, gostaria de saber mais sobre o Aequitas."),
  },
  {
    slug: "sigav-casi-camacupa",
    name: "SIGAV — CASI Camacupa",
    tag: "Sector público · Acção social",
    client: "Centro de Acção Social Integrado de Camacupa",
    year: "2025",
    img: projectImage("sigav-casi-camacupa.jpg"),
    imageSourceUrl: "https://casicamacupa.vercel.app/login",
    imageAlt: "Captura da página pública de autenticação do SIGAV.",
    brand: { bg: "#f3ede4", fg: "#2a1d12", accent: "#ea6a1a" },
    desc: "Sistema do CASI Camacupa. O site público apresenta o acesso autenticado de operadores e um acervo de legislação; os módulos internos não são públicos.",
    stack: ["React", "Vercel", "Base de dados"],
    services: ["Sistema à medida", "UX/UI", "Formação"],
    problem: "A página pública disponibiliza um login de operador e um acervo legal, mantendo os módulos internos fora do acesso público.",
    benefits: ["Autenticação de operadores", "Acervo público de legislação", "Sistema de gestão social descrito pela Cachilúvia", "Dados internos não expostos publicamente"],
    liveUrl: "https://casicamacupa.vercel.app",
    demoHref: wa("Olá, gostaria de saber mais sobre o SIGAV."),
  },
  {
    slug: "ipcbook",
    name: "IPCbook",
    tag: "Educação · App de biblioteca",
    client: "Instituto Politécnico",
    year: "2025",
    img: projectImage("ipcbook.jpg"),
    imageSourceUrl: "https://ipcbook-landing-page.vercel.app/",
    imageAlt: "Captura da página oficial de apresentação do IPCbook.",
    brand: { bg: "#23222e", fg: "#ffffff", accent: "#f47b20" },
    desc: "Aplicação de biblioteca escolar. O site apresenta pesquisa de livros, leitura de QR codes, lembretes de devolução, lista de desejos e acompanhamento de leitura.",
    stack: ["Mobile", "PWA", "Sync"],
    services: ["App móvel", "Landing page", "UX/UI"],
    problem: "A proposta do IPCbook concentra pesquisa, códigos QR e recursos de leitura numa aplicação para bibliotecas escolares.",
    benefits: ["Pesquisa de livros", "Leitura de QR codes", "Lembretes", "Lista de desejos e recomendações", "Acompanhamento de leitura"],
    liveUrl: "https://ipcbook-landing-page.vercel.app",
    demoHref: wa("Olá, gostaria de ver uma demonstração do IPCbook."),
  },
  {
    slug: "kutala",
    name: "Kutala Business Corporation",
    tag: "Identidade digital · Website",
    client: "Kutala Business Corporation",
    year: "2026",
    img: projectImage("kutala.jpg"),
    imageSourceUrl: "https://kutala.netlify.app/",
    imageAlt: "Captura da homepage oficial da Kutala Business Corporation.",
    brand: { bg: "#13284d", fg: "#ffffff", accent: "#e3b23c" },
    desc: "Website do ecossistema Kutala, que apresenta vestuário, calçado, serviços digitais, importação e pedidos por WhatsApp.",
    stack: ["Web design", "Netlify", "WhatsApp"],
    services: ["Design", "Website", "Branding"],
    problem: "A homepage reúne a apresentação empresarial, produtos, serviços e contactos comerciais numa presença pública.",
    benefits: ["Vestuário e calçado anunciados", "Marketing digital", "Cartões virtuais e importação anunciados", "Pedidos por WhatsApp", "Contactos e localização publicados"],
    liveUrl: "https://kutala.netlify.app",
    demoHref: wa("Olá, gostaria de um website como o da Kutala."),
  },
  {
    slug: "fernanda-dezincourt",
    name: "Fernanda Dezincourt",
    tag: "Marca pessoal · Website",
    client: "Fernanda Dezincourt, professora",
    year: "2025",
    img: projectImage("fernanda-portrait.jpg"),
    imageSourceUrl: "https://nandadezincourt.netlify.app/",
    imageAlt: "Retrato de Fernanda Dezincourt publicado no website oficial.",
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
      {
        label: "Operação comercial",
        title: "Uma venda não termina no recibo.",
        image: {
          src: projectImage("kwanzafiscal-faturacao.jpg"),
          sourceUrl: "https://www.kwanzafiscal.com/produtos/faturacao",
          caption: "Página oficial de apresentação da facturação do KwanzaFiscal.",
        },
        body: "O site apresenta documentos e séries de facturação como parte de uma plataforma modular para operações comerciais em Angola.",
        points: ["Documentos de facturação", "Séries sequenciais", "SAF-T (AO) anunciado pelo fornecedor"],
      },
      {
        label: "Gestão de stock",
        title: "Artigos, armazéns e movimentos no mesmo contexto.",
        image: {
          src: projectImage("kwanzafiscal-stock.jpg"),
          sourceUrl: "https://www.kwanzafiscal.com/produtos/stock",
          caption: "Página oficial de apresentação do módulo de stock.",
        },
        body: "A página de produto descreve artigos com variantes, lotes e validades, bem como a gestão de vários armazéns. A ligação com compras e vendas é apresentada como parte do fluxo do produto.",
        points: ["Variantes e lotes", "Vários armazéns", "Movimentos ligados às operações comerciais"],
      },
      {
        label: "Enquadramento local",
        title: "Informação fiscal sem promessas de certificação.",
        body: "O website descreve preparação técnica relacionada com SAF-T (AO). A apresentação não equivale a certificação, homologação ou confirmação de submissão perante a AGT; esses requisitos devem ser validados com as entidades competentes.",
        points: ["Contexto fiscal angolano", "SAF-T (AO) descrito no site", "Validação externa não presumida"],
      },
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
    promise: "Gestão financeira com continuidade anunciada pelo produto.",
    audience: "Gestores que acompanham tesouraria e contabilidade em diferentes moedas.",
    approach: "A página oficial apresenta controlo financeiro, tesouraria e contabilidade, anuncia funcionamento offline e suporte multi-moeda. A interface pública observável é de autenticação; os módulos internos não foram verificados sem credenciais.",
    chapters: [
      { label: "Continuidade", title: "Funcionamento offline anunciado pelo produto.", body: "O site do Aequitas anuncia operação offline. Como a área pública disponível é a página de autenticação, esta funcionalidade não pôde ser testada no painel interno.", points: ["Funcionamento offline anunciado", "Página de acesso protegida", "Validação do painel requer credenciais"] },
      { label: "Organização", title: "Suporte multi-moeda, segundo o site.", body: "A página apresenta suporte multi-moeda e planos ilimitados de contas. Não especifica publicamente todas as moedas suportadas, por isso esta ficha não enumera códigos que não estejam visíveis.", points: ["Suporte multi-moeda anunciado", "Planos ilimitados anunciados", "Sem lista pública completa de moedas"] },
      { label: "Acesso", title: "Uma fronteira clara entre informação pública e privada.", body: "A página observável permite conhecer a proposta e chegar ao login. Os dados financeiros e os fluxos do painel não são expostos na área pública.", points: ["Página oficial consultável", "Autenticação para a área interna", "Dados privados não reproduzidos no portfólio"] },
    ],
    flowTitle: "Conhecer a proposta pública do Aequitas.",
    flow: [{ title: "Consultar", detail: "Gestão financeira, tesouraria e contabilidade." }, { title: "Conhecer", detail: "Funcionamento offline e multi-moeda anunciados." }, { title: "Autenticar", detail: "Acesso à interface interna." }],
    outcomes: [{ title: "Escopo público", detail: "Proposta financeira e página de autenticação." }, { title: "Alegações atribuídas", detail: "Características descritas como anúncios do site." }, { title: "Sem dados simulados", detail: "Nenhum dashboard financeiro foi inventado." }],
  },
  "sigav-casi-camacupa": {
    promise: "Acesso institucional e informação pública num só contexto.",
    audience: "Equipas de acção social do CASI de Camacupa, no Bié.",
    approach: "O site confirma uma entrada autenticada para operadores e uma área pública de legislação. O portfólio da Cachilúvia descreve o SIGAV como sistema de gestão social; os registos e módulos internos exigem credenciais e não puderam ser verificados publicamente.",
    chapters: [
      { label: "Acesso", title: "Uma área de autenticação para operadores.", body: "A página de entrada apresenta o SIGAV como sistema de gestão de acção social e restringe o acesso operacional a utilizadores autorizados.", points: ["Página pública de autenticação", "Acesso operacional reservado", "Sem exposição de registos pessoais"] },
      { label: "Informação legal", title: "Legislação consultável a partir do site.", image: { src: projectImage("sigav-leis.jpg"), sourceUrl: "https://casicamacupa.vercel.app/leis", caption: "Página pública de legislação do SIGAV." }, body: "A área pública disponibiliza um acervo de diplomas legais para consulta, separado dos módulos que requerem autenticação.", points: ["Acervo público de legislação", "Consulta de diplomas", "Área separada do acesso operacional"] },
      { label: "Contexto local", title: "Uma plataforma ligada ao CASI Camacupa.", image: { src: projectImage("sigav-casi-building.jpg"), sourceUrl: "https://casicamacupa.vercel.app/", caption: "Fotografia institucional publicada no site do CASI Camacupa." }, body: "O site identifica o Centro de Acção Social Integrado de Camacupa, no Bié. As funções internas de acompanhamento social são descritas no portfólio da Cachilúvia, mas não são observáveis sem credenciais.", points: ["Identificação pública da instituição", "Contexto local: Camacupa, Bié", "Funções internas não presumidas"] },
    ],
    flowTitle: "Do acesso operacional à consulta pública.",
    flow: [{ title: "Autenticar", detail: "Entrada reservada a operadores." }, { title: "Consultar", detail: "Acervo público de legislação." }, { title: "Acompanhar", detail: "Módulos internos requerem credenciais." }],
    outcomes: [{ title: "Acesso separado", detail: "Autenticação para a área operacional." }, { title: "Informação pública", detail: "Legislação disponível para consulta." }, { title: "Escopo transparente", detail: "Dados internos não são apresentados como verificados." }],
  },
  ipcbook: {
    promise: "A biblioteca mais próxima dos estudantes.",
    audience: "Estudantes e equipas de bibliotecas escolares.",
    approach: "O site apresenta o IPCbook como uma aplicação de biblioteca escolar, com pesquisa, leitura de QR codes, lembretes, listas de desejos, recomendações e acompanhamento da leitura.",
    chapters: [
      { label: "Descoberta", title: "Encontrar o próximo livro para ler.", body: "A página oficial apresenta a pesquisa de livros e a utilização de códigos QR como parte da experiência móvel do IPCbook.", points: ["Pesquisa de livros", "Leitura de QR codes", "Experiência apresentada para dispositivos móveis"] },
      { label: "Leitura", title: "Um catálogo visual no ecrã do estudante.", image: { src: projectImage("ipcbook-screen-2.png"), sourceUrl: "https://ipcbook-landing-page.vercel.app/", caption: "Captura da aplicação IPCbook publicada no site oficial." }, body: "A captura publicada mostra categorias de livros e títulos apresentados em formato digital, uma vista concreta da experiência que o site promove para bibliotecas escolares.", points: ["Categorias de livros", "Capas e títulos apresentados no app", "Captura fornecida pelo próprio projecto"] },
      { label: "Continuidade", title: "Acompanhar hábitos de leitura.", body: "O site também anuncia lembretes, lista de desejos, recomendações e acompanhamento de leitura. Não foram acrescentadas métricas de utilizadores ou resultados que não estejam confirmados.", points: ["Lembretes", "Lista de desejos e recomendações", "Progresso de leitura"] },
    ],
    flowTitle: "Do catálogo à leitura.",
    flow: [{ title: "Descobrir", detail: "Pesquisar livros e ler códigos QR." }, { title: "Guardar", detail: "Organizar títulos numa lista de desejos." }, { title: "Ler", detail: "Acompanhar o percurso de leitura." }],
    outcomes: [{ title: "Proximidade", detail: "Catálogo disponível para os estudantes." }, { title: "Percurso simples", detail: "Pesquisa, QR codes e leitura na mesma experiência móvel." }, { title: "Continuidade", detail: "Lembretes e acompanhamento de leitura apresentados pelo site." }],
  },
  kutala: {
    promise: "Várias áreas de negócio. Uma identidade.",
    audience: "Clientes e parceiros da Kutala Business Corporation.",
    approach: "O website da Kutala apresenta um ecossistema empresarial sem fragmentar a marca. Serviços, moda e catálogo convivem numa presença digital que liga a descoberta da empresa ao contacto comercial.",
    chapters: [
      { label: "Identidade", title: "Apresentar o grupo e as suas áreas.", body: "A homepage apresenta a Kutala Business Corporation e reúne diferentes áreas de actividade numa única presença digital.", points: ["Apresentação da empresa", "Áreas de actividade organizadas", "Website público da Kutala"] },
      { label: "Oferta", title: "Serviços e produtos com contexto.", body: "O site descreve vestuário e calçado, marketing digital, cartões virtuais e importação. Estas são categorias publicadas pela própria empresa, não resultados verificados independentemente.", points: ["Vestuário e calçado", "Serviços digitais anunciados", "Importação e catálogo apresentados no site"] },
      { label: "Contacto", title: "Um caminho directo para pedidos.", body: "A página encaminha contactos e encomendas para o WhatsApp e publica informação de localização e contacto comercial.", points: ["Contacto por WhatsApp", "Pedidos comerciais", "Contactos publicados no site"] },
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
      { label: "Credibilidade", title: "Um percurso profissional que pode ser consultado.", image: { src: projectImage("fernanda-profile.jpg"), sourceUrl: "https://nandadezincourt.netlify.app/", caption: "Fotografia de Fernanda publicada na secção Sobre do site oficial." }, body: "O website apresenta a professora e disponibiliza contexto sobre a sua formação e experiência, além da possibilidade de consultar o CV.", points: ["Formação e experiência", "CV para consulta", "Fotografia publicada na página"] },
      { label: "Aulas", title: "Transformar interesse numa conversa.", image: { src: projectImage("fernanda-portrait.jpg"), sourceUrl: "https://nandadezincourt.netlify.app/", caption: "Retrato publicado na homepage de Fernanda Dezincourt." }, body: "A página liga a apresentação profissional à informação de contacto e ao agendamento por WhatsApp, para que o potencial aluno possa iniciar uma conversa sobre as aulas.", points: ["Contacto directo", "Agendamento por WhatsApp anunciado no site", "Apresentação da professora"] },
    ],
    flowTitle: "Da primeira visita ao contacto para uma aula.",
    flow: [{ title: "Conhecer", detail: "Apresentação pessoal e actividade." }, { title: "Explorar", detail: "Formação e experiência profissional." }, { title: "Consultar", detail: "Mais contexto através do CV." }, { title: "Contactar", detail: "Conversar sobre aulas pelo WhatsApp." }],
    outcomes: [{ title: "Presença própria", detail: "Um espaço digital para a marca pessoal." }, { title: "Confiança com contexto", detail: "Percurso profissional antes do contacto." }, { title: "Acção directa", detail: "Uma ligação clara ao agendamento." }],
  },
};

/** Como cada serviço funciona: público, etapas, entregáveis, prazo e o que influencia o preço. */
export type ServiceDetail = {
  idealFor: string[];
  steps: [string, string][];
  deliverables: string[];
  timeline: string;
  priceFactors: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  software: {
    idealFor: ["Empresas com processos manuais em Excel ou papel", "Negócios que precisam de stock, vendas e facturação integrados", "Instituições com sistemas antigos a modernizar"],
    steps: [["Levantamento", "Reunimos com a equipa para mapear processos, utilizadores e relatórios necessários."], ["Protótipo", "Desenhamos os ecrãs principais e validamos consigo antes de programar."], ["Desenvolvimento", "Construímos em ciclos curtos, com demonstrações a cada duas semanas."], ["Testes e formação", "Testamos com dados reais e formamos os utilizadores."], ["Lançamento e suporte", "Colocamos em produção e acompanhamos os primeiros meses."]],
    deliverables: ["Sistema web e/ou app pronto a usar", "Painel de administração e permissões", "Manual de utilização", "Código-fonte e documentação técnica", "30 dias de garantia correctiva"],
    timeline: "6 a 16 semanas",
    priceFactors: ["Número de módulos e perfis de utilizador", "Integrações (AGT, bancos, Multicaixa, ERPs)", "App mobile adicional", "Migração de dados existentes"],
  },
  saas: {
    idealFor: ["Empreendedores que querem vender software por subscrição", "Empresas que querem transformar um processo interno em produto"],
    steps: [["Modelo de negócio", "Definimos planos, preços e o que cada cliente pode fazer."], ["Arquitectura", "Desenhamos a estrutura multi-empresa, segura e escalável."], ["MVP", "Lançamos uma primeira versão vendável com as funções essenciais."], ["Pagamentos e onboarding", "Integramos cobranças e o registo automático de clientes."], ["Evolução", "Medimos o uso e priorizamos as próximas funcionalidades."]],
    deliverables: ["Plataforma multi-empresa online", "Gestão de planos e subscrições", "Painel do dono da plataforma", "Infra-estrutura cloud configurada"],
    timeline: "3 a 6 meses",
    priceFactors: ["Complexidade das regras de negócio", "Métodos de pagamento", "Número de integrações", "Requisitos de escala e disponibilidade"],
  },
  web: {
    idealFor: ["Pequenos negócios sem presença online", "Empresas com site antigo ou lento", "Campanhas e lançamentos de produto"],
    steps: [["Briefing", "Recolhemos objectivos, textos, imagens e referências da sua marca."], ["Estrutura e design", "Propomos páginas e visual; ajusta até ficar como quer."], ["Construção", "Desenvolvemos o site rápido, adaptado a telemóvel e com WhatsApp."], ["SEO e publicação", "Configuramos domínio, SSL, Google e publicamos."]],
    deliverables: ["Site responsivo publicado", "Botão de WhatsApp e formulário de contacto", "SEO inicial e Google Search Console", "Formação para editar conteúdos"],
    timeline: "1 a 4 semanas",
    priceFactors: ["Número de páginas", "Painel para editar conteúdos", "Loja online ou pagamentos", "Produção de textos e fotografias"],
  },
  design: {
    idealFor: ["Startups a preparar um produto digital", "Empresas com sistemas difíceis de usar"],
    steps: [["Pesquisa", "Entrevistamos utilizadores e analisamos o produto actual."], ["Wireframes", "Organizamos a informação e os fluxos principais."], ["Design visual", "Criamos o visual final alinhado à marca."], ["Protótipo e testes", "Testamos um protótipo clicável com utilizadores reais."]],
    deliverables: ["Ficheiros de design (Figma)", "Protótipo interactivo", "Design system com componentes", "Relatório de usabilidade"],
    timeline: "2 a 6 semanas",
    priceFactors: ["Número de ecrãs", "Web, mobile ou ambos", "Testes com utilizadores", "Criação de identidade visual"],
  },
  ia: {
    idealFor: ["Equipas com tarefas repetitivas (atendimento, relatórios, triagem)", "Empresas com dados dispersos que precisam de indicadores"],
    steps: [["Diagnóstico", "Identificamos os processos onde a automação poupa mais tempo."], ["Prova de conceito", "Testamos a solução com uma amostra dos seus dados."], ["Implementação", "Integramos o assistente ou automação nos seus canais e sistemas."], ["Monitorização", "Acompanhamos resultados e afinamos as respostas."]],
    deliverables: ["Assistente ou automação em funcionamento", "Painel de indicadores (BI)", "Regras e limites de uso documentados", "Formação da equipa"],
    timeline: "3 a 8 semanas",
    priceFactors: ["Volume de mensagens ou dados", "Canais (WhatsApp, site, e-mail)", "Integração com sistemas existentes", "Custos mensais do modelo de IA"],
  },
  vibe: {
    idealFor: ["Quem quer validar uma ideia rapidamente", "Empresas que precisam de uma ferramenta interna em poucos dias"],
    steps: [["Ideia em uma reunião", "Definimos o problema e as 3 a 5 funções essenciais."], ["Construção acelerada com IA", "Geramos e revemos a aplicação em dias, não meses."], ["Validação", "Testa com clientes reais e recolhemos feedback."], ["Próximos passos", "Decidimos se evolui para um produto completo."]],
    deliverables: ["MVP funcional publicado", "Base de dados e login", "Revisão técnica e de segurança", "Plano de evolução"],
    timeline: "1 a 3 semanas",
    priceFactors: ["Número de funcionalidades", "Integrações externas", "Necessidade de app mobile"],
  },
  cloud: {
    idealFor: ["Empresas com servidores locais instáveis", "Sistemas que precisam de backups e disponibilidade"],
    steps: [["Avaliação", "Analisamos o que corre hoje e onde."], ["Migração", "Movemos sistemas e dados para a cloud sem parar o negócio."], ["Gestão mensal", "Monitorizamos, actualizamos e fazemos backups."]],
    deliverables: ["Alojamento configurado e seguro", "Backups automáticos", "Monitorização e alertas", "Relatório mensal"],
    timeline: "Activação em 3 a 10 dias; serviço mensal",
    priceFactors: ["Recursos de servidor necessários", "Frequência de backups", "Horário de suporte"],
  },
  seguranca: {
    idealFor: ["Empresas que guardam dados de clientes", "Organizações que sofreram incidentes ou auditorias"],
    steps: [["Âmbito", "Definimos sistemas, redes e aplicações a analisar."], ["Análise", "Testamos vulnerabilidades e configurações."], ["Relatório", "Explicamos os riscos por prioridade, em linguagem clara."], ["Correcção", "Apoiamos a resolução e verificamos de novo."]],
    deliverables: ["Relatório de vulnerabilidades", "Plano de correcção priorizado", "Sessão de sensibilização da equipa"],
    timeline: "1 a 3 semanas",
    priceFactors: ["Número de sistemas e utilizadores", "Testes de intrusão", "Política de segurança documentada"],
  },
  infra: {
    idealFor: ["Escritórios com rede lenta ou instável", "Novas instalações que precisam de rede e equipamentos"],
    steps: [["Visita técnica", "Avaliamos o espaço, equipamentos e necessidades."], ["Proposta", "Indicamos equipamentos e custos."], ["Instalação", "Montamos rede, Wi-Fi, servidores e câmaras."], ["Manutenção mensal", "Prevenimos falhas e resolvemos avarias."]],
    deliverables: ["Rede documentada e etiquetada", "Equipamentos configurados", "Plano de manutenção preventiva"],
    timeline: "Instalação em 1 a 3 semanas; serviço mensal",
    priceFactors: ["Número de postos e locais", "Equipamentos a adquirir", "Tempo de resposta acordado"],
  },
  consultoria: {
    idealFor: ["Empresas a planear investimentos em tecnologia", "Gestores que precisam de uma segunda opinião técnica"],
    steps: [["Conversa inicial", "Percebemos a decisão que precisa de tomar."], ["Análise", "Estudamos opções, custos e riscos."], ["Recomendação", "Entregamos um parecer claro e accionável."]],
    deliverables: ["Parecer escrito", "Roteiro de implementação", "Estimativa de custos"],
    timeline: "Por hora, conforme necessidade",
    priceFactors: ["Número de horas", "Deslocações", "Profundidade do estudo"],
  },
  gestao: {
    idealFor: ["PMEs em crescimento sem processos definidos", "Empresas que querem melhorar resultados"],
    steps: [["Diagnóstico", "Analisamos organização, processos e indicadores."], ["Plano", "Definimos metas, responsáveis e prazos."], ["Acompanhamento mensal", "Reunimos regularmente para medir e corrigir."]],
    deliverables: ["Diagnóstico organizacional", "Plano de acção", "Painel de indicadores mensal"],
    timeline: "Mínimo de 3 meses recomendado",
    priceFactors: ["Dimensão da empresa", "Número de áreas acompanhadas", "Frequência das reuniões"],
  },
  financas: {
    idealFor: ["Empresas sem controlo de tesouraria", "Negócios que precisam de relatórios para bancos ou sócios"],
    steps: [["Organização", "Estruturamos contas, categorias e documentos."], ["Controlo mensal", "Acompanhamos receitas, despesas e tesouraria."], ["Relatório", "Entregamos indicadores e recomendações."]],
    deliverables: ["Mapa de tesouraria", "Relatório financeiro mensal", "Orçamento anual"],
    timeline: "Serviço mensal",
    priceFactors: ["Volume de movimentos", "Número de empresas ou contas", "Relatórios adicionais"],
  },
  formacao: {
    idealFor: ["Equipas que vão usar um novo sistema", "Empresas que querem desenvolver competências digitais"],
    steps: [["Necessidades", "Avaliamos o nível da equipa e objectivos."], ["Programa", "Adaptamos conteúdos à realidade da empresa."], ["Formação", "Sessões práticas, presenciais ou online."], ["Avaliação", "Medimos a aprendizagem e emitimos certificados."]],
    deliverables: ["Programa e materiais", "Certificados de participação", "Relatório de avaliação"],
    timeline: "1 dia a 4 semanas",
    priceFactors: ["Número de participantes", "Duração e local", "Materiais personalizados"],
  },
  marketing: {
    idealFor: ["Marcas novas ou a renovar a imagem", "Negócios que querem vender mais nas redes sociais"],
    steps: [["Estratégia", "Definimos público, mensagem e canais."], ["Identidade e conteúdos", "Criamos visual, publicações e campanhas."], ["Campanhas", "Publicamos e gerimos anúncios com orçamento controlado."], ["Resultados", "Relatório com alcance, contactos e próximos passos."]],
    deliverables: ["Identidade visual ou guia de marca", "Calendário de conteúdos", "Campanhas configuradas", "Relatório de resultados"],
    timeline: "2 a 6 semanas para arrancar",
    priceFactors: ["Número de redes e publicações", "Orçamento de anúncios (à parte)", "Produção de fotografia e vídeo"],
  },
  assistencia: {
    idealFor: ["Escritórios com avarias em computadores ou impressoras", "Pequenas empresas sem técnico interno"],
    steps: [["Pedido", "Contacta-nos por WhatsApp ou telefone."], ["Diagnóstico", "Resolvemos remotamente ou deslocamo-nos."], ["Reparação", "Informamos o custo antes de substituir peças."]],
    deliverables: ["Equipamento reparado e testado", "Relatório da intervenção"],
    timeline: "Resposta em 24 horas úteis",
    priceFactors: ["Horas de trabalho", "Peças substituídas", "Deslocação"],
  },
  comercio: {
    idealFor: ["Empresas que precisam de equipamentos ou licenças", "Projectos que combinam fornecimento e instalação"],
    steps: [["Pedido", "Envia a lista do que precisa."], ["Cotação", "Comparamos fornecedores e apresentamos proposta."], ["Entrega", "Entregamos e, se necessário, instalamos."]],
    deliverables: ["Cotação detalhada", "Factura e garantia", "Instalação opcional"],
    timeline: "Conforme disponibilidade de stock",
    priceFactors: ["Marcas e quantidades", "Importação", "Instalação"],
  },
};
