import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Cloud,
  Code2,
  Cpu,
  DollarSign,
  Globe,
  GraduationCap,
  Layers,
  Megaphone,
  Network,
  Palette,
  Plus,
  Shield,
  ShoppingCart,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";
import {
  company,
  landingServices,
  plans,
  services,
} from "@/lib/site-data";
import { ContactSection } from "@/components/site/ContactSection";

export const Route = createFileRoute("/servicos/")({
  head: () => ({
    meta: [
      { title: "Serviços · Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Rapidez, criatividade e qualidade em software, automação com IA, gestão e suporte para empresas em Angola.",
      },
      { property: "og:title", content: "Serviços · Cachiluvia Soluções" },
      {
        property: "og:description",
        content: "Conheça as áreas de actuação e os serviços da Cachiluvia Soluções.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/servicos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/servicos" }],
  }),
  component: Servicos,
});

const serviceIconMap: Record<string, React.ElementType> = {
  software: Code2,
  saas: Globe,
  web: Globe,
  design: Palette,
  ia: Cpu,
  vibe: Zap,
  cloud: Cloud,
  seguranca: Shield,
  infra: Network,
  consultoria: BarChart3,
  gestao: TrendingUp,
  financas: DollarSign,
  formacao: GraduationCap,
  marketing: Megaphone,
  assistencia: Wrench,
  comercio: ShoppingCart,
};

const FAQS = [
  {
    q: "Como é definido o orçamento de cada serviço?",
    a: "Cada proposta é fechada após um levantamento objectivo das necessidades, do âmbito técnico, do prazo e dos recursos envolvidos.",
  },
  {
    q: "Posso combinar serviços de áreas diferentes no mesmo projecto?",
    a: "Sim. Integramos frequentemente engenharia de software, automação, formação da equipa e acompanhamento operacional numa única proposta.",
  },
  {
    q: "Quanto tempo demora para arrancar depois da aprovação?",
    a: "O arranque acontece normalmente entre 3 e 5 dias úteis após a validação do âmbito, com entregas parciais visíveis desde a primeira semana.",
  },
  {
    q: "Os planos mensais incluem manutenção e suporte prioritário?",
    a: "Sim. Todos os planos garantem acompanhamento contínuo, actualizações de segurança, relatórios e canal directo com a equipa técnica.",
  },
] as const;

interface PhysicsPlanCardProps {
  plan: (typeof plans)[number];
  index: number;
  isMiddle: boolean;
}

