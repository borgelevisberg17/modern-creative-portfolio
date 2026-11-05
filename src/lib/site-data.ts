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
    img: projectImage("fernanda-career.webp"),
    imageSourceUrl: "https://nandadezincourt.netlify.app/",
    imageAlt: "Screenshot do website oficial na secção de trajectória profissional.",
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
      {
        label: "Credibilidade",
        title: "Um percurso profissional que pode ser consultado.",
        image: {
          src: projectImage("fernanda-experience.webp"),
          sourceUrl: "https://nandadezincourt.netlify.app/",
          caption:
            "Screenshot das secções Educação Académica e Experiência Profissional do site oficial.",
        },
        body: "O website apresenta formação e experiência profissional com instituições, funções e datas, além da possibilidade de consultar o CV.",
        points: [
          "Formação e experiência",
          "CV para consulta",
          "Instituições, funções e datas publicadas",
        ],
      },
      {
        label: "Aulas",
        title: "Transformar interesse numa conversa.",
        image: {
          src: projectImage("fernanda-services.webp"),
          sourceUrl: "https://nandadezincourt.netlify.app/",
          caption: "Screenshot da secção Serviços, com as ofertas e o CTA para agendar uma aula.",
        },
        body: "A secção Serviços apresenta aulas particulares, turmas em grupo e revisão literária, com uma ligação para agendar uma aula experimental por WhatsApp.",
        points: [
          "Aulas particulares 1:1",
          "Turmas em grupo com até 6 alunos",
          "Revisão literária e CTA de agendamento",
        ],
      },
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

/** Projectos do portfólio relacionados com cada serviço (slugs de `projects`). */
export const serviceProjects: Record<string, string[]> = {
  software: ["kwanzafiscal", "sigav-casi-camacupa", "aequitas"],
  saas: ["kwanzafiscal", "aequitas", "vendora"],
  web: ["kutala", "fernanda-dezincourt", "ipcbook"],
  design: ["kutala", "ipcbook", "fernanda-dezincourt"],
  ia: ["vendora", "kwanzafiscal"],
  vibe: ["vendora", "ipcbook"],
  cloud: ["kwanzafiscal", "aequitas"],
  seguranca: ["sigav-casi-camacupa"],
  infra: ["sigav-casi-camacupa"],
  consultoria: ["kwanzafiscal", "sigav-casi-camacupa"],
  gestao: ["kwanzafiscal", "kutala"],
  financas: ["kwanzafiscal", "aequitas"],
  formacao: ["sigav-casi-camacupa", "ipcbook"],
  marketing: ["kutala", "fernanda-dezincourt"],
  assistencia: ["sigav-casi-camacupa"],
  comercio: ["kutala"],
};

/** Explicações comerciais: exemplos ilustrativos, não casos de clientes nem promessas contratuais. */
export type ServiceGuide = {
  explanation: string;
  example: { situation: string; solution: string; handover: string };
  preparation: string[];
  scope: string;
  faqs: [string, string][];
};

