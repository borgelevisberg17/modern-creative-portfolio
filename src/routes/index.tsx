import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Cloud,
  Code2,
  ShieldCheck,
} from "lucide-react";
import { SectionHead, CtaBand } from "@/components/site/Sections";
import { company, images, services, projects, cases, values, steps } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cachilúvia Soluções — Tecnologia, Gestão e Inovação" },
      {
        name: "description",
        content:
          "Somos a Cachilúvia Soluções — Gestão & Negócios, Lda. Desenvolvemos soluções inteligentes em informática, gestão, programação, finanças e cibersegurança.",
      },
      { property: "og:title", content: "Cachilúvia Soluções — Tecnologia, Gestão e Inovação" },
      {
        property: "og:description",
        content: "Ideias que se tornam resultados. Tecnologia e gestão para o seu futuro.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const featuredServices = [
  { title: "Desenvolvimento de Software", icon: Code2 },
  { title: "Cibersegurança", icon: ShieldCheck },
  { title: "Cloud & Infraestrutura", icon: Cloud },
  { title: "Consultoria e Gestão", icon: BarChart3 },
];

function Home() {
  return (
    <>
      <section className="reference-hero" aria-labelledby="hero-title">
        <svg className="reference-circuit" viewBox="0 0 360 390" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12">
            <path d="M347 28H191l-45 45v72l44 44h83v79l-39 39H88l-43-43V164l44-44h75" />
            <path d="M358 93h-43l-37-37h-43M359 244h-42l-25 25M44 213v56l37 38M87 165h79l20 20" />
            <path d="M347 344h-65l-29-29M341 1v37l18 18M111 95h38l25 25" />
          </g>
          <g fill="currentColor">
            <circle cx="191" cy="28" r="10" />
            <circle cx="315" cy="56" r="10" />
            <circle cx="359" cy="244" r="10" />
            <circle cx="347" cy="344" r="10" />
            <circle cx="44" cy="213" r="10" />
            <circle cx="87" cy="165" r="10" />
          </g>
        </svg>

        <img
          className="reference-portrait"
          src="/cachiluvia-hero-cutout-natural.png"
          alt="Equipa Cachilúvia Soluções: profissionais de tecnologia e gestão"
          width={1400}
          height={1123}
          fetchPriority="high"
        />

        <div className="reference-hero-copy">
          <p className="reference-eyebrow">
            <span aria-hidden="true" />
            <span>CACHILÚVIA SOLUÇÕES</span>
          </p>
          <h1 id="hero-title" className="reference-hero-title">
            Tecnologia,
            <br />
            Gestão e Inovação
            <br />
            <span>para o seu futuro.</span>
          </h1>
          <p className="reference-hero-description">
            Somos a Cachilúvia Soluções - Gestão &amp; Negócios, Lda. Desenvolvemos soluções
            inteligentes em informática, gestão, programação, finanças e cibersegurança.
          </p>
          <p className="reference-promise">
            <span aria-hidden="true" />
            <span>IDEIAS QUE SE TORNAM RESULTADOS</span>
          </p>
          <div className="reference-hero-actions">
            <a
              href={company.calendlyHref}
              className="reference-primary-button"
              target="_blank"
              rel="noreferrer"
            >
              Book a Call <ArrowRight aria-hidden="true" />
            </a>
            <Link to="/portfolio" className="reference-secondary-button">
              Ver projetos
            </Link>
          </div>

          <div className="reference-service-strip" aria-label="Áreas de atuação">
            {featuredServices.map(({ title, icon: Icon }) => (
              <Link key={title} to="/servicos" className="reference-service-item">
                <Icon aria-hidden="true" className="reference-service-icon" />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <SectionHead
            eyebrow="Os nossos serviços"
            title="Tudo o que a sua empresa precisa, num só parceiro."
            link={{ to: "/servicos", label: "Todos os serviços" }}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map(({ title, icon: Icon }, index) => (
              <Link
                key={title}
                to="/servicos"
                hash={`grupo-${index}`}
                className="group rounded-xl border bg-card p-6 transition-colors hover:border-primary"
              >
                <Icon aria-hidden="true" className="h-8 w-8 text-primary" />
                <h3 className="mt-5 font-bold">{title}</h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Saber mais
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHead eyebrow="Áreas de foco" title="Onde fazemos a diferença." />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {[
            {
              title: "Software e sistemas empresariais",
              description:
                "Facturação, stock, gestão escolar e reservas — sistemas pensados para o contexto angolano.",
              image: images.retail,
            },
            {
              title: "IA e automação de processos",
              description:
                "Assistentes digitais, automação de tarefas e painéis de indicadores para decidir melhor.",
              image: images.escola,
            },
          ].map((item) => (
            <article key={item.title} className="rounded-xl border p-6">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                width={900}
                height={540}
                className="aspect-[5/3] w-full rounded-lg object-cover"
              />
              <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <SectionHead
            eyebrow="Casos de sucesso"
            title="Resultados concretos para os nossos clientes."
            link={{ to: "/portfolio", label: "Ver mais trabalho" }}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.slice(0, 4).map((project) => (
              <Link
                key={project.slug}
                to="/portfolio/$slug"
                params={{ slug: project.slug }}
                className="group overflow-hidden rounded-xl border bg-card"
              >
                <img
                  src={project.img}
                  alt={`Interface do ${project.name}`}
                  loading="lazy"
                  width={1440}
                  height={1024}
                  className="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="p-6">
                  <p className="text-xs font-semibold text-primary">{project.tag}</p>
                  <h3 className="mt-2 text-xl font-bold group-hover:text-primary">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHead
          eyebrow="As nossas capacidades"
          title="Tudo para digitalizar, organizar e crescer."
          link={{ to: "/servicos", label: "Como trabalhamos" }}
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div key={service.id} className="bg-card p-5">
              <p className="text-xs font-semibold text-muted-foreground">{service.n}</p>
              <h3 className="mt-2 font-bold">{service.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Porquê a Cachilúvia?"
              title="Um parceiro próximo, do diagnóstico ao acompanhamento."
            />
            <ul className="mt-8 grid gap-4">
              {values.map(([title, description]) => (
                <li key={title} className="flex gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <p>
                    <span className="font-semibold">{title}.</span>{" "}
                    <span className="text-muted-foreground">{description}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            {cases.map((item) => (
              <article key={item.client} className="rounded-xl border bg-card p-6">
                <p className="text-xs font-semibold text-primary">{item.sector}</p>
                <h3 className="mt-1 font-bold">{item.client}</h3>
                <div className="mt-4 flex gap-8">
                  {item.metrics.map(([value, label]) => (
                    <div key={label}>
                      <p className="text-2xl font-extrabold text-primary">{value}</p>
                      <p className="text-xs text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHead eyebrow="Processo" title="Como trabalhamos." />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, description], index) => (
            <li key={title} className="border-t pt-5">
              <p className="text-sm font-semibold text-primary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
      <p className="sr-only">{company.name}</p>
    </>
  );
}
