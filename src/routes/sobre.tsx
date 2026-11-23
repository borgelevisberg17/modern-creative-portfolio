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
  { n: "01", name: "Cachiluvia Dev", area: "Tecnologia e desenvolvimento", detail: "Websites, aplicações, plataformas e sistemas digitais.", icon: Code2 },
  { n: "02", name: "Cachiluvia Academia", area: "Formação e capacitação", detail: "Conhecimento prático e competências para pessoas e equipas.", icon: GraduationCap },
  { n: "03", name: "Cachiluvia Financeiro", area: "Gestão financeira", detail: "Organização financeira e ferramentas para acompanhar o negócio.", icon: Landmark },
  { n: "04", name: "Cachiluvia IA", area: "Inteligência artificial", detail: "Automação e integração de inteligência artificial nos processos.", icon: Sparkles },
  { n: "05", name: "Cachiluvia Consultoria", area: "Gestão e estratégia", detail: "Diagnóstico, organização e orientação para decisões.", icon: Target },
];

const featuredSlugs = ["kwanzafiscal", "vendora", "aequitas", "sigav-casi-camacupa"];

function Sobre() {
  const featuredProjects = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <main className="about-page">
      <section className="ap-hero">
        <div className="ap-wrap ap-hero-grid">
          <div className="ap-hero-copy">
            <p className="ap-kicker"><span /> CACHILUVIA SOLUÇÕES · ANGOLA</p>
            <h1>Somos tecnologia.<br /><em>Mas começamos</em><br />pelas pessoas.</h1>
            <p className="ap-lead">{company.description}</p>
            <div className="ap-actions">
              <a href="#estrutura" className="ap-button">Conhecer a empresa <ArrowDownRight size={18} /></a>
              <Link to="/contacto" className="ap-text-link">Falar connosco <ArrowUpRight size={17} /></Link>
            </div>
            <p className="ap-origin"><MapPin size={17} /> Com base em <strong>Camacupa, Bié</strong> · Angola</p>
          </div>
          <figure className="ap-portrait">
            <img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="CEO da Cachiluvia Soluções" width={1024} height={1280} />
            <figcaption><span>LIDERANÇA</span><strong>Cachiluvia Soluções</strong><small>Gestão & Serviços, Lda.</small></figcaption>
          </figure>
        </div>
      </section>

      <section className="ap-intro" id="estrutura">
        <div className="ap-wrap ap-intro-grid">
          <p className="ap-kicker">01 / A NOSSA FORMA DE VER</p>
          <div>
            <h2>A tecnologia só faz sentido quando <em>resolve alguma coisa.</em></h2>
            <p>Uma empresa precisa de ferramentas que funcionem. Uma equipa precisa de saber utilizá-las. E quem gere precisa de informação para decidir. É nessa ligação entre tecnologia, pessoas e operação que trabalhamos.</p>
          </div>
        </div>
      </section>

      <section className="ap-units">
        <div className="ap-wrap">
          <div className="ap-section-head">
            <div><p className="ap-kicker">02 / COMO ESTAMOS ORGANIZADOS</p><h2>Uma empresa.<br /><em>Cinco especialidades.</em></h2></div>
            <p>Áreas distintas que trabalham sob a mesma identidade e podem responder a necessidades diferentes.</p>
          </div>
          <div className="ap-unit-grid">
            {units.map((unit) => {
              const Icon = unit.icon;
              return (
                <article key={unit.n} className="ap-unit">
                  <div className="ap-unit-top"><span>{unit.n} / UNIDADE</span><Icon size={22} /></div>
                  <p>{unit.area}</p><h3>{unit.name}</h3><span className="ap-unit-detail">{unit.detail}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ap-projects">
        <div className="ap-wrap">
          <div className="ap-section-head">
            <div><p className="ap-kicker">03 / TRABALHO EM PRÁTICA</p><h2>Ideias que passam<br /><em>à prática.</em></h2></div>
            <p>Alguns dos produtos e projectos ligados ao trabalho da Cachiluvia.</p>
          </div>
          <div className="ap-project-grid">
            {featuredProjects.map((project, index) => (
              <article key={project.slug} className="ap-project">
                <span className="ap-project-index">0{index + 1}</span>
                <p>{project.tag}</p><h3>{project.name}</h3><span className="ap-project-description">{project.desc}</span>
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Explorar projecto <ExternalLink size={15} /></a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ap-location">
        <div className="ap-wrap ap-location-grid">
          <div className="ap-location-card">
            <span>ANGOLA · PROVÍNCIA DO BIÉ</span>
            <strong>Camacupa</strong>
            <p>A NOSSA BASE</p>
            <MapPin size={24} />
          </div>
          <div className="ap-location-copy">
            <p className="ap-kicker">04 / DE ONDE PARTIMOS</p>
            <h2>Conhecer o terreno muda a forma de <em>resolver problemas.</em></h2>
            <p>A Cachiluvia tem a sua base em Camacupa, província do Bié. É a partir desta realidade que trabalhamos para apoiar empresas e instituições, com soluções adequadas ao contexto e aos objectivos de cada organização.</p>
            <p className="ap-address">{company.address}</p>
            <Link to="/contacto" className="ap-text-link">Onde nos encontrar <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="ap-cta">
        <div className="ap-wrap ap-cta-inner">
          <div>
            <p className="ap-kicker">VAMOS CONVERSAR</p>
            <h2>O próximo projecto pode começar <em>com uma conversa.</em></h2>
            <p>Explique-nos o que pretende melhorar. Primeiro compreendemos a necessidade; depois falamos sobre a solução.</p>
          </div>
          <Link to="/contacto" className="ap-cta-button">Entrar em contacto <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}
