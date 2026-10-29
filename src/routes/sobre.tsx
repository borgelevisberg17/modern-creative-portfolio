import { createFileRoute } from "@tanstack/react-router";
import {
  Shield,
  Lightbulb,
  Star,
  Target,
  Award,
  Handshake,
  TrendingUp,
  Building2,
  User,
  Landmark,
  GraduationCap,
  ShoppingBag,
  Hotel,
  RefreshCw,
  UserCheck,
} from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/Sections";
import { company, values, sectors } from "@/lib/site-data";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "A empresa — Cachilúvia Soluções" },
      { name: "description", content: "Conheça a Cachilúvia Soluções: empresa angolana de tecnologia, gestão e serviços em Luanda." },
      { property: "og:title", content: "A empresa — Cachilúvia Soluções" },
      { property: "og:description", content: "Valores, sectores de actuação e forma de trabalhar da Cachilúvia Soluções." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sobre,
});

const valueIcons = [Shield, Lightbulb, Star, Target, Award, Handshake, TrendingUp];

const sectorIcons = [Building2, User, Landmark, GraduationCap, ShoppingBag, Hotel, RefreshCw, UserCheck];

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
          <p className="eyebrow-decorated">Os nossos valores</p>
          <h2 className="mt-5 text-3xl font-bold leading-tight" id="valores">
            O que nos guia no dia a dia.
          </h2>
          <ul className="mt-8 grid gap-4">
            {values.map(([t, d], i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <li key={t} className="value-card">
                  <div className="value-icon-wrap" aria-hidden="true">
                    <Icon />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{t}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{d}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="eyebrow-decorated">Sectores de actuação</p>
          <h2 className="mt-5 text-3xl font-bold leading-tight">
            Para quem trabalhamos.
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s, i) => {
              const Icon = sectorIcons[i % sectorIcons.length];
              return (
                <div key={s} className="sector-pill">
                  <div className="sector-pill-icon" aria-hidden="true">
                    <Icon />
                  </div>
                  <span>{s}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