export const serviceGuides: Record<string, ServiceGuide> = {
  software: {
    explanation: "Um software à medida organiza o trabalho que as ferramentas genéricas não conseguem acompanhar. Começamos pelos processos da sua empresa: quem regista informação, quem autoriza, o que precisa de ser consultado e quais os erros que hoje se repetem. A solução pode ser uma aplicação no navegador, uma app ou uma ligação entre sistemas; a escolha depende do uso, dos equipamentos e da conectividade.",
    example: { situation: "Uma distribuidora regista encomendas num ficheiro e actualiza o stock noutro. A equipa precisa de confirmar manualmente se ainda pode vender cada artigo.", solution: "Um sistema pode reunir produtos, entradas, vendas e perfis de acesso, com um percurso desde o registo da encomenda até à consulta de existências.", handover: "Na validação, a equipa simula uma entrada, uma venda e uma correcção de stock. Os relatórios e as permissões são conferidos antes do lançamento." },
    preparation: ["Descreva o processo actual e as dificuldades mais frequentes.", "Identifique utilizadores, responsáveis e permissões necessárias.", "Reúna exemplos de relatórios e ficheiros, sem expor dados pessoais desnecessários."],
    scope: "Os módulos, migrações, integrações e plataformas incluídos ficam definidos na proposta. Uma integração de facturação depende dos requisitos fiscais aplicáveis; desenvolver software não equivale a obter certificação da AGT. Licenças, alojamento e manutenção evolutiva devem ter custos e responsabilidades discriminados.",
    faqs: [["Posso começar com poucos módulos?", "Sim. O levantamento pode separar as funções essenciais das fases seguintes. O importante é que a primeira entrega permita concluir um processo útil, em vez de reunir funções incompletas."], ["É possível aproveitar os meus dados actuais?", "A migração exige analisar formatos, qualidade e volume. A proposta identifica os dados a importar, a limpeza necessária e a forma de conferir o resultado."], ["Como se distingue uma correcção de uma nova função?", "Uma correcção resolve um comportamento que não cumpre o âmbito aprovado. Novos módulos ou alterações de regras são evolução e precisam de avaliação própria. A garantia correctiva indicada nos entregáveis não substitui um plano contínuo de manutenção."]],
  },
  saas: {
    explanation: "Uma plataforma SaaS é um produto que várias empresas ou pessoas utilizam por subscrição. Além das funções do produto, precisa de separar os dados de cada cliente, gerir acessos e acompanhar planos e subscrições. O projecto liga a experiência do utilizador às regras comerciais: quem se regista, o que está incluído num plano e o que acontece quando uma subscrição termina.",
    example: { situation: "Um empreendedor quer disponibilizar uma ferramenta de gestão a várias lojas, cada uma com os seus trabalhadores, produtos e informação.", solution: "Cada loja tem um espaço próprio. O administrador do produto acompanha clientes e planos, enquanto cada loja gere apenas os seus dados e utilizadores.", handover: "A validação percorre o registo de duas empresas, a separação dos seus dados, a atribuição de acessos e as mudanças de plano previstas no âmbito." },
    preparation: ["Defina o problema que o produto resolve e quem poderá subscrever.", "Liste as funções essenciais da primeira versão e as diferenças entre planos.", "Indique os meios de pagamento pretendidos e as regras de activação, cancelamento e suporte."],
    scope: "O preço refere-se ao desenvolvimento, não à mensalidade de utilização do seu futuro produto. Consumo cloud, comissões de pagamento, mensagens e outros fornecedores precisam de orçamento próprio. Cobranças automáticas dependem da disponibilidade do prestador e da aprovação da conta comercial; capacidade e disponibilidade são dimensionadas no âmbito contratado.",
    faqs: [["SaaS é o mesmo que um sistema interno?", "Não. Um sistema interno serve uma organização. Um SaaS precisa de gerir vários clientes, separar informação e aplicar regras de subscrição, além das funções principais."], ["Preciso de lançar todos os planos de uma vez?", "Não. Uma primeira versão pode validar a procura com um plano simples. Mais planos, limites e funcionalidades podem ser acrescentados depois, de acordo com o uso real."], ["Como funciona o pagamento em Angola?", "Os meios disponíveis são avaliados com o prestador escolhido. Quando a cobrança recorrente não é suportada, pode ser definido um processo de confirmação e renovação, em vez de prometer débitos automáticos indisponíveis."]],
  },
  web: {
    explanation: "Um website institucional apresenta a empresa, os serviços e os contactos. Uma landing page concentra a informação numa oferta ou campanha específica. O trabalho começa pela mensagem e pela estrutura: o visitante deve perceber o que oferece, encontrar informação relevante e conseguir contactar. A edição de conteúdos, os formulários e as integrações são escolhidos conforme a necessidade.",
    example: { situation: "Um negócio recebe pedidos por WhatsApp, mas repete diariamente a mesma explicação sobre serviços e localização.", solution: "Uma página pode reunir apresentação, serviços, informação de contacto e ligações directas para iniciar uma conversa. Um website maior pode acrescentar páginas próprias para cada oferta.", handover: "Antes de publicar, são conferidos textos, imagens, contactos e o comportamento no telemóvel. Se houver um formulário, a entrega das mensagens é testada no canal acordado." },
    preparation: ["Reúna logótipo, contactos oficiais e a lista dos serviços.", "Indique as páginas pretendidas e quem aprova os textos.", "Confirme se já possui domínio e disponibilize fotografias com autorização de uso."],
    scope: "O valor inicial corresponde ao âmbito mais simples, não a uma loja completa ou a um número ilimitado de páginas. Domínio, alojamento, produção de conteúdos e painel de edição são discriminados na proposta. SEO inicial prepara as páginas para pesquisa, mas não garante posições no Google nem contactos comerciais.",
    faqs: [["Vou poder alterar os textos sozinho?", "Se o âmbito incluir um painel de edição, a formação cobre as alterações previstas. Um site sem painel pode ter uma modalidade de actualização acordada separadamente."], ["Preciso de comprar um domínio antes?", "Não necessariamente. Podemos avaliar o domínio pretendido e os acessos necessários. A disponibilidade e os custos de registo e renovação são confirmados antes da contratação."], ["O site vai aparecer logo no Google?", "A publicação e a configuração técnica permitem solicitar indexação. O momento da indexação e a posição nos resultados dependem do motor de pesquisa, do conteúdo e da concorrência."]],
  },
  design: {
    explanation: "UI/UX trabalha a forma como as pessoas encontram informação e concluem tarefas num produto digital. Primeiro organizam-se os percursos e os conteúdos; depois define-se a apresentação visual. Um protótipo clicável permite discutir essas decisões antes de desenvolver o software, reduzindo dúvidas sobre ecrãs, estados e comportamentos.",
    example: { situation: "Os utilizadores de um sistema de reservas não percebem se uma marcação ficou confirmada e repetem o pedido.", solution: "O desenho pode simplificar o formulário, distinguir disponibilidade de confirmação e prever estados de erro, espera e conclusão.", handover: "O percurso é apresentado num protótipo, acompanhado de orientações para a equipa que vai construir o produto." },
    preparation: ["Partilhe o produto actual ou descreva as tarefas a desenhar.", "Reúna orientações de marca, ecrãs existentes e dificuldades dos utilizadores.", "Identifique quem valida o desenho e a equipa responsável pelo desenvolvimento."],
    scope: "Design não inclui automaticamente programação. Ecrãs, variações para telemóvel, testes com participantes, revisões e componentes ficam delimitados na proposta. Uma identidade visual completa é um trabalho distinto e deve ser indicada quando necessária.",
    faqs: [["O protótipo já é uma aplicação funcional?", "Não. Permite explorar ecrãs e percursos, mas não executa os processos reais nem substitui o desenvolvimento e os testes do sistema."], ["Podem melhorar apenas uma parte do meu produto?", "Sim. O trabalho pode concentrar-se num percurso, como registo ou pagamento, desde que os restantes ecrãs e as limitações técnicas sejam considerados."], ["Como são validadas as decisões?", "Com revisão dos percursos e, quando incluído, sessões com utilizadores. O número de participantes, tarefas e revisões é definido no âmbito, sem pressupor resultados de pesquisa que ainda não ocorreu."]],
  },
  ia: {
    explanation: "Nem toda a tarefa precisa de inteligência artificial. Uma regra fixa pode ser resolvida por automação; interpretar perguntas ou resumir documentos pode beneficiar de IA. O diagnóstico distingue essas necessidades, identifica os dados que podem ser usados e define onde uma pessoa deve confirmar a resposta ou autorizar uma acção.",
    example: { situation: "Uma equipa recebe perguntas repetidas sobre serviços e precisa também de encaminhar pedidos que exigem análise humana.", solution: "Um assistente pode consultar conteúdos aprovados, responder a perguntas frequentes e encaminhar casos fora do âmbito. Uma automação pode organizar os pedidos no sistema da equipa.", handover: "A validação inclui perguntas conhecidas, perguntas sem resposta e tentativas de pedir informação indevida, para conferir limites e encaminhamento." },
    preparation: ["Escolha uma tarefa concreta e descreva como é executada hoje.", "Reúna conteúdos e fontes que a solução poderá consultar.", "Indique dados sensíveis, canais pretendidos e quem acompanha as respostas."],
    scope: "Assistentes, automações e painéis são possibilidades do serviço, não entregas cumulativas obrigatórias. A proposta define a solução escolhida, os limites, os custos por consumo e os acessos. A IA pode produzir respostas incorrectas; decisões sensíveis e acções com impacto financeiro exigem controlo humano adequado.",
    faqs: [["A IA pode substituir todo o atendimento?", "Não é esse o pressuposto. Deve existir um percurso para falar com uma pessoa e limites claros para assuntos que o assistente não pode resolver."], ["Os meus dados vão para serviços externos?", "Isso depende das ferramentas escolhidas. Antes de integrar, é necessário acordar quais os dados transmitidos, permissões, retenção e condições dos fornecedores."], ["Como são calculados os custos mensais?", "Podem variar com mensagens, processamento, armazenamento e canais. A proposta deve separar implementação e consumo, com limites de utilização definidos."]],
  },
  vibe: {
    explanation: "Um MVP é uma primeira versão funcional destinada a testar uma ideia com um âmbito reduzido. As ferramentas de IA aceleram partes da construção, mas não eliminam a revisão técnica. O foco é permitir que um utilizador conclua a tarefa principal e recolher feedback, sem tentar incluir tudo o que um produto maduro poderá ter.",
    example: { situation: "Uma equipa quer testar se pequenas empresas usariam uma ferramenta para organizar pedidos de clientes.", solution: "A primeira versão pode limitar-se ao registo de pedidos, à alteração de estado e a uma lista para acompanhamento, deixando relatórios avançados para depois.", handover: "A equipa recebe uma versão utilizável para testar o percurso principal e uma lista de melhorias e limitações para decidir a fase seguinte." },
    preparation: ["Defina a hipótese a validar e a tarefa principal do utilizador.", "Separe o indispensável das funções que podem esperar.", "Identifique quem testará a versão e quais os dados necessários."],
    scope: "O prazo reduzido depende de um âmbito pequeno e de validações atempadas. Um MVP não é automaticamente adequado a todas as cargas, integrações ou requisitos de um produto definitivo. Publicação, custos das plataformas e requisitos de segurança são avaliados antes do uso com dados reais.",
    faqs: [["A aplicação é apenas uma demonstração visual?", "O MVP é funcional dentro do âmbito aprovado. Isso não significa que inclua todos os módulos, integrações e requisitos de uma versão completa."], ["O código gerado por IA é revisto?", "A revisão técnica indicada nos entregáveis deve verificar os percursos essenciais, os acessos e os pontos críticos. A utilização de IA não dispensa testes nem acompanhamento."], ["Posso evoluir a mesma versão?", "A base é avaliada antes da evolução. Algumas partes podem ser aproveitadas; outras podem precisar de reorganização para responder a novos requisitos."]],
  },
  cloud: {
    explanation: "Alojamento coloca o website ou sistema num ambiente acessível aos utilizadores. A gestão cloud acrescenta configuração, acompanhamento e procedimentos de recuperação. Antes de escolher recursos, analisam-se o sistema, os dados, o tráfego e o nível de suporte necessário. Um backup só é útil se houver uma forma de o recuperar e conferir.",
    example: { situation: "Uma empresa tem uma aplicação num servidor sem um procedimento claro para recuperar dados depois de uma falha.", solution: "Pode ser preparado um ambiente de alojamento, com cópias de segurança, alertas e um procedimento de recuperação adequado ao sistema.", handover: "A activação deve conferir acessos, funcionamento da aplicação, execução das cópias e o procedimento de recuperação acordado." },
    preparation: ["Identifique as aplicações, domínios e fornecedores actuais.", "Informe volume de dados, utilização e horários críticos.", "Defina responsáveis pelos acessos e uma janela aceitável de manutenção."],
    scope: "Recursos, retenção de backups, acompanhamento e horário de suporte são definidos na proposta. Registo de domínios, licenças e consumo excedente precisam de discriminação. Uma migração pode exigir uma janela de interrupção; não se pressupõe disponibilidade ininterrupta ou recuperação instantânea.",
    faqs: [["A mensalidade inclui todos os custos do servidor?", "A proposta deve indicar o que está incluído e o que é cobrado por consumo ou por terceiros. O valor inicial não corresponde a recursos ilimitados."], ["É possível mudar de fornecedor?", "Depende da aplicação, dos serviços usados e da possibilidade de exportar os dados. A migração é avaliada e planeada antes de alterar o ambiente actual."], ["Ter backup significa que nunca perco informação?", "Não. A frequência das cópias e a retenção determinam o que pode ser recuperado. O procedimento de restauro e os objectivos de recuperação devem ser acordados."]],
  },
  seguranca: {
    explanation: "Uma avaliação de segurança identifica fragilidades e ajuda a decidir o que corrigir primeiro. O trabalho parte de um âmbito autorizado: aplicações, equipamentos e acessos que podem ser analisados, em que condições e com que limites. O relatório deve distinguir risco, evidência e recomendação, para apoiar decisões concretas.",
    example: { situation: "Uma organização utiliza contas partilhadas e não sabe quem continua a ter acesso depois de sair da equipa.", solution: "A avaliação pode rever contas, permissões e autenticação, identificar acessos desnecessários e propor controlos adequados à operação.", handover: "Os achados são apresentados por prioridade, com evidências e acções recomendadas. Correcções e nova verificação ficam identificadas no âmbito." },
    preparation: ["Indique os sistemas a avaliar e comprove autorização sobre eles.", "Identifique responsáveis técnicos e horários em que testes são permitidos.", "Partilhe políticas existentes e incidentes relevantes, por canal adequado."],
    scope: "Testes só são realizados com autorização e limites definidos. Uma auditoria não garante ausência de vulnerabilidades nem constitui certificação. Correcções, testes de intrusão, nova verificação e resposta a incidentes devem ser discriminados, não presumidos no preço base.",
    faqs: [["Os testes podem afectar o funcionamento?", "Alguns testes podem ter impacto. O âmbito define métodos, horários, contactos e condições de suspensão para reduzir riscos à operação."], ["A correcção está incluída na auditoria?", "Não deve ser presumida. O relatório identifica medidas; a implementação e a nova verificação precisam de constar da proposta quando incluídas."], ["Podem testar um sistema de outra empresa?", "Apenas com autorização válida do responsável pelo sistema. Ter uma conta de utilizador ou conhecer um endereço não constitui autorização para testes."]],
  },
  infra: {
    explanation: "Uma rede de escritório deve permitir que pessoas e equipamentos trabalhem com estabilidade e acessos adequados. O diagnóstico observa cablagem, cobertura Wi-Fi, equipamentos e ligação à Internet. A instalação e a manutenção são tratadas separadamente, para distinguir o investimento inicial do acompanhamento regular.",
    example: { situation: "Num escritório, algumas salas ficam sem Wi-Fi e a impressora deixa de estar acessível quando um computador é desligado.", solution: "A avaliação pode orientar a localização dos pontos de acesso, a configuração da rede e a partilha adequada da impressora.", handover: "A entrega confere ligação nos pontos acordados, utilização dos equipamentos e documentação da configuração para futuras intervenções." },
    preparation: ["Informe número de postos, salas e locais a servir.", "Reúna a lista de equipamentos e os problemas observados.", "Indique os acessos ao espaço e os períodos disponíveis para intervenção."],
    scope: "O valor mensal refere-se ao acompanhamento definido, não à compra de equipamentos ou a uma instalação completa. Cablagem, peças, deslocações, obras e custos do operador de Internet são discriminados. Horários e tempos de resposta dependem da modalidade contratada.",
    faqs: [["Uma rede nova resolve uma Internet lenta?", "Pode resolver limitações internas, mas não altera por si só a capacidade ou a qualidade da ligação fornecida pelo operador. O diagnóstico distingue essas causas."], ["Os equipamentos estão incluídos?", "A proposta separa serviços e fornecimentos, com modelos, quantidades e custos. Não se presume a inclusão de routers, computadores ou outros equipamentos na mensalidade."], ["É possível acompanhar vários escritórios?", "Sim, sujeito a avaliação dos locais, deslocações e acessos. A cobertura e o acompanhamento de cada local devem estar descritos na proposta."]],
  },
  consultoria: {
    explanation: "A consultoria ajuda a tomar uma decisão antes de investir. Pode comparar sistemas, analisar um processo ou organizar um roteiro de digitalização. O resultado não é necessariamente uma aplicação: é uma recomendação fundamentada, com alternativas, dependências e próximos passos adequados à realidade da organização.",
    example: { situation: "Uma empresa não sabe se deve comprar um sistema existente ou desenvolver uma ferramenta à medida.", solution: "A análise compara necessidades, adaptação, custos recorrentes, integração e dependência de fornecedores, em vez de escolher apenas pelo preço inicial.", handover: "O parecer apresenta opções e uma recomendação com prioridades, para a gestão decidir o investimento e o ritmo de implementação." },
    preparation: ["Formule a decisão ou dificuldade que pretende esclarecer.", "Reúna propostas, contratos e informação sobre os sistemas actuais.", "Indique orçamento disponível, prioridades e quem tomará a decisão."],
    scope: "A contratação por hora precisa de uma estimativa de esforço e de entregas acordadas. A implementação das recomendações, compras e gestão de projectos não estão automaticamente incluídas. Estimativas de fornecedores podem mudar e precisam de confirmação antes da compra.",
    faqs: [["Tenho de desenvolver depois com a Cachilúvia?", "A consultoria pode ser contratada como análise independente. Qualquer implementação posterior deve ter uma proposta própria, sem pressupor contratação automática."], ["Uma reunião é suficiente?", "Depende da pergunta. Uma decisão limitada pode exigir poucas horas; um diagnóstico com vários processos exige mais recolha de informação e análise."], ["Recebo apenas uma opinião verbal?", "Os entregáveis indicam um parecer escrito e orientações de implementação. A profundidade e o formato de cada documento são acordados para a necessidade em causa."]],
  },
  gestao: {
    explanation: "Gestão empresarial organiza a forma como o trabalho é distribuído, acompanhado e melhorado. O diagnóstico procura processos sem responsável claro, informação dispersa e decisões sem indicadores. O acompanhamento transforma essas observações num plano de acção, com prioridades que a equipa consegue executar.",
    example: { situation: "Uma PME cresce, mas os pedidos passam por várias pessoas sem um responsável definido e os atrasos só são percebidos no fim do mês.", solution: "Podem ser definidos um fluxo de trabalho, responsáveis por etapa e indicadores para acompanhar pedidos pendentes e prazos.", handover: "O plano descreve acções e responsáveis. As reuniões de acompanhamento verificam execução, dificuldades e ajustes necessários." },
    preparation: ["Descreva a estrutura da equipa e as áreas a acompanhar.", "Reúna procedimentos, relatórios e dificuldades recorrentes.", "Defina um responsável interno para coordenar decisões e acções."],
    scope: "O acompanhamento apoia a gestão, mas não substitui as decisões e a execução da empresa. As áreas, reuniões, documentos e duração são acordados. Não se garante aumento de receita ou redução de custos; a avaliação depende de informação e execução reais.",
    faqs: [["É obrigatório contratar três meses?", "O prazo indicado é uma recomendação para dar continuidade ao acompanhamento, não uma condição automática. A duração efectiva deve constar da proposta."], ["A equipa precisa de mudar tudo ao mesmo tempo?", "Não. O plano pode priorizar um processo e introduzir alterações por etapas, considerando a capacidade da equipa."], ["Como se acompanha a evolução?", "Com indicadores definidos no diagnóstico e revisão das acções acordadas. Só se apresentam resultados que possam ser sustentados pelos dados da empresa."]],
  },
  financas: {
    explanation: "O controlo financeiro ajuda a perceber o dinheiro que entra, o que precisa de ser pago e o que estará disponível nas próximas semanas. Organizam-se movimentos e documentos para produzir mapas de tesouraria e relatórios úteis à gestão. A qualidade desses mapas depende da informação fornecida e da conferência dos registos.",
    example: { situation: "Um negócio tem vendas, mas enfrenta falta de dinheiro quando coincidem pagamentos a fornecedores e despesas fixas.", solution: "Um mapa de tesouraria pode reunir recebimentos previstos, pagamentos e saldos, permitindo identificar períodos em que será necessário ajustar compromissos.", handover: "O relatório distingue valores realizados de previsões e apresenta os pressupostos usados, para a gestão avaliar as decisões." },
    preparation: ["Reúna registos de receitas, despesas, contas e documentos de suporte.", "Identifique valores a receber, compromissos a pagar e períodos em análise.", "Defina um canal seguro para partilhar informação financeira e os responsáveis pela validação."],
    scope: "Este acompanhamento de gestão financeira não pressupõe contabilidade certificada, auditoria, declarações fiscais ou aconselhamento jurídico. Obrigações formais e assinaturas profissionais exigem responsáveis habilitados. Relatórios para bancos dependem dos requisitos da instituição e não garantem financiamento.",
    faqs: [["Este serviço substitui o contabilista?", "Não se deve assumir essa equivalência. O controlo de gestão apoia decisões; obrigações contabilísticas e fiscais precisam de ser tratadas com o profissional responsável."], ["Podem organizar registos antigos?", "É necessário avaliar volume, documentos em falta e qualidade dos dados. A organização de períodos anteriores pode exigir trabalho separado do acompanhamento mensal."], ["As previsões são valores garantidos?", "Não. São construídas com pressupostos de recebimentos e pagamentos e devem ser actualizadas quando a realidade muda."]],
  },
  formacao: {
    explanation: "Uma formação útil parte do nível dos participantes e das tarefas que precisam de executar. O programa combina explicação, demonstração e prática, em vez de apresentar apenas funcionalidades. A modalidade, a duração e os exercícios são definidos conforme o tema, os equipamentos e a disponibilidade da equipa.",
    example: { situation: "Uma equipa vai adoptar um novo sistema, mas alguns participantes nunca trabalharam com ferramentas semelhantes.", solution: "O programa pode começar pelas tarefas essenciais, com exercícios de registo, consulta e correcção, usando dados de treino.", handover: "Os participantes recebem os materiais previstos e praticam tarefas do programa. A avaliação identifica dúvidas e necessidades de reforço." },
    preparation: ["Indique tema, objectivos, número de participantes e nível actual.", "Confirme modalidade, disponibilidade e equipamentos necessários.", "Partilhe exemplos do trabalho diário que possam ser usados sem dados confidenciais."],
    scope: "Programa, carga horária, materiais, local e avaliação são acordados previamente. Um certificado de participação não equivale a uma qualificação profissional reconhecida ou certificação externa. Deslocações, salas e licenças de treino precisam de discriminação quando aplicáveis.",
    faqs: [["A formação pode ser adaptada à empresa?", "Sim. Os exemplos e o programa podem acompanhar as tarefas da equipa, com o nível de personalização e os materiais definidos na proposta."], ["O certificado tem reconhecimento oficial?", "O entregável indicado é um certificado de participação. Não se deve presumir acreditação ou reconhecimento oficial que não esteja comprovado."], ["Todos precisam do mesmo nível de experiência?", "Não, mas diferenças grandes podem exigir grupos ou percursos distintos. O levantamento ajuda a escolher uma organização adequada."]],
  },
  marketing: {
    explanation: "Marketing e comunicação alinham a mensagem da marca com o público e os canais escolhidos. O trabalho pode envolver identidade, conteúdos ou campanhas, conforme a necessidade. Antes de publicar, são definidos objectivos, responsabilidades de aprovação e indicadores para distinguir visibilidade, contactos e resultados comerciais.",
    example: { situation: "Uma marca publica em várias redes sem uma mensagem consistente e não sabe quais os pedidos que vêm das campanhas.", solution: "Pode ser organizado um calendário com temas, peças e contactos claros, acompanhado de campanhas e formas de registar a origem dos pedidos quando viável.", handover: "A revisão apresenta o conteúdo produzido e os indicadores disponíveis, distinguindo investimento em anúncios de honorários do serviço." },
    preparation: ["Reúna materiais de marca e acessos delegados às contas necessárias.", "Descreva público, oferta, objectivos e canais prioritários.", "Defina orçamento de anúncios e quem aprova conteúdos e mensagens."],
    scope: "Identidade, conteúdos e campanhas são frentes possíveis, não um pacote ilimitado. A proposta especifica redes, peças, revisões e período. O investimento em anúncios é separado, tal como fotografia ou vídeo quando não incluídos. Não são garantidos vendas, seguidores ou um volume fixo de contactos.",
    faqs: [["O preço já inclui anúncios?", "O orçamento de anúncios é à parte, como indicado nos factores de preço. Deve ser aprovado com limites e canais definidos antes de activar campanhas."], ["Também respondem às mensagens nas redes?", "A gestão de mensagens e comunidade precisa de estar expressamente incluída, com horários, responsabilidades e critérios de encaminhamento."], ["Como são apresentados os resultados?", "Com dados disponíveis nos canais e, quando possível, com o registo comercial da empresa. Alcance e cliques não devem ser tratados como vendas confirmadas."]],
  },
  assistencia: {
    explanation: "A assistência começa por perceber o sintoma e o impacto no trabalho. Alguns problemas podem ser resolvidos à distância; outros precisam de diagnóstico no equipamento. Antes de substituir peças ou realizar alterações relevantes, é importante explicar a intervenção, o custo e os cuidados com os dados.",
    example: { situation: "Um computador deixa de imprimir e o utilizador não sabe se a falha está no programa, na ligação ou na impressora.", solution: "O diagnóstico verifica as causas prováveis e distingue uma configuração incorrecta de uma avaria que exige peças ou assistência especializada.", handover: "Depois da intervenção, a tarefa afectada é testada e o relatório regista o trabalho efectuado e as recomendações." },
    preparation: ["Descreva o erro, quando começou e o equipamento afectado.", "Indique se existe cópia de segurança e se há dados importantes no equipamento.", "Confirme localização e disponibilidade, sem enviar palavras-passe por mensagem."],
    scope: "A cobrança por hora é separada de peças, deslocações e outros custos indicados na proposta. Diagnóstico não garante reparação viável ou recuperação de dados. O prazo de resposta apresentado não é prazo de resolução; a intervenção depende da avaria, dos acessos e da disponibilidade de peças.",
    faqs: [["É possível resolver sem uma deslocação?", "Sim, quando o problema e os acessos permitem apoio remoto. A sessão deve ser autorizada pelo responsável e limitada ao necessário."], ["Vou saber o custo antes de comprar peças?", "A etapa de reparação prevê informar o custo antes de substituir peças. A decisão deve considerar também a viabilidade económica da reparação."], ["Os dados podem ser recuperados?", "Depende da causa e do estado do equipamento. Não se deve presumir recuperação; pode ser necessária avaliação especializada e deve evitar-se agravar a falha."]],
  },
  comercio: {
    explanation: "O fornecimento de equipamentos e licenças começa pela necessidade de uso, não apenas por uma lista de marcas. A cotação identifica características, quantidades, disponibilidade e condições, para comparar opções adequadas. Quando há instalação, o serviço deve estar discriminado para que a entrega e a configuração tenham responsabilidades claras.",
    example: { situation: "Uma empresa vai equipar novos postos de trabalho e precisa de computadores, periféricos e software compatíveis com as tarefas da equipa.", solution: "A cotação pode comparar configurações e licenças, distinguindo preço dos equipamentos, instalação e custos de renovação.", handover: "Na recepção, são conferidos modelos, quantidades e documentos. Se houver instalação contratada, os equipamentos são configurados e testados." },
    preparation: ["Indique quantidades, tarefas, requisitos e orçamento disponível.", "Confirme local de entrega e necessidade de instalação.", "Identifique compatibilidades obrigatórias e prazos pretendidos."],
    scope: "Este serviço é sob cotação, sem um preço inicial fixo. Valores e prazos dependem de stock, fornecedores e eventual importação. Garantia, validade da cotação, transporte, instalação e renovações de licenças devem constar da proposta; não se presume entrega imediata.",
    faqs: [["Como comparo duas propostas?", "Compare especificações, quantidades, garantia, instalação, transporte e custos recorrentes, e não apenas o total. Modelos semelhantes podem ter capacidades diferentes."], ["A instalação está incluída?", "É opcional nos entregáveis actuais. Só deve ser considerada incluída se estiver discriminada na cotação."], ["A licença é uma compra definitiva?", "Depende do produto e do fornecedor. A proposta deve identificar se a licença é permanente ou por subscrição, a duração e as condições de renovação."]],
  },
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

// ─── Processo de trabalho (página /processo e /processo/$id) ───
export type ProcessStep = {
  id: string;
  n: string;
  title: string;
  summary: string;
  description: string;
  visual: string[]; // etiquetas mostradas na ilustração
  practices: { title: string; detail: string }[];
  activities: string[];
  deliverables: string[];
  tools: string[];
  clientRole: string;
  duration: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "levantamento", n: "01", title: "Levantamento",
    summary: "Compreendemos o contexto, os desafios e os resultados pretendidos.",
    description: "Antes de propor qualquer tecnologia, ouvimos. Reunimos com as pessoas que vivem o problema, observamos como o trabalho acontece hoje e identificamos o que realmente precisa de mudar.",
    visual: ["Entrevistas", "Processos actuais", "Dores", "Objectivos"],
    practices: [
      { title: "Entrevistas com intervenientes", detail: "Conversas estruturadas com gestão, equipa operacional e, quando possível, clientes finais." },
      { title: "Mapeamento de processos", detail: "Desenhamos o fluxo actual (as-is) para localizar retrabalho, papel e pontos de falha." },
      { title: "Análise de sistemas existentes", detail: "Avaliamos ferramentas, dados e integrações já em uso para aproveitar o que funciona." },
      { title: "Definição de objectivos", detail: "Traduzimos expectativas em objectivos verificáveis e prioridades de negócio." },
    ],
    activities: ["Reunião de descoberta", "Recolha de documentos e exemplos reais", "Mapa do processo actual", "Lista de requisitos e restrições"],
    deliverables: ["Resumo do diagnóstico", "Mapa do processo actual", "Lista priorizada de necessidades"],
    tools: ["Google Meet / presencial", "Miro / FigJam", "Notion", "Questionários"],
    clientRole: "Disponibilizar tempo das pessoas-chave, exemplos de documentos e acesso aos sistemas actuais.",
    duration: "Normalmente 2 a 10 dias úteis, conforme a dimensão.",
  },
  {
    id: "planeamento", n: "02", title: "Planeamento",
    summary: "Definimos âmbito, recursos, prioridades e etapas.",
    description: "Transformamos o diagnóstico num plano claro: o que entra na primeira versão, o que fica para depois, quem faz o quê e em que ordem. É aqui que desenhamos a arquitectura e os primeiros protótipos.",
    visual: ["Âmbito", "Arquitectura", "Protótipo", "Cronograma"],
    practices: [
      { title: "Arquitectura de solução", detail: "Escolhemos a estrutura técnica (web, mobile, cloud, integrações) adequada à escala e ao orçamento." },
      { title: "Design e prototipagem", detail: "Wireframes e protótipos navegáveis em Figma para validar ecrãs antes de programar." },
      { title: "Priorização por valor", detail: "Organizamos funcionalidades em versões (MVP primeiro) para entregar valor cedo." },
      { title: "Gestão de riscos", detail: "Identificamos dependências, riscos técnicos e legais (ex.: facturação, dados pessoais)." },
    ],
    activities: ["Definição de âmbito e fases", "Esboço da arquitectura", "Wireframes e protótipo", "Plano de recursos e cronograma"],
    deliverables: ["Documento de âmbito", "Diagrama de arquitectura", "Protótipo navegável", "Cronograma por fases"],
    tools: ["Figma", "Miro", "Notion / Jira", "Diagramas C4"],
    clientRole: "Validar prioridades, comentar o protótipo e confirmar o que é essencial na primeira versão.",
    duration: "Normalmente 1 a 3 semanas.",
  },
  {
    id: "proposta", n: "03", title: "Proposta",
    summary: "Apresentamos a solução técnica e de negócio alinhada.",
    description: "Reunimos tudo numa proposta transparente: solução, fases, prazos estimados, investimento em kwanzas e condições. Sem letras pequenas — o que está incluído e o que não está fica escrito.",
    visual: ["Solução", "Fases", "Investimento", "Condições"],
    practices: [
      { title: "Estimativa fundamentada", detail: "Valores calculados por fase e esforço, com base no âmbito acordado — não em suposições." },
      { title: "Âmbito explícito", detail: "Listamos o incluído, o excluído e custos de terceiros (domínio, alojamento, licenças)." },
      { title: "Propriedade e garantias", detail: "Clarificamos titularidade do código, período de correcções e condições de suporte." },
      { title: "Pagamento por marcos", detail: "Faseamento de pagamentos ligado a entregas verificáveis." },
    ],
    activities: ["Apresentação da proposta", "Esclarecimento de dúvidas", "Ajustes de âmbito", "Assinatura e arranque"],
    deliverables: ["Proposta técnica e comercial", "Cronograma estimado", "Contrato / acordo de serviço"],
    tools: ["Documento PDF", "Reunião de apresentação", "Assinatura digital"],
    clientRole: "Rever a proposta, pedir ajustes e confirmar a decisão.",
    duration: "Entrega da proposta em 2 a 5 dias úteis após o planeamento.",
  },
  {
    id: "execucao", n: "04", title: "Execução",
    summary: "Desenvolvemos com comunicação contínua e entregas parciais.",
    description: "Construímos em ciclos curtos. A cada ciclo mostramos algo funcional, recolhemos feedback e ajustamos. As boas práticas de engenharia e DevOps garantem qualidade desde o primeiro dia.",
    visual: ["Sprint", "Código", "Revisão", "Deploy"],
    practices: [
      { title: "Desenvolvimento iterativo", detail: "Sprints de 1 a 2 semanas com demonstração no fim de cada ciclo." },
      { title: "Engenharia de qualidade", detail: "Controlo de versões com Git, revisão de código, testes automatizados e padrões consistentes." },
      { title: "DevOps e CI/CD", detail: "Integração e publicação contínuas: cada alteração é verificada e publicada num ambiente de testes." },
      { title: "Segurança por defeito", detail: "Autenticação, permissões, cópias de segurança e protecção de dados desde o início." },
    ],
    activities: ["Sprints com demonstrações", "Ambiente de testes acessível ao cliente", "Relatórios de progresso", "Ajustes com base no feedback"],
    deliverables: ["Versões funcionais parciais", "Ambiente de testes (staging)", "Registo de alterações"],
    tools: ["GitHub", "React / TypeScript", "Node / Python", "PostgreSQL", "Docker", "GitHub Actions", "Vercel / Cloud"],
    clientRole: "Testar as versões parciais e dar feedback dentro dos prazos combinados.",
    duration: "Depende do âmbito: de 2 semanas (website) a vários meses (software à medida).",
  },
  {
    id: "entrega", n: "05", title: "Entrega",
    summary: "Testamos, corrigimos e entregamos o previsto.",
    description: "Antes de entrar em produção, a solução passa por testes de aceitação com a sua equipa. Publicamos, migramos dados quando necessário e formamos os utilizadores.",
    visual: ["Testes", "Aceitação", "Publicação", "Formação"],
    practices: [
      { title: "Testes de aceitação", detail: "Validação dos cenários reais com os utilizadores, contra os critérios da proposta." },
      { title: "Publicação controlada", detail: "Deploy em produção com plano de reversão e monitorização inicial." },
      { title: "Migração de dados", detail: "Importação de dados existentes, com verificação de integridade." },
      { title: "Formação e documentação", detail: "Sessões práticas e manuais para que a equipa use a solução com autonomia." },
    ],
    activities: ["Checklist de aceitação", "Correcção de falhas encontradas", "Publicação em produção", "Formação dos utilizadores"],
    deliverables: ["Solução em produção", "Manual de utilização", "Credenciais e acessos", "Código-fonte conforme acordado"],
    tools: ["Testes automatizados", "Checklists de QA", "Monitorização", "Gravações de formação"],
    clientRole: "Participar nos testes de aceitação e indicar os utilizadores a formar.",
    duration: "Normalmente 1 a 2 semanas.",
  },
  {
    id: "acompanhamento", n: "06", title: "Acompanhamento",
    summary: "Suporte, manutenção, actualizações e evolução.",
    description: "A entrega é o início. Acompanhamos o funcionamento, corrigimos o que surgir, mantemos tudo actualizado e seguro, e planeamos as próximas melhorias consigo.",
    visual: ["Suporte", "Monitorização", "Actualizações", "Evolução"],
    practices: [
      { title: "Suporte técnico", detail: "Canal directo por WhatsApp, email ou telefone, com tempos de resposta acordados." },
      { title: "Monitorização e backups", detail: "Acompanhamento de disponibilidade, desempenho e cópias de segurança regulares." },
      { title: "Manutenção preventiva", detail: "Actualizações de segurança e de dependências antes de se tornarem problemas." },
      { title: "Roadmap de evolução", detail: "Revisões periódicas para priorizar novas funcionalidades com base no uso real." },
    ],
    activities: ["Período de garantia de correcções", "Plano de suporte mensal (opcional)", "Revisões periódicas", "Novas versões"],
    deliverables: ["Relatórios de suporte", "Actualizações aplicadas", "Plano de evolução"],
    tools: ["WhatsApp / email", "Monitorização de uptime", "Backups automáticos", "Gestor de tarefas"],
    clientRole: "Reportar problemas pelo canal combinado e partilhar novas necessidades.",
    duration: "Contínuo, através de plano de suporte mensal ou por pedido.",
  },
];
