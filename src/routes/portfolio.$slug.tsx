import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
} from "lucide-react";
import { projects, projectStories, company } from "@/lib/site-data";
import { WebGLMediaPlane } from "@/components/webgl/WebGLMediaPlane";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";
import { ContactSection } from "@/components/site/ContactSection";
import { JsonLd } from "@/components/site/JsonLd";
import { buildBreadcrumbSchema, buildProjectSchema } from "@/lib/seo";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const title = project
      ? `${project.name} · Projectos · Cachiluvia`
      : "Projecto · Cachiluvia Soluções";
    const url = `https://cachiluvia.com/portfolio/${project?.slug ?? ""}`;
    const image = project?.img ? `https://cachiluvia.com${project.img}` : undefined;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: project?.desc ?? "Projecto desenvolvido pela Cachiluvia Soluções.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: project?.desc ?? "Projecto desenvolvido pela Cachiluvia Soluções.",
        },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: () => (
    <main className="svc-lusion-page svc-lu-not-found" data-scroll-band="true" data-theme="light">
      <div className="lusion-container">
        <h1>Este projecto não foi encontrado.</h1>
        <Link to="/portfolio" className="svc-bench-pill-cta">
          Voltar aos projectos
        </Link>
      </div>
    </main>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const [contactTopic, setContactTopic] = useState<string>("Software & SaaS");
  const story = projectStories[project.slug];
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const contactHref =
    project.demoHref ??
    `${company.whatsappHref}?text=${encodeURIComponent(
      `Olá Cachiluvia, gostaria de saber mais sobre ${project.name}.`,
    )}`;

  return (
    <main className="svc-lusion-page port-lusion-detail">
      <JsonLd
        data={[
          buildProjectSchema(project),
          buildBreadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Projectos", path: "/portfolio" },
            { name: project.name, path: `/portfolio/${project.slug}` },
          ]),
        ]}
      />
      {/* 1. LIGHT LUSION CASE STUDY HERO */}
      <section
        className="port-lu-detail-hero is-light-band"
        id="projecto-detalhe-hero"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container">
          <Link to="/portfolio" className="svc-lu-back-link">
            <ArrowLeft size={15} />
            <span>Projectos</span>
          </Link>

          <div className="port-lu-detail-hero-grid">
            <div>
              <span className="svc-lu-detail-code">
                {project.tag} · {project.year}
              </span>
              <motion.h1
                className="svc-bench-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                {project.name}
              </motion.h1>
              <p className="svc-bench-lead">{story?.promise ?? project.desc}</p>

              <div className="port-lu-detail-meta-strip">
                <div>
                  <small>
                    {project.client === "Produto Cachiluvia" ? "Produto próprio" : "Cliente"}
                  </small>
                  <strong>
                    {project.client === "Produto Cachiluvia"
                      ? "Cachiluvia Soluções"
                      : project.client}
                  </strong>
                </div>
                <div>
                  <small>Ano</small>
                  <strong>{project.year}</strong>
                </div>
              </div>

              <div className="svc-lu-detail-cta-row">
                <a
                  href={contactHref}
                  target="_blank"
                  rel="noreferrer"
                  className="svc-bench-pill-cta"
                >
                  Pedir informações
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="svc-lu-ghost-link"
                  >
                    <span>Abrir projecto</span>
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </div>

            <div className="port-lu-detail-visual">
              <div className="lusion-featured-media port-lu-detail-media">
                <WebGLMediaPlane
                  src={project.img ?? "/og-cover.jpg"}
                  alt={project.imageAlt ?? `Imagem de ${project.name}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK EDITORIAL CONTEXT, CHAPTERS, FLOW, OUTCOMES & STACK */}
      <section
        className="svc-lu-detail-dark is-dark-band"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <div className="port-lu-context-grid">
            <div>
              <h2>O ponto de partida foi uma necessidade real.</h2>
              <p>{story?.approach ?? project.problem ?? project.desc}</p>
              {story?.audience && (
                <div className="port-lu-audience">
                  <small>Para quem</small>
                  <span>{story.audience}</span>
                </div>
              )}
            </div>
            <div className="port-lu-challenge-col">
              <small>Desafio principal</small>
              <h3>
                {project.problem ??
                  "Transformar uma necessidade concreta numa experiência digital clara e funcional."}
              </h3>
            </div>
          </div>

          {story?.chapters?.length ? (
            <div className="port-lu-chapters">
              <h2>O trabalho por dentro.</h2>
              <div className="port-lu-chapter-list">
                {story.chapters.map((chapter, index) => (
                  <article className="port-lu-chapter" key={chapter.title}>
                    <div className="port-lu-chapter-copy">
                      <span className="svc-lu-method-num">
                        {String(index + 1).padStart(2, "0")} · {chapter.label}
                      </span>
                      <h3>{chapter.title}</h3>
                      <p>{chapter.body}</p>
                      <ul>
                        {chapter.points.map((point) => (
                          <li key={point}>
                            <Check size={15} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {chapter.image && (
                      <a
                        className="port-lu-chapter-img"
                        href={chapter.image.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img src={chapter.image.src} alt={chapter.image.caption} loading="lazy" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ) : project.benefits?.length ? (
            <div className="port-lu-chapters">
              <h2>Principais capacidades entregues.</h2>
              <ul className="port-lu-benefits-grid">
                {project.benefits.map((benefit) => (
                  <li key={benefit}>
                    <Check size={16} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {story?.flow?.length ? (
            <div className="svc-lu-method-block port-lu-flow-block">
              <h2>{story.flowTitle}</h2>
              <ol className="svc-lu-method-steps">
                {story.flow.map((step, index) => (
                  <li key={step.title} className="svc-lu-method-step">
                    <span className="svc-lu-method-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4>{step.title}</h4>
                    <p>{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {story?.outcomes?.length ? (
            <div className="svc-lu-method-block port-lu-flow-block">
              <h2>O valor está na utilização.</h2>
              <ol className="svc-lu-method-steps">
                {story.outcomes.map((item, index) => (
                  <li key={item.title} className="svc-lu-method-step">
                    <span className="svc-lu-method-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {project.slug === "mawete-arte" && (
            <blockquote className="port-lu-quote">
              <p>
                “Gostei do atendimento, foram excelentes em atendimento e super pacientes
                recomendo.”
              </p>
              <footer>
                <strong>Mawete Arte</strong>
                <span>Cliente · Websites e soluções digitais · 4/5</span>
              </footer>
            </blockquote>
          )}

          <div className="port-lu-tech-row">
            <div>
              <h3>Serviços e tecnologias aplicadas</h3>
            </div>
            <div className="port-lu-tech-pills">
              {project.services.map((srv) => (
                <span key={srv} className="is-service">
                  {srv}
                </span>
              ))}
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIGHT RELATED PROJECTS - IDENTICAL TO HOME WEBGL SHOWCASE */}
      <section
        className="lusion-featured-section is-light-band"
        id="projetos"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container">
          <div className="lusion-featured-head">
            <div>
              <h2 className="lusion-featured-title">Outros projectos</h2>
            </div>
            <div className="lusion-featured-right">
              <Link to="/portfolio" className="svc-lu-inline-link">
                <span>Ver todos os projectos</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="lusion-featured-grid">
            {related.map((item) => (
              <article className="lusion-featured-card" key={item.slug}>
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: item.slug }}
                  className="lusion-featured-media"
                  aria-label={`Abrir estudo de ${item.name}`}
                  data-cursor-label="VER CASO"
                 onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${item.slug}`, image: item.img, title: item.name })}>
                  <WebGLMediaPlane
                    src={item.img ?? "/og-cover.jpg"}
                    alt={item.imageAlt ?? item.name}
                  />
                </Link>
                <div className="lusion-featured-meta">
                  <div>
                    <span className="lusion-featured-sector">{item.tag}</span>
                    <h3>
                      <Link to="/portfolio/$slug" params={{ slug: item.slug }} onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${item.slug}`, image: item.img, title: item.name })}>
                        {item.name}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: item.slug }}
                    className="lusion-featured-arrow"
                    aria-label={`Ver ${item.name}`}
                   onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${item.slug}`, image: item.img, title: item.name })}>
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GLOBAL ULTRA-MINIMALIST SPLIT CONTACT SECTION */}
      <ContactSection topic={contactTopic} onTopicChange={setContactTopic} />
    </main>
  );
}