function PhysicsPlanCard({ plan, index, isMiddle }: PhysicsPlanCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawBtnX = useMotionValue(0);
  const rawBtnY = useMotionValue(0);

  const rotateX = useSpring(rawRx, { stiffness: 220, damping: 22, mass: 0.8 });
  const rotateY = useSpring(rawRy, { stiffness: 220, damping: 22, mass: 0.8 });
  const btnX = useSpring(rawBtnX, { stiffness: 280, damping: 20 });
  const btnY = useSpring(rawBtnY, { stiffness: 280, damping: 20 });

  const [sheen, setSheen] = useState({ x: 50, y: 20, active: false });
  const hasNumericPrice = /\d/.test(plan.price);

  return (
    <motion.article
      ref={cardRef}
      className={`svc-plan-phys ${isMiddle ? "is-featured" : ""}`}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ y: isMiddle ? -14 : -10 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      onMouseMove={(e) => {
        const el = cardRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        rawRx.set((0.5 - ny) * 11);
        rawRy.set((nx - 0.5) * 12);
        setSheen({ x: nx * 100, y: ny * 100, active: true });
      }}
      onMouseLeave={() => {
        rawRx.set(0);
        rawRy.set(0);
        rawBtnX.set(0);
        rawBtnY.set(0);
        setSheen((prev) => ({ ...prev, active: false }));
      }}
    >
      {/* Dynamic physical specular light tracking pointer */}
      <div
        className="svc-plan-sheen"
        style={{
          opacity: sheen.active ? 1 : 0,
          background: isMiddle
            ? `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(26, 47, 251, 0.28) 0%, rgba(0, 180, 232, 0.1) 34%, transparent 66%)`
            : `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(26, 47, 251, 0.12) 0%, transparent 60%)`,
        }}
        aria-hidden="true"
      />

      <div className="svc-plan-phys-inner">
        <div className="svc-plan-phys-head">
          <span className="svc-plan-phys-num">0{index + 1}</span>
          {isMiddle && <span className="svc-plan-phys-tag">Recomendado</span>}
        </div>

        <h3 className="svc-plan-phys-name">{plan.name}</h3>
        <p className="svc-plan-phys-desc">{plan.desc}</p>

        <div className="svc-plan-phys-price">
          <strong>{hasNumericPrice ? `${plan.price} Kz` : plan.price}</strong>
          {hasNumericPrice && <small>/ mês</small>}
        </div>

        <ul className="svc-plan-phys-list">
          {plan.features.map((f) => (
            <li key={f}>
              <Check size={15} strokeWidth={2.2} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <motion.a
          href={`${company.whatsappHref}?text=${encodeURIComponent(
            `Olá, gostaria de saber mais sobre o plano ${plan.name}.`,
          )}`}
          target="_blank"
          rel="noreferrer"
          className={`svc-plan-phys-cta ${isMiddle ? "is-primary" : ""}`}
          style={{ x: btnX, y: btnY }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            rawBtnX.set((e.clientX - (r.left + r.width * 0.5)) * 0.18);
            rawBtnY.set((e.clientY - (r.top + r.height * 0.5)) * 0.24);
          }}
          onMouseLeave={() => {
            rawBtnX.set(0);
            rawBtnY.set(0);
          }}
        >
          <span>
            {plan.name === "Enterprise" ? "Falar com a equipa" : "Escolher plano"}
          </span>
          <ArrowUpRight size={16} />
        </motion.a>
      </div>
    </motion.article>
  );
}

function Servicos() {
  const [activeFrontIdx, setActiveFrontIdx] = useState<number>(-1);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [contactTopic, setContactTopic] = useState<string>("Software & SaaS");

  const visibleServices =
    activeFrontIdx === -1
      ? services
      : landingServices[activeFrontIdx].ids
          .map((id) => services.find((s) => s.id === id))
          .filter((s): s is (typeof services)[number] => Boolean(s));

  const visibleServices =
    activeFrontIdx === -1
      ? services
      : landingServices[activeFrontIdx].ids
          .map((id) => services.find((s) => s.id === id))
          .filter((s): s is (typeof services)[number] => Boolean(s));

  return () => window.removeEventListener("keydown", onKeyDown);
  });

  const splitPoint = Math.ceil(visibleServices.length / 2);
  const leftDots = visibleServices.slice(0, splitPoint);
  const rightDots = visibleServices.slice(splitPoint);

  return (
    <main className="svc-lusion-page">
      {/* 1. LIGHT HERO WITH CINEMATIC BENCHMARK CHART */}
      <section
        className="svc-bench-hero is-light-band"
        id="servicos-hero"
        data-scroll-band="true"
        data-theme="light"
      >
        <div className="lusion-container svc-bench-grid">
          <div className="svc-bench-copy">
            <motion.h1
              className="svc-bench-title"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            >
              Rapidez, Criatividade e Qualidade em serviços
            </motion.h1>

            <motion.p
              className="svc-bench-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              Software, automação com IA e gestão operacional entregues com ritmo de estúdio,
              rigor técnico e acompanhamento próximo em Angola.
            </motion.p>

            <motion.div
              className="svc-bench-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              <a href="#contacto" className="svc-bench-pill-cta">
                Pedir proposta
              </a>
            </motion.div>
          </div>

          {/* Right Benchmark Chart: Realistic 3D-lit Pillars (#1 Cachiluvia CS vs #2 Outros) */}
          <div
            className="svc-bench-chart"
            data-thread-anchor="svc-hero-chart"
            aria-label="Comparativo de rapidez, criatividade e qualidade: Cachiluvia em primeiro lugar face à média de mercado"
          >
            <div className="svc-chart-lines" aria-hidden="true">
              <div className="svc-chart-track" data-thread-chart-line="true">
                <span>100</span>
              </div>
              <div className="svc-chart-track" data-thread-chart-line="true">
                <span>75</span>
              </div>
              <div className="svc-chart-track" data-thread-chart-line="true">
                <span>50</span>
              </div>
              <div className="svc-chart-track is-base" data-thread-chart-line="true">
                <span>0</span>
              </div>
            </div>

            <div className="svc-chart-bars">
              <motion.div
                className="svc-chart-bar is-cachiluvia"
                initial={{ scaleY: 0.12, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="svc-bar-cylinder-light" aria-hidden="true" />
                <div className="svc-bar-badge is-cs" aria-hidden="true">
                  <img
                    src="/cachiluvia-cs-icon.png"
                    alt="Cachiluvia Soluções"
                    className="svc-bar-cs-icon"
                  />
                </div>
                <div className="svc-bar-score">
                  <strong>98</strong>
                  <span>Cachiluvia</span>
                  <small>1.º lugar · Rapidez &amp; Qualidade</small>
                </div>
              </motion.div>

              <motion.div
                className="svc-chart-bar is-others"
                initial={{ scaleY: 0.12, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="svc-bar-cylinder-light is-muted" aria-hidden="true" />
                <div className="svc-bar-badge is-muted" aria-hidden="true">
                  <Layers size={26} strokeWidth={1.6} />
                </div>
                <div className="svc-bar-score">
                  <strong>61</strong>
                  <span>Outros</span>
                  <small>Média de mercado</small>
                </div>
              </motion.div>
            </div>

            <div className="svc-chart-floor-reflection" aria-hidden="true" />

            <span className="svc-chart-caption">
              Índice de entrega, criatividade e suporte · Cachiluvia Soluções
            </span>
          </div>
        </div>
      </section>

      {/* 2. STATIC SERVICE GRID — no carousel, image swapping or per-card physics */}
      <section
        className="svc-coverflow-band svc-grid-band is-dark-band"
        id="catalogo-servicos"
        data-scroll-band="true"
        data-theme="dark"
      >
        <div className="lusion-container">
          <div className="svc-cf-header">
            <h2 className="svc-cf-title">
              16 serviços
              <br />
              em 4 frentes.
            </h2>

            <div className="svc-cf-meta">
              <p>
                Soluções integradas de tecnologia, gestão e presença digital, do diagnóstico
                à implementação.
              </p>
              <div className="svc-cf-stats">
                <div><strong>{services.length}</strong><span>Serviços</span></div>
                <div><strong>4</strong><span>Frentes</span></div>
                <div><strong>31</strong><span>Clientes</span></div>
              </div>
            </div>
          </div>

          <div className="svc-lu-filter-bar is-centered" role="tablist" aria-label="Filtrar por frente">
            <button
              type="button"
              role="tab"
              aria-selected={activeFrontIdx === -1}
              className={`svc-lu-filter-pill ${activeFrontIdx === -1 ? "is-active" : ""}`}
              onClick={() => setActiveFrontIdx(-1)}
            >
              <span>Todos ({services.length})</span>
            </button>
            {landingServices.map((front, idx) => {
              const isActive = activeFrontIdx === idx;
              return (
                <button
                  key={front.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`svc-lu-filter-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveFrontIdx(idx)}
                >
                  <span>{front.title}</span>
                </button>
              );
            })}
          </div>

          <div className="svc-services-grid" aria-live="polite">
            {visibleServices.map((service) => {
              const Icon = serviceIconMap[service.id] ?? Code2;
              return (
                <Link
                  key={service.id}
                  to="/servicos/$id"
                  params={{ id: service.id }}
                  className="svc-service-grid-card"
                  aria-label={`Ver detalhes de ${service.title}`}
                >
                  <div className="svc-service-grid-top">
                    <span className="svc-service-grid-number">{service.n}</span>
                    <Icon size={21} strokeWidth={1.55} aria-hidden="true" />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.short}</p>
                  <span className="svc-service-grid-link">
                    Explorar serviço <ArrowUpRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PHYSICS-DRIVEN STUDIO PLAN CARDS (3D Spring Tilt + Cursor Sheen + Magnetic CTA) */}
      <section className="svc-lu-plans" id="planos" data-scroll-band="true" data-theme="light">
        <div className="lusion-container">
          <div className="svc-lu-light-head">
            <h2>Acompanhamento contínuo depois da entrega.</h2>
            <p>
              Planos recorrentes para organizações que precisam de equipa técnica activa,
              manutenção preventiva e evolução constante.
            </p>
          </div>

          <div className="svc-plan-phys-grid">
            {plans.map((p, i) => (
              <PhysicsPlanCard
                key={p.name}
                plan={p}
                index={i}
                isMiddle={Boolean(p.highlight) || i === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. MINIMALIST FAQ ACCORDION */}
      <section className="svc-lu-faq" data-scroll-band="true" data-theme="light">
        <div className="lusion-container svc-lu-faq-grid">
          <div className="svc-lu-faq-lead">
            <h2>Clareza antes de avançar.</h2>
            <p>
              Respostas directas sobre orçamento, prazos e modelo de trabalho. Para casos
              específicos, falamos directamente.
            </p>
            <a href="#contacto" className="svc-lu-inline-link">
              <span>Ir para o contacto</span>
              <ArrowDownRight size={16} />
            </a>
          </div>

          <div className="svc-lu-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`svc-lu-faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="svc-lu-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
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
                        <p className="svc-lu-faq-answer">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. COHESIVE ULTRA-MINIMALIST SPLIT CONTACT SECTION */}
      <ContactSection topic={contactTopic} onTopicChange={setContactTopic} />
    </main>
  );
}
