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
      { title: "A empresa — Cachilúvia Soluções" },
      { name: "description", content: "Conheça a Cachilúvia Soluções: empresa angolana de tecnologia, gestão e serviços em Camacupa, Bié." },
      { property: "og:title", content: "A empresa — Cachilúvia Soluções" },
      { property: "og:description", content: "Valores, sectores de actuação e forma de trabalhar da Cachilúvia Soluções." },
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
      {/* ─── Hero institucional 2 colunas ─── */}
      <section className="internal-hero sobre-hero" aria-labelledby="sobre-title">
        <div className="internal-hero-inner sobre-hero-inner mx-auto max-w-6xl px-5">
          {/* Coluna esquerda */}
          <div className="internal-hero-left sobre-hero-left">
            <p className="eyebrow-decorated">A empresa</p>
            <h1 id="sobre-title" className="internal-hero-title sobre-hero-title">
              Conheça a Cachilúvia.
              <br />
              Tecnologia e gestão
              <br />
              <span className="internal-hero-title-accent sobre-hero-title-accent">com visão.</span>
            </h1>
            <p className="internal-hero-desc sobre-hero-desc">{company.description}</p>
            <a href="#valores" className="internal-hero-scroll-hint sobre-scroll-hint" aria-label="Ir para os nossos valores">
              <ChevronDown aria-hidden="true" />
              <span>Os nossos valores</span>
            </a>
          </div>

          {/* Coluna direita — composição geométrica SVG */}
          <div className="internal-hero-right sobre-hero-right" aria-hidden="true">
            <svg
              viewBox="0 0 480 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="internal-hero-svg sobre-geo-svg"
            >
              {/* Rectângulo grande navy — fundo */}
              <rect x="120" y="60" width="240" height="280" rx="8" fill="#0f2a5e" opacity="0.9" transform="rotate(-8 120 60)" />
              {/* Rectângulo médio azul primário */}
              <rect x="80" y="100" width="200" height="220" rx="8" fill="#124eb6" opacity="0.85" transform="rotate(4 80 100)" />
              {/* Rectângulo cyan pequeno */}
              <rect x="200" y="180" width="130" height="110" rx="6" fill="#0ea5e9" opacity="0.8" transform="rotate(-3 200 180)" />
              {/* Rectângulo azul claro sobreposição */}
              <rect x="60" y="200" width="160" height="100" rx="6" fill="#3b82f6" opacity="0.6" transform="rotate(6 60 200)" />
              {/* Rectângulo pequeno destaque */}
              <rect x="220" y="130" width="80" height="80" rx="4" fill="#1d4ed8" opacity="0.95" transform="rotate(-5 220 130)" />
              {/* Texto CS centrado */}
              <text
                x="50%"
                y="52%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Manrope, system-ui, sans-serif"
                fontWeight="800"
                fontSize="72"
                fill="white"
                opacity="0.95"
                letterSpacing="-2"
              >
                CS
              </text>
            </svg>
          </div>
        </div>

        {/* Transição wave para a secção seguinte */}
        <div className="internal-hero-wave sobre-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="var(--color-surface, #f8fafc)" />
          </svg>
        </div>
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
        <div className="about-image-frame">
          <img
            src="/cachiluvia-hero-cutout-natural.png"
            alt="Equipa da Cachilúvia Soluções em recorte com fundo transparente"
            loading="lazy"
            width={1400}
            height={1123}
            className="about-image"
          />
        </div>
      </section>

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
