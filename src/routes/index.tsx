import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import type { PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, BarChart3, Check, Code2, Cpu, ShieldCheck } from "lucide-react";
import { SectionHead, CtaBand } from "@/components/site/Sections";
import { useMotionPreference } from "@/components/site/MotionPreference";
import {
  entranceInitialState,
  entranceTransition,
  motionEase,
  reducedMotionFadeDuration,
} from "@/lib/motion";
import { company, services, projects, values, technologies, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachiluvia Soluções — Tecnologia, Gestão e Inovação" },
      {
        name: "description",
        content:
          "Somos a Cachiluvia Soluções — Gestão & Negócios, Lda. Desenvolvemos soluções inteligentes em informática, gestão, programação, finanças e cibersegurança.",
      },
      { property: "og:title", content: "Cachiluvia Soluções — Tecnologia, Gestão e Inovação" },
      {
        property: "og:description",
        content: "Transformamos desafios empresariais em soluções digitais inteligentes.",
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

const featuredServices = [
  { title: "Software", icon: Code2, bg: "/service-bg-software.jpg" },
  { title: "IA & Automação", icon: Cpu, bg: "/service-bg-ia.jpg" },
  { title: "Consultoria", icon: BarChart3, bg: "/service-bg-consultoria.jpg" },
  { title: "Cibersegurança", icon: ShieldCheck, bg: "/service-bg-seguranca.jpg" },
];

const getHeroTitleVariants = (reducedMotion: boolean): Variants => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren: reducedMotion ? 0 : 0.08,
      staggerChildren: reducedMotion ? 0 : 0.035,
    },
  },
});

const getHeroWordVariants = (reducedMotion: boolean): Variants => ({
  hidden: { y: reducedMotion ? 0 : 12, opacity: 0.84 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: reducedMotion ? reducedMotionFadeDuration : 0.54,
      ease: reducedMotion ? "easeOut" : motionEase.enter,
    },
  },
});

