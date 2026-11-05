import {
  ClipboardList, Compass, FileCheck2, Hammer, Rocket, LifeBuoy, type LucideIcon,
} from "lucide-react";
import type { ProcessStep } from "@/lib/site-data";

export const processIcons: Record<string, LucideIcon> = {
  levantamento: ClipboardList,
  planeamento: Compass,
  proposta: FileCheck2,
  execucao: Hammer,
  entrega: Rocket,
  acompanhamento: LifeBuoy,
};

/** Ilustração composta: ícone central ligado às etiquetas da etapa. */
export function ProcessVisual({ step }: { step: ProcessStep }) {
  const Icon = processIcons[step.id] ?? ClipboardList;
  return (
    <div className="process-visual" aria-hidden="true">
      <span className="process-visual-number">{step.n}</span>
      <div className="process-visual-core">
        <Icon />
      </div>
      <ul className="process-visual-tags">
        {step.visual.map((label, i) => (
          <li key={label} style={{ animationDelay: `${i * 0.4}s` }}>
            <span className="process-visual-dot" />
            {label}
          </li>
        ))}
      </ul>
      <div className="process-visual-bar">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} data-active={i < Number(step.n) ? "true" : undefined} />
        ))}
      </div>
    </div>
  );
}
