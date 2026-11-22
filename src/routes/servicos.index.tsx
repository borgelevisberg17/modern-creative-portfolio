import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Globe, Palette, Cpu,
  Zap, Cloud, Shield, Network, BarChart3, TrendingUp, DollarSign, GraduationCap,
  Megaphone, Wrench, ShoppingCart, ChevronDown, ChevronUp, Sparkles,
} from "lucide-react";
import { useState } from "react";
import { landingServices, services, plans, company } from "@/lib/site-data";

export const Route = createFileRoute("/servicos/")({
  head: () => ({
    meta: [
      { title: "Serviços — Cachiluvia Soluções" },
      { name: "description", content: "Tecnologia, suporte, gestão e formação para empresas e instituições em Angola." },
      { property: "og:title", content: "Serviços — Cachiluvia Soluções" },
      { property: "og:description", content: "Conheça as áreas de actuação e os serviços da Cachiluvia." },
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
  { q: "Os preços apresentados são fixos?", a: "São valores de referência. O orçamento final depende do âmbito, da complexidade e das necessidades concretas do serviço." },
  { q: "Posso contratar serviços de áreas diferentes?", a: "Sim. Podemos combinar tecnologia, suporte, gestão e formação numa proposta ajustada à realidade da sua empresa." },
  { q: "Como peço um orçamento?", a: "Escolha o serviço que procura e envie-nos uma mensagem. A equipa fará o levantamento das necessidades antes de apresentar uma proposta." },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return <article className="svc-faq-item">
    <button type="button" className="svc-faq-question" onClick={() => setOpen(v => !v)} aria-expanded={open}>
      <span>{q}</span>{open ? <ChevronUp aria-hidden="true"/> : <ChevronDown aria-hidden="true"/>}
    </button>
    {open && <p className="svc-faq-answer">{a}</p>}
  </article>;
}

function Servicos() {
  return <main className="ref-services">
    <section className="svc-hero">
      <div className="svc-wrap svc-hero-grid">
        <div className="svc-hero-copy">
          <p className="svc-kicker"><i/> SERVIÇOS · CACHILUVIA SOLUÇÕES</p>
          <h1>O que precisa de <em>funcionar melhor?</em></h1>
          <p className="svc-hero-lead">Tecnologia, suporte, gestão e formação para resolver problemas concretos do dia-a-dia das empresas e instituições.</p>
          <div className="svc-hero-actions">
            <a href="#servicos-catalogo" className="svc-button svc-button-coral">Encontrar um serviço <ArrowDownRight size={18}/></a>
            <Link to="/contacto" className="svc-button svc-button-light">Conversar com a equipa <ArrowUpRight size={17}/></Link>
          </div>
          <div className="svc-hero-foot"><span>DA NECESSIDADE À SOLUÇÃO</span><span>CAMACUPA · ANGOLA</span></div>
        </div>
        <aside className="svc-hero-board">
          <div className="svc-board-top"><span>AS NOSSAS FRENTES</span><Sparkles size={18}/></div>
          <strong>04</strong>
          <p>áreas de actuação que podem trabalhar em conjunto.</p>
          <div className="svc-board-list"><span>01 <b>Tecnologia</b></span><span>02 <b>Suporte técnico</b></span><span>03 <b>Gestão</b></span><span>04 <b>Formação</b></span></div>
          <small>UMA EQUIPA · VÁRIAS COMPETÊNCIAS</small>
        </aside>
      </div>
    </section>

    <nav className="svc-nav" aria-label="Áreas de serviços">
      <div className="svc-wrap svc-nav-inner">
        {landingServices.map((group, i) => <a key={group.title} href={"#svc-area-" + i}><span>0{i + 1}</span>{group.title}<ArrowUpRight size={15}/></a>)}
      </div>
    </nav>

    <section className="svc-catalog" id="servicos-catalogo">
      <div className="svc-wrap">
        <header className="svc-section-intro">
          <p className="svc-kicker"><i/> O QUE PODE CONTRATAR</p>
          <h2>Competências diferentes. <em>Respostas práticas.</em></h2>
          <p>Explore cada área e encontre o serviço que corresponde ao que precisa de resolver.</p>
        </header>

        {landingServices.map((group, i) => {
          const groupServices = group.ids.map(id => services.find(service => service.id === id)).filter(Boolean);
          return <section key={group.title} id={"svc-area-" + i} className={"svc-area svc-area-" + (i + 1)}>
            <div className="svc-area-heading">
              <span className="svc-area-number">0{i + 1}</span>
              <div><p>ÁREA DE ACTUAÇÃO</p><h3>{group.title}</h3><span>{group.description}</span></div>
              <b>{String(groupServices.length).padStart(2, "0")} <small>SERVIÇOS</small></b>
            </div>
            <div className="svc-card-grid">
              {groupServices.map(service => {
                if (!service) return null;
                const Icon = serviceIconMap[service.id] ?? Code2;
                const message = encodeURIComponent("Olá, gostaria de pedir um orçamento para: " + service.title + ".");
                return <article key={service.id} className="svc-card">
                  <div className="svc-card-top"><span>{service.n} / SERVIÇO</span><i><Icon size={21}/></i></div>
                  <h4>{service.title}</h4>
                  <p className="svc-card-description">{service.short}</p>
                  <ul>{service.items.slice(0, 3).map(item => <li key={item}><Check size={14}/>{item}</li>)}</ul>
                  <div className="svc-card-bottom">
                    <div><small>{service.unit ? "VALOR DE REFERÊNCIA" : "PREÇO SOB CONSULTA"}</small><strong>{service.unit ? service.price + " Kz" : service.price}</strong>{service.unit && <span>{service.unit}</span>}</div>
                    <a href={company.whatsappHref + "?text=" + message} target="_blank" rel="noreferrer" aria-label={"Pedir orçamento para " + service.title}><ArrowUpRight size={19}/></a>
                  </div>
                  <Link className="svc-card-details" to="/servicos/$id" params={{ id: service.id }}>Ver detalhes do serviço <ArrowRight size={15}/></Link>
                </article>;
              })}
            </div>
          </section>;
        })}
      </div>
    </section>

    <section className="svc-plans">
      <div className="svc-wrap">
        <header className="svc-section-intro svc-plans-intro">
          <p className="svc-kicker"><i/> ACOMPANHAMENTO</p>
          <h2>Não precisa de resolver tudo <em>de uma vez.</em></h2>
          <p>Opções de acompanhamento para manter tecnologia e operação apoiadas ao longo do tempo.</p>
        </header>
        <div className="svc-plan-grid">
          {plans.map((plan, i) => <article key={plan.name} className={"svc-plan svc-plan-" + (i + 1)}>
            <div className="svc-plan-top"><span>{plan.name}</span>{plan.highlight && <b>PLANO EM DESTAQUE</b>}</div>
            <p>{plan.desc}</p>
            <strong className="svc-plan-price">{/\d/.test(plan.price) ? plan.price + " Kz" : plan.price}{/\d/.test(plan.price) && <small> / mês</small>}</strong>
            <ul>{plan.features.map(feature => <li key={feature}><Check size={15}/>{feature}</li>)}</ul>
            <a href={company.whatsappHref + "?text=" + encodeURIComponent("Olá, gostaria de saber mais sobre o plano " + plan.name + ".")} target="_blank" rel="noreferrer">{plan.name === "Enterprise" ? "Falar com a equipa" : "Conhecer o plano"} <ArrowUpRight size={17}/></a>
          </article>)}
        </div>
      </div>
    </section>

    <section className="svc-faq">
      <div className="svc-wrap svc-faq-grid">
        <header><p className="svc-kicker"><i/> ANTES DE COMEÇAR</p><h2>Alguma dúvida? <em>Vamos esclarecer.</em></h2><p>Se não encontrou aqui a resposta, fale directamente connosco.</p><Link to="/contacto">Contactar a Cachiluvia <ArrowUpRight size={16}/></Link></header>
        <div className="svc-faq-list">{faqs.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a}/>)}</div>
      </div>
    </section>
    <section className="svc-final-cta">\n      <div className="svc-wrap svc-final-inner">\n        <div className="svc-final-copy"><p className="svc-kicker"><i/> PRÓXIMO PASSO · SEM COMPLICAÇÕES</p><h2>Já sabe o que precisa de <em>melhorar?</em></h2><p>Conte-nos o desafio da sua empresa. Vamos conversar sobre a necessidade e perceber qual é o caminho mais adequado.</p></div>\n        <div className="svc-final-action"><span>UMA CONVERSA PODE SER O INÍCIO.</span><a href={company.calendlyHref} target="_blank" rel="noreferrer">Marcar uma reunião <ArrowUpRight size={19}/></a><small>Sem compromisso inicial.</small></div>\n      </div>\n    </section>
  </main>;
}
