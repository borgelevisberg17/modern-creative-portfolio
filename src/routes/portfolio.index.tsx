import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CtaBand } from "@/components/site/Sections";
import { projects, cases } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({ meta: [
    { title: "Portfólio e casos de sucesso — Cachilúvia Soluções" },
    { name: "description", content: "Produtos próprios, sistemas desenvolvidos e casos de sucesso da Cachilúvia Soluções." },
    { property: "og:title", content: "Portfólio — Cachilúvia Soluções" },
    { property: "og:description", content: "KwanzaFiscal, IPCBooks, gestão escolar, reservas e POS — veja o nosso trabalho." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});

function Portfolio() {
  const [featured, ...rest] = projects;
  return <>
    {/* ─── Hero padronizado de Portfólio ─── */}
    <section className="internal-hero" aria-labelledby="portfolio-title">
      <div className="internal-hero-inner mx-auto max-w-6xl px-5">
        <div className="internal-hero-left">
          <p className="eyebrow-decorated">Portfólio &amp; Produtos</p>
          <h1 id="portfolio-title" className="internal-hero-title">
            Produtos e sistemas
            <br />
            feitos para funcionar
            <br />
            <span className="internal-hero-title-accent">no mundo real.</span>
          </h1>
          <p className="internal-hero-desc">
            Da facturação e finanças com o KwanzaFiscal à gestão escolar e bibliotecas offline. Conheça as plataformas que desenvolvemos e colocámos em produção para o mercado angolano.
          </p>
          <a href="#projectos-destaque" className="internal-hero-scroll-hint" aria-label="Ver projectos em destaque">
            <ChevronDown aria-hidden="true" />
            <span>Ver projectos em destaque</span>
          </a>
        </div>

        {/* Composição gráfica SVG específica de Portfólio / Produtos Digitais */}
        <div className="internal-hero-right" aria-hidden="true">
          <svg
            viewBox="0 0 480 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="internal-hero-svg"
          >
            {/* Linhas de grelha de fundo */}
            <circle cx="240" cy="210" r="160" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6 6" opacity="0.25" />
            <circle cx="240" cy="210" r="100" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />

            {/* Janela Principal SaaS (ex: KwanzaFiscal Dashboard) */}
            <g transform="translate(60, 60)">
              {/* Sombra da janela */}
              <rect x="12" y="12" width="320" height="200" rx="14" fill="#000000" opacity="0.35" />
              {/* Caixa da janela */}
              <rect width="320" height="200" rx="14" fill="#0a2558" stroke="#1e40af" strokeWidth="2" />
              {/* Barra de título do browser */}
              <rect width="320" height="34" rx="14" fill="#0f2f6b" />
              <rect y="24" width="320" height="10" fill="#0f2f6b" />
              {/* Botões do browser */}
              <circle cx="20" cy="17" r="4.5" fill="#ef4444" opacity="0.8" />
              <circle cx="34" cy="17" r="4.5" fill="#f59e0b" opacity="0.8" />
              <circle cx="48" cy="17" r="4.5" fill="#10b981" opacity="0.8" />
              <rect x="75" y="10" width="130" height="14" rx="4" fill="#082046" opacity="0.7" />
              {/* Conteúdo do dashboard */}
              {/* Cartões de estatísticas */}
              <rect x="18" y="48" width="85" height="36" rx="6" fill="#124eb6" />
              <rect x="26" y="55" width="45" height="6" rx="2" fill="#93c5fd" />
              <rect x="26" y="66" width="60" height="10" rx="2" fill="#ffffff" />

              <rect x="112" y="48" width="85" height="36" rx="6" fill="#0369a1" />
              <rect x="120" y="55" width="45" height="6" rx="2" fill="#7dd3fc" />
              <rect x="120" y="66" width="55" height="10" rx="2" fill="#ffffff" />

              <rect x="206" y="48" width="96" height="36" rx="6" fill="#0284c7" />
              <rect x="214" y="55" width="45" height="6" rx="2" fill="#bae6fd" />
              <rect x="214" y="66" width="70" height="10" rx="2" fill="#ffffff" />

              {/* Área do gráfico principal */}
              <rect x="18" y="96" width="284" height="88" rx="8" fill="#06183a" />
              {/* Barras do gráfico */}
              <rect x="36" y="148" width="16" height="26" rx="3" fill="#1e40af" />
              <rect x="62" y="132" width="16" height="42" rx="3" fill="#124eb6" />
              <rect x="88" y="122" width="16" height="52" rx="3" fill="#2563eb" />
              <rect x="114" y="110" width="16" height="64" rx="3" fill="#0284c7" />
              <rect x="140" y="125" width="16" height="49" rx="3" fill="#0ea5e9" />
              <rect x="166" y="105" width="16" height="69" rx="3" fill="#38bdf8" />
              <rect x="192" y="138" width="16" height="36" rx="3" fill="#0284c7" />
              <rect x="218" y="115" width="16" height="59" rx="3" fill="#38bdf8" />
              <rect x="244" y="100" width="16" height="74" rx="3" fill="#7dd3fc" />
              {/* Linha de tendência sobre o gráfico */}
              <path d="M44 145 Q 100 115, 174 100 T 252 95" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>

            {/* Cartão Flutuante Mobile / Tablet (ex: IPCBooks & POS) */}
            <g transform="translate(240, 190)">
              {/* Sombra */}
              <rect x="8" y="8" width="180" height="170" rx="14" fill="#000000" opacity="0.35" />
              {/* Moldura dispositivo */}
              <rect width="180" height="170" rx="14" fill="#124eb6" stroke="#38bdf8" strokeWidth="2" />
              {/* Top bar dispositivo */}
              <rect width="180" height="26" rx="14" fill="#0a3d91" />
              <rect y="18" width="180" height="8" fill="#0a3d91" />
              <circle cx="90" cy="13" r="3" fill="#38bdf8" />
              {/* Itens de lista / catálogo */}
              <rect x="14" y="38" width="152" height="28" rx="6" fill="#0d4199" />
              <rect x="22" y="46" width="60" height="6" rx="2" fill="#ffffff" />
              <rect x="22" y="54" width="90" height="5" rx="1.5" fill="#93c5fd" />
              <circle cx="150" cy="52" r="6" fill="#38bdf8" />

              <rect x="14" y="74" width="152" height="28" rx="6" fill="#0d4199" />
              <rect x="22" y="82" width="70" height="6" rx="2" fill="#ffffff" />
              <rect x="22" y="90" width="80" height="5" rx="1.5" fill="#93c5fd" />
              <circle cx="150" cy="88" r="6" fill="#10b981" />

              <rect x="14" y="110" width="152" height="28" rx="6" fill="#0d4199" />
              <rect x="22" y="118" width="65" height="6" rx="2" fill="#ffffff" />
              <rect x="22" y="126" width="85" height="5" rx="1.5" fill="#93c5fd" />
              <circle cx="150" cy="124" r="6" fill="#38bdf8" />

              {/* Botão de ação inferior */}
              <rect x="14" y="146" width="152" height="14" rx="4" fill="#38bdf8" />
            </g>

            {/* Badge flutuante de Destaque */}
            <g transform="translate(40, 240)">
              <rect width="130" height="42" rx="21" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx="21" cy="21" r="9" fill="#10b981" />
              <path d="M17 21 l3 3 l6 -6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="38" y="25" fill="#ffffff" fontFamily="sans-serif" fontWeight="bold" fontSize="11">SaaS em Produção</text>
            </g>
          </svg>
        </div>
      </div>

      {/* Onda de transição para a secção de projectos */}
      <div className="internal-hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="var(--color-surface, #f8fafc)" />
        </svg>
      </div>
    </section>

    <section id="projectos-destaque" className="mx-auto max-w-6xl px-5 py-16">
      {/* Projecto principal em destaque */}
      <Link
        to="/portfolio/$slug"
        params={{ slug: featured.slug }}
        className="portfolio-featured-card group"
      >
        <img
          src={featured.img}
          alt={`Interface do ${featured.name}`}
          loading="lazy"
          width={1440}
          height={1024}
        />
        <div className="portfolio-featured-overlay">
          <p className="portfolio-card-tag">{featured.tag}</p>
          <h2 className="portfolio-featured-title">{featured.name}</h2>
          <p className="portfolio-featured-desc">{featured.desc}</p>
          <span className="portfolio-featured-link">
            Ver projecto <ArrowUpRight aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Restantes em grid 2 colunas */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map(p => (
          <Link
            key={p.slug}
            to="/portfolio/$slug"
            params={{ slug: p.slug }}
            className="portfolio-card group overflow-hidden rounded-xl border bg-card"
          >
            <div className="portfolio-card-image-wrap">
              <img
                src={p.img}
                alt={`Interface do ${p.name}`}
                loading="lazy"
                width={1440}
                height={1024}
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-primary">{p.tag}</p>
              <h2 className="mt-2 text-xl font-bold leading-tight group-hover:text-primary transition-colors">{p.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map(s => (
                  <span key={s} className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{s}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>

    <section className="border-t bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="eyebrow-decorated">Resultados reais</p>
        <h2 className="mt-5 text-3xl font-bold leading-tight">Casos de sucesso.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cases.map(c => (
            <article key={c.client} className="case-card">
              <p className="text-xs font-semibold text-primary uppercase tracking-wide">{c.sector}</p>
              <h3 className="mt-1 text-lg font-bold text-foreground">{c.client}</h3>
              <p className="mt-4 text-sm">
                <span className="font-semibold">Desafio: </span>
                <span className="text-muted-foreground">{c.challenge}</span>
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Solução: </span>
                <span className="text-muted-foreground">{c.solution}</span>
              </p>
              <div className="mt-5 flex gap-8 border-t pt-4">
                {c.metrics.map(([v, l]) => (
                  <div key={l}>
                    <p className="case-metric-value">{v}</p>
                    <p className="text-xs text-muted-foreground">{l}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <CtaBand />
  </>;
}
