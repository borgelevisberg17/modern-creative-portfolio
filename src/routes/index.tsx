import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  Code2,
  Cpu,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SectionHead, CtaBand } from "@/components/site/Sections";
import { company, services, projects, cases, values, steps, technologies } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachilúvia Soluções — Tecnologia, Gestão e Inovação" },
      {
        name: "description",
        content:
          "Somos a Cachilúvia Soluções — Gestão & Negócios, Lda. Desenvolvemos soluções inteligentes em informática, gestão, programação, finanças e cibersegurança.",
      },
      { property: "og:title", content: "Cachilúvia Soluções — Tecnologia, Gestão e Inovação" },
      {
        property: "og:description",
        content: "Transformamos desafios empresariais em soluções digitais inteligentes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const featuredServices = [
  {
    title: "Software & Aplicações",
    icon: Code2,
    desc: "Aplicações web, mobile, sistemas ERP e APIs integradas desenvolvidas para a realidade operacional da sua empresa.",
    id: "software",
  },
  {
    title: "IA & Automação de Processos",
    icon: Cpu,
    desc: "Assistentes inteligentes, fluxos automáticos e modelos de IA que reduzem trabalho repetitivo e aceleram decisões.",
    id: "ia",
  },
  {
    title: "Consultoria & Gestão Empresarial",
    icon: BarChart3,
    desc: "Diagnóstico de processos, organização de tesouraria, fluxo de caixa e roadmap estruturado para crescimento seguro.",
    id: "consultoria",
  },
  {
    title: "Cibersegurança & Infraestrutura",
    icon: ShieldCheck,
    desc: "Auditorias de segurança autorizadas, protecção de dados, gestão cloud, redes e planos de continuidade de negócio.",
    id: "seguranca",
  },
];

const capabilityGroups = [
  {
    category: "Tecnologia & Sistemas",
    items: [
      "Software & Aplicações",
      "Plataformas SaaS",
      "Websites Institucionais",
      "Cloud & Alojamento",
      "Cibersegurança",
      "Redes & Suporte Técnico",
    ],
  },
  {
    category: "Inteligência Artificial & Automação",
    items: [
      "Integração de Modelos de IA",
      "Assistentes Digitais & Chatbots",
      "Automação de Notificações",
      "Vibe Coding & MVPs",
      "Painéis de Indicadores (BI)",
      "Análise e Tratamento de Dados",
    ],
  },
  {
    category: "Gestão, Pessoas & Marca",
    items: [
      "Consultoria de Digitalização",
      "Estruturação de Processos",
      "Tesouraria & Fluxo de Caixa",
      "Formação Profissional",
      "Identidade Visual & Marca",
      "Apresentações Empresariais",
    ],
  },
];

