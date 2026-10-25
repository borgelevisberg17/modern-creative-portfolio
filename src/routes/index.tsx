import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Code2, Monitor, BriefcaseBusiness, GraduationCap, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, images, landingServices, services, projects } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Cachilúvia Soluções — Tecnologia, Gestão e Serviços em Angola" },
    { name: "description", content: "Conheça a Cachilúvia Soluções: software, websites, suporte técnico, gestão, consultoria e formação em Angola. Fale connosco." },
    { property: "og:title", content: "Cachilúvia Soluções — Tecnologia, Gestão e Serviços" },
    { property: "og:description", content: "Soluções digitais, apoio à gestão e formação para empresas e instituições em Angola." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

const icons = [Code2, Monitor, BriefcaseBusiness, GraduationCap];

function Home() {
  return <>
    <section className="relative isolate overflow-hidden">
      <img src={images.training} alt="" width={1440} height={1024} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="text-sm font-medium text-hero-muted">Tecnologia · Gestão · Serviços</p>
        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-hero-foreground sm:text-6xl">Cachilúvia Soluções</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-hero-muted">Criamos soluções digitais, organizamos o seu negócio e apoiamos a sua equipa — em Angola.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg"><a href="#contacto">Falar connosco<ArrowUpRight /></a></Button>
          <Button asChild variant="secondary" size="lg"><a href="#servicos">Conhecer os serviços</a></Button>
        </div>
      </div>
    </section>

    <section id="sobre" className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-[1fr_1.4fr] md:gap-16 sm:py-20">
      <div><p className="text-sm font-semibold text-primary">A empresa</p><h2 className="mt-3 text-3xl font-bold leading-tight">Um parceiro para o seu negócio.</h2></div>
      <div><p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{company.description}</p><p className="mt-4 leading-relaxed text-muted-foreground">Trabalhamos à medida das suas necessidades, desde o diagnóstico e a proposta até à implementação e ao acompanhamento.</p></div>
    </section>

    <section id="servicos" className="border-y bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <p className="text-sm font-semibold text-primary">O que fazemos</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Serviços para o dia-a-dia da sua empresa.</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {landingServices.map((group, i) => { const Icon = icons[i]; return <article key={group.title} className="border-t pt-6">
            {Icon && <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} />}
            <h3 className="mt-4 text-xl font-bold">{group.title}</h3><p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{group.description}</p>
            <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">{group.ids.map(id => {const service = services.find(s => s.id === id); return service ? <li key={id} className="flex gap-2"><span aria-hidden="true" className="text-primary">—</span>{service.title}</li> : null;})}</ul>
          </article>; })}
        </div>
      </div>
    </section>

    <section id="solucoes" className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <div className="max-w-2xl"><p className="text-sm font-semibold text-primary">Soluções digitais</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Ferramentas que simplificam o trabalho.</h2><p className="mt-4 leading-relaxed text-muted-foreground">Da facturação à gestão de bibliotecas, desenvolvemos sistemas para necessidades concretas.</p></div>
      <div className="mt-10 grid gap-8 sm:grid-cols-2">{projects.slice(0,2).map(p => <article key={p.slug}>
        <img src={p.img} alt={`Exemplo de interface do ${p.name}`} loading="lazy" width={1440} height={1024} className="aspect-[3/2] w-full rounded-lg border object-cover" />
        <h3 className="mt-5 text-xl font-bold">{p.name}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{p.desc}</p>
      </article>)}</div>
    </section>

    <section id="contacto" className="border-t bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 sm:py-20">
        <div><p className="text-sm font-semibold text-primary">Contacto</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Vamos conversar?</h2><p className="mt-4 max-w-md leading-relaxed text-muted-foreground">Conte-nos o que a sua empresa precisa. Encontramos consigo a solução mais adequada.</p><Button asChild size="lg" className="mt-7"><a href={company.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle />Contactar por WhatsApp</a></Button></div>
        <address className="flex flex-col justify-center gap-6 not-italic">
          <a href={`mailto:${company.email}`} className="flex items-start gap-4"><Mail className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><p className="text-xs text-muted-foreground">E-mail</p><p className="mt-1 break-all font-semibold hover:text-primary">{company.email}</p></div></a>
          <a href={company.phoneHref} className="flex items-start gap-4"><Phone className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><p className="text-xs text-muted-foreground">Telefone</p><p className="mt-1 font-semibold hover:text-primary">+244 {company.phone}</p></div></a>
          <div className="flex items-start gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><p className="text-xs text-muted-foreground">Localização</p><p className="mt-1 font-semibold">{company.location}</p></div></div>
        </address>
      </div>
    </section>
  </>;
}
