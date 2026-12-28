import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects, processSteps } from "@/lib/site-data";
import { WebGLMediaPlane } from "@/components/webgl/WebGLMediaPlane";
import { ContactSection } from "@/components/site/ContactSection";
import { JsonLd } from "@/components/site/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";

export const Route = createFileRoute("/processo/$id")({
  loader: ({ params }) => {
    const index = processSteps.findIndex((step) => step.id === params.id);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const step = processSteps[loaderData?.index ?? 0];
    if (!step) return { meta: [{ title: "Etapa não encontrada · Cachiluvia Soluções" }] };
    return {
      meta: [
        { title: `${step.n} · ${step.title} | Processos · Cachiluvia` },
        {
          name: "description",
          content: `${step.title}: ${step.tagline}. Objectivos, actividades, responsabilidades e entregáveis.`,
        },
        { property: "og:title", content: `${step.title} · Cachiluvia Soluções` },
        { property: "og:description", content: step.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://cachiluvia.com/processo/${step.id}` },
      ],
      links: [{ rel: "canonical", href: `https://cachiluvia.com/processo/${step.id}` }],
    };
  },
  component: ProcessDetailPage,
});

function ProcessDetailPage() {
  const { index } = Route.useLoaderData();
  const step = processSteps[index]!;
  const previous = processSteps[index - 1];
  const next = processSteps[index + 1];
  const [contactTopic, setContactTopic] = useState("Software & SaaS");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredWork = projects.slice(0, 3);

  return (
    <div className="svc-lusion-page has-scroll-thread">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Processo", path: "/processo" },
            { name: step.title, path: `/processo/${step.id}` },
          ]),
          ...(step.faqs.length > 0 ? [buildFaqSchema(step.faqs)] : []),
        ]}
      />
      {/* 1. LIGHT LUSION CASE-DETAIL HERO */}
      <section
        className="port-lu-detail-hero"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container">
          <Link to="/processo" className="svc-lu-back-link">
            <ArrowLeft size={15} />
            <span>Todos os processos</span>
          </Link>

          <div className="port-lu-detail-hero-grid">
            <div className="port-lu-detail-copy">
              <span className="svc-lu-detail-code">
                {step.n} / 0{processSteps.length} · {step.badge}
              </span>
              <h1 className="svc-bench-title">{step.title}</h1>
              <p className="svc-bench-lead">{step.description}</p>

              <div className="port-lu-detail-meta-strip">
                <div>
                  <small>Duração indicativa</small>
                  <strong>{step.duration}</strong>
                </div>
                <div>
                  <small>Foco principal</small>
                  <strong>{step.tagline}</strong>
                </div>
              </div>

              <div className="svc-lu-detail-actions">
                <a href="#contacto" className="svc-bench-pill-cta">
                  <span>Aplicar no meu projecto</span>
                  <ArrowUpRight size={15} />
                </a>
                {next && (
                  <Link
                    to="/processo/$id"
                    params={{ id: next.id }}
                    className="svc-lu-ghost-link"
                  >
                    Próxima: {next.title} <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>

            <div className="port-lu-detail-media">
              <WebGLMediaPlane
                src={step.image}
                alt={step.title}
                className="lusion-featured-media-plane"
                tint={[0.1, 0.19, 0.98]}
                loading="eager"
              />
            </div>
          </div>

          {/* Step Switcher Strip */}
          <nav className="proc-lu-step-strip" aria-label="Etapas do processo">
            {processSteps.map((item, i) => (
              <Link
                key={item.id}
                to="/processo/$id"
                params={{ id: item.id }}
                className={`proc-lu-step-pill ${i === index ? "is-active" : ""}`}
              >
                <strong>{item.n}</strong>
                <span>{item.title}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. DARK DEEP-DIVE: OBJECTIVE, ROLES, TIMELINE, DELIVERABLES, CRITERIA & FAQ */}
      <section
        className="svc-lu-detail-dark is-overview-dark"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <div className="port-lu-context-grid">
            <div>
              <h2>O que procuramos alcançar.</h2>
              <p>{step.summary}</p>
              <p style={{ marginTop: 14 }}>{step.highlight}</p>
            </div>
            <div className="proc-lu-roles-col">
              <div className="proc-lu-role-box">
                <small>Cachiluvia</small>
                <p>{step.ourRole}</p>
              </div>
              <div className="proc-lu-role-box">
                <small>Cliente</small>
                <p>{step.clientRole}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="port-lu-flow-block">
            <h2 style={{ marginBottom: 28 }}>Como acontece na prática.</h2>
            <div className="svc-lu-practice-grid">
              {step.timeline.map((item) => (
                <div key={item.phase} className="svc-lu-practice-col">
                  <span>
                    {item.phase}
                    {item.duration ? ` · ${item.duration}` : ""}
                  </span>
                  <h3 style={{ margin: "6px 0 8px", fontSize: "1.12rem", fontWeight: 500 }}>
                    {item.title}
                  </h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div className="port-lu-flow-block">
            <h2 style={{ marginBottom: 24 }}>O que fica definido ou entregue.</h2>
            <ul className="port-lu-benefits-grid">
              {step.deliverables.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {step.secondaryImage && (
            <figure className="proc-lu-secondary-fig">
              <img src={step.secondaryImage.url} alt={step.secondaryImage.caption} loading="lazy" />
              <figcaption>{step.secondaryImage.caption}</figcaption>
            </figure>
          )}

          {/* Execution Criteria & Tools */}
          <div className="port-lu-flow-block">
            <h2 style={{ marginBottom: 28 }}>Critérios de execução.</h2>
            <div className="svc-lu-practice-grid">
              {step.practices.map((item, i) => (
                <div key={item.title} className="svc-lu-practice-col">
                  <span>0{i + 1}</span>
                  <h3 style={{ margin: "6px 0 8px", fontSize: "1.12rem", fontWeight: 500 }}>
                    {item.title}
                  </h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="port-lu-tech-row" style={{ marginBottom: 64 }}>
            <h3>Ferramentas e meios</h3>
            <div className="port-lu-tech-pills">
              {step.tools.map((tool) => (
                <span key={tool} className="is-service">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Step FAQs */}
          {step.faqs.length > 0 && (
            <div className="proc-lu-faq-block">
              <h2>O que importa saber.</h2>
              <div className="proc-lu-faq-list">
                {step.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className={`proc-lu-faq-item ${isOpen ? "is-open" : ""}`}>
                      <button
                        type="button"
                        className="proc-lu-faq-trigger"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.q}</span>
                        <strong>{isOpen ? "-" : "+"}</strong>
                      </button>
                      {isOpen && <p className="proc-lu-faq-answer">{faq.a}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Previous / Next Phase Pagination */}
          <nav className="proc-lu-pagination" aria-label="Navegação entre etapas">
            {previous ? (
              <Link to="/processo/$id" params={{ id: previous.id }} className="proc-lu-page-link">
                <small>Etapa anterior</small>
                <strong>
                  <ArrowLeft size={16} /> {previous.n} · {previous.title}
                </strong>
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link
                to="/processo/$id"
                params={{ id: next.id }}
                className="proc-lu-page-link is-next"
              >
                <small>Próxima etapa</small>
                <strong>
                  {next.n} · {next.title} <ArrowRight size={16} />
                </strong>
              </Link>
            ) : (
              <a href="#contacto" className="proc-lu-page-link is-next">
                <small>Próximo passo</small>
                <strong>
                  Iniciar projecto <ArrowUpRight size={16} />
                </strong>
              </a>
            )}
          </nav>
        </div>
      </section>

      {/* 3. LIGHT RELATED PROJECTS - IDENTICAL TO HOME WEBGL SHOWCASE */}
      <section
        id="projetos"
        className="lusion-featured-section is-light-band"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container">
          <div className="lusion-featured-head">
            <div className="lusion-featured-left">
              <h2 className="lusion-featured-title">Projectos reais</h2>
            </div>
            <div className="lusion-featured-right">
              <p className="lusion-featured-note">
                Soluções entregues com este mesmo rigor de processo, do levantamento à operação.
              </p>
              <Link to="/portfolio" className="lusion-pill-link">
                <span className="lusion-pill-dot" aria-hidden="true" />
                <span>Ver portfólio</span>
              </Link>
            </div>
          </div>

          <div className="lusion-featured-grid">
            {featuredWork.map((project, idx) => (
              <article
                key={project.slug}
                className={`lusion-featured-card ${idx % 2 === 1 ? "is-offset" : ""}`}
              >
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: project.slug }}
                  className="lusion-featured-media"
                  data-cursor-label="VER"
                  onClick={(e) =>
                    triggerProjectPortal(e, {
                      to: `/portfolio/${project.slug}`,
                      image: project.img,
                      title: project.name,
                    })
                  }
                >
                  <WebGLMediaPlane
                    src={project.img ?? "/og-cover.jpg"}
                    alt={project.imageAlt ?? project.name}
                    className="lusion-featured-media-plane"
                    tint={idx % 2 === 0 ? [0.1, 0.19, 0.98] : [0.06, 0.12, 0.34]}
                  />
                </Link>
                <div className="lusion-featured-meta">
                  <div>
                    <span className="lusion-featured-sector">
                      {project.tag} · {project.year}
                    </span>
                    <h3>
                      <Link
                        to="/portfolio/$slug"
                        params={{ slug: project.slug }}
                        onClick={(e) =>
                          triggerProjectPortal(e, {
                            to: `/portfolio/${project.slug}`,
                            image: project.img,
                            title: project.name,
                          })
                        }
                      >
                        {project.name}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: project.slug }}
                    className="lusion-featured-arrow"
                    aria-label={`Abrir ${project.name}`}
                    onClick={(e) =>
                      triggerProjectPortal(e, {
                        to: `/portfolio/${project.slug}`,
                        image: project.img,
                        title: project.name,
                      })
                    }
                  >
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GLOBAL FULL-BLEED BRAND CONTACT */}
      <ContactSection topic={contactTopic} onTopicChange={setContactTopic} />
    </div>
  );
}
