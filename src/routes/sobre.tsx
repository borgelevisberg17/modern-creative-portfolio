import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/Sections";
import { company, images, values, sectors } from "@/lib/site-data";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "A empresa — Cachilúvia Soluções" },
      {
        name: "description",
        content:
          "Conheça a Cachilúvia Soluções: empresa angolana de tecnologia, gestão e serviços em Luanda.",
      },
      { property: "og:title", content: "A empresa — Cachilúvia Soluções" },
      {
        property: "og:description",
        content: "Valores, sectores de actuação e forma de trabalhar da Cachilúvia Soluções.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <>
      <PageHeader
        eyebrow="A empresa"
        title="Tecnologia e gestão ao serviço do seu negócio."
        desc={company.description}
      />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div className="about-image-frame">
          <img
            src="/cachiluvia-about.png"
            alt="Equipa da Cachilúvia Soluções a trabalhar num ambiente de tecnologia e gestão"
            loading="lazy"
            width={1536}
            height={1024}
            className="about-image"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Os nossos valores</h2>
          <ul className="mt-8 grid gap-4">
            {values.map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <p>
                  <span className="font-semibold">{t}.</span>{" "}
                  <span className="text-muted-foreground">{d}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-t bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-bold">Para quem trabalhamos</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s) => (
              <p key={s} className="rounded-lg border bg-card p-4 text-sm font-medium">
                {s}
              </p>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
