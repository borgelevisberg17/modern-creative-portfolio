import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Projectos — Cachiluvia Soluções" },
      { name: "description", content: "Projectos, produtos digitais e experiências web desenvolvidos pela Cachiluvia Soluções." },
      { property: "og:title", content: "Projectos — Cachiluvia Soluções" },
      { property: "og:description", content: "Conheça produtos, sistemas e experiências digitais desenvolvidos pela Cachiluvia." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/portfolio" }],
  }),
  component: Portfolio,
});

const ownProducts = projects.filter((project) => project.client === "Produto Cachiluvia");
const platforms = projects.filter((project) => ["sigav-casi-camacupa", "ipcbook"].includes(project.slug));
const websites = projects.filter((project) => ["kutala", "fernanda-dezincourt"].includes(project.slug));
const featured = projects.find((project) => project.slug === "kwanzafiscal") ?? projects[0];

function ProjectCard({ project, index, kind }: { project: (typeof projects)[number]; index: number; kind: string }) {
  return (
    <article className="portfolio-card">
      <Link to="/portfolio/$slug" params={{ slug: project.slug }} className="portfolio-card-media" aria-label={`Ver detalhes de ${project.name}`}>
        {project.img ? <img src={project.img} alt={project.imageAlt ?? `Imagem de ${project.name}`} loading="lazy" /> : <span className="portfolio-card-fallback">{project.name}</span>}
        <span className="portfolio-card-index">{String(index + 1).padStart(2, "0")} <i>/</i> {kind}</span>
        <span className="portfolio-card-open"><ArrowUpRight size={19} /></span>
      </Link>
      <div className="portfolio-card-copy">
        <p className="portfolio-card-tag">{project.tag}</p>
        <h3><Link to="/portfolio/$slug" params={{ slug: project.slug }}>{project.name}</Link></h3>
        <p className="portfolio-card-description">{project.desc}</p>
        <div className="portfolio-card-foot">
          <span>{project.client}</span><span>{project.year}</span>
        </div>
        <div className="portfolio-card-actions">
          <Link to="/portfolio/$slug" params={{ slug: project.slug }}>Conhecer projecto <ArrowUpRight size={16} /></Link>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Abrir site <ExternalLink size={13} /></a>}
        </div>
      </div>
    </article>
  );
}

function Portfolio() {
  return (
    <main className="portfolio-editorial">
      <section className="portfolio-hero">
        <div className="portfolio-wrap portfolio-hero-grid">
          <div className="portfolio-hero-copy">
            <p className="portfolio-eyebrow"><span /> CACHILUVIA SOLUÇÕES <i /> PROJECTOS</p>
            <h1>Ideias reais.<br /><em>Trabalho com propósito.</em></h1>
            <p className="portfolio-lead">Produtos digitais, sistemas e experiências web concebidos para responder a necessidades concretas de empresas, instituições e pessoas.</p>
            <a className="portfolio-primary" href="#projectos">Explorar projectos <ArrowDown size={16} /></a>
            <div className="portfolio-proof"><strong>{projects.length.toString().padStart(2, "0")}</strong><span>projectos apresentados</span><i /><span>Angola · 2025—2026</span></div>
          </div>
          {featured && <Link to="/portfolio/$slug" params={{ slug: featured.slug }} className="portfolio-feature">
            <img src={featured.img} alt={featured.imageAlt ?? featured.name} />
            <span className="portfolio-feature-label">EM DESTAQUE <i>·</i> {featured.tag}</span>
            <div><small>PRODUTO CACHILUVIA</small><strong>{featured.name}</strong><ArrowUpRight size={22} /></div>
          </Link>}
        </div>
        <nav className="portfolio-nav" aria-label="Categorias de projectos">
          <a href="#produtos">Produtos próprios <span>{String(ownProducts.length).padStart(2, "0")}</span></a>
          <a href="#plataformas">Sistemas & plataformas <span>{String(platforms.length).padStart(2, "0")}</span></a>
          <a href="#websites">Websites & marcas <span>{String(websites.length).padStart(2, "0")}</span></a>
        </nav>
      </section>

      <section className="portfolio-intro" id="projectos">
        <div className="portfolio-wrap portfolio-intro-grid">
          <p className="portfolio-eyebrow">O QUE CONSTRUÍMOS</p>
          <div><h2>Contextos diferentes.<br /><em>O mesmo cuidado.</em></h2><p>Não apresentamos soluções genéricas como se fossem casos de sucesso. Cada página documenta o contexto conhecido, a proposta de solução e os elementos disponíveis para consulta.</p></div>
        </div>
      </section>

      <section className="portfolio-group portfolio-products" id="produtos">
        <div className="portfolio-wrap">
          <div className="portfolio-group-head"><div><p className="portfolio-eyebrow">01 / PRODUTOS CACHILUVIA</p><h2>Produtos com<br /><em>uma missão.</em></h2></div><p>Produtos próprios em desenvolvimento e evolução, com propostas distintas para operações comerciais, gestão e automação.</p></div>
          <div className="portfolio-grid portfolio-grid-products">{ownProducts.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} kind="PRODUTO" />)}</div>
        </div>
      </section>

      <section className="portfolio-group portfolio-platforms" id="plataformas">
        <div className="portfolio-wrap">
          <div className="portfolio-group-head"><div><p className="portfolio-eyebrow">02 / SISTEMAS & PLATAFORMAS</p><h2>Tecnologia ao serviço<br /><em>de pessoas e operações.</em></h2></div><p>Plataformas criadas para responder a processos institucionais e necessidades específicas de aprendizagem e acompanhamento.</p></div>
          <div className="portfolio-grid portfolio-grid-platforms">{platforms.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} kind="SISTEMA" />)}</div>
        </div>
      </section>

      <section className="portfolio-group portfolio-websites" id="websites">
        <div className="portfolio-wrap">
          <div className="portfolio-group-head"><div><p className="portfolio-eyebrow">03 / WEBSITES & PRESENÇA DIGITAL</p><h2>Marcas com um lugar<br /><em>próprio na web.</em></h2></div><p>Experiências digitais que organizam a informação, apresentam serviços e ajudam cada marca a comunicar com clareza.</p></div>
          <div className="portfolio-grid portfolio-grid-websites">{websites.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} kind="WEBSITE" />)}</div>
        </div>
      </section>

      <section className="portfolio-approach">
        <div className="portfolio-wrap portfolio-approach-grid"><p className="portfolio-eyebrow">A NOSSA ABORDAGEM</p><h2>Não é sobre encher um portefólio. É sobre <em>resolver o que importa.</em></h2><div><p>Cada trabalho começa com um contexto diferente. A tecnologia, a experiência e a forma de execução são escolhidas em função do problema — não de um modelo pré-fabricado.</p><Link to="/processos">Conhecer o nosso processo <ArrowUpRight size={17} /></Link></div></div>
      </section>
      <section className="portfolio-contact"><div className="portfolio-wrap"><div><p className="portfolio-eyebrow">O PRÓXIMO PROJECTO PODE SER O SEU</p><h2>Vamos dar forma<br /><em>à sua ideia.</em></h2></div><Link to="/contacto">Falar com a equipa <ArrowUpRight size={18} /></Link></div></section>
    </main>
  );
}
