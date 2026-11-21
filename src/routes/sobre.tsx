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
  ChevronDown,
} from "lucide-react";
import { CtaBand } from "@/components/site/Sections";
import { company, values, sectors } from "@/lib/site-data";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "A empresa — Cachiluvia Soluções" },
      { name: "description", content: "Conheça a Cachiluvia Soluções: empresa angolana de tecnologia, gestão e serviços em Camacupa, Bié." },
      { property: "og:title", content: "A empresa — Cachiluvia Soluções" },
      { property: "og:description", content: "Valores, sectores de actuação e forma de trabalhar da Cachiluvia Soluções." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cachiluvia.com/sobre" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cachiluvia.com/sobre" }],
  }),
  component: Sobre,
});

const valueIcons = [Shield, Lightbulb, Star, Target, Award, Handshake, TrendingUp];
const sectorIcons = [Building2, User, Landmark, GraduationCap, ShoppingBag, Hotel, RefreshCw, UserCheck];

function Sobre() {
  return (
    <>
      <section className="about-intro-hero" aria-labelledby="sobre-title">
        <div className="about-intro-inner">
          <div className="about-intro-copy">
            <p className="about-intro-kicker">Quem somos · Camacupa, Bié</p>
            <h1 id="sobre-title">Conhecimento local.<br/><em>Visão para avançar.</em></h1>
            <p>{company.description}</p>
            <a href="#valores" className="about-intro-link">O que nos orienta <span>↓</span></a>
          </div>
          <div className="about-intro-portrait">
            <img src="/cachiluvia-ceo-arms-crossed-slim.png" alt="Fundadora da Cachiluvia Soluções" width={1024} height={1280}/>
            <div className="about-portrait-caption"><span>01 — Liderança</span><strong>Cachiluvia Soluções</strong></div>
            <div className="about-portrait-mark">CS</div>
          </div>
        </div>
        <div className="about-intro-bottom"><span>TECNOLOGIA</span><i/><span>GESTÃO</span><i/><span>SERVIÇOS</span><i/><span>CAPACITAÇÃO</span></div>
      </section>

      {/* ─── Valores ─── */}
      <section id="valores" className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div>
          <p className="eyebrow-decorated">Os nossos valores</p>
          <h2 className="mt-5 text-3xl font-bold leading-tight">
            O que nos guia no dia a dia.
          </h2>
          <ul className="mt-8 grid gap-4">
            {values.map(([t, d], i) => {
              const Icon = valueIcons[i % valueIcons.length]!;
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
        <aside className="about-facts-panel">
          <p className="eyebrow-decorated">A nossa base</p>
          <strong>Camacupa, Bié.</strong>
          <p>É a partir do contexto local que desenvolvemos relações, compreendemos necessidades e construímos respostas para empresas e instituições.</p>
          <span>ANGOLA · SERVIÇOS · TECNOLOGIA</span>
        </aside>     </section>

      {/* ─── Sectores ─── */}
      <section className="border-t bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Sectores de Actuação
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Experiência comprovada em indústrias essenciais para o mercado angolano.
          </p>
        </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s, i) => {
              const Icon = sectorIcons[i % sectorIcons.length]!;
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
