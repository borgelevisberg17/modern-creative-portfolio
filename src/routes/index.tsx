import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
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

const serviceKickers = ["Software & soluções digitais", "Suporte & tecnologia", "Gestão & consultoria", "Formação & capacitação"];
const processIcons = [Workflow, BriefcaseBusiness, Code2, Check] as const;

function Home() {
  const featuredProjects = projects.slice(0, 4);
  const featuredSteps = processSteps.slice(0, 4);

  return (
    <main className="ch-home">
      <section className="ch-hero cch-hero" aria-labelledby="ch-hero-title">
        <div className="cch-hero-blueprint" aria-hidden="true" />
        <div className="cch-hero-inner">
          <div className="cch-hero-copy">
            <p className="cch-eyebrow"><span className="cch-live-dot" /> EMPRESA ANGOLANA</p>
            <h1 id="ch-hero-title">
              Tecnologia que resolve.<br />
              <span>Gestão que faz avançar.</span>
            </h1>
            <p className="cch-hero-lead">
              Criamos software e melhoramos operações de empresas e instituições, com soluções digitais, gestão, suporte técnico e formação.
            </p>
            <div className="cch-hero-actions">
              <Link className="cch-primary-action" to="/contacto">Falar connosco <ArrowUpRight size={18} /></Link>
              <Link className="cch-secondary-action" to="/portfolio">Ver projectos <ArrowRight size={17} /></Link>
            </div>
          </div>

          <div className="cch-hero-stage">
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
            <h2 id="ch-capabilities-title">Tecnologia e gestão para desafios reais.</h2>
          </div>
          <p className="ch-capabilities-lead">
            Unimos software, suporte técnico, consultoria e formação numa resposta coordenada.
          </p>
        </div>
        <div className="ch-capability-list">
          {landingServices.map((item, index) => {
            const focusAreas = item.ids.slice(0, 3).map((id) => services.find((service) => service.id === id)?.title).filter((title): title is string => Boolean(title));
            return (
              <Link
                key={item.title}
                to="/servicos/$id"
                params={{ id: item.ids[0] }}
                className="ch-capability-row"
              >
                <span className="ch-capability-index">0{index + 1}<i> / 04</i></span>
                <div className="ch-capability-main">
                  <p className="ch-card-kicker">{serviceKickers[index]}</p>
                  <h3>{item.title}</h3>
                </div>
                <div className="ch-capability-detail">
                  <p>{item.description}</p>
                  <div className="ch-capability-focus">
                    {focusAreas.map((area) => <span key={area}>{area}</span>)}
                  </div>
                </div>
                <span className="ch-capability-direction" aria-hidden="true"><ArrowUpRight size={22} /></span>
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
        <div className="ch-projects-layout">
          {featuredProjects[0] && (
            <Link
              to="/portfolio/$slug"
              params={{ slug: featuredProjects[0].slug }}
              className="ch-project-lead"
            >
              <div className="ch-project-lead-visual">
                <img src={featuredProjects[0].img} alt={featuredProjects[0].imageAlt ?? `Imagem do projecto ${featuredProjects[0].name}`} loading="lazy" />
                <span className="ch-project-lead-label">EM DESTAQUE <i>·</i> 01</span>
                <span className="ch-project-lead-open"><ArrowUpRight size={21} /></span>
              </div>
              <div className="ch-project-lead-copy">
                <div className="ch-project-meta"><span>{featuredProjects[0].tag}</span><span>{featuredProjects[0].year}</span></div>
                <h3>{featuredProjects[0].name}</h3>
                <p>{featuredProjects[0].desc}</p>
                <div className="ch-project-tags">
                  {featuredProjects[0].services.slice(0, 3).map((service) => <span key={service}>{service}</span>)}
                </div>
                <span className="ch-project-cta">Ver estudo de projecto <ArrowRight size={16} /></span>
              </div>
            </Link>
          )}
          <div className="ch-project-list">
            {featuredProjects.slice(1).map((project, index) => (
              <Link
                key={project.slug}
                to="/portfolio/$slug"
                params={{ slug: project.slug }}
                className="ch-project-row"
              >
                <div className="ch-project-row-image">
                  <img src={project.img} alt={project.imageAlt ?? `Imagem do projecto ${project.name}`} loading="lazy" />
                </div>
                <div className="ch-project-row-copy">
                  <span className="ch-project-row-meta">0{index + 2} <i>·</i> {project.tag}</span>
                  <h3>{project.name}</h3>
                  <p>{project.desc}</p>
                  <span className="ch-project-row-link">Conhecer projecto <ArrowRight size={14} /></span>
                </div>
                <span className="ch-project-row-open" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ch-method" aria-labelledby="ch-method-title">
        <div className="ch-method-intro">
          <p className="ch-eyebrow"><span /> Como trabalhamos</p>
          <h2 id="ch-method-title">O trabalho começa por <em>compreender.</em></h2>
          <p>Não partimos directamente para ferramentas ou funcionalidades. Primeiro percebemos como a sua organização funciona; depois definimos, construímos e acompanhamos uma resposta adequada.</p>
          <Link to="/processo" className="ch-method-link">Ver o processo completo <ArrowUpRight size={17} /></Link>
          <div className="ch-method-note"><span className="ch-method-note-mark" /> <span>Decisões alinhadas com o contexto, as pessoas e os objectivos do projecto.</span></div>
        </div>
        <div className="ch-method-flow">
          <div className="ch-method-flow-heading"><span>DO PRIMEIRO CONTACTO À EVOLUÇÃO</span><span>01 — 04</span></div>
          <div className="ch-method-steps">
            {featuredSteps.map((step, index) => {
              const Icon = processIcons[index] ?? Check;
              return (
                <Link key={step.id} to="/processo/$id" params={{ id: step.id }} className="ch-method-step">
                  <span className="ch-method-step-index">0{index + 1}</span>
                  <div className="ch-method-step-body">
                    <div className="ch-method-step-title"><h3>{step.title}</h3><Icon size={19} strokeWidth={1.7} /></div>
                    <p>{step.summary}</p>
                  </div>
                  <ArrowUpRight className="ch-method-step-arrow" size={18} />
                </Link>
              );
            })}
          </div>
          <p className="ch-method-footnote">O âmbito e as etapas são ajustados à natureza de cada trabalho.</p>
        </div>
      </section>

      <section className="ch-expertise" aria-labelledby="ch-expertise-title">
        <div className="ch-expertise-top">
          <div className="ch-expertise-heading">
            <p className="ch-eyebrow"><span /> A nossa capacidade</p>
            <h2 id="ch-expertise-title">Competências diferentes. <em>Uma resposta integrada.</em></h2>
          </div>
          <p className="ch-expertise-lead">A Cachiluvia reúne competências para actuar em várias frentes de uma mesma organização — da tecnologia à gestão, do suporte à capacitação.</p>
        </div>
        <div className="ch-expertise-grid">
          {landingServices.map((area, index) => {
            const areaServices = area.ids.map((id) => services.find((service) => service.id === id)).filter((service) => Boolean(service));
            return (
              <article className="ch-expertise-area" key={area.title}>
                <span className="ch-expertise-number">0{index + 1}</span>
                <div className="ch-expertise-area-copy">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <div className="ch-expertise-skills">
                    {areaServices.map((service) => service && (
                      <Link key={service.id} to="/servicos/$id" params={{ id: service.id }}>{service.title}<ArrowUpRight size={13} /></Link>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="ch-tech-row">
          <span>Ferramentas e tecnologias que utilizamos</span>
          <div>{technologies.slice(0, 9).map((technology) => <span key={technology}>{technology}</span>)}</div>
        </div>
      </section>

      <section className="ch-contact" aria-labelledby="ch-contact-title">
        <div className="ch-contact-image" aria-hidden="true" />
        <div className="ch-contact-copy">
          <p className="ch-eyebrow"><span /> Vamos conversar</p>
          <h2 id="ch-contact-title">O próximo passo começa <em>com uma conversa.</em></h2>
          <p>Reserve um momento com a nossa equipa. Vamos conhecer o seu desafio, esclarecer prioridades e perceber como podemos ajudar.</p>
        </div>
        <div className="ch-contact-actions">
          <a className="ch-button ch-button-dark ch-contact-primary" href={company.calendlyHref} target="_blank" rel="noreferrer">
            Agendar uma reunião <ArrowUpRight size={17} />
          </a>
          <a className="ch-contact-secondary" href={company.whatsappHref} target="_blank" rel="noreferrer">
            Prefere falar agora? WhatsApp <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}
