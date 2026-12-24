import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site-data";
import { ProjectHeroScanner3D } from "@/components/webgl/ProjectHeroScanner3D";
import {
  WireframeTunnelShowcase,
  type TunnelFilter,
} from "@/components/webgl/WireframeTunnelShowcase";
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

      {/* 2. NULL SIGNAL-INSPIRED 3D WIREFRAME TUNNEL SHOWCASE */}
      <WireframeTunnelShowcase
        projects={visibleProjects}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        filterTabs={FILTER_TABS}
      />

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
