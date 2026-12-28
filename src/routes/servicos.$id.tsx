import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Plus,
  ShieldCheck,
} from "lucide-react";
import {
  company,
  projects,
  serviceDetails,
  serviceGuides,
  serviceProjects,
  services,
} from "@/lib/site-data";
import { ContactSection } from "@/components/site/ContactSection";
import { JsonLd } from "@/components/site/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from "@/lib/seo";
import { WebGLMediaPlane } from "@/components/webgl/WebGLMediaPlane";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";

export const Route = createFileRoute("/servicos/$id")({
  loader: ({ params }) => {
    const service = services.find((s) => s.id === params.id);
    const detail = serviceDetails[params.id];
    const guide = serviceGuides[params.id];
    if (!service || !detail || !guide) throw notFound();
    return { service, detail, guide };
  },
  head: ({ loaderData, params }) => {
    const title = loaderData
      ? `${loaderData.service.title} · Cachiluvia Soluções`
      : "Serviço · Cachiluvia Soluções";
    const desc = loaderData
      ? `${loaderData.service.short} Etapas, entregáveis e prazos indicativos.`
      : "Detalhes do serviço.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `https://cachiluvia.com/servicos/${params.id}` },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: `https://cachiluvia.com/servicos/${params.id}` }],
    };
  },
  notFoundComponent: () => (
    <main className="svc-lusion-page svc-lu-not-found" data-scroll-band="true" data-theme="dark">
      <div className="lusion-container">
        <h1>Serviço não encontrado.</h1>
        <Link to="/servicos" className="svc-bench-pill-cta">
          Ver todos os serviços
        </Link>
      </div>
    </main>
  ),
  component: ServiceDetail,
});

function mapServiceToTopic(id: string): string {
  if (id === "software" || id === "saas") return "Software & SaaS";
  if (id === "web" || id === "design" || id === "marketing") return "Websites & Marca";
  if (id === "ia" || id === "vibe") return "IA & Automação";
  if (id === "consultoria" || id === "gestao" || id === "financas") return "Consultoria";
  return "Outro";
}

