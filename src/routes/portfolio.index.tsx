import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, ExternalLink, Layers3, Sparkles } from "lucide-react";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Projectos — Cachiluvia Soluções" },
      { name: "description", content: "Conheça produtos digitais, sistemas e websites desenvolvidos pela Cachiluvia Soluções." },
      { property: "og:title", content: "Projectos — Cachiluvia Soluções" },
      { property: "og:description", content: "Produtos próprios e projectos desenvolvidos para contextos reais." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  const own = projects.filter((p) => p.client === "Produto Cachiluvia");
  const work = projects.filter((p) => p.client !== "Produto Cachiluvia");
  return (
    <main className="projects-v2">
      <section className="projects-v2-hero">
        <div className="projects-v2-wrap projects-v2-hero-grid">
          <div>
            <p className="projects-v2-kicker"><span/> PORTFÓLIO · CACHILUVIA SOLUÇÕES</p>
            <h1>Trabalho real.<br/><em>Soluções em uso.</em></h1>
            <p className="projects-v2-lead">Produtos que desenvolvemos e projectos que construímos para responder a necessidades concretas de empresas e instituições.</p>
            <a className="projects-v2-button" href="#produtos">Explorar projectos <ArrowDownRight size={18}/></a>
            <div className="projects-v2-hero-note"><Layers3 size={17}/><span>{projects.length} projectos apresentados <b>·</b> Produtos e trabalho para clientes</span></div>
          </div>
          <div className="projects-v2-feature">
            <div className="projects-v2-feature-top"><span>EM DESTAQUE</span><span>01 / 04</span></div>
            <img src="/project-images/kwanzafiscal.jpg" alt="Interface do KwanzaFiscal" />
            <div className="projects-v2-feature-caption"><div><small>PRODUTO PRÓPRIO</small><strong>KwanzaFiscal</strong></div><Link to="/portfolio/$slug" params={{slug:"kwanzafiscal"}} aria-label="Explorar KwanzaFiscal"><ArrowUpRight size={21}/></Link></div>
          </div>
          <span className="projects-v2-side">IDEIA → PRODUTO → OPERAÇÃO</span>
        </div>
        <div className="projects-v2-ribbon"><span>SOFTWARE</span><i/><span>PRODUTOS DIGITAIS</span><i/><span>SISTEMAS DE GESTÃO</span><i/><span>PLATAFORMAS WEB</span><i/><span>TECNOLOGIA APLICADA</span></div>
      </section>

      <section className="projects-v2-intro" id="produtos">
        <div className="projects-v2-wrap projects-v2-section-head">
          <div><p className="projects-v2-kicker">01 / PRODUTOS CACHILUVIA</p><h2>Produtos que estamos<br/><em>a desenvolver.</em></h2></div>
          <p>Soluções próprias com foco em operações, gestão e necessidades do mercado angolano. Explore cada produto para conhecer as suas capacidades.</p>
        </div>
        <div className="projects-v2-wrap projects-v2-own-grid">
          {own.map((p,i)=><article key={p.slug} className={"projects-v2-card projects-v2-own-card projects-v2-card-"+(i+1)}>
            <Link to="/portfolio/$slug" params={{slug:p.slug}} className="projects-v2-card-image">
              {p.img && <img src={p.img} alt={p.imageAlt ?? p.name} loading="lazy"/>}
              <span>0{i+1} / PRODUTO</span><b><ArrowUpRight size={20}/></b>
            </Link>
            <div className="projects-v2-card-body"><p>{p.tag}</p><h3>{p.name}</h3><span>{p.desc}</span>
              <div className="projects-v2-card-foot"><Link to="/portfolio/$slug" params={{slug:p.slug}}>Conhecer produto <ArrowUpRight size={15}/></Link>{p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Website <ExternalLink size={13}/></a>}</div>
            </div>
          </article>)}
        </div>
      </section>

      <section className="projects-v2-client-work">
        <div className="projects-v2-wrap projects-v2-section-head">
          <div><p className="projects-v2-kicker">02 / PROJECTOS DESENVOLVIDOS</p><h2>Trabalho feito para<br/><em>outras realidades.</em></h2></div>
          <p>Websites, aplicações e plataformas concebidos para organizações e profissionais com objectivos específicos.</p>
        </div>
        <div className="projects-v2-wrap projects-v2-client-grid">
          {work.map((p,i)=><article key={p.slug} className="projects-v2-client-card">
            <Link to="/portfolio/$slug" params={{slug:p.slug}} className="projects-v2-client-image">
              {p.img && <img src={p.img} alt={p.imageAlt ?? p.name} loading="lazy"/>}
              <span>0{i+1}</span><b><ArrowUpRight size={18}/></b>
            </Link>
            <div className="projects-v2-client-info"><p>{p.tag}</p><h3>{p.name}</h3><span>{p.desc}</span><Link to="/portfolio/$slug" params={{slug:p.slug}}>Ver projecto <ArrowUpRight size={15}/></Link></div>
          </article>)}
        </div>
      </section>

      <section className="projects-v2-method">
        <div className="projects-v2-wrap projects-v2-method-inner"><div><p className="projects-v2-kicker">03 / PARA CADA DESAFIO</p><h2>Não partimos de modelos prontos. <em>Partimos do problema.</em></h2></div><p>O contexto define a solução. Analisamos a necessidade, estruturamos a resposta e desenvolvemos tecnologia adequada ao trabalho que precisa de ser feito.</p><Link to="/contacto">Tem um projecto em mente? <ArrowUpRight size={17}/></Link></div>
      </section>

      <section className="projects-v2-final"><div className="projects-v2-wrap projects-v2-final-inner"><div><p className="projects-v2-kicker">O PRÓXIMO PODE SER SEU</p><h2>Vamos construir algo que <em>faça sentido.</em></h2><p>Partilhe connosco o desafio da sua empresa ou instituição.</p></div><Link to="/contacto">Falar sobre um projecto <ArrowUpRight size={18}/></Link></div></section>
    </main>
  );
}
