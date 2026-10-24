import { createFileRoute } from "@tanstack/react-router";
import { values, images } from "@/lib/site-data";
import { PageHero, Reveal, SectionTitle } from "@/components/site/Reveal";
import { CtaButton } from "@/components/site/Layout";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre nós — Cachilúvia Soluções" },
      { name: "description", content: "Empresa angolana multidisciplinar que integra tecnologia, gestão e conhecimento. Missão, visão e valores." },
      { property: "og:title", content: "Sobre — Cachilúvia Soluções" },
      { property: "og:description", content: "Missão, visão, valores e compromisso." },
    ],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <>
      <PageHero eyebrow="Quem somos" title="Transformamos necessidades" outline="em soluções." desc="A Cachiluvia Soluções – Gestão e Serviços, Lda. é uma empresa angolana orientada para serviços, consultoria e soluções tecnológicas e empresariais, com foco na modernização, eficiência e crescimento sustentável." />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
        <Reveal className="overflow-hidden rounded-3xl border">
          <img src={images.training} alt="Equipa em formação tecnológica" loading="lazy" width={1440} height={1024} className="aspect-[4/3] w-full object-cover" />
        </Reveal>
        <div className="space-y-6">
          {[["Missão", "Fornecer serviços de qualidade e desenvolver soluções tecnológicas e empresariais que contribuam para a eficiência operacional, a transformação digital e o crescimento sustentável em Angola."],
            ["Visão", "Ser uma empresa de referência em Angola na integração de tecnologia, gestão e prestação de serviços, reconhecida pela competência, confiança e inovação."]].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="rounded-3xl border bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan">{t}</p>
              <p className="mt-4 text-lg leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionTitle eyebrow="Valores" title="O que nos" outline="move." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="rounded-3xl border bg-card p-6 card-hover">
              <p className="font-display text-3xl text-outline">0{i + 1}</p>
              <h3 className="mt-4 font-medium">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Reveal>
          ))}
          <Reveal className="flex flex-col justify-between rounded-3xl bg-brand p-6">
            <p className="font-display text-xl">Um parceiro. Todas as competências.</p>
            <div className="mt-6"><CtaButton ghost>Falar connosco</CtaButton></div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <p className="font-display text-2xl leading-snug sm:text-4xl">“Reunir diferentes competências num único parceiro, reduzindo a fragmentação dos serviços e facilitando a <span className="text-gradient">implementação de soluções</span>.”</p>
          <p className="mt-6 font-mono text-xs text-muted-foreground">— O nosso compromisso</p>
        </Reveal>
      </section>
    </>
  );
}