function Home() {
  const prefersReducedMotion = useMotionPreference();
  const titleVariants = getHeroTitleVariants(prefersReducedMotion);
  const wordVariants = getHeroWordVariants(prefersReducedMotion);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { damping: 32, stiffness: 180, mass: 0.45 });
  const smoothY = useSpring(pointerY, { damping: 32, stiffness: 180, mass: 0.45 });
  const portraitX = useTransform(smoothX, [-1, 1], [12, -12]);
  const portraitY = useTransform(smoothY, [-1, 1], [8, -8]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [-3, 3]);
  const portraitRotateY = useTransform(smoothX, [-1, 1], [4, -4]);
  const orbitX = useTransform(smoothX, [-1, 1], [14, -14]);
  const orbitY = useTransform(smoothY, [-1, 1], [10, -10]);
  const circuitX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const circuitY = useTransform(smoothY, [-1, 1], [-15, 15]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <>
      {/* ─── Hero ─── */}
      <section
        className="reference-hero"
        aria-labelledby="hero-title"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <motion.div
          aria-hidden="true"
          className="reference-hero-atmosphere"
          style={{ x: orbitX, y: orbitY }}
          animate={prefersReducedMotion ? {} : { rotate: 360, scale: [0.97, 1.035, 0.97] }}
          transition={{
            rotate: { duration: 48, repeat: Infinity, ease: "linear" },
            scale: { duration: 9, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        <motion.svg
          className="reference-circuit"
          style={{ x: circuitX, y: circuitY }}
          viewBox="0 0 360 390"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12">
            <motion.path
              d="M347 28H191l-45 45v72l44 44h83v79l-39 39H88l-43-43V164l44-44h75"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={prefersReducedMotion ? {} : { pathLength: 1 }}
              transition={{ duration: 1.25, ease: "easeInOut" }}
            />
            <motion.path
              d="M358 93h-43l-37-37h-43M359 244h-42l-25 25M44 213v56l37 38M87 165h79l20 20"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={prefersReducedMotion ? {} : { pathLength: 1 }}
              transition={{ duration: 1.05, delay: 0.22, ease: "easeInOut" }}
            />
            <motion.path
              d="M347 344h-65l-29-29M341 1v37l18 18M111 95h38l25 25"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={prefersReducedMotion ? {} : { pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.36, ease: "easeInOut" }}
            />
          </g>
          <g fill="currentColor">
            <motion.circle
              cx="191"
              cy="28"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0.35, opacity: 0.5 }}
              animate={
                prefersReducedMotion ? {} : { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] }
              }
              transition={{ delay: 0.3, duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="315"
              cy="56"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0.35, opacity: 0.5 }}
              animate={
                prefersReducedMotion ? {} : { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] }
              }
              transition={{ delay: 0.65, duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="359"
              cy="244"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0.35, opacity: 0.5 }}
              animate={
                prefersReducedMotion ? {} : { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] }
              }
              transition={{ delay: 0.95, duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="347"
              cy="344"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0.35, opacity: 0.5 }}
              animate={
                prefersReducedMotion ? {} : { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] }
              }
              transition={{ delay: 1.25, duration: 3.7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="44"
              cy="213"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0.35, opacity: 0.5 }}
              animate={
                prefersReducedMotion ? {} : { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] }
              }
              transition={{ delay: 1.55, duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="87"
              cy="165"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0.35, opacity: 0.5 }}
              animate={
                prefersReducedMotion ? {} : { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] }
              }
              transition={{ delay: 1.85, duration: 4.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        </motion.svg>

        <motion.img
          className="reference-portrait"
          src="/cachiluvia-ceo-arms-crossed-slim.png"
          alt="Fundadora da Cachiluvia Soluções de braços cruzados"
          width={1024}
          height={1280}
          fetchPriority="high"
          style={{
            x: portraitX,
            y: portraitY,
            rotateX: portraitRotateX,
            rotateY: portraitRotateY,
            transformPerspective: 950,
          }}
          initial={
            prefersReducedMotion ? { opacity: 0.84 } : { opacity: 0.84, scale: 1.025 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={entranceTransition(prefersReducedMotion, 0.82, 0.08)}
        />

        <div className="reference-hero-copy">
          <motion.p
            className="reference-eyebrow"
            initial={entranceInitialState(prefersReducedMotion, 10)}
            animate={{ y: 0, opacity: 1 }}
            transition={entranceTransition(prefersReducedMotion, 0.52, 0.02)}
          >
            <span aria-hidden="true" />
            <span>CACHILUVIA SOLUÇÕES</span>
          </motion.p>
          <motion.h1
            id="hero-title"
            className="reference-hero-title"
            aria-label="Transformamos desafios empresariais em soluções digitais inteligentes."
            initial="hidden"
            animate="visible"
            variants={titleVariants}
          >
            <span className="reference-title-line">
              <motion.span className="reference-title-word" variants={wordVariants}>
                Transformamos
              </motion.span>{" "}
              <motion.span className="reference-title-word" variants={wordVariants}>
                desafios
              </motion.span>{" "}
              <motion.span className="reference-title-word" variants={wordVariants}>
                empresariais
              </motion.span>
            </span>{" "}
            <span className="reference-title-line">
              <motion.span className="reference-title-word" variants={wordVariants}>
                em
              </motion.span>{" "}
              <motion.span className="reference-title-word" variants={wordVariants}>
                soluções
              </motion.span>{" "}
              <motion.span
                className="reference-title-word reference-title-accent"
                variants={wordVariants}
              >
                digitais
              </motion.span>{" "}
              <motion.span
                className="reference-title-word reference-title-accent"
                variants={wordVariants}
              >
                inteligentes.
              </motion.span>
            </span>
          </motion.h1>
          <motion.p
            className="reference-hero-description"
            initial={entranceInitialState(prefersReducedMotion, 10)}
            animate={{ y: 0, opacity: 1 }}
            transition={entranceTransition(prefersReducedMotion, 0.54, 0.32)}
          >
            Desenvolvimento de software, automação com IA, consultoria de gestão e cibersegurança —
            tudo numa parceria local, em Angola.
          </motion.p>
          <div className="reference-hero-actions">
            <motion.a
              href={company.calendlyHref}
              className="reference-primary-button focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              target="_blank"
              rel="noreferrer"
              initial={entranceInitialState(prefersReducedMotion, 8)}
              animate={{ y: 0, opacity: 1 }}
              transition={entranceTransition(prefersReducedMotion, 0.48, 0.22)}
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      y: -3,
                      scale: 1.015,
                      boxShadow: "0 14px 30px rgb(13 97 220 / 24%)",
                      transition: { type: "spring", stiffness: 260, damping: 24, mass: 0.7 },
                    }
              }
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
            >
              Marcar Reunião <ArrowRight aria-hidden="true" />
            </motion.a>
            <Link
              to="/portfolio"
              className="reference-secondary-button focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Ver projetos
            </Link>
          </div>

          <div className="reference-service-strip" aria-label="Áreas de atuação">
            {featuredServices.map(({ title, icon: Icon }) => (
              <Link key={title} to="/servicos" className="reference-service-item">
                <Icon aria-hidden="true" className="reference-service-icon" />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tecnologias ─── */}
      <section className="technology-band" aria-label="Tecnologias utilizadas">
        <div className="technology-band-inner mx-auto max-w-6xl px-5">
          <div className="technology-marquee" aria-label="Tecnologias utilizadas">
            <div className="technology-marquee-track">
              {[0, 1].map((copy) => (
                <div className="technology-marquee-group" key={copy} aria-hidden={copy === 1}>
                  {technologies.map((technology) => (
                    <span className="technology-marquee-item" key={technology}>{technology}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Projetos em destaque ─── */}
      <section className="home-projects-showcase" aria-labelledby="products-title">
        <div className="home-projects-inner mx-auto max-w-7xl px-5">
          <h2 id="products-title" className="sr-only">Projetos em destaque</h2>
          <div className="home-projects-carousel" aria-label="Projetos em destaque">
            <div className="home-projects-track">
              {[0, 1].map((copy) => (
                <div className="home-projects-group" key={copy} aria-hidden={copy === 1}>
                  {projects.slice(0, 5).map((project, index) => (
                    <Link
                      key={`${copy}-${project.slug}`}
                      to="/portfolio/$slug"
                      params={{ slug: project.slug }}
                      className={`home-project-slide home-project-slide-${index + 1}`}
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      <div className="home-project-slide-frame">
                        <img src={project.img} alt="" loading={index < 3 ? "eager" : "lazy"} />
                        <span>{project.name}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="home-projects-dots" aria-label="Projetos apresentados no carrossel">
            {projects.slice(0, 5).map((project, index) => (
              <span
                key={project.slug}
                className={`home-project-dot${index === 0 ? " is-active" : ""}`}
                aria-label={project.name}
              />
            ))}
          </div>
          <Link to="/portfolio" className="home-projects-link">
            Ver todos os projetos <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ─── Serviços editoriais ─── */}
      <section className="services-section" aria-labelledby="services-title">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <SectionHead
            title="Serviços & Especialidades"
            desc="Da estratégia de dados à engenharia de software, criamos soluções que aceleram o negócio."
            link={{ to: "/servicos", label: "Explorar serviços" }}
          />
          <div id="services-title" className="services-editorial-grid mt-12">
            {featuredServices.map(({ title, icon: Icon, bg }, index) => (
              <Link
                key={title}
                to="/servicos"
                hash={`grupo-${index}`}
                className="service-editorial-card service-editorial-card--photo group"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgb(8 20 40 / 35%), rgb(8 20 40 / 85%)), url(${bg})`,
                }}
              >
                <span className="service-editorial-number">0{index + 1}</span>
                <Icon aria-hidden="true" className="service-editorial-icon" />
                <h3>{title}</h3>
                <span className="service-editorial-link">
                  Saber mais <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Capacidades ─── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHead
          title="Capacidades Integradas"
          desc="Tudo o que a sua empresa precisa para digitalizar, organizar e crescer com segurança."
          link={{ to: "/servicos", label: "Como trabalhamos" }}
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-xl bg-slate-50/80 p-4.5 shadow-2xs transition-colors hover:bg-slate-100/90"
            >
              <p className="text-xs font-semibold text-blue-600">{service.n}</p>
              <h3 className="mt-1.5 text-sm font-bold text-foreground">{service.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Processo (CTA Centralizado e Clean) ─── */}
      <section
        className="mx-auto max-w-6xl px-5 py-14 sm:py-20"
        aria-labelledby="process-cta-title"
      >
        <div className="process-cta-clean-card">
          <img
            src="/process-cta-clean.jpg"
            alt="Processo e metodologia da Cachiluvia"
            className="process-cta-clean-bg"
            loading="lazy"
            width={1440}
            height={520}
          />
          <div className="process-cta-clean-overlay" aria-hidden="true" />

          <div className="process-cta-clean-content">
            <p className="process-cta-clean-eyebrow">
              <span aria-hidden="true" />
              <span>PROCESSO DE TRABALHO</span>
            </p>
            <h2 id="process-cta-title" className="process-cta-clean-title">
              Como transformamos ideias
              <br />
              em <span>soluções digitais.</span>
            </h2>
            <p className="process-cta-clean-desc">
              Do diagnóstico à entrega contínua, com rigor e transparência.
            </p>
            <div className="process-cta-clean-actions">
              <Link to="/processo" className="reference-primary-button">
                Ver o nosso processo <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
      <p className="sr-only">{company.name}</p>
    </>
  );
}
