import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  Code2,
  Cpu,
  GraduationCap,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { company, landingServices, projects, processSteps, services, technologies } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachiluvia Soluções — Tecnologia, Consultoria e Gestão" },
      {
        name: "description",
        content:
          "Apoiamos empresas e instituições na criação de soluções digitais, na organização do negócio e na capacitação das suas equipas.",
      },
      { property: "og:title", content: "Cachiluvia Soluções — Tecnologia, Consultoria e Gestão" },
      {
        property: "og:description",
        content: "Tecnologia, consultoria e gestão para transformar desafios em progresso.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/" },
      { property: "og:image", content: "https://cachiluvia.com/og-cover.jpg" },
      { name: "twitter:image", content: "https://cachiluvia.com/og-cover.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/" }],
  }),
  component: Home,
});

const serviceIcons = [Code2, Network, BarChart3, GraduationCap] as const;
const serviceKickers = ["Engenharia digital", "Infraestrutura & continuidade", "Estratégia & operação", "Pessoas & marca"];
const processIcons = [Workflow, BriefcaseBusiness, Code2, Check] as const;

function Home() {
  const featuredProjects = projects.slice(0, 3);
  const featuredSteps = processSteps.slice(0, 4);

  return (
    <main className="ch-home">
      <section className="ch-hero" aria-labelledby="ch-hero-title">
        <div className="ch-hero-backdrop" aria-hidden="true" />
        <div className="ch-hero-inner">
          <div className="ch-hero-copy">
            <p className="ch-eyebrow"><span /> Tecnologia <i>·</i> Estratégia <i>·</i> Resultados</p>
            <h1 id="ch-hero-title">
              O próximo passo do seu negócio começa com <em>boas decisões.</em>
            </h1>
            <p className="ch-hero-lead">
              Unimos tecnologia, consultoria e gestão para resolver desafios reais, simplificar operações e preparar empresas para crescer.
            </p>
            <div className="ch-hero-actions">
              <a className="ch-button ch-button-dark" href={company.calendlyHref} target="_blank" rel="noreferrer">
                Fale com a nossa equipa <ArrowUpRight size={17} />
              </a>
              <Link className="ch-text-link" to="/portfolio">Conheça os projectos <ArrowRight size={16} /></Link>
            </div>
            <div className="ch-hero-note">
              <span className="ch-note-mark"><Check size={14} /></span>
              <span>Uma parceria próxima, com visão técnica e compreensão do negócio.</span>
            </div>
          </div>
          <div className="ch-hero-visual">
            <div className="ch-portrait-wash" aria-hidden="true" />
            <div className="ch-portrait-frame">
              <img
                src="/cachiluvia-ceo-arms-crossed-slim.png"
                alt="Directora executiva da Cachiluvia Soluções"
                width={1024}
                height={1280}
                fetchPriority="high"
              />
            </div>
            <div className="ch-portrait-caption">
              <span className="ch-caption-line" />
              <div><strong>Cachiluvia Soluções</strong><small>Gestão e Serviços, Lda.</small></div>
            </div>
            <div className="ch-hero-index" aria-hidden="true">01 <span>/ 04</span></div>
          </div>
        </div>
        <div className="ch-hero-bottom">
          <span>Da ideia à operação.</span>
          <span className="ch-scroll-cue">Explore a nossa abordagem <span>↓</span></span>
        </div>
      </section>

      <section className="ch-capabilities" aria-labelledby="ch-capabilities-title">
        <div className="ch-section-intro">
          <p className="ch-eyebrow"><span /> O que fazemos</p>
          <h2 id="ch-capabilities-title">Um parceiro para os desafios que não se resolvem com uma única ferramenta.</h2>
          <p>Da primeira análise à implementação, reunimos competências que trabalham melhor em conjunto.</p>
        </div>
        <div className="ch-capability-grid">
          {landingServices.map((item, index) => {
            const Icon = serviceIcons[index] ?? Code2;
            return (
              <Link key={item.title} to="/servicos" className="ch-capability-card">
                <div className="ch-capability-top">
                  <span className="ch-card-number">0{index + 1}</span>
                  <span className="ch-icon-box"><Icon size={21} strokeWidth={1.8} /></span>
                </div>
                <p className="ch-card-kicker">{serviceKickers[index]}</p>
                <h3>{item.title}</h3>
                <p className="ch-card-description">{item.description}</p>
                <span className="ch-card-arrow" aria-label="Explorar especialidade"><ArrowUpRight size={19} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="ch-projects" aria-labelledby="ch-projects-title">
        <div className="ch-projects-heading">
          <div>
            <p className="ch-eyebrow"><span /> Trabalho que se pode explorar</p>
            <h2 id="ch-projects-title">Ideias transformadas em <em>produtos e experiências.</em></h2>
          </div>
          <Link to="/portfolio" className="ch-outline-link">Ver portfólio completo <ArrowUpRight size={16} /></Link>
        </div>
        <div className="ch-project-grid">
          {featuredProjects.map((project, index) => (
            <Link
              key={project.slug}
              to="/portfolio/$slug"
              params={{ slug: project.slug }}
              className={`ch-project-card ch-project-card-${index + 1}`}
            >
              <div className="ch-project-image">
                <img src={project.img} alt={project.imageAlt ?? `Imagem do projecto ${project.name}`} loading="lazy" />
                <span className="ch-project-open"><ArrowUpRight size={20} /></span>
                <span className="ch-project-count">0{index + 1}</span>
              </div>
              <div className="ch-project-meta"><span>{project.tag}</span><span>{project.year}</span></div>
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <span className="ch-project-cta">Explorar projecto <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ch-method" aria-labelledby="ch-method-title">
        <div className="ch-method-copy">
          <p className="ch-eyebrow"><span /> Como trabalhamos</p>
          <h2 id="ch-method-title">Clareza antes de começar. <em>Rigor até entregar.</em></h2>
          <p>Um processo transparente para reduzir incerteza, alinhar expectativas e manter cada decisão ligada aos objectivos do projecto.</p>
          <Link to="/processo" className="ch-button ch-button-light">Conheça o processo <ArrowUpRight size={17} /></Link>
        </div>
        <div className="ch-method-steps">
          {featuredSteps.map((step, index) => {
            const Icon = processIcons[index] ?? Check;
            return (
              <Link key={step.id} to="/processo/$id" params={{ id: step.id }} className="ch-method-step">
                <div className="ch-step-top"><span>{step.n}</span><Icon size={20} strokeWidth={1.7} /></div>
                <h3>{step.title}</h3>
                <p>{step.summary}</p>
                <span className="ch-step-arrow"><ArrowUpRight size={16} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="ch-expertise" aria-labelledby="ch-expertise-title">
        <div className="ch-expertise-heading">
          <p className="ch-eyebrow"><span /> Competências integradas</p>
          <h2 id="ch-expertise-title">A capacidade certa para cada etapa do seu negócio.</h2>
        </div>
        <div className="ch-expertise-list">
          {services.slice(0, 8).map((service) => (
            <Link key={service.id} to="/servicos/$id" params={{ id: service.id }} className="ch-expertise-item">
              <span>{service.n}</span><strong>{service.title}</strong><ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
        <div className="ch-tech-row">
          <span>Tecnologias e ferramentas</span>
          <div>{technologies.slice(0, 9).map((technology) => <span key={technology}>{technology}</span>)}</div>
        </div>
      </section>

      <section className="ch-contact" aria-labelledby="ch-contact-title">
        <div className="ch-contact-image" aria-hidden="true" />
        <div className="ch-contact-copy">
          <p className="ch-eyebrow"><span /> Vamos conversar</p>
          <h2 id="ch-contact-title">Tem um desafio? <em>Vamos pensar na solução.</em></h2>
          <p>Conte-nos o que pretende melhorar. A nossa equipa ajuda a identificar o caminho mais adequado para a sua realidade.</p>
        </div>
        <div className="ch-contact-actions">
          <a className="ch-button ch-button-dark" href={company.whatsappHref} target="_blank" rel="noreferrer">Falar pelo WhatsApp <ArrowUpRight size={17} /></a>
          <Link className="ch-contact-secondary" to="/contacto">Outras formas de contacto <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
