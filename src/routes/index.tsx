import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Code2, Sparkles, Cloud, ShieldCheck, LineChart, GraduationCap, ArrowUpRight } from "lucide-react";
import hero from "@/assets/hero-waves.jpg";
import { CtaButton } from "@/components/site/Layout";
import { Reveal, SectionTitle } from "@/components/site/Reveal";
import { projects, cases, steps, images } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachilúvia Soluções — Tecnologia que transforma" },
      { name: "description", content: "Software, IA, cloud, cibersegurança, consultoria e gestão empresarial para empresas e instituições em Angola." },
      { property: "og:title", content: "Cachilúvia Soluções — Tecnologia que transforma" },
      { property: "og:description", content: "Um único parceiro para tecnologia, gestão e serviços. Portfólio, produtos e casos de sucesso." },
    ],
  }),
  component: Home,
});

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: (v) => ref.current && (ref.current.textContent = Math.round(v) + suffix) });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

const pillars = [
  { icon: Code2, title: "Software à medida", desc: "Web, mobile, SaaS e APIs." },
  { icon: Sparkles, title: "IA & Vibe Coding", desc: "Automação e MVPs em semanas." },
  { icon: Cloud, title: "Cloud & Infra", desc: "Deploy, redes e suporte." },
  { icon: ShieldCheck, title: "Cibersegurança", desc: "Auditorias e boas práticas." },
  { icon: LineChart, title: "Gestão & Finanças", desc: "Processos, tesouraria, BI." },
  { icon: GraduationCap, title: "Formação", desc: "Equipas capacitadas." },
];

