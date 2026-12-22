import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site-data";
import { WebGLMediaPlane } from "@/components/webgl/WebGLMediaPlane";
import { ProjectHeroScanner3D } from "@/components/webgl/ProjectHeroScanner3D";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";
import { ContactSection } from "@/components/site/ContactSection";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Projectos · Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Projectos, produtos digitais e experiências web desenvolvidos pela Cachiluvia Soluções.",
      },
      { property: "og:title", content: "Projectos · Cachiluvia Soluções" },
      {
        property: "og:description",
        content: "Conheça produtos, sistemas e experiências digitais desenvolvidos pela Cachiluvia.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/portfolio" }],
  }),
  component: Portfolio,
});

type PortfolioFilter = "todos" | "produtos" | "plataformas" | "websites";

const ownProductSlugs = new Set(
  projects.filter((p) => p.client === "Produto Cachiluvia").map((p) => p.slug),
);
const platformSlugs = new Set(["sigav-casi-camacupa", "ipcbook"]);
const websiteSlugs = new Set(["mawete-arte", "gabriel-inaculo", "kutala", "fernanda-dezincourt"]);

const FILTER_TABS: Array<{ id: PortfolioFilter; label: string }> = [
  { id: "todos", label: `Todos (${projects.length})` },
  { id: "produtos", label: "Produtos próprios" },
  { id: "plataformas", label: "Sistemas & plataformas" },
  { id: "websites", label: "Websites & marcas" },
];

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("todos");
  const [contactTopic, setContactTopic] = useState<string>("Software & SaaS");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "produtos") {
      return projects.filter((p) => ownProductSlugs.has(p.slug));
    }
    if (activeFilter === "plataformas") {
      return projects.filter((p) => platformSlugs.has(p.slug));
    }
    if (activeFilter === "websites") {
      return projects.filter((p) => websiteSlugs.has(p.slug));
    }
    return projects;
  }, [activeFilter]);

  return (
    <main className="svc-lusion-page port-lusion-page">
      {/* 1. 3D ANIMATED PROJECT PREVIEW SCANNER HERO (Blueprint Halftone -> Full Color Reality) */}
      <ProjectHeroScanner3D projects={projects} />

      {/* 2. DARK WEBGL GALLERY SHOWCASE (Unified with Home WebGLMediaPlane cards) */}
      <section
        className="port-lu-gallery is-dark-band"
        id="galeria-projectos"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <div className="port-lu-gallery-head">
            <div>
              <h2>O que construímos.</h2>
            </div>
            <div className="port-lu-gallery-right">
              <p>
                Cada estudo documenta o contexto real, a arquitectura escolhida e os elementos
                entregues em produção.
              </p>
              <div className="svc-lu-filter-bar" role="tablist" aria-label="Filtrar projectos">
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`svc-lu-filter-pill ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveFilter(tab.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="port-filter-bg"
                          className="svc-lu-filter-bg"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lusion-featured-grid port-lu-grid">
            {visibleProjects.map((project) => (
              <article className="lusion-featured-card is-dark-card" key={project.slug}>
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: project.slug }}
                  className="lusion-featured-media"
                  aria-label={`Abrir estudo de ${project.name}`}
                  data-cursor-label="VER CASO"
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
                    aria-label={`Ver ${project.name}`}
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

      {/* 3. LIGHT EDITORIAL APPROACH BAND */}
      <section
        className="port-lu-approach is-light-band"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container port-lu-approach-grid">
          <h2>Não é sobre encher um portefólio. É sobre resolver o que importa.</h2>
          <div className="port-lu-approach-copy">
            <p>
              Cada trabalho começa com um contexto diferente. A tecnologia, a experiência e o ritmo
              de execução são escolhidos em função do problema real, sem modelos pré-fabricados.
            </p>
            <div className="port-lu-approach-links">
              <Link to="/processo" className="svc-lu-inline-link">
                <span>Conhecer o nosso processo</span>
                <ArrowUpRight size={16} />
              </Link>
              <a href="#contacto" className="svc-lu-inline-link">
                <span>Iniciar projecto</span>
                <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GLOBAL FULL-BLEED BLUE-TO-WHITE BRAND CONTACT */}
      <ContactSection topic={contactTopic} onTopicChange={setContactTopic} />
    </main>
  );
}
