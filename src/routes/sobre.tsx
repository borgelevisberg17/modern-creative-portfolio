import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Code2,
  GraduationCap,
  Landmark,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { company } from "@/lib/site-data";
import { BlueRoom3DStage } from "@/components/webgl/BlueRoom3DStage";
import type { PassSwayState } from "@/components/webgl/BlueRoom3DStage";
import { CeoLanyardPass3D } from "@/components/webgl/CeoLanyardPass3D";
import { ContactSection } from "@/components/site/ContactSection";
import { useChristmasSeason } from "@/lib/holiday-theme";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre nós · Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Conheça a Cachiluvia Soluções: tecnologia, gestão e serviços com base em Camacupa, Bié.",
      },
      { property: "og:title", content: "Sobre nós · Cachiluvia Soluções" },
      {
        property: "og:description",
        content:
          "Uma empresa angolana, cinco áreas de especialidade e soluções ligadas ao trabalho real.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/sobre" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/sobre" }],
  }),
  component: Sobre,
});

const UNITS = [
  {
    n: "01",
    name: "Cachiluvia Dev",
    area: "Tecnologia e software",
    detail: "Websites, aplicações e sistemas digitais.",
    icon: Code2,
  },
  {
    n: "02",
    name: "Cachiluvia Academia",
    area: "Formação e capacitação",
    detail: "Competências práticas para pessoas e equipas.",
    icon: GraduationCap,
  },
  {
    n: "03",
    name: "Cachiluvia Financeiro",
    area: "Gestão financeira",
    detail: "Organização e ferramentas de controlo do negócio.",
    icon: Landmark,
  },
  {
    n: "04",
    name: "Cachiluvia IA",
    area: "Inteligência artificial",
    detail: "Automação e integração de IA nos processos.",
    icon: Sparkles,
  },
  {
    n: "05",
    name: "Cachiluvia Consultoria",
    area: "Gestão e estratégia",
    detail: "Diagnóstico e orientação para decisões.",
    icon: Target,
  },
];

const CHAPTER_COUNT = 4;

