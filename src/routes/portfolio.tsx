import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { projects, cases, sectors } from "@/lib/site-data";
import { PageHero, Reveal, SectionTitle } from "@/components/site/Reveal";
import { CtaButton } from "@/components/site/Layout";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfólio & Casos de Sucesso — Cachilúvia Soluções" },
      { name: "description", content: "KwanzaFiscal, IPCBooks, gestão escolar, reservas e POS: produtos inovadores e casos de sucesso." },
      { property: "og:title", content: "Portfólio — Cachilúvia Soluções" },
      { property: "og:description", content: "Produtos próprios, soluções sectoriais e resultados reais." },
    ],
  }),
  component: Portfolio,
});

function ProjectRow({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const reverse = i % 2 === 1;
  return (
    <div ref={ref} className={`grid items-center gap-10 py-16 lg:grid-cols-12 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <Reveal className="relative overflow-hidden rounded-3xl border lg:col-span-7">
        <motion.img style={{ y, scale: 1.18 }} src={p.img} alt={p.name} loading="lazy" width={1440} height={1024} className="aspect-[4/3] w-full object-cover" />
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-5">
        <p className="font-display text-7xl font-semibold text-outline">0{i + 1}</p>
        <p className="mt-4 font-mono text-xs text-cyan">{p.tag}</p>
        <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">{p.name}</h3>
        <p className="mt-4 text-muted-foreground">{p.desc}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => <span key={s} className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">{s}</span>)}
        </div>
      </Reveal>
    </div>
  );
}

function Portfolio() {
  return (
    <>
      <PageHero eyebrow="Portfólio" title="Produtos que" outline="resolvem problemas." desc="Projectos próprios e soluções sectoriais desenhadas para a realidade angolana — e prontas para o mundo." />
      <section className="mx-auto max-w-6xl px-5">
        {projects.map((p, i) => <ProjectRow key={p.slug} p={p} i={i} />)}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Casos de sucesso" title="Do desafio ao" outline="resultado." />
        <div className="mt-14 space-y-5">
          {cases.map((c, i) => (
            <Reveal key={c.client} delay={i * 0.08} className="grid gap-6 rounded-3xl border bg-card p-8 card-hover md:grid-cols-[1fr_1.4fr_auto] md:items-center">
              <div><p className="font-mono text-xs text-cyan">{c.sector}</p><h3 className="mt-2 text-xl font-medium">{c.client}</h3></div>
              <div className="space-y-2 text-sm text-muted-foreground"><p><span className="text-foreground">Desafio · </span>{c.challenge}</p><p><span className="text-foreground">Solução · </span>{c.solution}</p></div>
              <div className="flex gap-8">
                {c.metrics.map(([v, l]) => <div key={l}><p className="font-display text-3xl text-gradient">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <SectionTitle eyebrow="Para quem" title="Clientes e" outline="sectores." />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {sectors.map((s, i) => (
            <Reveal key={s} delay={i * 0.04}><span className="block rounded-full glass px-5 py-3 text-sm">{s}</span></Reveal>
          ))}
        </div>
        <div className="mt-14 text-center"><CtaButton>Tenho um projecto</CtaButton></div>
      </section>
    </>
  );
}