function ServiceDetail() {
  const { service: s, detail: d, guide: g } = Route.useLoaderData();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [contactTopic, setContactTopic] = useState<string>(() => mapServiceToTopic(s.id));

  const msg = encodeURIComponent(
    `Olá, gostaria de pedir um orçamento para o serviço: ${s.title}.`,
  );
  const others = services.filter((x) => x.category === s.category && x.id !== s.id).slice(0, 3);
  const related = (serviceProjects[s.id] ?? [])
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="svc-lusion-page">
      <JsonLd
        data={[
          buildServiceSchema(s),
          buildBreadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Serviços", path: "/servicos" },
            { name: s.title, path: `/servicos/${s.id}` },
          ]),
          ...(g.faqs.length > 0
            ? [buildFaqSchema(g.faqs.map(([q, a]) => ({ q, a })))]
            : []),
        ]}
      />
      {/* 1. CLEAN LUSION DARK HERO (Zero grid background, zero excess glow) */}
      <section
        className="svc-lu-detail-hero is-light-band"
        id="servico-detalhe-hero"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container">
          <Link to="/servicos" className="svc-lu-back-link">
            <ArrowLeft size={15} />
            <span>Serviços</span>
          </Link>

          <div className="svc-lu-detail-hero-grid">
            <div>
              <span className="svc-lu-detail-code">
                {s.n} · {s.category}
              </span>
              <motion.h1
                className="svc-bench-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                {s.title}
              </motion.h1>
              <p className="svc-bench-lead">{s.short}</p>
              <div className="svc-lu-detail-pills">
                {s.items.slice(0, 4).map((item) => (
                  <span key={item} className="svc-lu-detail-pill">
                    <Check size={14} />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="svc-lu-detail-summary-col">
              <div className="svc-lu-detail-aside-row">
                <Clock size={16} />
                <div>
                  <small>Prazo indicativo</small>
                  <strong>{d.timeline}</strong>
                </div>
              </div>
              <p className="svc-lu-detail-aside-note">
                O orçamento final é definido após levantamento do âmbito técnico e dos
                objectivos operacionais.
              </p>
              <div className="svc-lu-detail-cta-row">
                <a
                  href={`${company.whatsappHref}?text=${msg}`}
                  target="_blank"
                  rel="noreferrer"
                  className="svc-bench-pill-cta"
                >
                  Pedir proposta
                </a>
                <a
                  href={company.calendlyHref}
                  target="_blank"
                  rel="noreferrer"
                  className="svc-lu-ghost-link"
                >
                  <span>Marcar conversa</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENQUADRAMENTO + CENÁRIO -> SOLUÇÃO -> ENTREGA (LIGHT BAND, SAME RHYTHM AS HOME) */}
      <section
        className="svc-lu-detail-dark is-dark-band is-overview-dark"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <div className="svc-lu-detail-overview">
            <h2>Em que consiste este serviço.</h2>
            <p>{g.explanation}</p>
          </div>

          <div className="svc-lu-practice-grid">
            <article className="svc-lu-practice-col">
              <span>01 · Cenário</span>
              <p>{g.example.situation}</p>
            </article>
            <article className="svc-lu-practice-col">
              <span>02 · Solução</span>
              <p>{g.example.solution}</p>
            </article>
            <article className="svc-lu-practice-col">
              <span>03 · Entrega</span>
              <p>{g.example.handover}</p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. ÂMBITO, ENTREGÁVEIS & METODOLOGIA (DARK BAND) */}
      <section
        className="svc-lu-detail-dark is-dark-band"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <div className="svc-lu-scope-grid">
            <div className="svc-lu-scope-col">
              <h3>Para quem faz sentido</h3>
              <ul>
                {d.idealFor.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="svc-lu-scope-col">
              <h3>O que está incluído</h3>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="svc-lu-scope-col">
              <h3>Entregáveis</h3>
              <ul>
                {d.deliverables.map((item) => (
                  <li key={item}>
                    <ShieldCheck size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="svc-lu-method-block">
            <h2>Como conduzimos a execução.</h2>
            <ol className="svc-lu-method-steps">
              {d.steps.map(([stepTitle, stepDesc], idx) => (
                <li key={stepTitle} className="svc-lu-method-step">
                  <span className="svc-lu-method-num">0{idx + 1}</span>
                  <h4>{stepTitle}</h4>
                  <p>{stepDesc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. PROJECTOS RELACIONADOS - EXACT SAME HOME LUSION SHOWCASE & WEBGL MEDIA PLANE */}
      {related.length > 0 && (
        <section
          className="lusion-featured-section is-light-band"
          id="projetos"
          data-scroll-band="true"
          data-theme="light"
        >
          <div className="lusion-container">
            <div className="lusion-featured-head">
              <div>
                <h2 className="lusion-featured-title">Projectos</h2>
              </div>
              <div className="lusion-featured-right">
                <p className="lusion-featured-note">
                  Casos reais entregues nesta área a empresas e instituições em Angola.
                </p>
              </div>
            </div>

            <div className="lusion-featured-grid">
              {related.map((project) => (
                <article className="lusion-featured-card" key={project.slug}>
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: project.slug }}
                    className="lusion-featured-media"
                    aria-label={"Abrir estudo de " + project.name}
                    data-cursor-label="VER CASO"
                   onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${project.slug}`, image: project.img, title: project.name })}>
                    <WebGLMediaPlane
                      src={project.img ?? "/og-cover.jpg"}
                      alt={project.imageAlt ?? project.name}
                    />
                  </Link>
                  <div className="lusion-featured-meta">
                    <div>
                      <span className="lusion-featured-sector">{project.tag}</span>
                      <h3>
                        <Link to="/portfolio/$slug" params={{ slug: project.slug }} onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${project.slug}`, image: project.img, title: project.name })}>
                          {project.name}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      to="/portfolio/$slug"
                      params={{ slug: project.slug }}
                      className="lusion-featured-arrow"
                      aria-label={"Ver " + project.name}
                     onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${project.slug}`, image: project.img, title: project.name })}>
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQ & OUTROS SERVIÇOS (CLEAN LIGHT BAND) */}
      <section
        className="svc-lu-detail-light is-light-band"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container">
          <div className="svc-lu-faq-grid is-detail">
            <div className="svc-lu-faq-lead">
              <h2>Dúvidas frequentes.</h2>
              <p>{g.scope}</p>
            </div>
            <div className="svc-lu-faq-list">
              {g.faqs.map(([q, a], idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={q} className={`svc-lu-faq-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="svc-lu-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{q}</span>
                      <Plus size={18} className="svc-lu-faq-plus" />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: "hidden" }}
                        >
                          <p className="svc-lu-faq-answer">{a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {others.length > 0 && (
            <div className="svc-lu-others">
              <h3>Outros serviços em {s.category}</h3>
              <div className="svc-lu-others-grid">
                {others.map((o) => (
                  <Link
                    key={o.id}
                    to="/servicos/$id"
                    params={{ id: o.id }}
                    className="svc-lu-other-row"
                  >
                    <span>{o.n}</span>
                    <strong>{o.title}</strong>
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. PRE-SELECTED SPLIT CONTACT SECTION */}
      <ContactSection topic={contactTopic} onTopicChange={setContactTopic} />
    </main>
  );
}
