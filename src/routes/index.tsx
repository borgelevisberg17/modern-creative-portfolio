import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BarChart3, Check, Code2, Cpu, ShieldCheck } from "lucide-react";
import { SectionHead, CtaBand } from "@/components/site/Sections";
import { ProductCard } from "@/components/site/ProductCard";
import { company, services, projects, values, technologies, processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachilúvia Soluções — Tecnologia, Gestão e Inovação" },
      {
        name: "description",
        content:
          "Somos a Cachilúvia Soluções — Gestão & Negócios, Lda. Desenvolvemos soluções inteligentes em informática, gestão, programação, finanças e cibersegurança.",
      },
      { property: "og:title", content: "Cachilúvia Soluções — Tecnologia, Gestão e Inovação" },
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

function Home() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="reference-hero" aria-labelledby="hero-title">
        <svg className="reference-circuit" viewBox="0 0 360 390" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12">
            <motion.path
              d="M347 28H191l-45 45v72l44 44h83v79l-39 39H88l-43-43V164l44-44h75"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={prefersReducedMotion ? undefined : { pathLength: 1 }}
              transition={{ duration: 1.25, ease: "easeInOut" }}
            />
            <motion.path
              d="M358 93h-43l-37-37h-43M359 244h-42l-25 25M44 213v56l37 38M87 165h79l20 20"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={prefersReducedMotion ? undefined : { pathLength: 1 }}
              transition={{ duration: 1.05, delay: 0.22, ease: "easeInOut" }}
            />
            <motion.path
              d="M347 344h-65l-29-29M341 1v37l18 18M111 95h38l25 25"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={prefersReducedMotion ? undefined : { pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.36, ease: "easeInOut" }}
            />
          </g>
          <g fill="currentColor">
            <motion.circle
              cx="191"
              cy="28"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              animate={prefersReducedMotion ? undefined : { scale: 1 }}
              transition={{ delay: 0.45, type: "spring", stiffness: 260, damping: 18 }}
            />
            <motion.circle
              cx="315"
              cy="56"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              animate={prefersReducedMotion ? undefined : { scale: 1 }}
              transition={{ delay: 0.55, type: "spring", stiffness: 260, damping: 18 }}
            />
            <motion.circle
              cx="359"
              cy="244"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              animate={prefersReducedMotion ? undefined : { scale: 1 }}
              transition={{ delay: 0.65, type: "spring", stiffness: 260, damping: 18 }}
            />
            <motion.circle
              cx="347"
              cy="344"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              animate={prefersReducedMotion ? undefined : { scale: 1 }}
              transition={{ delay: 0.75, type: "spring", stiffness: 260, damping: 18 }}
            />
            <motion.circle
              cx="44"
              cy="213"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              animate={prefersReducedMotion ? undefined : { scale: 1 }}
              transition={{ delay: 0.85, type: "spring", stiffness: 260, damping: 18 }}
            />
            <motion.circle
              cx="87"
              cy="165"
              r="10"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              animate={prefersReducedMotion ? undefined : { scale: 1 }}
              transition={{ delay: 0.95, type: "spring", stiffness: 260, damping: 18 }}
            />
          </g>
        </svg>

        <motion.img
          className="reference-portrait"
          src="/cachiluvia-ceo-arms-crossed-slim.png"
          alt="Fundadora da Cachilúvia Soluções de braços cruzados"
          width={1024}
          height={1280}
          fetchPriority="high"
          initial={prefersReducedMotion ? false : { x: 16, scale: 1.015 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        <div className="reference-hero-copy">
          <motion.p
            className="reference-eyebrow"
            initial={prefersReducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.62,
              delay: prefersReducedMotion ? 0 : 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span aria-hidden="true" />
            <span>CACHILÚVIA SOLUÇÕES</span>
          </motion.p>
          <motion.h1
            id="hero-title"
            className="reference-hero-title"
            initial={prefersReducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.68,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Transformamos desafios empresariais
            <br />
            em soluções <span>digitais inteligentes.</span>
          </motion.h1>
          <motion.p
            className="reference-hero-description"
            initial={prefersReducedMotion ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.62,
              delay: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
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
              initial={prefersReducedMotion ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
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
      <section className="technology-band" aria-labelledby="technology-title">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
          <div className="technology-band-heading">
            <p className="eyebrow-label">Tecnologias que usamos</p>
            <h2 id="technology-title">Ferramentas certas para criar produtos digitais sólidos.</h2>
          </div>
          <div
            className="technology-marquee"
            aria-label="Todas as tecnologias e ferramentas utilizadas"
          >
            <div className="technology-marquee-track">
              {[0, 1].map((copy) => (
                <div
                  className="technology-marquee-group"
                  key={copy}
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {technologies.map((technology) => (
                    <span className="technology-marquee-item" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Projetos em destaque ─── */}
      <section className="products-section" aria-labelledby="products-title">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <SectionHead
            title="Soluções Digitais e Projectos"
            desc="Sistemas empresariais, plataformas e aplicações desenvolvidas para o mundo real."
            link={{ to: "/portfolio", label: "Ver todo o portfólio" }}
          />
        </div>
        <div id="products-title" className="mx-auto max-w-6xl px-5 pb-16 sm:pb-24">
          <div className="work-grid">
            {projects.slice(0, 5).map((project, index) => (
              <ProductCard key={project.slug} project={project} large={index === 0} />
            ))}
          </div>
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
            alt="Processo e metodologia da Cachilúvia"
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
