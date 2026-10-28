import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/Sections";
import { landingServices, services, plans, steps } from "@/lib/site-data";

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

function Servicos() {
  return <>
    <PageHeader eyebrow="Serviços" title="Soluções à medida de cada empresa." desc="Preços de referência em USD. Cada proposta é ajustada ao âmbito e às necessidades do seu negócio." />
    {landingServices.map((g, i) => <section key={g.title} id={`grupo-${i}`} className={i % 2 ? "border-y bg-surface" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-bold">{g.title}</h2><p className="mt-3 max-w-2xl text-muted-foreground">{g.description}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {g.ids.map(id => services.find(s => s.id === id)).filter(Boolean).map(s => s && <article key={s.id} className="flex flex-col rounded-xl border bg-card p-6">
            <h3 className="text-lg font-bold">{s.title}</h3><p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
            <ul className="mt-5 grid flex-1 gap-2 text-sm">{s.items.map(it => <li key={it} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{it}</li>)}</ul>
            <p className="mt-6 border-t pt-4 text-sm text-muted-foreground">{s.unit ? "A partir de " : ""}<span className="text-xl font-extrabold text-foreground">{s.unit ? `$${s.price}` : s.price}</span> {s.unit}</p>
          </article>)}
        </div>
      </div>
    </section>)}
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-bold">Planos de acompanhamento</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">{plans.map(p => <article key={p.name} className={`rounded-xl border p-6 ${p.highlight ? "border-primary" : ""}`}>
        <h3 className="text-lg font-bold">{p.name}</h3><p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
        <p className="mt-5 text-3xl font-extrabold">{/\d/.test(p.price) ? `$${p.price}` : p.price}<span className="text-sm font-normal text-muted-foreground">{/\d/.test(p.price) ? " /mês" : ""}</span></p>
        <ul className="mt-5 grid gap-2 text-sm">{p.features.map(f => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{f}</li>)}</ul>
      </article>)}</div>
    </section>
    <section className="border-t bg-surface"><div className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-bold">Como trabalhamos</h2>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{steps.map(([t, d], i) => <li key={t} className="border-t pt-5"><p className="text-sm font-semibold text-primary">0{i + 1}</p><h3 className="mt-2 font-bold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></li>)}</ol>
    </div></section>
    <CtaBand />
  </>;
}
