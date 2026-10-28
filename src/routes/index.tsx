import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHead, CtaBand } from "@/components/site/Sections";
import { company, images, landingServices, services, projects, cases, values, steps } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Cachilúvia Soluções — Tecnologia, Gestão e Serviços em Angola" },
    { name: "description", content: "Parceiro de tecnologia e gestão para empresas em Angola: software, websites, suporte técnico, consultoria e formação." },
    { property: "og:title", content: "Cachilúvia Soluções — O seu parceiro de tecnologia e gestão" },
    { property: "og:description", content: "Soluções digitais, apoio à gestão e formação para empresas e instituições em Angola." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

const groupImages = [images.kwanza, images.infra, images.retail, images.training];

function Home() {
  return <>
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <p className="text-sm font-semibold text-primary">Tecnologia · Gestão · Serviços</p>
        <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] sm:text-6xl">O seu parceiro de tecnologia e gestão em Angola.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{company.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg"><Link to="/contacto">Vamos conversar<ArrowUpRight /></Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/portfolio">Ver o nosso trabalho</Link></Button>
        </div>
      </div>
      <img src={images.kwanza} alt="Painel do sistema KwanzaFiscal" width={1440} height={1024} fetchPriority="high" className="aspect-[4/3] w-full rounded-xl border object-cover" />
    </section>

    <section className="border-y bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHead eyebrow="Os nossos serviços" title="Tudo o que a sua empresa precisa, num só parceiro." link={{ to: "/servicos", label: "Todos os serviços" }} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {landingServices.map((g, i) => <Link key={g.title} to="/servicos" hash={`grupo-${i}`} className="group overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary">
            <img src={groupImages[i]} alt="" loading="lazy" width={600} height={400} className="aspect-[3/2] w-full object-cover" />
            <div className="p-5"><h3 className="font-bold">{g.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Saber mais<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span></div>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHead eyebrow="Áreas de foco" title="Onde fazemos a diferença." />
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {[{ t: "Software e sistemas empresariais", d: "Facturação, stock, gestão escolar e reservas — sistemas pensados para o contexto angolano.", img: images.retail },
          { t: "IA e automação de processos", d: "Assistentes digitais, automação de tarefas e painéis de indicadores para decidir melhor.", img: images.escola }].map(f =>
          <article key={f.t} className="rounded-xl border p-6"><img src={f.img} alt="" loading="lazy" width={900} height={540} className="aspect-[5/3] w-full rounded-lg object-cover" /><h3 className="mt-6 text-2xl font-bold">{f.t}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{f.d}</p></article>)}
      </div>
    </section>

    <section className="border-y bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHead eyebrow="Casos de sucesso" title="Resultados concretos para os nossos clientes." link={{ to: "/portfolio", label: "Ver mais trabalho" }} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.slice(0, 4).map(p => <Link key={p.slug} to="/portfolio/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-xl border bg-card">
            <img src={p.img} alt={`Interface do ${p.name}`} loading="lazy" width={1440} height={1024} className="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
            <div className="p-6"><p className="text-xs font-semibold text-primary">{p.tag}</p><h3 className="mt-2 text-xl font-bold group-hover:text-primary">{p.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p></div>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHead eyebrow="As nossas capacidades" title="Tudo para digitalizar, organizar e crescer." link={{ to: "/servicos", label: "Como trabalhamos" }} />
      <div className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {services.map(s => <div key={s.id} className="bg-card p-5"><p className="text-xs font-semibold text-muted-foreground">{s.n}</p><h3 className="mt-2 font-bold">{s.title}</h3></div>)}
      </div>
    </section>

    <section className="border-y bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2">
        <div><SectionHead eyebrow="Porquê a Cachilúvia?" title="Um parceiro próximo, do diagnóstico ao acompanhamento." />
          <ul className="mt-8 grid gap-4">{values.map(([t, d]) => <li key={t} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" /><p><span className="font-semibold">{t}.</span> <span className="text-muted-foreground">{d}</span></p></li>)}</ul></div>
        <div className="grid gap-4">{cases.map(c => <article key={c.client} className="rounded-xl border bg-card p-6">
          <p className="text-xs font-semibold text-primary">{c.sector}</p><h3 className="mt-1 font-bold">{c.client}</h3>
          <div className="mt-4 flex gap-8">{c.metrics.map(([v, l]) => <div key={l}><p className="text-2xl font-extrabold text-primary">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>)}</div>
        </article>)}</div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHead eyebrow="Processo" title="Como trabalhamos." />
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{steps.map(([t, d], i) => <li key={t} className="border-t pt-5"><p className="text-sm font-semibold text-primary">0{i + 1}</p><h3 className="mt-2 font-bold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></li>)}</ol>
    </section>

    <CtaBand />
  </>;
}
