import {
  Search,
  Compass,
  FileCheck2,
  Code2,
  Rocket,
  ShieldCheck,
  Clock,
  type LucideIcon,
} from "lucide-react";
import type { ProcessStep } from "@/lib/site-data";

export const processIcons: Record<string, LucideIcon> = {
  levantamento: Search,
  planeamento: Compass,
  proposta: FileCheck2,
  execucao: Code2,
  entrega: Rocket,
  acompanhamento: ShieldCheck,
};

interface ProcessVisualProps {
  step: ProcessStep;
  priority?: boolean;
  className?: string;
}

/**
 * Visual moderno, limpo e com imagem fotográfica contextual para as etapas do processo.
 * Substitui o antigo esquema abstrato de SVGs por uma composição executiva de alto nível.
 */
export function ProcessVisual({ step, priority = false, className = "" }: ProcessVisualProps) {
  const Icon = processIcons[step.id] ?? Search;
  const currentStepNum = Number(step.n);

  return (
    <div
      className={`process-modern-card group relative overflow-hidden rounded-2xl bg-slate-50/90 shadow-2xs transition-all duration-300 hover:shadow-xs ${className}`}
      aria-label={`Visual representativo da etapa ${step.n}: ${step.title}`}
    >
      {/* Moldura da Imagem */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 sm:aspect-[4/3]">
        <img
          src={step.image}
          alt={`Ambiente operacional da etapa de ${step.title}`}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover object-center transition-transform duration-500 will-change-transform group-hover:scale-105"
        />

        {/* Gradiente de profundidade profissional */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-slate-950/20"
          aria-hidden="true"
        />

        {/* Top Badges */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-bold text-white shadow-xs backdrop-blur-md">
            <span className="font-mono text-cyan-400">FASE {step.n}</span>
            <span className="text-white/40">/</span>
            <span>06</span>
          </span>

          <span className="inline-flex items-center rounded-full bg-blue-600/90 px-3 py-1 text-xs font-semibold text-white shadow-xs backdrop-blur-md">
            {step.badge}
          </span>
        </div>

        {/* Card Inferior com Glassmorphism Executivo */}
        <div className="absolute bottom-4 inset-x-4 rounded-xl bg-slate-900/85 p-3.5 backdrop-blur-md text-white shadow-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-inner">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                  Duração típica
                </p>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-white truncate">
                  <Clock className="h-3.5 w-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span>{step.duration}</span>
                </p>
              </div>
            </div>

            {/* Barra de progresso discreta das 6 fases */}
            <div
              className="flex items-center gap-1"
              aria-label={`Progresso: etapa ${step.n} de 6`}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i + 1 === currentStepNum
                      ? "w-5 bg-cyan-400"
                      : i + 1 < currentStepNum
                      ? "w-2 bg-blue-500/80"
                      : "w-2 bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Faixa inferior de palavras-chave rápidas */}
      <div className="bg-slate-50/90 px-4 py-3 sm:px-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Actividades Centrais
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {step.visual.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-2xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
