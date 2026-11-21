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
      {/* ─── Hero padronizado de Portfólio ─── */}
      <section className="internal-hero" aria-labelledby="portfolio-title">
        <div className="internal-hero-inner mx-auto max-w-6xl px-5">
          <div className="internal-hero-left">
            <p className="eyebrow-decorated">Portfólio &amp; Produtos</p>
            <h1 id="portfolio-title" className="internal-hero-title">
              Produtos, plataformas
              <br />
              e marcas com
              <br />
              <span className="internal-hero-title-accent">identidade própria.</span>
            </h1>
            <p className="internal-hero-desc">
              De facturação em Angola à educação, comércio e acção social. Explore sites e
              interfaces reais dos projectos, com descrições baseadas em informação publicada pelas
              próprias fontes.
            </p>
            <a
              href="#projectos-destaque"
              className="internal-hero-scroll-hint"
              aria-label="Ver projectos em destaque"
            >
              <ChevronDown aria-hidden="true" />
              <span>Ver projectos em destaque</span>
            </a>
          </div>

          <div
            className="internal-hero-right portfolio-hero-visual"
            aria-label="Capturas reais dos projectos KwanzaFiscal, IPCbook e Kutala"
          >
            <div className="portfolio-hero-collage">
              <figure className="portfolio-hero-shot portfolio-hero-shot-main">
                <div className="portfolio-hero-browser">
                  <span />
                  <span />
                  <span />
                  <em>kwanzafiscal.com</em>
                </div>
                <img
                  src="/project-images/kwanzafiscal.jpg"
                  alt="Homepage oficial do KwanzaFiscal"
                />
              </figure>
              <figure className="portfolio-hero-shot portfolio-hero-shot-book">
                <div className="portfolio-hero-label">IPCbook</div>
                <img src="/project-images/ipcbook.jpg" alt="Website oficial do IPCbook" />
              </figure>
              <figure className="portfolio-hero-shot portfolio-hero-shot-kutala">
                <div className="portfolio-hero-label">Kutala Business Corporation</div>
                <img
                  src="/project-images/kutala.jpg"
                  alt="Homepage oficial da Kutala Business Corporation"
                />
              </figure>
            </div>
          </div>
        </div>

        {/* Onda de transição para a secção de projectos */}
        <div className="internal-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z"
              fill="var(--color-surface, #f8fafc)"
            />
          </svg>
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
