import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight, ArrowUpRight, Building2, GraduationCap, Landmark,
  Lightbulb, Network, ShieldCheck, Sparkles, Target, Users, Workflow,
} from "lucide-react";
import { company, values } from "@/lib/site-data";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre nós — Cachiluvia Soluções" },
      { name: "description", content: "Conheça a Cachiluvia Soluções, empresa angolana de tecnologia, gestão e serviços, com base em Camacupa, Bié." },
      { property: "og:title", content: "Sobre nós — Cachiluvia Soluções" },
      { property: "og:description", content: "Tecnologia, gestão e serviços ligados às necessidades reais de empresas e instituições." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/sobre" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/sobre" }],
  }),
  component: Sobre,
});

const units = [
  { n: "01", name: "Cachiluvia Dev", area: "Tecnologia & desenvolvimento", desc: "Software, aplicações, websites, plataformas e sistemas digitais construídos para necessidades concretas.", icon: Network, tone: "coral" },
  { n: "02", name: "Cachiluvia Academia", area: "Formação & capacitação", desc: "Aprendizagem tecnológica e formação profissional para desenvolver competências e autonomia.", icon: GraduationCap, tone: "mango" },
  { n: "03", name: "Cachiluvia Financeiro", area: "Gestão financeira", desc: "Organização administrativa e financeira, contabilidade e informação para apoiar a gestão.", icon: Landmark, tone: "mint" },
  { n: "04", name: "Cachiluvia IA", area: "Inteligência artificial", desc: "Automação, assistentes inteligentes e integração de IA nos processos de trabalho.", icon: Sparkles, tone: "blue" },
  { n: "05", name: "Cachiluvia Consultoria", area: "Gestão & estratégia", desc: "Análise de necessidades, organização de processos e orientação para decisões empresariais.", icon: Target, tone: "lilac" },
];

const valueIcons = [ShieldCheck, Lightbulb, Target, Users, Building2, Network, Workflow];

function Sobre() {
  return (
    <main className="ref-about">
      <section className="ref-about-hero">
        <div className="ref-about-wrap ref-about-hero-grid">
          <div className="ref-about-copy">
            <p className="ref-act"><span className="ref-about-dot" /> QUEM SOMOS · ANGOLA</p>
            <h1 id="sobre-title">Tecnologia com contexto. <em>Trabalho com propósito.</em></h1>
            <p className="ref-about-lead">{company.description}</p>
            <div className="ref-about-actions">
              <a className="ref-btn ref-btn-coral" href="#unidades">Conhecer as unidades <ArrowDownRight size={18}/></a>
              <Link className="ref-btn ref-btn-white" to="/contacto">Falar connosco <ArrowUpRight size={17}/></Link>
            </div>
            <div className="ref-about-location"><span>BASE</span><strong>Camacupa, Bié</strong><i/> <span>ACTUAÇÃO</span><strong>Angola</strong></div>
          </div>
          <figure className="ref-about-portrait">
            <img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="Liderança da Cachiluvia Soluções" width={1024} height={1280}/>
            <figcaption><span>01 / LIDERANÇA</span><strong>Cachiluvia Soluções</strong><small>Gestão & Serviços, Lda.</small></figcaption>
            <b className="ref-about-stamp">CS</b>
          </figure>
        </div>
        <div className="ref-about-marquee" aria-label="Áreas da empresa"><span>TECNOLOGIA</span><i/><span>GESTÃO</span><i/><span>FORMAÇÃO</span><i/><span>INTELIGÊNCIA ARTIFICIAL</span><i/><span>CONSULTORIA</span></div>
      </section>

      <section className="ref-about-intro">
        <div className="ref-about-wrap ref-about-intro-grid">
          <p className="ref-act">A EMPRESA</p>
          <div><h2>Uma marca. <em>Várias especialidades.</em></h2>
            <p>A Cachiluvia reúne competências diferentes sob uma mesma identidade. A tecnologia não é tratada isoladamente: liga-se à gestão, às pessoas e à realidade operacional de cada organização.</p>
            <p>O nosso trabalho começa por compreender o contexto, identificar o que precisa de melhorar e escolher uma resposta adequada — seja um sistema digital, um processo mais claro ou a capacitação de uma equipa.</p>
          </div>
        </div>
      </section>

      <section className="ref-about-units" id="unidades">
        <div className="ref-about-wrap">
          <div className="ref-about-section-head"><div><p className="ref-act">A NOSSA ESTRUTURA</p><h2>Cinco áreas de especialidade. <em>Uma só direcção.</em></h2></div><p>Cada unidade tem um foco próprio. Todas partilham a mesma responsabilidade: criar respostas úteis e coerentes.</p></div>
          <div className="ref-about-unit-list">
            {units.map((unit) => { const Icon = unit.icon; return <article className={"ref-about-unit tone-" + unit.tone} key={unit.n}>
              <span className="ref-about-unit-n">{unit.n}</span><div className="ref-about-unit-icon"><Icon size={22}/></div>
              <div className="ref-about-unit-main"><p>{unit.area}</p><h3>{unit.name}</h3><span>{unit.desc}</span></div><ArrowUpRight className="ref-about-unit-arrow" size={21}/>
            </article>; })}
          </div>
        </div>
      </section>

      <section className="ref-about-base">
        <div className="ref-about-wrap ref-about-base-grid">
          <div className="ref-about-base-mark"><span>ANGOLA</span><strong>BIÉ</strong><b>Camacupa</b><i>BASE LOCAL · VISÃO ABERTA</i></div>
          <div><p className="ref-act">DE ONDE PARTIMOS</p><h2>Conhecer a realidade muda a forma de <em>resolver problemas.</em></h2>
            <p>A nossa base em Camacupa, província do Bié, aproxima-nos das necessidades locais e dá contexto ao trabalho que desenvolvemos. A ambição é construir soluções relevantes para empresas e instituições, em Angola.</p>
            <p className="ref-about-address">{company.location}<br/>{company.address}</p>
          </div>
        </div>
      </section>

      <section className="ref-about-values">
        <div className="ref-about-wrap">
          <div className="ref-about-section-head"><div><p className="ref-act">O QUE NOS ORIENTA</p><h2>Princípios que aparecem <em>no trabalho.</em></h2></div><p>Mais do que palavras institucionais, são critérios para decidir, colaborar e entregar.</p></div>
          <div className="ref-about-values-grid">{values.map(([name, desc], i) => { const Icon = valueIcons[i % valueIcons.length]!; return <article key={name}><Icon size={22}/><h3>{name}</h3><p>{desc}</p></article>; })}</div>
        </div>
      </section>

      <section className="ref-about-cta">
        <div className="ref-about-wrap ref-about-cta-inner"><div><p className="ref-act">PRÓXIMO PASSO</p><h2>Vamos perceber o que a sua organização <em>precisa.</em></h2><p>Conte-nos o desafio. A conversa começa pelo contexto, não por uma solução pré-definida.</p></div><Link to="/contacto" className="ref-btn ref-btn-coral">Falar com a Cachiluvia <ArrowUpRight size={18}/></Link></div>
      </section>
    </main>
  );
}
