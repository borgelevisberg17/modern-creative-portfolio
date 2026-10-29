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
  const host = project.liveUrl ? new URL(project.liveUrl).host : `${project.slug}.app`;
  return (
    <div className="browser-frame">
      <div className="browser-frame-bar" aria-hidden="true">
        <span /><span /><span />
        <em>{host}</em>
      </div>
      <img
        src={project.img}
        alt={`Página do ${project.name}`}
        loading={eager ? "eager" : "lazy"}
        width={1440}
        height={900}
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