function Home() {
  const kwanza = projects.find((p) => p.slug === "kwanzafiscal") || projects[0];
  const ipc = projects.find((p) => p.slug === "ipcbooks") || projects[1];
  const escola = projects.find((p) => p.slug === "escola") || projects[2];

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="reference-hero" aria-labelledby="hero-title">
        <svg className="reference-circuit" viewBox="0 0 360 390" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12">
            <path d="M347 28H191l-45 45v72l44 44h83v79l-39 39H88l-43-43V164l44-44h75" />
            <path d="M358 93h-43l-37-37h-43M359 244h-42l-25 25M44 213v56l37 38M87 165h79l20 20" />
            <path d="M347 344h-65l-29-29M341 1v37l18 18M111 95h38l25 25" />
          </g>
          <g fill="currentColor">
            <circle cx="191" cy="28" r="10" />
            <circle cx="315" cy="56" r="10" />
            <circle cx="359" cy="244" r="10" />
            <circle cx="347" cy="344" r="10" />
            <circle cx="44" cy="213" r="10" />
            <circle cx="87" cy="165" r="10" />
          </g>
        </svg>

        <img
          className="reference-portrait"
          src="/cachiluvia-hero-cutout-natural.png"
          alt="Equipa Cachilúvia Soluções: profissionais de tecnologia e gestão"
          width={1400}
          height={1123}
          fetchPriority="high"
        />

        <div className="reference-hero-copy">
          <p className="reference-eyebrow">
            <span aria-hidden="true" />
            <span>CACHILÚVIA SOLUÇÕES</span>
          </p>
          <h1 id="hero-title" className="reference-hero-title">
            Transformamos desafios empresariais
            <br />
            em soluções <span>digitais inteligentes.</span>
          </h1>
          <p className="reference-hero-description">
            Desenvolvimento de software, automação com IA, consultoria de gestão e cibersegurança — tudo numa parceria local, sólida e comprometida em Angola.
          </p>
          <div className="reference-hero-actions">
            <a
              href={company.calendlyHref}
              className="reference-primary-button"
              target="_blank"
              rel="noreferrer"
            >
              Marcar Reunião <ArrowRight aria-hidden="true" />
            </a>
            <Link to="/portfolio" className="reference-secondary-button">
              Ver projetos
            </Link>
          </div>

          <div className="reference-service-strip" aria-label="Áreas de atuação principais">
            {featuredServices.map(({ title, icon: Icon }) => (
              <Link key={title} to="/servicos" className="reference-service-item">
                <Icon aria-hidden="true" className="reference-service-icon" />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Secção de Destaque: Produtos Próprios ─── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24" aria-labelledby="flagship-title">
        <SectionHead
          eyebrow="Produtos Próprios & Inovação"
          title="Sistemas proprietários construídos para o mercado angolano."
          link={{ to: "/portfolio", label: "Ver todo o portfólio" }}
        />

        {/* Spotlight KwanzaFiscal */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 shadow-xl">
          <div className="grid gap-8 p-6 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
                <Sparkles className="h-3.5 w-3.5" />
                Produto Próprio · Flagship SaaS
              </div>
              <h3 id="flagship-title" className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">
                {kwanza.name} — Gestão &amp; Facturação
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Plataforma de gestão integrada com facturação digital em conformidade legal, tesouraria em tempo real e controlo de stock. Desenhado para empresas que precisam de visibilidade operacional e financeira sem burocracia.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border bg-background/80 p-3.5">
                  <p className="text-xl font-black text-primary">100%</p>
                  <p className="text-xs text-muted-foreground">Facturação digital e certificável</p>
                </div>
                <div className="rounded-xl border bg-background/80 p-3.5">
                  <p className="text-xl font-black text-primary">15 Dias</p>
                  <p className="text-xs text-muted-foreground">Implementação e operação</p>
                </div>
                <div className="col-span-2 rounded-xl border bg-background/80 p-3.5 sm:col-span-1">
                  <p className="text-xl font-black text-primary">-38%</p>
                  <p className="text-xs text-muted-foreground">Redução de falhas e roturas</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {kwanza.stack.map((tech) => (
                  <span key={tech} className="rounded-md border bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: kwanza.slug }}
                  className="reference-primary-button"
                >
                  Conhecer o KwanzaFiscal <ArrowRight aria-hidden="true" />
                </Link>
                {kwanza.demoHref && (
                  <a
                    href={kwanza.demoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="reference-secondary-button"
                  >
                    Pedir demonstração
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-xl border border-border shadow-2xl">
                <img
                  src={kwanza.img}
                  alt="Painel de controlo e interface do sistema KwanzaFiscal"
                  width={1440}
                  height={1024}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute top-3 right-3 rounded-full bg-emerald-600/90 px-3 py-1 text-xs font-bold text-white shadow-md backdrop-blur-sm">
                  Ativo em Produção
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cartões secundários de produtos: IPCBooks e Gestão Escolar */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* IPCBooks */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 text-xs font-bold text-sky-700">
                  {ipc.tag}
                </span>
                <span className="text-xs font-semibold text-muted-foreground">Offline-First</span>
              </div>
              <h4 className="mt-3 text-2xl font-bold text-foreground">{ipc.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ipc.desc}</p>
              <ul className="mt-4 grid gap-2 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  Funciona 100% offline sem depender de sinal de internet
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  Controlo de acervo, utilizadores e empréstimos
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t flex items-center justify-between">
              <Link
                to="/portfolio/$slug"
                params={{ slug: ipc.slug }}
                className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:underline"
              >
                Conhecer o IPCBooks <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Gestão Escolar */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 text-xs font-bold text-sky-700">
                  {escola.tag}
                </span>
                <span className="text-xs font-semibold text-emerald-600 font-bold">+27% Cobranças em dia</span>
              </div>
              <h4 className="mt-3 text-2xl font-bold text-foreground">{escola.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{escola.desc}</p>
              <ul className="mt-4 grid gap-2 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  Cobrança e regularização de propinas automatizadas
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  Portal escolar com calendário e avisos aos encarregados
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t flex items-center justify-between">
              <Link
                to="/portfolio/$slug"
                params={{ slug: escola.slug }}
                className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:underline"
              >
                Conhecer Gestão Escolar <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Tecnologias Marquee ─── */}
      <section className="technology-band border-y" aria-labelledby="technology-title">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <div className="technology-band-heading text-center">
            <p className="eyebrow-label">Stack &amp; Ecossistema</p>
            <h2 id="technology-title" className="text-xl font-bold text-foreground sm:text-2xl">
              Tecnologias comprovadas para criar sistemas estáveis e escaláveis.
            </h2>
          </div>
          <div className="technology-marquee mt-8" aria-label="Todas as tecnologias e ferramentas utilizadas">
            <div className="technology-marquee-track">
              {[0, 1].map((copy) => (
                <div
                  className="technology-marquee-group"
                  key={copy}
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {technologies.map((technology) => (
                    <span className="technology-marquee-item" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Serviços Editoriais ─── */}
      <section className="services-section" aria-labelledby="services-title">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <SectionHead
            eyebrow="Serviços Especializados"
            title="Da estratégia tecnológica à execução no seu negócio."
            link={{ to: "/servicos", label: "Ver tabela de preços completa" }}
          />

          <div id="services-title" className="services-editorial-grid mt-12">
            {featuredServices.map(({ title, icon: Icon, desc, id }, index) => (
              <Link
                key={title}
                to="/servicos"
                hash={`grupo-${index}`}
                className="service-editorial-card group"
              >
                <span className="service-editorial-number">0{index + 1}</span>
                <Icon aria-hidden="true" className="service-editorial-icon" />
                <h3 className="mt-4 text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
                <span className="service-editorial-link mt-6">
                  Saber mais <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          {/* Matriz de Capacidades Estruturada */}
          <div className="mt-14 rounded-2xl border bg-surface p-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="eyebrow-decorated">Matriz de Competências</p>
              <h3 className="mt-2 text-2xl font-bold text-foreground">
                Tudo o que a sua empresa precisa num único parceiro de tecnologia.
              </h3>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {capabilityGroups.map((group) => (
                <div key={group.category} className="rounded-xl border bg-card p-5">
                  <h4 className="font-bold text-primary text-base">{group.category}</h4>
                  <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-sky-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center sm:text-left">
              <Link
                to="/servicos"
                className="reference-secondary-button inline-flex"
              >
                Consultar catálogo de serviços e preços de referência →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Valores + Casos de Sucesso ─── */}
      <section className="border-y bg-surface">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHead
              eyebrow="Porquê a Cachilúvia?"
              title="Um parceiro próximo, do diagnóstico à entrega e acompanhamento."
            />
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Não vendemos apenas software pronto. Desenvolvemos com foco nos problemas específicos da sua operação, oferecendo apoio contínuo no terreno em Angola.
            </p>
            <ul className="mt-8 grid gap-4">
              {values.slice(0, 5).map(([title, description]) => (
                <li key={title} className="flex gap-3 rounded-lg border bg-card p-3.5 shadow-sm">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed">
                    <span className="font-bold text-foreground">{title}:</span>{" "}
                    <span className="text-muted-foreground">{description}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5">
            <p className="eyebrow-decorated">Resultados Comprovados</p>
            <h3 className="text-2xl font-bold text-foreground">Casos de sucesso com impacto verificável.</h3>

            {cases.map((item) => (
              <article key={item.client} className="case-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-700">{item.sector}</p>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">Verificado</span>
                </div>
                <h4 className="mt-2 text-lg font-bold text-foreground">{item.client}</h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Desafio:</span> {item.challenge}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Solução:</span> {item.solution}
                </p>

                <div className="mt-4 flex gap-6 border-t pt-4">
                  {item.metrics.map(([value, label]) => (
                    <div key={label}>
                      <p className="case-metric-value">{value}</p>
                      <p className="text-xs text-muted-foreground font-medium">{label}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Processo de Trabalho ─── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <SectionHead
          eyebrow="Metodologia & Processo"
          title="Como transformamos a sua ideia em resultado."
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, description], index) => (
            <li key={title} className="steps-item">
              <p className="steps-number">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
      <p className="sr-only">{company.name}</p>
    </>
  );
}
