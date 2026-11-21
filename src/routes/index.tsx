import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  Code2,
  GraduationCap,
  Network,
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
      <section className="ch-hero cch-hero" aria-labelledby="ch-hero-title">
        <div className="cch-hero-blueprint" aria-hidden="true" />
        <div className="cch-hero-inner">
          <div className="cch-hero-copy">
            <p className="cch-eyebrow"><span className="cch-live-dot" /> EMPRESA ANGOLANA <span className="cch-eyebrow-divider">/</span> CAMACUPA, BIÉ</p>
            <h1 id="ch-hero-title">
              Tecnologia que resolve.<br />
              <span>Gestão que faz avançar.</span>
            </h1>
            <p className="cch-hero-lead">
              Desenvolvemos software e organizamos operações para empresas e instituições angolanas — da facturação e gestão financeira ao suporte técnico e à capacitação das equipas.
            </p>
            <div className="cch-hero-actions">
              <Link className="cch-primary-action" to="/contacto">Falar sobre o meu projecto <ArrowUpRight size={18} /></Link>
              <Link className="cch-secondary-action" to="/portfolio">Ver o que já construímos <ArrowRight size={17} /></Link>
            </div>
            <div className="cch-hero-proof">
              <span className="cch-proof-rule" />
              <span>Da necessidade no terreno à solução em funcionamento.</span>
            </div>
          </div>

          <div className="cch-hero-stage">
            <div className="cch-stage-coordinate cch-coordinate-top">09° 41' S <span>·</span> 16° 46' E</div>
            <div className="cch-stage-orbit" aria-hidden="true"><span /><span /><span /></div>
            <div className="cch-stage-monogram" aria-hidden="true">CS</div>
            <div className="cch-stage-photo">
              <img
                src="/cachiluvia-ceo-arms-crossed-slim.png"
                alt="Directora executiva da Cachiluvia Soluções"
                width={1024}
                height={1280}
                fetchPriority="high"
              />
            </div>
            <div className="cch-stage-caption">
              <span className="cch-caption-mark" />
              <span><strong>Cachiluvia Soluções</strong><small>Gestão &amp; Serviços, Lda.</small></span>
            </div>
            <div className="cch-project-chip cch-chip-one">
              <span className="cch-chip-index">01</span>
              <span><strong>KwanzaFiscal</strong><small>Facturação &amp; gestão</small></span>
              <span className="cch-chip-signal" />
            </div>
            <div className="cch-project-chip cch-chip-two">
              <span className="cch-chip-index">02</span>
              <span><strong>Aequitas</strong><small>Gestão financeira</small></span>
              <span className="cch-chip-signal" />
            </div>
            <div className="cch-project-chip cch-chip-three">
              <span className="cch-chip-index">03</span>
              <span><strong>SIGAV</strong><small>Gestão institucional</small></span>
              <span className="cch-chip-signal" />
            </div>
            <div className="cch-stage-coordinate cch-coordinate-bottom">TECNOLOGIA <span>×</span> OPERAÇÃO <span>×</span> PESSOAS</div>
          </div>
        </div>
        <div className="cch-hero-bottomline">
          <span>UMA EMPRESA. VÁRIAS COMPETÊNCIAS. UM SÓ COMPROMISSO.</span>
          <span>ANGOLA <i>—</i> DESDE A REALIDADE LOCAL</span>
        </div>
      </section>

      <section className="ch-capabilities" aria-labelledby="ch-capabilities-title">
        <div className="ch-capabilities-heading">
          <div className="ch-section-intro">
            <p className="ch-eyebrow"><span /> O que fazemos</p>
            <h2 id="ch-capabilities-title">Competências diferentes. Uma resposta integrada para o seu negócio.</h2>
          </div>
          <p className="ch-capabilities-lead">
            Da tecnologia à gestão, reunimos as áreas necessárias para resolver problemas concretos e acompanhar cada projecto até à sua implementação.
          </p>
        </div>
        <div className="ch-capability-grid">
          {landingServices.map((item, index) => {
            const Icon = serviceIcons[index] ?? Code2;
            return (
              <Link
                key={item.title}
                to="/servicos/$id"
                params={{ id: item.ids[0] }}
                className="ch-capability-card"
              >
                <div className="ch-capability-top">
                  <span className="ch-card-number">0{index + 1} <i>/ 04</i></span>
                  <span className="ch-icon-box"><Icon size={22} strokeWidth={1.7} /></span>
                </div>
                <p className="ch-card-kicker">{serviceKickers[index]}</p>
                <h3>{item.title}</h3>
                <p className="ch-card-description">{item.description}</p>
                <div className="ch-capability-footer">
                  <span>{item.ids.length} {item.ids.length === 1 ? "serviço relacionado" : "serviços relacionados"}</span>
                  <span className="ch-card-arrow" aria-label="Explorar especialidade"><ArrowUpRight size={19} /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="ch-projects" aria-labelledby="ch-projects-title">
        <div className="ch-projects-heading">
          <div>
            <p className="ch-eyebrow"><span /> Projectos em destaque</p>
            <h2 id="ch-projects-title">Soluções reais para <em>desafios reais.</em></h2>
            <p className="ch-projects-intro">Conheça alguns produtos que estamos a desenvolver para responder a necessidades concretas de empresas e operações em Angola.</p>
          </div>
          <Link to="/portfolio" className="ch-outline-link">Explorar todos os projectos <ArrowUpRight size={16} /></Link>
        </div>
        {featuredProjects[0] && (
          <Link
            to="/portfolio/$slug"
            params={{ slug: featuredProjects[0].slug }}
            className="ch-project-featured"
          >
            <div className="ch-project-featured-image">
              <img src={featuredProjects[0].img} alt={featuredProjects[0].imageAlt ?? `Imagem do projecto ${featuredProjects[0].name}`} loading="lazy" />
              <span className="ch-project-featured-index">01 / 03</span>
              <span className="ch-project-open"><ArrowUpRight size={20} /></span>
            </div>
            <div className="ch-project-featured-copy">
              <div className="ch-project-meta"><span>{featuredProjects[0].tag}</span><span>{featuredProjects[0].year}</span></div>
              <h3>{featuredProjects[0].name}</h3>
              <p>{featuredProjects[0].desc}</p>
              <div className="ch-project-tags">
                {featuredProjects[0].services.slice(0,3).map((service) => <span key={service}>{service}</span>)}
              </div>
              <span className="ch-project-cta">Conhecer o projecto <ArrowRight size={16} /></span>
            </div>
          </Link>
        )}
        <div className="ch-project-grid">
          {featuredProjects.slice(1).map((project, index) => (
            <Link
              key={project.slug}
              to="/portfolio/$slug"
              params={{ slug: project.slug }}
              className="ch-project-card"
            >
              <div className="ch-project-image">
                <img src={project.img} alt={project.imageAlt ?? `Imagem do projecto ${project.name}`} loading="lazy" />
                <span className="ch-project-open"><ArrowUpRight size={20} /></span>
                <span className="ch-project-count">0{index + 2}</span>
              </div>
              <div className="ch-project-meta"><span>{project.tag}</span><span>{project.year}</span></div>
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <span className="ch-project-cta">Conhecer projecto <ArrowRight size={15} /></span>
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
