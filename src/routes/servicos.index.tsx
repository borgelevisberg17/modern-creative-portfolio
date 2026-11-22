import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Code2,
  Globe,
  Palette,
  Cpu,
  Zap,
  Cloud,
  Shield,
  Network,
  BarChart3,
  TrendingUp,
  DollarSign,
  GraduationCap,
  Megaphone,
  Wrench,
  ShoppingCart,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";
import { CtaBand } from "@/components/site/Sections";
import { landingServices, services, plans, company } from "@/lib/site-data";

export const Route = createFileRoute("/servicos/")({
  head: () => ({
    meta: [
      { title: "Serviços — Cachiluvia Soluções" },
      { name: "description", content: "Conheça os serviços de tecnologia, suporte, gestão e formação da Cachiluvia Soluções." },
      { property: "og:title", content: "Serviços — Cachiluvia Soluções" },
      { property: "og:description", content: "Soluções digitais, suporte técnico, gestão e formação para empresas e instituições." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/servicos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/servicos" }],
  }),
  component: Servicos,
});

const serviceIconMap: Record<string, React.ElementType> = {
  software: Code2, saas: Globe, web: Globe, design: Palette, ia: Cpu,
  vibe: Zap, cloud: Cloud, seguranca: Shield, infra: Network,
  consultoria: BarChart3, gestao: TrendingUp, financas: DollarSign,
  formacao: GraduationCap, marketing: Megaphone, assistencia: Wrench,
  comercio: ShoppingCart,
};

const faqs = [
  {
    q: "Os preços apresentados são fixos?",
    a: "São valores de referência. O orçamento final depende do âmbito, da complexidade e das necessidades concretas do serviço.",
  },
  {
    q: "Posso contratar serviços de áreas diferentes?",
    a: "Sim. Podemos combinar tecnologia, suporte, gestão e formação numa proposta ajustada à realidade da sua empresa.",
  },
  {
    q: "Como peço um orçamento?",
    a: "Escolha o serviço que procura e envie-nos uma mensagem. A equipa fará o levantamento das necessidades antes de apresentar uma proposta.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="services-faq-item">
      <button type="button" className="services-faq-question" onClick={() => setOpen(v => !v)} aria-expanded={open}>
        <span>{q}</span>
        {open ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
      </button>
      {open && <p className="services-faq-answer">{a}</p>}
    </div>
  );
}

function Servicos() {
  return (
    <main className="ref-services">
      <section className="services-intro" aria-labelledby="servicos-title">
        <div className="services-intro-inner">
          <div className="services-intro-copy">
            <p className="services-kicker">O que fazemos</p>
            <h1 id="servicos-title">Soluções para o trabalho real das empresas.</h1>
            <p>Da tecnologia à gestão, ajudamos a resolver necessidades concretas — com serviços que podem ser contratados individualmente ou combinados.</p>
            <a href="#catalogo-servicos" className="services-intro-link">
              Explorar serviços <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="services-intro-note">
            <span>Áreas de actuação</span>
            <strong>04</strong>
            <p>Tecnologia, suporte, gestão e capacitação.</p>
          </div>
        </div>
      </section>

      <nav className="services-category-nav" aria-label="Categorias de serviços">
        <div className="services-category-nav-inner">
          {landingServices.map((group, i) => (
            <a key={group.title} href={`#categoria-${i}`}>
              <span>0{i + 1}</span>{group.title}<ArrowRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>

      <div id="catalogo-servicos" className="services-catalog">
        {landingServices.map((group, i) => (
          <section key={group.title} id={`categoria-${i}`} className="services-category">
            <div className="services-category-heading">
              <span className="services-category-index">0{i + 1}</span>
              <div>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
            </div>
            <div className="services-list">
              {group.ids.map(id => services.find(service => service.id === id)).filter(Boolean).map(service => {
                if (!service) return null;
                const Icon = serviceIconMap[service.id] ?? Code2;
                const message = encodeURIComponent(`Olá, gostaria de pedir um orçamento para: ${service.title}.`);
                return (
                  <article key={service.id} className="services-row">
                    <div className="services-row-main">
                      <span className="services-row-icon"><Icon aria-hidden="true" /></span>
                      <div>
                        <h3>{service.title}</h3>
                        <p>{service.short}</p>
                        <ul className="services-row-details">
                          {service.items.slice(0, 3).map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="services-row-action">
                      <span className="services-price-label">{service.unit ? "Preço de referência" : "Orçamento"}</span>
                      <strong>{service.unit ? `${service.price} Kz` : service.price}</strong>
                      {service.unit && <small>{service.unit}</small>}
                      <a href={`${company.whatsappHref}?text=${message}`} target="_blank" rel="noreferrer">Pedir orçamento <ArrowRight aria-hidden="true" /></a>
                      <Link to="/servicos/$id" params={{ id: service.id }}>Detalhes do serviço</Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <section className="services-plans-section" aria-labelledby="plans-title">
        <div className="services-section-heading">
          <p className="services-kicker">Acompanhamento</p>
          <h2 id="plans-title">Uma relação de trabalho contínua.</h2>
          <p>Opções de acompanhamento para diferentes necessidades e dimensões de negócio.</p>
        </div>
        <div className="services-plans">
          {plans.map(plan => (
            <article key={plan.name} className={plan.highlight ? "services-plan services-plan-featured" : "services-plan"}>
              <div className="services-plan-topline"><span>{plan.name}</span>{plan.highlight && <span>Mais escolhido</span>}</div>
              <p>{plan.desc}</p>
              <strong className="services-plan-price">
                {/\d/.test(plan.price) ? `${plan.price} Kz` : plan.price}
                {/\d/.test(plan.price) && <small> / mês</small>}
              </strong>
              <ul>{plan.features.map(feature => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}</ul>
              <a href={`${company.whatsappHref}?text=${encodeURIComponent(`Olá, gostaria de saber mais sobre o plano ${plan.name}.`)}`} target="_blank" rel="noreferrer">
                {plan.name === "Enterprise" ? "Falar com a equipa" : "Conhecer o plano"} <ArrowRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="services-faq-section">
        <div className="services-faq-heading">
          <p className="services-kicker">Esclarecimentos</p>
          <h2>Perguntas frequentes.</h2>
        </div>
        <div>{faqs.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}</div>
      </section>

      <CtaBand />
    </main>
  );
}
