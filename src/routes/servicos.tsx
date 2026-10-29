import { createFileRoute } from "@tanstack/react-router";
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
import { PageHeader, CtaBand } from "@/components/site/Sections";
import { landingServices, services, plans, steps, company } from "@/lib/site-data";

export const Route = createFileRoute("/servicos")({
  head: () => ({ meta: [
    { title: "Serviços e preços — Cachilúvia Soluções" },
    { name: "description", content: "Software, websites, IA, cloud, suporte técnico, gestão, finanças e formação. Preços de referência em USD." },
    { property: "og:title", content: "Serviços e preços — Cachilúvia Soluções" },
    { property: "og:description", content: "Conheça todos os serviços da Cachilúvia Soluções e os preços de referência." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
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
    a: "Os preços de referência estão em dólares americanos (USD). Podemos apresentar propostas em kwanzas (AOA) conforme acordado.",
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
    <PageHeader eyebrow="Serviços" title="Soluções à medida de cada empresa." desc="Preços de referência em USD. Cada proposta é ajustada ao âmbito e às necessidades do seu negócio." />

    {landingServices.map((g, i) => (
      <section key={g.title} id={`grupo-${i}`} className={i % 2 ? "border-y bg-surface" : ""}>
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="service-group-header">
            <span className="service-group-category">{g.title}</span>
            <p className="service-group-desc mt-3">{g.description}</p>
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
                      <span className="service-card-price">{s.unit ? `$${s.price}` : s.price}</span>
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
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    ))}

    <section className="mx-auto max-w-6xl px-5 py-16">
      <p className="eyebrow-decorated">Planos de acompanhamento</p>
      <h2 className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        O pacote certo para o seu momento.
      </h2>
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
              {/\d/.test(p.price) ? `$${p.price}` : p.price}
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
        <p className="eyebrow-decorated">Processo</p>
        <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">Como trabalhamos.</h2>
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
      <p className="eyebrow-decorated">Perguntas frequentes</p>
      <h2 className="mt-5 text-3xl font-bold leading-tight">Tem dúvidas? Respondemos.</h2>
      <div className="mt-10 grid gap-3">
        {faqs.map((faq) => (
          <FaqItem key={faq.q} q={faq.q} a={faq.a} />
        ))}
      </div>
    </section>

    <CtaBand />
  </>;
}
