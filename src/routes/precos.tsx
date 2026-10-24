import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { plans, services } from "@/lib/site-data";
import { projectTypes, addons, sizes, estimate } from "@/lib/pricing";
import { PageHero, Reveal, SectionTitle } from "@/components/site/Reveal";
import { CtaButton } from "@/components/site/Layout";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title: "Preços & Planos — Cachilúvia Soluções" },
      { name: "description", content: "Planos mensais, tabela de serviços em USD e simulador de orçamento personalizado para a sua empresa." },
      { property: "og:title", content: "Preços — Cachilúvia Soluções" },
      { property: "og:description", content: "Preços alinhados ao mercado internacional, adaptados a cada empresa." },
    ],
  }),
  component: Precos,
});

function Precos() {
  const [type, setType] = useState("system");
  const [size, setSize] = useState("pme");
  const [extra, setExtra] = useState<string[]>([]);
  const [months, setMonths] = useState(3);
  const total = estimate(type, size, extra, months);

  return (
    <>
      <PageHero eyebrow="Preços" title="Transparente." outline="À sua medida." desc="Valores de referência alinhados ao mercado internacional (USD). Cada proposta final é ajustada ao âmbito e realidade da sua organização." />

      <section className="mx-auto grid max-w-6xl gap-5 px-5 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}
            className={`relative flex flex-col rounded-3xl p-8 card-hover ${p.highlight ? "border border-cyan/50 bg-card shadow-glow" : "border bg-card"}`}>
            {p.highlight && <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 font-mono text-xs">Mais escolhido</span>}
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            <p className="mt-8 font-display text-3xl text-gradient sm:text-4xl">{p.price === "Personalizado" ? "Sob medida" : `US$ ${p.price}`}</p>
            <p className="text-xs text-muted-foreground">{p.price === "Personalizado" ? "Proposta dedicada" : "por mês"}</p>
            <ul className="my-8 space-y-3">
              {p.features.map((f) => <li key={f} className="flex gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />{f}</li>)}
            </ul>
            <div className="mt-auto"><CtaButton ghost={!p.highlight}>Escolher {p.name}</CtaButton></div>
          </Reveal>
        ))}
      </section>

      {/* Simulador */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionTitle eyebrow="Simulador" title="Calcule o seu" outline="orçamento." desc="Uma estimativa instantânea. Enviamos a proposta detalhada em 48h." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8 rounded-3xl border bg-card p-6 sm:p-8">
            <Group label="Tipo de projecto">
              {projectTypes.map((t) => <Chip key={t.id} on={type === t.id} onClick={() => setType(t.id)}>{t.label}</Chip>)}
            </Group>
            <Group label="Dimensão da organização">
              {sizes.map((s) => <Chip key={s.id} on={size === s.id} onClick={() => setSize(s.id)}>{s.label}</Chip>)}
            </Group>
            <Group label="Extras">
              {addons.map((a) => (
                <Chip key={a.id} on={extra.includes(a.id)} onClick={() => setExtra((e) => e.includes(a.id) ? e.filter((x) => x !== a.id) : [...e, a.id])}>{a.label}</Chip>
              ))}
            </Group>
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Meses de suporte & cloud: <span className="text-foreground">{months}</span></p>
              <input type="range" min={0} max={12} value={months} onChange={(e) => setMonths(+e.target.value)} className="w-full accent-[var(--cyan)]" />
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border p-8 lg:sticky lg:top-28 lg:self-start">
            <div className="absolute inset-0 bg-glow" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan">Estimativa</p>
              <motion.p key={total} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 font-display text-5xl text-gradient">
                US$ {total.toLocaleString("pt-PT")}
              </motion.p>
              <p className="mt-3 text-sm text-muted-foreground">Valor indicativo. Pagamento faseado disponível e conversão para Kwanzas (AOA) na proposta.</p>
              <div className="mt-8"><CtaButton>Receber proposta detalhada</CtaButton></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabela */}
      <section className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Tabela de referência" title="Todos os" outline="serviços." />
        <div className="mt-12 overflow-hidden rounded-3xl border">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={Math.min(i * 0.02, 0.2)} y={12}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b px-6 py-4 last:border-0 transition hover:bg-surface">
              <div className="min-w-0"><p className="truncate font-medium">{s.title}</p><p className="truncate text-xs text-muted-foreground">{s.short}</p></div>
              <div className="text-right"><p className="font-display">{s.unit ? `US$ ${s.price}` : s.price}</p><p className="text-xs text-muted-foreground">{s.unit && `desde · ${s.unit}`}</p></div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><p className="mb-3 text-sm text-muted-foreground">{label}</p><div className="flex flex-wrap gap-2">{children}</div></div>;
}
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-full px-4 py-2 text-sm transition ${on ? "bg-primary text-primary-foreground" : "border text-muted-foreground hover:border-cyan hover:text-foreground"}`}>
      {children}
    </button>
  );
}
