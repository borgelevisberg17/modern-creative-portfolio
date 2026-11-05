import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  Code2,
  Globe,
  Palette,
  Cpu,
  Zap,
  Cloud,
  Shield,
  Network,
  BarChart3,
  TrendingUp,
  DollarSign,
  GraduationCap,
  Megaphone,
  Wrench,
  ShoppingCart,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";
import { CtaBand } from "@/components/site/Sections";
import { landingServices, services, plans, steps, company } from "@/lib/site-data";

export const Route = createFileRoute("/servicos/")({
  head: () => ({ meta: [
    { title: "Serviços e preços — Cachilúvia Soluções" },
    { name: "description", content: "Software, websites, IA, cloud, suporte técnico, gestão, finanças e formação. Preços de referência em kwanzas (Kz), alinhados ao mercado angolano." },
    { property: "og:title", content: "Serviços e preços — Cachilúvia Soluções" },
    { property: "og:description", content: "Conheça todos os serviços da Cachilúvia Soluções e os preços de referência." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://cachiluvia.com/servicos" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://cachiluvia.com/servicos" }] }),
  component: Servicos,
});

const serviceIconMap: Record<string, React.ElementType> = {
  software: Code2,
  saas: Globe,
  web: Globe,
  design: Palette,
  ia: Cpu,
  vibe: Zap,
  cloud: Cloud,
  seguranca: Shield,
  infra: Network,
  consultoria: BarChart3,
  gestao: TrendingUp,
  financas: DollarSign,
  formacao: GraduationCap,
  marketing: Megaphone,
  assistencia: Wrench,
  comercio: ShoppingCart,
};

function getPriceTypeBadge(unit: string): { label: string; cls: string } {
  if (!unit) return { label: "Sob cotação", cls: "price-type-cotacao" };
  if (unit.includes("hora")) return { label: "Por hora", cls: "price-type-hora" };
  if (unit.includes("mês")) return { label: "Mensalidade", cls: "price-type-mes" };
  if (unit.includes("participante")) return { label: "Por participante", cls: "price-type-part" };
  if (unit.includes("projecto") || unit.includes("MVP") || unit.includes("auditoria"))
    return { label: "Preço por projecto", cls: "price-type-projeto" };
  return { label: unit, cls: "price-type-projeto" };
}

const faqs = [
  {
    q: "Os preços apresentados são fixos?",
    a: "Os preços são valores de referência. Cada proposta é ajustada ao âmbito, complexidade e necessidades específicas do seu negócio. Contacte-nos para um orçamento personalizado.",
  },
  {
    q: "Em que moeda são os preços?",
    a: "Os preços estão em kwanzas (Kz) e foram definidos com base nos valores praticados por empresas de tecnologia em Angola. Para clientes internacionais podemos apresentar a proposta em USD.",
  },
  {
    q: "Qual é a diferença entre o plano Start e o plano Growth?",
    a: "O Start inclui website, alojamento e suporte básico — ideal para quem está a dar os primeiros passos. O Growth adiciona um sistema de gestão à medida, automação com IA, suporte prioritário, cloud gerida e consultoria mensal.",
  },
  {
    q: "É possível combinar serviços de categorias diferentes?",
    a: "Sim. Muitos clientes combinam, por exemplo, software com consultoria de gestão ou formação com cibersegurança. Trabalhamos de forma integrada para cobrir todas as necessidades.",
  },
  {
    q: "Como funciona o processo depois de pedir um orçamento?",
    a: "Recebe resposta em até 24 horas úteis. Fazemos uma reunião de levantamento de necessidades, apresentamos uma proposta detalhada e só avançamos com o seu acordo.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button
        type="button"
        className="faq-question"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{q}</span>
        {open ? <ChevronUp className="faq-chevron" aria-hidden="true" /> : <ChevronDown className="faq-chevron" aria-hidden="true" />}
      </button>
      {open && <p className="faq-answer">{a}</p>}
    </div>
  );
}

function Servicos() {
  return <>
    {/* ─── Hero padronizado de Serviços ─── */}
    <section className="internal-hero" aria-labelledby="servicos-title">
      <div className="internal-hero-inner mx-auto max-w-6xl px-5">
        <div className="internal-hero-left">
          <p className="eyebrow-decorated">Serviços &amp; Soluções</p>
          <h1 id="servicos-title" className="internal-hero-title">
            Soluções à medida
            <br />
            do seu negócio.
            <br />
            <span className="internal-hero-title-accent">Estratégia e execução.</span>
          </h1>
          <p className="internal-hero-desc">
            Preços "a partir de" em kwanzas, alinhados ao mercado angolano. Software, plataformas SaaS, IA, cloud e consultoria de gestão desenhados para gerar resultados concretos para empresas em Angola.
          </p>
          <a href="#grupo-0" className="internal-hero-scroll-hint" aria-label="Explorar catálogo de serviços">
            <ChevronDown aria-hidden="true" />
            <span>Explorar catálogo de serviços</span>
          </a>
        </div>

        {/* Composição gráfica SVG específica de Serviços/Arquitetura */}
        <div className="internal-hero-right" aria-hidden="true">
          <svg
            viewBox="0 0 480 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="internal-hero-svg"
          >
            {/* Linhas de conexão de rede de fundo */}
            <path d="M120 180 L240 110 L360 170 L240 250 Z" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
            <path d="M240 250 L240 330" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
            <path d="M120 180 L120 270 L240 330" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" opacity="0.3" />
            <path d="M360 170 L360 260 L240 330" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" opacity="0.3" />

            {/* Módulo Superior: Software & APIs */}
            <g transform="translate(160, 40)">
              <rect width="160" height="90" rx="12" fill="#0f2a5e" stroke="#1e40af" strokeWidth="1.5" />
              <rect x="14" y="16" width="34" height="34" rx="8" fill="#124eb6" />
              {/* Símbolo de código </> */}
              <text x="31" y="38" textAnchor="middle" fill="#38bdf8" fontFamily="monospace" fontWeight="bold" fontSize="16">&lt;/&gt;</text>
              <rect x="58" y="20" width="75" height="10" rx="3" fill="#ffffff" opacity="0.9" />
              <rect x="58" y="36" width="55" height="7" rx="2" fill="#93c5fd" opacity="0.6" />
              <rect x="14" y="60" width="132" height="14" rx="4" fill="#1e3a8a" opacity="0.6" />
            </g>

            {/* Módulo Esquerda: IA & Automação */}
            <g transform="translate(40, 160)">
              <rect width="170" height="96" rx="12" fill="#124eb6" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="14" y="16" width="34" height="34" rx="8" fill="#0284c7" />
              {/* Ícone chip IA */}
              <circle cx="31" cy="33" r="6" fill="#38bdf8" />
              <path d="M31 21 v4 M31 41 v4 M19 33 h4 M39 33 h4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              <rect x="58" y="22" width="85" height="10" rx="3" fill="#ffffff" opacity="0.95" />
              <rect x="58" y="38" width="60" height="7" rx="2" fill="#bae6fd" opacity="0.7" />
              <rect x="14" y="64" width="142" height="14" rx="4" fill="#0369a1" opacity="0.5" />
            </g>

            {/* Módulo Direita: Cibersegurança & Cloud */}
            <g transform="translate(270, 150)">
              <rect width="170" height="96" rx="12" fill="#0a2558" stroke="#0ea5e9" strokeWidth="1.5" />
              <rect x="14" y="16" width="34" height="34" rx="8" fill="#0369a1" />
              {/* Ícone escudo */}
              <path d="M31 24 L22 28 v7 c0 6 9 10 9 10 s9 -4 9 -10 v-7 Z" fill="#38bdf8" />
              <rect x="58" y="22" width="80" height="10" rx="3" fill="#ffffff" opacity="0.95" />
              <rect x="58" y="38" width="50" height="7" rx="2" fill="#7dd3fc" opacity="0.7" />
              <rect x="14" y="64" width="142" height="14" rx="4" fill="#082f49" opacity="0.6" />
            </g>

            {/* Módulo Inferior Central: Gestão & Finanças */}
            <g transform="translate(155, 275)">
              <rect width="180" height="85" rx="12" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="14" y="14" width="32" height="32" rx="8" fill="#0284c7" />
              {/* Gráfico de barras financeiro */}
              <rect x="20" y="32" width="4" height="8" rx="1" fill="#ffffff" />
              <rect x="27" y="26" width="4" height="14" rx="1" fill="#ffffff" />
              <rect x="34" y="20" width="4" height="20" rx="1" fill="#38bdf8" />
              <rect x="56" y="18" width="90" height="10" rx="3" fill="#ffffff" opacity="0.95" />
              <rect x="56" y="34" width="65" height="7" rx="2" fill="#e0f2fe" opacity="0.7" />
              <rect x="14" y="56" width="152" height="14" rx="4" fill="#0c4a6e" opacity="0.5" />
            </g>

            {/* Pontos de conexão luminosos */}
            <circle cx="240" cy="130" r="5" fill="#38bdf8" />
            <circle cx="210" cy="210" r="5" fill="#38bdf8" />
            <circle cx="270" cy="200" r="5" fill="#38bdf8" />
            <circle cx="245" cy="275" r="5" fill="#38bdf8" />
          </svg>
        </div>
      </div>

      {/* Onda de transição para a secção de serviços */}
      <div className="internal-hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="var(--color-surface, #f8fafc)" />
        </svg>
      </div>
    </section>

    {landingServices.map((g, i) => (
      <section key={g.title} id={`grupo-${i}`} className={i % 2 ? "border-y bg-surface" : ""}>
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {g.title}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              {g.description}
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {g.ids.map(id => services.find(s => s.id === id)).filter(Boolean).map(s => {
              if (!s) return null;
              const Icon = serviceIconMap[s.id] ?? Code2;
              const badge = getPriceTypeBadge(s.unit);
              const whatsappMsg = encodeURIComponent(`Olá, gostaria de pedir um orçamento para o serviço: ${s.title}.`);
              return (
                <article key={s.id} className="service-card flex flex-col">
                  <div className="service-card-icon-wrap" aria-hidden="true">
                    <Icon className="service-card-icon" />
                  </div>
                  <span className={`price-type-badge ${badge.cls}`}>{badge.label}</span>
                  <h3 className="mt-4 text-lg font-bold leading-tight text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                  <ul className="mt-5 grid flex-1 gap-2 text-sm">
                    {s.items.map(it => (
                      <li key={it} className="flex gap-2 text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t pt-4">
                    <p className="text-xs text-muted-foreground">{s.unit ? "A partir de" : ""}</p>
                    <p className="mt-0.5">
                      <span className="service-card-price">{s.unit ? `${s.price} Kz` : s.price}</span>
                      {s.unit && <span className="service-card-price-unit"> {s.unit}</span>}
                    </p>
                    <a
                      href={`${company.whatsappHref}?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noreferrer"
                      className="service-card-cta"
                    >
                      Pedir orçamento →
                    </a>
                    <Link to="/servicos/$id" params={{ id: s.id }} className="mt-3 block text-sm font-semibold text-primary hover:underline">
                      Como funciona →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    ))}

    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Planos de Acompanhamento
        </h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          O pacote certo para cada momento de evolução da sua empresa.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map(p => (
          <article
            key={p.name}
            className={p.highlight ? "plan-card plan-card-featured" : "plan-card"}
          >
            {p.highlight && <span className="plan-badge">Mais popular</span>}
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className={`mt-2 text-sm ${p.highlight ? "opacity-80" : "text-muted-foreground"}`}>{p.desc}</p>
            <p className="mt-5 text-3xl font-extrabold">
              {/\d/.test(p.price) ? `${p.price} Kz` : p.price}
              <span className={`text-sm font-normal ${p.highlight ? "opacity-70" : "text-muted-foreground"}`}>
                {/\d/.test(p.price) ? " /mês" : ""}
              </span>
            </p>
            <ul className="mt-5 grid gap-2 text-sm">
              {p.features.map(f => (
                <li key={f} className="flex gap-2">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlight ? "opacity-80" : "text-primary"}`} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={p.name === "Enterprise"
                ? `${company.whatsappHref}?text=${encodeURIComponent("Olá, gostaria de saber mais sobre o plano Enterprise.")}`
                : `${company.whatsappHref}?text=${encodeURIComponent(`Olá, gostaria de escolher o plano ${p.name}.`)}`
              }
              target="_blank"
              rel="noreferrer"
              className={p.highlight ? "plan-cta plan-cta-featured" : "plan-cta"}
            >
              {p.name === "Enterprise" ? "Falar com um consultor" : `Escolher plano ${p.name}`}
            </a>
          </article>
        ))}
      </div>
    </section>

    <section className="border-t bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Como Trabalhamos
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Metodologia estruturada do levantamento inicial ao acompanhamento contínuo.
          </p>
        </div>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="steps-item">
              <p className="steps-number">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-bold text-foreground">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* ─── FAQ ─── */}
    <section className="mx-auto max-w-3xl px-5 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Perguntas Frequentes
        </h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Esclarecimentos transparentes sobre contratação, pagamentos e prazos.
        </p>
      </div>
      <div className="mt-10 grid gap-3">
        {faqs.map((faq) => (
          <FaqItem key={faq.q} q={faq.q} a={faq.a} />
        ))}
      </div>
    </section>

    <CtaBand />
  </>;
}
