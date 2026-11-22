import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Trabalhos — Cachiluvia Soluções" },
      { name: "description", content: "Produtos digitais, sistemas institucionais, aplicações e websites desenvolvidos pela Cachiluvia Soluções." },
      { property: "og:title", content: "Trabalhos — Cachiluvia Soluções" },
      { property: "og:description", content: "Conheça os produtos e projectos que construímos." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  const products = projects.filter((p) => p.client === "Produto Cachiluvia");
  const systems = projects.filter((p) => ["sigav-casi-camacupa", "ipcbook"].includes(p.slug));
  const websites = projects.filter((p) => ["kutala", "fernanda-dezincourt"].includes(p.slug));
  const featured = projects.find((p) => p.slug === "sigav-casi-camacupa")!;
  return (
    <main className="work-index">
      <section className="work-hero">
        <div className="work-wrap work-hero-layout">
          <div className="work-hero-copy">
            <p className="work-eyebrow"><span/> CACHILUVIA SOLUÇÕES <i/> TRABALHOS</p>
            <h1>Ideias que<br/><em>ganham forma.</em></h1>
            <p className="work-hero-lead">Produtos digitais, sistemas e experiências web construídos para responder a necessidades reais.</p>
            <a className="work-hero-link" href="#produtos">Explorar trabalhos <ArrowDown size={17}/></a>
            <div className="work-hero-foot"><Layers3 size={16}/><span>{projects.length} trabalhos apresentados</span><i/> <span>Angola · 2025—2026</span></div>
          </div>
          <div className="work-hero-art">
            <div className="work-art-back"><span>01 — PRODUTO</span><img src="/project-images/kwanzafiscal.jpg" alt="Interface do KwanzaFiscal"/></div>
            <div className="work-art-front"><span>02 — SISTEMA INSTITUCIONAL</span><img src={featured.img} alt={featured.imageAlt ?? featured.name}/><b>{featured.name}</b></div>
            <div className="work-art-stamp">TRABALHO<br/>COM<br/>PROPÓSITO</div>
          </div>
        </div>
        <nav className="work-anchor-nav" aria-label="Categorias de trabalhos">
          <a href="#produtos">Produtos próprios <span>03</span></a><a href="#sistemas">Sistemas & aplicações <span>02</span></a><a href="#websites">Websites & presença digital <span>02</span></a>
        </nav>
      </section>

      <section className="work-section work-products" id="produtos">
        <div className="work-wrap">
          <div className="work-section-head"><div><p className="work-eyebrow">01 / PRODUTOS CACHILUVIA</p><h2>Produtos com<br/><em>uma missão.</em></h2></div><p>Ferramentas que nascem de problemas operacionais e procuram tornar o trabalho mais claro, integrado e acompanhado.</p></div>
          <div className="work-product-grid">
            {products.map((p,i)=><article key={p.slug} className={"work-product-card work-product-card-"+(i+1)}>
              <Link to="/portfolio/$slug" params={{slug:p.slug}} className="work-product-visual">
                {p.img && <img src={p.img} alt={p.imageAlt ?? p.name} loading="lazy"/>}
                <span>0{i+1} / PRODUTO PRÓPRIO</span><b><ArrowUpRight size={21}/></b>
              </Link>
              <div className="work-product-content"><p>{p.tag}</p><h3>{p.name}</h3><span>{p.desc}</span><div><Link to="/portfolio/$slug" params={{slug:p.slug}}>Explorar produto <ArrowUpRight size={16}/></Link>{p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Visitar site <ExternalLink size={13}/></a>}</div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="work-section work-systems" id="sistemas">
        <div className="work-wrap">
          <div className="work-section-head"><div><p className="work-eyebrow">02 / SISTEMAS & APLICAÇÕES</p><h2>Tecnologia ao serviço<br/><em>de pessoas e operações.</em></h2></div><p>Plataformas pensadas para contextos específicos: do acompanhamento institucional à experiência de aprendizagem.</p></div>
          <div className="work-wide-list">
            {systems.map((p,i)=><article key={p.slug} className={"work-wide-card work-wide-card-"+(i+1)}>
              <Link to="/portfolio/$slug" params={{slug:p.slug}} className="work-wide-image">{p.img && <img src={p.img} alt={p.imageAlt ?? p.name} loading="lazy"/>}<span>0{i+1}</span><b><ArrowUpRight size={20}/></b></Link>
              <div className="work-wide-copy"><p>{p.tag}</p><h3>{p.name}</h3><span>{p.desc}</span><div className="work-wide-meta"><small>{p.client}</small><small>{p.year}</small></div><Link to="/portfolio/$slug" params={{slug:p.slug}}>Ver trabalho <ArrowUpRight size={16}/></Link></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="work-section work-websites" id="websites">
        <div className="work-wrap">
          <div className="work-section-head"><div><p className="work-eyebrow">03 / WEBSITES & PRESENÇA DIGITAL</p><h2>Marcas com um lugar<br/><em>próprio na web.</em></h2></div><p>Experiências digitais que apresentam negócios, organizam a oferta e aproximam marcas das pessoas.</p></div>
          <div className="work-web-grid">
            {websites.map((p,i)=><article key={p.slug} className={"work-web-card work-web-card-"+(i+1)}>
              <Link to="/portfolio/$slug" params={{slug:p.slug}} className="work-web-image">{p.img && <img src={p.img} alt={p.imageAlt ?? p.name} loading="lazy"/>}<span>0{i+1} / WEBSITE</span><b><ArrowUpRight size={19}/></b></Link>
              <div><p>{p.tag}</p><h3>{p.name}</h3><span>{p.desc}</span><Link to="/portfolio/$slug" params={{slug:p.slug}}>Conhecer trabalho <ArrowUpRight size={16}/></Link></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="work-approach"><div className="work-wrap work-approach-inner"><p className="work-eyebrow">A NOSSA ABORDAGEM</p><h2>Não é sobre encher um portefólio. É sobre <em>resolver o que importa.</em></h2><div><p>Cada trabalho começa com um contexto diferente. Por isso, a tecnologia, a experiência e a forma de execução são escolhidas em função do problema — não de um modelo pré-fabricado.</p><Link to="/contacto">Tem um desafio para resolver? <ArrowUpRight size={18}/></Link></div></div></section>
      <section className="work-contact"><div className="work-wrap"><div><p className="work-eyebrow">O PRÓXIMO TRABALHO PODE SER O SEU</p><h2>Vamos dar forma<br/><em>à sua ideia.</em></h2></div><Link to="/contacto">Falar com a equipa <ArrowUpRight size={19}/></Link></div></section>
    </main>
  );
}
