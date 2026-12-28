import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site-data";
import { VenomOrbHero } from "@/components/webgl/VenomOrbHero";
import { LiquidMarquee } from "@/components/site/LiquidMarquee";
import { HowWeWorkSection } from "@/components/site/HowWeWorkSection";
import { DiagnosticSection } from "@/components/site/DiagnosticSection";
import { CapabilitiesSection } from "@/components/site/CapabilitiesSection";
import { ContactSection } from "@/components/site/ContactSection";
import { StackGravitySection } from "@/components/site/StackGravitySection";
import { WebGLMediaPlane } from "@/components/webgl/WebGLMediaPlane";
import { triggerProjectPortal } from "@/components/site/PageTransitionPortal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachiluvia Soluções | Engenharia de Software, IA e Marca em Angola" },
      { name: "description", content: "Cachiluvia Soluções — Empresa angolana de engenharia de software, plataformas SaaS, automação com IA e identidade digital em Camacupa, Bié e toda Angola." },
      { property: "og:title", content: "Cachiluvia Soluções | Engenharia de Software, IA e Marca em Angola" },
      { property: "og:description", content: "Cachiluvia Soluções — Engenharia de software, IA e identidade digital em Angola." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/" }],
  }),
  component: Home,
});

const caseStudies = [
  {
    slug: "sigav-casi-camacupa", name: "SIGAV · CASI Camacupa", category: "Setor Público",
    sector: "Setor Público · Camacupa, Bié",
    imageAlt: "Captura do sistema SIGAV · CASI Camacupa",
  },
  {
    slug: "kwanzafiscal", name: "KwanzaFiscal", category: "Finanças",
    sector: "Finanças & Fiscal · Angola",
    imageAlt: "Captura da plataforma KwanzaFiscal",
  },
  {
    slug: "vendora", name: "Vendora", category: "Automação & IA",
    sector: "Automação Comercial & IA · Angola",
    imageAlt: "Captura da plataforma Vendora",
  },
  {
    slug: "aequitas", name: "Aequitas", category: "Finanças",
    sector: "Gestão & Operações · Angola",
    imageAlt: "Captura da plataforma Aequitas",
  },
  {
    slug: "ipcbook", name: "IPCbook", category: "Educação",
    sector: "Educação & Comunidade · Angola",
    imageAlt: "Captura da plataforma IPCbook",
  },
];

function Home() {
  const [openSolution, setOpenSolution] = useState(0);
  const [filter, setFilter] = useState("Todos");
  const [topic, setTopic] = useState("Software & SaaS");

  const visibleCases = useMemo(
    () => caseStudies.filter((item) => filter === "Todos" || item.category === filter),
    [filter],
  );

  const projectFor = (slug: string) => projects.find((project) => project.slug === slug);

  const chooseSolution = (index: number) => {
    setOpenSolution(index);
    document.getElementById("solucoes")?.scrollIntoView({ behavior: "smooth" });
  };

  const chooseTopicAndContact = (nextTopic: string) => {
    setTopic(nextTopic);
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="lusion-home has-scroll-thread">
      {/* SCULPTURAL SCROLL THREAD: starts strictly below Hero, switches White/Blue, dissolves at Projects, reforms at Contact */}

      {/* 00 · DARK HERO WITH 3D LIQUID-COBALT ORB (LINE DOES NOT APPEAR HERE) */}
      <div id="hero-stage" data-scroll-band="true" data-theme="dark">
        <VenomOrbHero onUnlockScroll={() => {}} />
      </div>

      {/* 00B · LIGHT SURFACE: REAL PHYSICAL RIBBONS (FITAS) ON THE BLUE LINE */}
      <LiquidMarquee />

      {/* 01 · LIGHT SURFACE: CENTERED COMO TRABALHAMOS + REAL HANGING LANYARD PASS */}
      <HowWeWorkSection />

      {/* 02 · DARK SURFACE: REFORMULATED LUSION INTERACTIVE DIAGNÓSTICO */}
      <DiagnosticSection onSelectSolution={chooseSolution} onChooseTopic={chooseTopicAndContact} />

      {/* 03 · LIGHT SURFACE: FLUID ANIMATED 4-PILLAR CAPACIDADES */}
      <CapabilitiesSection
        openIndex={openSolution}
        onToggleIndex={setOpenSolution}
        onChooseTopic={chooseTopicAndContact}
      />

      {/* 03B · DARK FULL-BLEED CINEMATIC FALLING STACK BLOCKS */}
      <StackGravitySection />

      {/* 04 · LIGHT GALLERY SURFACE: LUSION FEATURED WORK (LINE DISSOLVES INTO PARTICLES) */}
      <section className="lusion-featured-section is-light-band" id="projetos" data-scroll-band="true" data-theme="light">
        <div className="lusion-container">
          <div className="lusion-featured-head" data-thread-reveal="true">
            <div>
              <h2 className="lusion-featured-title">Projectos</h2>
            </div>
            <div className="lusion-featured-right">
              <p className="lusion-featured-note">
                Sistemas, produtos digitais e plataformas entregues a empresas e instituições em Angola.
              </p>
              <div className="lusion-featured-filters" role="group" aria-label="Filtrar projectos">
                {["Todos", "Setor Público", "Finanças", "Automação & IA"].map((category) => (
                  <button
                    type="button"
                    key={category}
                    className={"lusion-featured-filter" + (filter === category ? " is-active" : "")}
                    onClick={() => setFilter(category)}
                  >
                    {category === "Todos" ? "Todos (5)" : category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lusion-featured-grid" data-thread-reveal="true">
            {visibleCases.map((item) => {
              const project = projectFor(item.slug);
              return (
                <article className="lusion-featured-card" key={item.slug}>
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: item.slug }}
                    className="lusion-featured-media"
                    aria-label={"Abrir estudo de " + item.name}
                    data-cursor-label="VER CASO"
                   onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${item.slug}`, image: project?.img, title: item.name })}>
                    <WebGLMediaPlane
                      src={project?.img ?? "/og-cover.jpg"}
                      alt={project?.imageAlt ?? item.imageAlt}
                    />
                  </Link>
                  <div className="lusion-featured-meta">
                    <div>
                      <span className="lusion-featured-sector">{item.sector}</span>
                      <h3>
                        <Link to="/portfolio/$slug" params={{ slug: item.slug }} onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${item.slug}`, image: project?.img, title: item.name })}>
                          {item.name}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      to="/portfolio/$slug"
                      params={{ slug: item.slug }}
                      className="lusion-featured-arrow"
                      aria-label={"Ver " + item.name}
                     onClick={(e) => triggerProjectPortal(e, { to: `/portfolio/${item.slug}`, image: project?.img, title: item.name })}>
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 · DARK SURFACE: AWWWARDS INTERACTIVE BRIEFING STUDIO */}
      <ContactSection topic={topic} onTopicChange={setTopic} />
    </div>
  );
}
