import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, MapPin, Code2, GraduationCap, Landmark, Sparkles, Target, ExternalLink } from "lucide-react";
import { company, projects } from "@/lib/site-data";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre nós — Cachiluvia Soluções" },
      { name: "description", content: "Conheça a Cachiluvia Soluções: tecnologia, gestão e serviços com base em Camacupa, Bié." },
      { property: "og:title", content: "Sobre nós — Cachiluvia Soluções" },
      { property: "og:description", content: "Uma empresa angolana, cinco áreas de especialidade e soluções ligadas ao trabalho real." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/sobre" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/sobre" }],
  }),
  component: Sobre,
});

const units = [
  { n: "01", name: "Cachiluvia Dev", area: "Tecnologia e desenvolvimento", detail: "Websites, aplicações, plataformas e sistemas digitais.", icon: Code2, tone: "coral" },
  { n: "02", name: "Cachiluvia Academia", area: "Formação e capacitação", detail: "Conhecimento prático e competências para pessoas e equipas.", icon: GraduationCap, tone: "mango" },
  { n: "03", name: "Cachiluvia Financeiro", area: "Gestão financeira", detail: "Organização financeira e ferramentas para acompanhar o negócio.", icon: Landmark, tone: "mint" },
  { n: "04", name: "Cachiluvia IA", area: "Inteligência artificial", detail: "Automação e integração de inteligência artificial nos processos.", icon: Sparkles, tone: "blue" },
  { n: "05", name: "Cachiluvia Consultoria", area: "Gestão e estratégia", detail: "Diagnóstico, organização e orientação para decisões.", icon: Target, tone: "lilac" },
];

const featuredSlugs = ["kwanzafiscal", "vendora", "aequitas", "sigav-casi-camacupa"];

function Sobre() {
  const featuredProjects = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <main className="about-v2">
      <section className="about-v2-hero">
        <div className="about-v2-wrap about-v2-hero-grid">
          <div className="about-v2-copy">
            <p className="about-v2-kicker"><span/> CACHILUVIA SOLUÇÕES · ANGOLA</p>
            <h1>Somos tecnologia.<br/><em>Mas começamos</em><br/>pelas pessoas.</h1>
            <p className="about-v2-lead">{company.description}</p>
            <div className="about-v2-actions">
              <a href="#estrutura" className="about-v2-button about-v2-button-dark">Conhecer a empresa <ArrowDownRight size={18}/></a>
              <Link to="/contacto" className="about-v2-text-link">Falar connosco <ArrowUpRight size={17}/></Link>
            </div>
            <div className="about-v2-origin"><MapPin size={17}/><span>Com base em <strong>Camacupa, Bié</strong> · Angola</span></div>
          </div>
          <figure className="about-v2-ceo">
            <img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="CEO da Cachiluvia Soluções" width={1024} height={1280}/>
            <figcaption><span>LIDERANÇA</span><strong>Cachiluvia Soluções</strong><small>Gestão & Serviços, Lda.</small></figcaption>
            <b className="about-v2-ceo-mark">CS</b>
          </figure>
          <span className="about-v2-side-note">CONTEXTO LOCAL. SOLUÇÕES REAIS.</span>
        </div>
        <div className="about-v2-ribbon"><span>TECNOLOGIA</span><i/><span>GESTÃO</span><i/><span>FORMAÇÃO</span><i/><span>INTELIGÊNCIA ARTIFICIAL</span><i/><span>CONSULTORIA</span></div>
      </section>

      <section className="about-v2-manifesto" id="estrutura">
        <div className="about-v2-wrap about-v2-manifesto-grid">
          <p className="about-v2-kicker">01 / A NOSSA FORMA DE VER</p>
          <div><h2>A tecnologia só faz sentido quando <em>resolve alguma coisa.</em></h2>
            <p>Uma empresa precisa de ferramentas que funcionem. Uma equipa precisa de saber utilizá-las. E quem gere precisa de informação para decidir. É nessa ligação entre tecnologia, pessoas e operação que trabalhamos.</p>
          </div>
          <div className="about-v2-manifesto-note"><b>DA NECESSIDADE</b><ArrowDownRight size={20}/><b>À SOLUÇÃO ADEQUADA</b></div>
        </div>
      </section>

      <section className="about-v2-units">
        <div className="about-v2-wrap">
          <div className="about-v2-section-heading"><div><p className="about-v2-kicker">02 / COMO ESTAMOS ORGANIZADOS</p><h2>Uma empresa.<br/><em>Cinco especialidades.</em></h2></div><p>Áreas distintas que trabalham sob a mesma identidade e podem responder a necessidades diferentes.</p></div>
          <div className="about-v2-unit-grid">
            {units.map((unit) => { const Icon = unit.icon; return <article key={unit.n} className={"about-v2-unit about-v2-" + unit.tone}>
              <div className="about-v2-unit-top"><span>{unit.n} / UNIDADE</span><Icon size={23}/></div>
              <p>{unit.area}</p><h3>{unit.name}</h3><span className="about-v2-unit-detail">{unit.detail}</span>
            </article>; })}
          </div>
        </div>
      </section>

      <section className="about-v2-work">
        <div className="about-v2-wrap">
          <div className="about-v2-section-heading"><div><p className="about-v2-kicker">03 / TRABALHO EM PRÁTICA</p><h2>Não ficamos pelas ideias.<br/><em>Construímos soluções.</em></h2></div><p>Alguns dos produtos e projectos ligados ao trabalho da Cachiluvia.</p></div>
          <div className="about-v2-project-grid">
            {featuredProjects.map((project, i) => <article key={project.slug} className={"about-v2-project about-v2-project-" + (i + 1)}>
              <div className="about-v2-project-index">0{i + 1}</div><p>{project.tag}</p><h3>{project.name}</h3><span>{project.desc}</span>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Explorar projecto <ExternalLink size={15}/></a>}
            </article>)}
          </div>
        </div>
      </section>

      <section className="about-v2-roots">
        <div className="about-v2-wrap about-v2-roots-grid">
          <div className="about-v2-map-card"><span>ANGOLA</span><strong>BIÉ</strong><b>CAMACUPA</b><small>A NOSSA BASE</small><div className="about-v2-map-pin"><MapPin size={19}/></div></div>
          <div className="about-v2-roots-copy"><p className="about-v2-kicker">04 / DE ONDE PARTIMOS</p><h2>Conhecer o terreno muda a forma de <em>resolver problemas.</em></h2>
            <p>A Cachiluvia tem a sua base em Camacupa, província do Bié. É a partir desta realidade que trabalhamos para apoiar empresas e instituições, com soluções adequadas ao contexto e aos objectivos de cada organização.</p>
            <p className="about-v2-address">{company.address}</p>
            <Link to="/contacto" className="about-v2-text-link">Onde nos encontrar <ArrowUpRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="about-v2-final">
        <div className="about-v2-wrap about-v2-final-inner"><div><p className="about-v2-kicker">VAMOS CONVERSAR</p><h2>O próximo projecto pode começar <em>com uma conversa.</em></h2><p>Explique-nos o que pretende melhorar. Primeiro compreendemos a necessidade; depois falamos sobre a solução.</p></div><Link to="/contacto" className="about-v2-button about-v2-button-dark">Entrar em contacto <ArrowUpRight size={18}/></Link></div>
      </section>
    </main>
  );
}
