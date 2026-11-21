import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { CtaBand } from "@/components/site/Sections";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Projetos e produtos — Cachiluvia Soluções" },
      {
        name: "description",
        content:
          "Explore capturas reais de produtos, sites e sistemas desenvolvidos pela Cachiluvia Soluções.",
      },
      { property: "og:title", content: "Portfólio — Cachiluvia Soluções" },
      {
        property: "og:description",
        content:
          "KwanzaFiscal, Vendora, Aequitas, SIGAV, IPCbook, Kutala e projectos com fontes e imagens verificáveis.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <section className="portfolio-intro-hero" aria-labelledby="portfolio-title">
        <div className="portfolio-intro-inner">
          <div className="portfolio-intro-copy">
            <p className="portfolio-intro-kicker">Projectos & produtos</p>
            <h1 id="portfolio-title">Ideias que ganham <em>forma.</em></h1>
            <p>Produtos digitais e plataformas pensados para responder a desafios concretos. Explore o que estamos a construir e os trabalhos que desenvolvemos.</p>
            <a href="#projectos-destaque" className="portfolio-intro-action">Explorar projectos <span>↘</span></a>
          </div>
          <div className="portfolio-intro-art" aria-label="Imagens de projectos da Cachiluvia">
            <figure className="portfolio-art-main"><img src="/project-images/kwanzafiscal.jpg" alt="Interface do KwanzaFiscal" /><figcaption>KwanzaFiscal <span>01 / Produto</span></figcaption></figure>
            <figure className="portfolio-art-secondary"><img src="/project-images/ipcbook.jpg" alt="Website IPCbook" /><figcaption>IPCbook</figcaption></figure>
            <span className="portfolio-art-index">CS / DIGITAL</span>
          </div>
        </div>
      </section>

      <section id="projectos-destaque" className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600">
            Trabalhos em Produção
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Sistemas e plataformas desenvolvidos para desafios reais
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Conheça produtos, interfaces e sistemas desenvolvidos para diferentes contextos de negócio, com capturas reais e informação verificável.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((p, i) => (
            <ProductCard key={p.slug} project={p} large={i % 3 === 0} index={i} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