function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const hRef = useRef<HTMLElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: hRef });
  const x = useTransform(hp, [0, 1], ["2%", "-62%"]);

  const words = ["Tecnologia", "que", "transforma."];

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-[100svh] items-center overflow-hidden">
        <motion.img src={hero} alt="" width={1920} height={1088} style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 h-full w-full object-cover opacity-70" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
        <div className="pointer-events-none absolute inset-0 grid-lines" />
        <motion.div style={{ y: textY, opacity: fade }} className="relative mx-auto w-full max-w-6xl px-5 pt-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan" /> Angola · 2026 · Portfólio institucional
          </motion.div>
          <h1 className="mt-8 text-[13vw] font-semibold leading-[0.95] sm:text-8xl lg:text-[7.5rem]">
            {words.map((w, i) => (
              <motion.span key={w} className={`mr-[0.25em] inline-block ${i === 2 ? "text-outline" : "text-gradient"}`}
                initial={{ opacity: 0, y: 80, rotateX: -60 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="mt-8 max-w-xl text-lg text-muted-foreground">
            Gestão que organiza. Soluções que impulsionam o crescimento. Software, IA, cloud, consultoria e serviços — num único parceiro.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }} className="mt-10 flex flex-wrap gap-3">
            <CtaButton>Começar um projecto</CtaButton>
            <CtaButton to="/portfolio" ghost>Ver portfólio</CtaButton>
          </motion.div>
          <div className="mt-16 flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="text-cyan">{"</>"}</span> Scroll para explorar
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="h-6 w-px bg-cyan" />
          </div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <div className="border-y bg-surface/60 py-5 overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 font-display text-xl text-muted-foreground sm:text-2xl">
          {[...Array(2)].flatMap((_, k) =>
            ["Software", "SaaS", "Inteligência Artificial", "Vibe Coding", "Cloud", "Cibersegurança", "UI/UX", "Consultoria", "Finanças", "Formação"].map((t) => (
              <span key={t + k} className="flex items-center gap-12">{t}<span className="text-cyan">✦</span></span>
            )),
          )}
        </div>
      </div>

      {/* STATS */}
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-5 py-20 lg:grid-cols-4">
        {[[16, "+", "Áreas de serviço"], [50, "+", "Soluções entregues"], [98, "%", "Clientes satisfeitos"], [24, "/7", "Suporte disponível"]].map(([n, s, l], i) => (
          <Reveal key={l as string} delay={i * 0.1} className="border-l p-6">
            <p className="font-display text-4xl font-semibold text-gradient sm:text-6xl"><Counter to={n as number} suffix={s as string} /></p>
            <p className="mt-2 text-sm text-muted-foreground">{l}</p>
          </Reveal>
        ))}
      </section>

      {/* PILLARS bento */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle eyebrow="O que fazemos" title="Tecnologia, gestão e" outline="conhecimento." desc="Uma visão integrada que reduz a fragmentação de fornecedores e acelera resultados." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <Link to="/servicos" className="group relative block h-full overflow-hidden rounded-3xl border bg-card p-7 card-hover">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40" />
                <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                <p.icon className="mt-6 h-9 w-9 text-cyan" strokeWidth={1.4} />
                <h3 className="mt-6 text-xl font-medium">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-muted-foreground transition group-hover:rotate-45 group-hover:text-cyan" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HORIZONTAL PROJECTS */}
      <section ref={hRef} className="relative h-[300vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto mb-10 w-full max-w-6xl px-5">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">{"// Produtos & projectos"}</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">Inovação <span className="text-outline">em produção.</span></h2>
          </div>
          <motion.div style={{ x }} className="flex gap-6 pl-5">
            {projects.map((p) => (
              <Link key={p.slug} to="/portfolio" className="group relative w-[82vw] shrink-0 overflow-hidden rounded-3xl border sm:w-[56vw] lg:w-[42vw]">
                <img src={p.img} alt={p.name} loading="lazy" width={1440} height={1024} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-xs text-cyan">{p.tag}</p>
                  <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{p.name}</h3>
                  <p className="mt-2 max-w-md text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VIBE CODING feature */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">{"// Novo serviço"}</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Vibe Coding: <span className="text-outline">da ideia ao produto.</span></h2>
          <p className="mt-6 text-muted-foreground">Combinamos IA generativa com engenharia de software real — arquitectura, segurança e UX — para transformar prompts em produtos digitais funcionais. MVPs a partir de <span className="text-foreground font-semibold">US$ 2 500</span>.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Lovable", "Cursor", "GitHub Copilot", "APIs", "Auth", "Deploy"].map((t) => (
              <span key={t} className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">{t}</span>
            ))}
          </div>
          <div className="mt-10"><CtaButton to="/precos">Ver preços</CtaButton></div>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-brand opacity-25 blur-3xl" />
          <div className="relative rounded-3xl glass p-6 font-mono text-sm animate-float">
            <div className="mb-4 flex gap-1.5"><span className="h-3 w-3 rounded-full bg-destructive" /><span className="h-3 w-3 rounded-full bg-primary" /><span className="h-3 w-3 rounded-full bg-cyan" /></div>
            <p className="text-muted-foreground">{"> prompt"}</p>
            <p className="mt-1">"Cria um sistema de facturação para a minha loja com stock e relatórios"</p>
            <p className="mt-4 text-cyan">✓ Arquitectura definida</p>
            <p className="text-cyan">✓ Base de dados e autenticação</p>
            <p className="text-cyan">✓ Dashboard e relatórios</p>
            <p className="text-cyan">✓ Revisão de segurança humana</p>
            <p className="mt-4 text-muted-foreground">deploy → <span className="text-foreground">produção em 14 dias</span><span className="ml-1 animate-pulse">▍</span></p>
          </div>
        </Reveal>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Metodologia" title="Seis passos," outline="zero surpresas." />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="bg-background p-8 transition hover:bg-surface">
              <p className="font-display text-5xl font-semibold text-outline">0{i + 1}</p>
              <h3 className="mt-4 text-lg font-medium">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CASES */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Casos de sucesso" title="Resultados" outline="mensuráveis." />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.client} delay={i * 0.1} className="flex flex-col rounded-3xl border bg-card p-7 card-hover">
              <p className="font-mono text-xs text-cyan">{c.sector}</p>
              <h3 className="mt-3 text-xl font-medium">{c.client}</h3>
              <p className="mt-4 text-sm text-muted-foreground"><span className="text-foreground">Desafio:</span> {c.challenge}</p>
              <p className="mt-2 text-sm text-muted-foreground"><span className="text-foreground">Solução:</span> {c.solution}</p>
              <div className="mt-auto grid grid-cols-2 gap-4 border-t pt-6 mt-6">
                {c.metrics.map(([v, l]) => (
                  <div key={l}><p className="font-display text-2xl text-gradient">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal className="relative overflow-hidden rounded-[2rem] border">
          <img src={images.infra} alt="" loading="lazy" width={1440} height={1024} className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="relative p-10 sm:p-16">
            <h2 className="max-w-2xl text-3xl font-semibold sm:text-5xl">Vamos construir o <span className="text-gradient">próximo passo</span> do seu negócio?</h2>
            <p className="mt-5 max-w-lg text-muted-foreground">Proposta personalizada em 48h, adaptada à dimensão, objectivos e orçamento da sua organização.</p>
            <div className="mt-8"><CtaButton>Pedir proposta gratuita</CtaButton></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
