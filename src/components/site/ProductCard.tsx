import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/site-data";

/** Brand colours come from product data, so they are applied as CSS variables. */
export function brandVars(p: Project): CSSProperties {
  return {
    "--brand-bg": p.brand.bg,
    "--brand-fg": p.brand.fg,
    "--brand-accent": p.brand.accent,
  } as CSSProperties;
}

export function BrowserFrame({ project, eager }: { project: Project; eager?: boolean }) {
  if (!project.img) {
    return (
      <div className="browser-frame flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 bg-card p-6 text-center text-foreground">
        <span className="text-2xl font-bold">{project.name}</span>
        <p className="text-sm text-muted-foreground">Captura real ainda não disponível</p>
      </div>
    );
  }
  const host = project.imageSourceUrl ? new URL(project.imageSourceUrl).host : "Captura local";
  return (
    <div className="browser-frame">
      <div className="browser-frame-bar" aria-hidden="true">
        <span /><span /><span />
        <em>{host}</em>
      </div>
      <img
        src={project.img}
        alt={project.imageAlt ?? `Captura real do site ${project.name} — ${host}`}
        loading={eager ? "eager" : "lazy"}
        width={1920}
        height={1080}
      />
    </div>
  );
}

export function ProductCard({ project, large }: { project: Project; large?: boolean }) {
  return (
    <Link
      to="/portfolio/$slug"
      params={{ slug: project.slug }}
      className={`work-card group ${large ? "work-card-large" : ""}`}
      style={brandVars(project)}
    >
      <div className="work-card-stage">
        <div className="work-card-brand">
          <span className="work-card-dot" aria-hidden="true" />
          {project.name}
        </div>
        <BrowserFrame project={project} />
      </div>
      <div className="work-card-meta">
        <div>
          <p className="work-card-tag">{project.tag}</p>
          <h3 className="work-card-title">{project.name}</h3>
          <p className="work-card-desc">{project.desc}</p>
        </div>
        <span className="work-card-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}