function Sobre() {
  const runwayRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);
  const passSwayRef = useRef<PassSwayState>({ x: 0, y: 0, rotY: 0, rotZ: 0 });
  const [activeChapter, setActiveChapter] = useState(0);
  const [contactTopic, setContactTopic] = useState("Consultoria");
  const isChristmas = useChristmasSeason();

  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / total));
      scrollProgressRef.current = p;

      const idx = Math.min(CHAPTER_COUNT - 1, Math.floor(p * CHAPTER_COUNT));
      setActiveChapter((prev) => (prev === idx ? prev : idx));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const jumpToChapter = (index: number) => {
    const el = runwayRef.current;
    if (!el || typeof window === "undefined") return;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const targetP = (index + 0.15) / CHAPTER_COUNT;
    window.scrollTo({ top: top + total * targetP, behavior: "smooth" });
  };

  return (
    <div className="svc-lusion-page about-3d-page" data-about-room="true">
      {/* PINNED VORTEX-STYLE BLUE PHOTO CYCLORAMA STUDIO RUNWAY */}
      <section
        ref={runwayRef}
        id="sobre-sala-3d"
        className="about-studio-runway"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="about-studio-sticky-viewport">
          {/* Photorealistic Blue Photographic Cyclorama Studio + Live Floor Shadow */}
          <BlueRoom3DStage
            scrollProgressRef={scrollProgressRef}
            passSwayRef={passSwayRef}
          />

          {isChristmas && (
            <img
              src="/christmas-tree.png"
              alt=""
              aria-hidden="true"
              className="cch-room-tree is-about-tree"
              decoding="async"
            />
          )}

          <div className="lusion-container about-studio-grid">
            {/* LEFT COLUMN: VORTEX-STYLE CROSSFADING STORYTELLING CHAPTERS (NO CTAS) */}
            <div className="about-story-stage">
              {/* Minimal Chapter Pacing Rail */}
              <div className="about-chapter-rail" role="tablist" aria-label="Capítulos da história">
                {["01", "02", "03", "04"].map((num, idx) => (
                  <button
                    key={num}
                    type="button"
                    role="tab"
                    aria-selected={activeChapter === idx}
                    className={`about-chapter-dot ${activeChapter === idx ? "is-active" : ""}`}
                    onClick={() => jumpToChapter(idx)}
                  >
                    <span>{num}</span>
                  </button>
                ))}
              </div>

              <div className="about-chapters-stack">
                {/* Chapter 01: Opening */}
                <article
                  className={`about-vortex-chapter ${
                    activeChapter === 0 ? "is-active" : activeChapter > 0 ? "is-past" : "is-next"
                  }`}
                  aria-hidden={activeChapter !== 0}
                >
                  <h1>
                    Somos tecnologia.
                    <br />
                    <span>Mas começamos pelas pessoas.</span>
                  </h1>
                  <p className="about-story-lead">{company.description}</p>
                  <p className="about-story-loc">
                    <MapPin size={15} />
                    <span>Camacupa, Bié · Angola</span>
                  </p>
                </article>

                {/* Chapter 02: Vision */}
                <article
                  className={`about-vortex-chapter ${
                    activeChapter === 1 ? "is-active" : activeChapter > 1 ? "is-past" : "is-next"
                  }`}
                  aria-hidden={activeChapter !== 1}
                >
                  <h2>A tecnologia só faz sentido quando resolve alguma coisa.</h2>
                  <p>
                    Uma empresa precisa de ferramentas que funcionem todos os dias. Uma equipa precisa de saber utilizá-las sem fricção. E quem gere precisa de informação clara para decidir.
                  </p>
                  <p>
                    É nessa ligação directa entre engenharia de software, formação e operação real que construímos cada entrega da Cachiluvia Soluções.
                  </p>
                </article>

                {/* Chapter 03: Organizational Structure & Areas Flowchart (Fluxograma) */}
                <article
                  className={`about-vortex-chapter is-flowchart-chapter ${
                    activeChapter === 2 ? "is-active" : activeChapter > 2 ? "is-past" : "is-next"
                  }`}
                  aria-hidden={activeChapter !== 2}
                >
                  <h2>Estrutura e áreas de actuação.</h2>
                  <div className="about-org-flowchart">
                    {/* Root Hub Node */}
                    <div className="about-flow-root">
                      <img src="/cachiluvia-cs-icon.png" alt="Cachiluvia CS" />
                      <div>
                        <strong>Cachiluvia Soluções</strong>
                        <span>Direcção & Ecossistema Integrado</span>
                      </div>
                    </div>

                    {/* Crisp Orthogonal Flowchart Connector Bus */}
                    <div className="about-flow-branches">
                      <svg
                        className="about-flow-bus-svg"
                        viewBox="0 0 28 320"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          className="about-flow-trunk"
                          d="M 10 0 L 10 290"
                          fill="none"
                          stroke="rgba(124, 226, 255, 0.72)"
                          strokeWidth="1.8"
                        />
                        {[30, 95, 160, 225, 290].map((y) => (
                          <g key={y}>
                            <path
                              className="about-flow-elbow"
                              d={`M 10 ${y} L 28 ${y}`}
                              fill="none"
                              stroke="rgba(124, 226, 255, 0.72)"
                              strokeWidth="1.8"
                            />
                            <circle cx="10" cy={y} r="3.2" fill="#7ce2ff" />
                          </g>
                        ))}
                      </svg>

                      <div className="about-flow-nodes">
                        {UNITS.map((unit) => {
                          const Icon = unit.icon;
                          return (
                            <div key={unit.n} className="about-flow-node">
                              <span className="about-flow-node-num">{unit.n}</span>
                              <div className="about-flow-node-body">
                                <strong>{unit.name}</strong>
                                <span>{unit.area} · {unit.detail}</span>
                              </div>
                              <Icon size={16} className="about-flow-node-icon" aria-hidden="true" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </article>

                {/* Chapter 04: Local Base, Open Vision */}
                <article
                  className={`about-vortex-chapter ${
                    activeChapter === 3 ? "is-active" : "is-next"
                  }`}
                  aria-hidden={activeChapter !== 3}
                >
                  <h2>Uma base local. Uma visão aberta.</h2>
                  <p>
                    A Cachiluvia tem a sua sede em Camacupa, província do Bié. É a partir desta realidade que desenhamos plataformas, produtos próprios e sistemas de gestão preparados para operar com rigor em toda Angola e além-fronteiras.
                  </p>
                  <p className="about-story-address">
                    <MapPin size={15} />
                    <span>{company.address}</span>
                  </p>
                </article>
              </div>
            </div>

            {/* RIGHT COLUMN: PINNED 3D PHYSICS CEO LANYARD PASS */}
            <div className="about-studio-pass-col">
              <CeoLanyardPass3D
                scrollProgressRef={scrollProgressRef}
                passSwayRef={passSwayRef}
              />
            </div>
          </div>
        </div>

        {/* Seamless melt from the blue cyclorama floor into #contacto's Royal Cobalt gradient */}
        <div className="about-room-bottom-melt" aria-hidden="true" />
      </section>

      {/* GLOBAL FULL-BLEED BLUE-TO-WHITE BRAND CONTACT (Scroll line emerges right here at the end!) */}
      <ContactSection topic={contactTopic} onTopicChange={setContactTopic} />
    </div>
  );
}
